const mongoose = require('mongoose');

const kycSchema = new mongoose.Schema({
    displayPix: { type: String, required: true },
    docType: { type: String, required: true },
    frontPix: { type: String, required: true },
    coverPix: { type: String, required: true },
    creator: { type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', unique: true, required: true
     }
},
 { timestamps: true}
);

module.exports = mongoose.model ('Kyc', kycSchema);