"use client";

import React, { useEffect } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ShoppingCart } from "lucide-react";
import axios from "axios";
import { toast } from "react-hot-toast";

export default function ProductPage() {
    const { id } = useParams();

    const trackEvent = async (type: string, value?: number) => {
        try {
            await axios.post("/api/track/event", {
                type,
                productId: id,
                value
            });
            toast.success(`${type} tracked!`);
        } catch (error) {
            console.error("Tracking failed", error);
        }
    };

    return (
        <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center p-4">
            <Card className="max-w-md w-full bg-zinc-900 border-zinc-800 overflow-hidden">
                <div className="aspect-video bg-zinc-800 flex items-center justify-center">
                    <span className="text-zinc-500 font-bold uppercase tracking-widest text-lg">Product Image</span>
                </div>
                <CardContent className="p-6 space-y-4">
                    <div className="space-y-1">
                        <h2 className="text-2xl font-bold">Premium Product #{id}</h2>
                        <p className="text-zinc-500 text-sm">High-quality affiliate link tracking demonstration product.</p>
                    </div>

                    <div className="text-3xl font-bold text-indigo-400">$299.00</div>

                    <div className="grid grid-cols-2 gap-4">
                        <Button
                            className="bg-zinc-800 hover:bg-zinc-700 text-white"
                            onClick={() => trackEvent("ATC")}
                        >
                            Add to Cart
                        </Button>
                        <Button
                            className="bg-indigo-600 hover:bg-indigo-500"
                            onClick={() => trackEvent("PURCHASE", 299)}
                        >
                            <ShoppingCart className="w-4 h-4 mr-2" />
                            Buy Now
                        </Button>
                    </div>

                    <p className="text-[10px] text-zinc-600 text-center">
                        Tracking cookies are set upon visiting the affiliate link.
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
