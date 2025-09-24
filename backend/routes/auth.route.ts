import {Router} from "express";
import { getAuthUrl, oauth2Client } from "../utils/googleAuth";


const router = Router();

router.get("/google", (req, res)=>{
    res.redirect(getAuthUrl())
})

router.get("/google/callback", async(req, res)=>{
    const code = req.query.code as string;
    const error = req.query.error as string;
    
    if (error) {
        // Redirect to frontend with error
        res.redirect(`http://localhost:5173/auth/callback?error=${encodeURIComponent(error)}`);
        return;
    }
    
    if (!code) {
        // Redirect to frontend with error
        res.redirect('http://localhost:5173/auth/callback?error=no_code');
        return;
    }
    
    // Redirect to frontend with the authorization code
    res.redirect(`http://localhost:5173/auth/callback?code=${encodeURIComponent(code)}`);
})

router.post("/google/exchange", async(req, res)=>{
    try {
        const { code } = req.body;
        
        if (!code) {
            return res.status(400).json({ error: 'Authorization code is required' });
        }
        
        const { tokens } = await oauth2Client.getToken(code);
        res.json(tokens);
    } catch (error) {
        console.error('Token exchange failed:', error);
        res.status(500).json({ error: 'Failed to exchange authorization code for tokens' });
    }
})

export default router;
