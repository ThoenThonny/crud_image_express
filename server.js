import express from 'express';
import dotenv from 'dotenv'
import conn from './src/configs/db.js';
import cloudinary from './src/configs/cloudinary.js';
import router from './src/router/products.router.js';
dotenv.config();

const app = express();
const PORT = process.env.PORT;


conn.connect()
.then(()=>{
    console.log("Database connected successfully");
})
.catch((err)=>{
    console.log("Database connection failed", err);
})

// function checkCloudinary()

async function checkCloudinary(){
    try{
        const connection = await cloudinary.api.ping();
        console.log("Cloudinary connected successfully", connection);
    }catch(err){
        console.log("Cloudinary con-nection failed", err);
    }
}checkCloudinary();

app.use(express.json());

app.use('/products',router);

app.listen(PORT,()=>{
    console.log(`Server is running on port http://localhost:${PORT}`);
})