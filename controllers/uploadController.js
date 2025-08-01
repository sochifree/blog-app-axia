const cloudinary = require('../utils/cloudinary').v2
const fs = require('fs/promises')

//sing file upload
const singleFile = async(req, res)=>{
   try {
    const response = await cloudinary.uploader.upload(req.file.path, {
      folder: "video",
      resource_type: "video"
   })
   console.log(response)
   await fs.unlink(req.file.path)
   return res.send("singlefile successful")

   } catch (error) {
     res.status(500).json({ error: error.message });
  }
}

//array file upload
const arrayFile = async (req, res) => {
  try {
    for (const file of req.files) {
      const uploaded = await cloudinary.uploader.upload(file.path);
      urls.push(uploaded.secure_url); 

    res.send('Files uploaded successfully')
  } 
}catch (error) {
    res.status(500).json({ error: error.message });
  }
}


//multiple fields upload
const multipleField = async (req, res) => {
  try {
    for (const fieldName in req.files) {result [fieldName ] = [];

      for (const file of req.files[fieldName]) {
        const uploaded = await cloudinary.uploader.upload(file.path);
        result[fieldName].push(uploaded.secure_url);
      }
    }

    res.send("multiple successfully uploaded");
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



module.exports = {
    singleFile,
    arrayFile,
    multipleField
}