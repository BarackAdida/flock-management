import { Html } from "next/document";
import { transporter } from "./mailer";

export async function verificationMail(email: string, code: string) {
    const verifyUrl = `http://localhost:3000/verify?code=${code}` /** change the route to a real domain */

    await transporter.sendMail({
        from: ' "Flock management" <no-reply@flockmanagement.com> ', /* change senders details*/
        to: email,
        subject: "Verify your account",
        html: `
            <h3>Verify your email</h3>
            <p>Click the link below to activate your account:</p>
            <a href="${verifyUrl}">${verifyUrl}</a>
            <p>This link expires in 15 minutes.</p>
        `,
    })
}