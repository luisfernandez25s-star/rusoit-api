import { v2 as cloudinary } from 'cloudinary';

// Sin valores por defecto: las credenciales viven SOLO en variables de entorno.
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export default cloudinary;
