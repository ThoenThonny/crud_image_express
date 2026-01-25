import * as prdController from "../controllers/products.controller.js";
import express from 'express';
import multer from 'multer';

const router = express.Router();
const upload = multer();

router.post('/',upload.single('prd_image'),prdController.createProductController);

export default router;