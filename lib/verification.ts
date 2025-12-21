import crypto from "crypto";

export function generateVerificationCode () {
    return crypto.randomBytes(32).toString("hex")
}