import {Router} from "express";

import prisma from "../utils/prisma";
import emailQueue from "../jobs/emailQueue";

const router = Router();

router.post("/", async(req, res)=>{
    const { userId, name, leads, accessToken, refreshToken } = req.body;


    try {
        //create a new campaign;
        const campaign = await prisma.campaign.create({
            data: {
              name,
              userId,
              leads: {
                create: leads.map((lead: any) => ({
                  email: lead.email,
                  name: lead.name,
                })),
              },
            },
            include: { leads: true },
          });

          for (const lead of campaign.leads) {
            await emailQueue.add(
              "send-email",
              {
                to: lead.email,
                subject: `Hello ${lead.name || ""} from ${campaign.name}`,
                body: "This is your first outreach email 🚀",
                accessToken,
                refreshToken,
              },
              {
                delay: 1000, // schedule 1 sec apart
              }
            );
          }
      
          res.json({ success: true, campaign });


    } catch (error) {
        console.error(error);
    res.status(500).json({ success: false, error: "Failed to create campaign" });
    }

})

export default router;