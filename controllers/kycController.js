const kycModel = require('../models/kycModel');
const kyc = require('../models/kycModel');
const userModel = require('../models/userModel');

const createKyc = async(req, res)=>{
    const payload = req.body;
    const { userId } = req.user;

    try {
        const checkKyc = await kyc.findOne({ user: userId});

        if(checkKyc){
            return res.send('KYC already existing')};

            const newKyc = new kyc({
                user: userId,
                ...payload
            });
            const savedKyc = await newKyc.save()

            await userModel.findByIdAndUpdate(userId, { kyc: savedKyc._id}, {new: true} );

            return res.send('KYC added successfully')
        }catch (error) {
        return res.send(error.message)
    }
}

const getOnekyc =async (req, res)=>{
    const { kycId } = req.query
    try {
        const kyc = await kycModel.findById(kycId).populate("user")
        return res.json(kyc)
    } catch (error) {
        return res.send(error.message)
    }
}


module.exports = { createKyc, getOnekyc }