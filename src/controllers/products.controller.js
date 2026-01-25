import * as prdModel from "../models/products.models.js";
import cloudinary from "../configs/cloudinary.js";

export const createProductController = async (req, res) => {
  try {
    let prdImageUrl = null;
    let prdImagePublicId = null;
    if (req.file) {
      const up = await new Promise((resolve, rejects) => {
       cloudinary.uploader.upload_stream(
        {folder:"imgprd"},
        (error, result) => {
            if (error) rejects(error);
            else resolve(result);
        }
       ).end(req.file.buffer);
        
      });
      
    //https://res.cloudinary.com/demo/image/upload/v1312461204/sample.jpg
      prdImageUrl = up.secure_url;
      prdImagePublicId = up.public_id;
    }
    const result = await prdModel.creatprd([
        req.body.prd_name,
        req.body.prd_qty,
        req.body.prd_price,
        prdImageUrl,
        prdImagePublicId
    ])
    res.status(201).json({
        messages:"Product created successfully",
        data:result.rows[0]
    })
  } catch (err) {
    res.status(500).json({
        messages:"Internal server error",
        error:err.message
    })
  }
};
