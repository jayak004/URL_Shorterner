import mongoose from "mongoose";
// import shortid from 'shortid';

const shortUrlSchema = new mongoose.Schema({
    full_url:{
        type:String,
        required:true,
    },
    short:{
        type:String,
         required:true,
        index:true,
        unique:true,
       
    },
    clicks:{
        type:Number,
        required:true,
        default:0,
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
       
    }
    
})

const shortUrl = mongoose.model("shortUrl",shortUrlSchema);

export default shortUrl;