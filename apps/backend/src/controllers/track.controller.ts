import { NextFunction, Request, Response } from "express";
import { TrackService } from "../services/track.service";
import { ApiResponse } from "../utils/ApiResponse";
import { parseUserAgent } from "../utils/deviceParser";
import { prisma } from "../config/prisma";

/**
 * Resolves a ref/aff_id string (e.g. "MKT_Q50IME") to a real user ID.
 */
async function resolveMarketerId(refParam: string): Promise<string | null> {
    const byId = await prisma.user.findFirst({
        where: { id: refParam, role: "marketer" },
        select: { id: true }
    });
    if (byId) return byId.id;

    const byMkt = await prisma.user.findFirst({
        where: { marketerId: refParam, role: "marketer" },
        select: { id: true }
    });
    if (byMkt) return byMkt.id;

    return null;
}

export const trackVisit = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let { product_id, marketer_id, ref, aff_id } = req.query as Record<string, string>;
        const { referrer } = req.headers;
        const ua = req.headers["user-agent"];
        const ip = req.ip || req.headers["x-forwarded-for"]?.toString();

        const rawRef = marketer_id || ref || aff_id;
        if (!rawRef) {
            return res.status(400).json(ApiResponse.error("Missing marketer identifier"));
        }

        const resolvedMarketerId = await resolveMarketerId(rawRef);
        if (!resolvedMarketerId) {
            return res.status(404).json(ApiResponse.error("Marketer not found"));
        }

        const deviceStats = parseUserAgent(ua);
        let finalProductId = product_id;

        if (!finalProductId && (referrer || req.query.url)) {
            const targetUrl = (req.query.url as string) || (referrer as string);
            const resolvedProduct = await TrackService.getProductByUrl(targetUrl);
            if (resolvedProduct) {
                finalProductId = resolvedProduct.id;
            }
        }

        if (!finalProductId && resolvedMarketerId) {
            // Try to find ANY product associated with this marketer as a fallback
            const marketerLink = await prisma.affiliateLink.findFirst({
                where: { marketerId: resolvedMarketerId },
                select: { productId: true }
            });
            if (marketerLink) {
                console.log(`[TrackController] Auto-resolved product ${marketerLink.productId} for marketer ${resolvedMarketerId}`);
                finalProductId = marketerLink.productId;
            }
        }

        if (!finalProductId) {
             return res.status(400).json(ApiResponse.error("Could not resolve product and no default found"));
        }

        // Generate Click ID
        const click = await TrackService.trackVisit({
            productId: finalProductId,
            marketerId: resolvedMarketerId,
            ipAddress: ip,
            userAgent: ua,
            deviceType: deviceStats.device,
            referrer: referrer as string,
        });

        // Set Cookies (SameSite: None required for cross-domain tracking)
        res.cookie("aff_click_id", click.id, {
            maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days persistence
            httpOnly: false, // Accessible by pixel.js
            secure: true, // Required for sameSite: "none"
            sameSite: "none" 
        });

        res.status(200).json(ApiResponse.success({ click_id: click.id }, "Click recorded"));
    } catch (error) {
        next(error);
    }
};

export const trackAddToCart = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { product_id, click_id, url } = req.body;
        
        if (!click_id) {
            return res.status(400).json(ApiResponse.error("click_id is required for ATC tracking"));
        }

        // Validate click and get metadata from DB
        const validation = await TrackService.validateClick(click_id);
        if (!validation.valid) {
            return res.status(400).json(ApiResponse.error(validation.reason || "Invalid click attribution"));
        }

        const click = validation.click!;
        let finalProductId = product_id;
        
        // If product_id is missing, "auto-detected", or NOT a valid CUID, try to resolve it
        if (!finalProductId || finalProductId === 'auto-detected' || !TrackService.isValidCuid(finalProductId)) {
            if (url) {
                const resolvedProduct = await TrackService.getProductByUrl(url);
                if (resolvedProduct) {
                    finalProductId = resolvedProduct.id;
                }
            }
        }

        // Final Fallback: Use the product from the click record if still unresolved or invalid
        if (!finalProductId || finalProductId === 'auto-detected' || !TrackService.isValidCuid(finalProductId)) {
            console.log(`[TrackController] Falling back to product from click: ${click.productId}`);
            finalProductId = click.productId;
        }

        await TrackService.trackAddToCart({
            productId: finalProductId,
            marketerId: click.marketerId,
            clickId: click.id,
            sessionId: req.headers["x-session-id"]?.toString(),
        });

        res.status(200).json(ApiResponse.success(null, "ATC tracked successfully"));
    } catch (error) {
        next(error);
    }
};

export const trackPurchase = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { product_id, order_id, amount, click_id, url } = req.body;

        if (!click_id || !order_id || !amount) {
            return res.status(400).json(ApiResponse.error("Missing required purchase data (click_id, order_id, amount)"));
        }

        // Validate attribution from DB
        const validation = await TrackService.validateClick(click_id);
        if (!validation.valid) {
            return res.status(400).json(ApiResponse.error(validation.reason || "Invalid click attribution"));
        }

        const click = validation.click!;
        let finalProductId = product_id;
        
        if (!finalProductId || finalProductId === 'auto-detected' || !TrackService.isValidCuid(finalProductId)) {
            if (url) {
                const resolvedProduct = await TrackService.getProductByUrl(url);
                if (resolvedProduct) {
                    finalProductId = resolvedProduct.id;
                }
            }
        }
        
        if (!finalProductId || finalProductId === 'auto-detected' || !TrackService.isValidCuid(finalProductId)) {
            finalProductId = click.productId;
        }

        const purchase = await TrackService.trackPurchase({
            productId: finalProductId,
            marketerId: click.marketerId,
            clickId: click.id,
            orderId: order_id,
            amount: amount
        });

        res.status(200).json(ApiResponse.success(purchase, "Purchase tracked successfully"));
    } catch (error) {
        next(error);
    }
};

