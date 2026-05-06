import { jwtDecode } from "jwt-decode";

export function verifyAccessToken(token: string) {
    try {
        const decoded: any = jwtDecode(token);
        const currentTime = Date.now() / 1000;
        if (decoded.exp < currentTime) {
            return null;
        }
        return decoded;
    } catch (e) {
        return null;
    }
}
