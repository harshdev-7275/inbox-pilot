import nodemailer from "nodemailer";

export const createTransport = async(accessToken: string , refreshToken: string, userEmail: string)=>{
    return nodemailer.createTransport({
        service : "gmail",
        auth: {
            type: "OAuth2",
            user: userEmail , //the sender's Gmail
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            refreshToken: refreshToken,
            accessToken: accessToken,
        }
    })
} 