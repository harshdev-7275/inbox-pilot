import {Router} from "express";
import emailQueue from "../jobs/emailQueue";


const router  = Router();


router.post("/send", async(req, res)=>{
    const {to, subject, text} = req.body;
    await emailQueue.add("send-email", {to, subject, text}, {delay: 0});
    res.json({ success: true, message: "Email job queued" });
})

export default router;
