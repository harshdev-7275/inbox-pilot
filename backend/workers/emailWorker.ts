import { Worker } from "bullmq";
import { type RedisOptions } from "ioredis";
import { createTransport } from "../utils/mailer";


const connection: RedisOptions = {
    host: "127.0.0.1",
    port: 6379,
};

const worker = new Worker(
    "email-queue",
    async (job) =>{
        const { to, subject, body, accessToken, refreshToken } = job.data;

        console.log("Sending email to:", job.data.to)

        const transporter =  createTransport(accessToken, refreshToken, "harsh7275@gmail.com");
        (await transporter).sendMail({
            from :"harsh7275@gmail.com",
            to,
            subject,
            text: body
        })
        console.log("✅ Email sent to:", job.data.to);
    },{
        connection
    }
)

worker.on("completed", (job)=>{
    console.log(`Job ${job.id} completed`);
})

worker.on("failed", (job, err) => {
    console.error(`Job ${job?.id} failed:`, err);
  });