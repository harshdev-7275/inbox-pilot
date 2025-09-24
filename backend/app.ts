import express from "express";
import cors from "cors";
import emailRouter from "./routes/email.route";
import authRouter from "./routes/auth.route"
import campaignRouter from "./routes/campaign.route";

const app = express();


app.use(cors());
app.use(express.json());


app.get("/health", (req, res)=>{
    res.status(200).json({
        status: "ok",
        message: "InboxPilot backend running"
    })
})


app.use("/api/email", emailRouter);
app.use("/api/auth", authRouter)
app.use("/api/campaign", campaignRouter);

export default app;