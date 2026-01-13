import {resend} from "./config.js"
import {resetEmailTemplates, verificationEmailTemplate, welcomeEmailTemplates} from "./email-templates.js";

export const sendVerificationEmail = async (email, verificationToken) => {
    try{
        const { data, error } = await resend.emails.send({
            from: "Waleed <onboarding@resend.dev>",
            to: [email],
            subject: "Verify Your Email Address Now",
            html: verificationEmailTemplate.replace("{verificationToken}", verificationToken),
        });
    }catch (e) {
        console.log(`error sending verification email: ${e}`);
        throw new Error(`Error sending verification email: ${e}`);
    }
}


export const sendWelcomeEmail = async (email, name) => {
    try{
        const { data, error } = await resend.emails.send({
            from: "Acme <onboarding@resend.dev>",
            to: [email],
            subject: `Welcome to Y AI ${name}`,
            html: welcomeEmailTemplates.replace("{name}", name),
        });
    }catch (e) {
        console.log(`error sending welcome email: ${e}`);
        throw new Error(`Error sending welcome email: ${e}`);
    }
}


export const sendPasswordResetEmail = async (email, resetURL) => {
    try{
        const { data, error } = await resend.emails.send({
            from: "Acme <onboarding@resend.dev>",
            to: [email],
            subject: `Reset your password`,
            html: resetEmailTemplates.replace("{link}", resetURL),
        });
    }catch (e) {
        console.log(`error sending reset email: ${e}`);
        throw new Error(`Error sending reset email: ${e}`);
    }
}


export const sendResetSuccessEmail = async (email) => {
    try{
        const { data, error } = await resend.emails.send({
            from: "Acme <onboarding@resend.dev>",
            to: [email],
            subject: `Password Reset Successful `,
            html: `Your Password was Reset Successful`,
        });
    }catch (e) {
        console.log(`error sending reset success email: ${e}`);
        throw new Error(`Error sending reset success email: ${e}`);
    }
}