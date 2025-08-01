const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    title: { type: String, required: true },
    desc: { type: String, required: true},
    detailPix: { type: String, required: true},
    previewPix: { type: String, required: true},
    creator: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true}
},
    { timestamps: true } 
)

module.exports = mongoose.model("Post", postSchema)