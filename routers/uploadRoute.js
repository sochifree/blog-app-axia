const express = require('express');
const route = express.Router()


const moreField = upload.fields([
   {name: "previewPix", maxCount:1},
   {name: "video", maxCount:1},
])

const { singleFile,  arrayFile, multipleField, } = require('../controllers/uploadController')

const upload = require('../utils/multer')

route.post('/singlefile', upload.single("dp"), singleFile)
route.post('/arrayfile', upload.array("dp", 3), arrayFile)
route.post('/multiplefile', moreField, multipleField)


module.exports = route