import { createShortUrl } from "../controller/short_url.controller.js";
import express from 'express';
const router = express.Router();

router.post("/",createShortUrl); 
    
export default router;