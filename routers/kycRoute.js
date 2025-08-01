const express = require('express');
const { createKyc, getOnekyc } = require('../controllers/kycController')
const auth = require('../middlewares/auth');

const route = express.Router()

route.post('/user-kyc', auth, createKyc);
// route.post('/user-kyc', createKyc);
route.get('/getOne-kyc', auth, getOnekyc);


module.exports = route