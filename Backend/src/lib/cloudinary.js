// utils/cloudinary.js

import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv';

// Load environment variables from .env
dotenv.config();

// Configure cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Export cloudinary for use in controllers
export default cloudinary;








// import {v2 as cloudinary} from 'cloudinary';

// import {config} from config
// import dotenv from 'dotenv';


// config()

// cloudinary.config({

//     cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
//     api_key: process.env.CLOUDINARY_API_KEY,
//     api_secret: process.env.CLOUDINARY_API_SECRET,
// })

// export default cloudinary   //this will help to see images when we upload them to cloudinary
// // Now you can use cloudinary in your controllers or services to upload images