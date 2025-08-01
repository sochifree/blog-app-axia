const mongoose = require('mongoose');
const postModel = require('./postModel');
const kycModel = require('./kycModel');

const userSchema = new mongoose.Schema({
    userId:{ type: mongoose.Schema.Types.ObjectId},
    name: { type: String, required: true},
    email: { type: String, required: true, unique: true},
    password: { type: String, required: true}, 
    gender:{ type: String, required: true},
    hobbies:[{ type: String, required: true }],
    age:{ type: Number, required: true },
    kyc: {type: mongoose.Schema.Types.ObjectId, ref: 'Kyc'},
    posts: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Post' }],
    books: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Book' }],
},
{ timestamps: true}
);

module.exports = mongoose.model('User', userSchema);