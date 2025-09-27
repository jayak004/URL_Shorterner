import shortUrl from "../models/short_url.model.js";
import urlSchema from "../models/short_url.model.js";
import { ConflictError } from "../utils/errorHandler.js";

export const saveShortUrl = async(shortUrl,longUrl,userId) => {
    try{
    const newUrl = new urlSchema({
        full_url:longUrl,
        short:shortUrl
    })
    if(userId){
        newUrl.user_id = userId
    }
        await newUrl.save();
     }catch(err){
       throw new ConflictError(err)
     }
}

export const getShortUrl = async (shortUrl) => {
    return await urlSchema.findOneAndUpdate({short:shortUrl},{$inc:{clicks:1}})
}