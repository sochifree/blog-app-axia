const express = require('express');
const { createPost, getSinglePost, deletePost, getUsersPosts, updatePost } = require('../controllers/postController');

const authMiddleware = require('../middlewares/auth')


const route = express.Router()

// const upload = require('../utils/multer')

// const postUploads = upload.fields([
//    {name: "previewPix", maxCount:1},
//    {name: "detailPix", maxCount:1},
// ])


route.post('/create-post', createPost);
// route.post('/create-post', authMiddleware, postUploads, createPost);
route.get('/:id', getSinglePost);
route.delete('/delete-post', authMiddleware, deletePost);
route.get('/users-post',authMiddleware, getUsersPosts);
route.put('/update-post',authMiddleware, updatePost);

module.exports = route
