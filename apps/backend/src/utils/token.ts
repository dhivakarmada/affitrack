import jwt from "jsonwebtoken";
import { v4 as uuidv4 } from "uuid";
import env from "../config/env";

export interface TokenPayload {
    id: string;
    role: string;
}

export const signAccessToken = (payload: TokenPayload) => {
    return jwt.sign(payload, env.JWT_SECRET as string, {
        expiresIn: (env.JWT_EXPIRES_IN as any) || "1h",
    });
};

export const signRefreshToken = (payload: TokenPayload) => {
    return jwt.sign({ ...payload, jti: uuidv4() }, env.JWT_REFRESH_SECRET as string, {
        expiresIn: (env.JWT_REFRESH_EXPIRES_IN as any) || "7d",
    });
};

export const verifyAccessToken = (token: string) => {
    return jwt.verify(token, env.JWT_SECRET) as TokenPayload;
};

export const verifyRefreshToken = (token: string) => {
    return jwt.verify(token, env.JWT_REFRESH_SECRET) as TokenPayload;
};
