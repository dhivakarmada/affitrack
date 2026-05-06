import { UAParser } from "ua-parser-js";

export const parseUserAgent = (uaString: string | undefined) => {
    const parser = new UAParser(uaString);
    const result = parser.getResult();

    return {
        browser: `${result.browser.name || "Unknown"} ${result.browser.version || ""}`.trim(),
        device: result.device.type || "desktop",
        os: `${result.os.name || "Unknown"} ${result.os.version || ""}`.trim(),
    };
};