export const handleRedirect = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { code } = req.params;
        const link = await prisma.affiliateLink.findUnique({
            where: { uniqueCode: code },
            include: { 
                product: true,
                marketer: { select: { marketerId: true } }
            }
        });

        if (!link) {
            return res.status(404).send("<h1>404: Link Not Found</h1>");
        }

        // 1. Record Click and generate ID
        const click = await TrackService.trackVisit({
            productId: link.productId,
            marketerId: link.marketerId,
            ipAddress: req.ip,
            userAgent: req.headers["user-agent"],
            referrer: req.headers["referer"]
        });

        // 2. Build target URL with click_id for the target site to capture
        let targetUrl = link.product.websiteUrl || "";
        if (targetUrl && !targetUrl.startsWith("http")) {
            targetUrl = "https://" + targetUrl;
        }

        if (targetUrl) {
            const separator = targetUrl.includes("?") ? "&" : "?";
            // Append both marketer ref and unique click_id
            targetUrl += `${separator}ref=${link.marketer.marketerId}&click_id=${click.id}`;
        }

        res.redirect(targetUrl || "/");
    } catch (error) {
        next(error);
    }
};

export const servePixel = async (req: Request, res: Response) => {
    const backendUrl = `${req.protocol}://${req.get("host")}/api/track`;
    
    const script = `
(function() {
    console.log('🚀 AffiTrack Pixel v3.0 Loaded');
    const API_URL = "${backendUrl}";
    
    // Helper to sync click_id across domains/refresh
    function getClickId() {
        // 1. Check URL
        const urlParams = new URLSearchParams(window.location.search);
        const urlClickId = urlParams.get('click_id');
        if (urlClickId) {
            localStorage.setItem('affitrack_click_id', urlClickId);
            return urlClickId;
        }

        // 2. Check LocalStorage
        const localId = localStorage.getItem('affitrack_click_id');
        if (localId) return localId;

        // 3. Check Cookies (fallback for cross-page or storage clearing)
        const name = "aff_click_id=";
        const decodedCookie = decodeURIComponent(document.cookie);
        const ca = decodedCookie.split(';');
        for(let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) == ' ') c = c.substring(1);
            if (c.indexOf(name) == 0) {
                const cookieId = c.substring(name.length, c.length);
                localStorage.setItem('affitrack_click_id', cookieId); // Sync back
                return cookieId;
            }
        }

        return null;
    }

    const clickId = getClickId();

    // 1. If visit has ref but no click_id (direct URL), generate one
    const urlParams = new URLSearchParams(window.location.search);
    const ref = urlParams.get('ref') || urlParams.get('aff_id');
    
    if (ref && !urlParams.get('click_id')) {
        fetch(API_URL + '/visit?ref=' + ref + '&url=' + encodeURIComponent(window.location.href), {
            credentials: 'include'
        })
            .then(r => r.json())
            .then(d => {
                if (d.success && d.data.click_id) {
                    localStorage.setItem('affitrack_click_id', d.data.click_id);
                    console.log('✅ AffiTrack: New click session started');
                }
            });
    }

    // 2. Define global tracker object
    window.AffiTrack = {
        trackATC: function(productId) {
            const cId = localStorage.getItem('affitrack_click_id');
            if (!cId) return console.log('AffiTrack: No click attribution found');
            
            fetch(API_URL + '/add_to_cart', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({ 
                    product_id: productId || 'auto-detected', 
                    click_id: cId,
                    url: window.location.href
                })
            }).then(() => console.log('🛒 AffiTrack: ATC Tracked'));
        },
        trackPurchase: function(productId, orderId, amount) {
            const cId = localStorage.getItem('affitrack_click_id');
            if (!cId) return console.log('AffiTrack: No click attribution found');
            
            fetch(API_URL + '/purchase', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({ 
                    product_id: productId || 'auto-detected', 
                    order_id: orderId, 
                    amount: amount, 
                    click_id: cId,
                    url: window.location.href
                })
            }).then(() => console.log('💰 AffiTrack: Purchase Tracked'));
        }
    };

    // 3. Automatic Detection
    document.addEventListener('click', function(e) {
        const btn = e.target.closest('button, a, [role="button"], input[type="submit"], div[onclick], span[onclick]');
        if (!btn) return;

        const text = (btn.innerText || btn.value || "").toLowerCase().trim();
        const svgHTML = btn.innerHTML.toLowerCase();
        const atcKeywords = ['add to cart', 'add to bag', 'cart', 'bag', 'buy now', 'checkout', 'purchase'];
        const isATC = atcKeywords.some(kw => text.includes(kw) || svgHTML.includes(kw));
        
        if (isATC) {
            const productId = btn.getAttribute('data-product-id') || 'auto-detected';
            console.log('🛒 AffiTrack: ATC Click Detected!', {
                product: productId,
                text: text,
                element: btn.tagName
            });
            window.AffiTrack.trackATC(productId);
        }
    }, true);
})();
    `;

    res.setHeader("Content-Type", "application/javascript");
    res.send(script);
};
