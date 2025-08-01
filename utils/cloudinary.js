const cloudinary = require('cloudinary').v2
const { cloudinary_NAME, cloudinary_API_KEY, cloudinary_API_SECRET } = process.env

cloudinary.config({ 
  cloud_name: cloudinary_NAME, 
  api_key: cloudinary_API_KEY, 
  api_secret: cloudinary_API_SECRET
});

module.exports = cloudinary