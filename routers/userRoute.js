const express = require('express');
const { 
    signUp,
    login, 
    getUser, 
    deleteUser, 
    updateUser
    
    } = require('../controllers/userController')

const route = express.Router()

route.post('/create-user', signUp);
route.post('/login-user', login);
route.get('/:userId', getUser);
route.delete('/delete-user', deleteUser);
route.put('/update-user', updateUser);

module.exports = route
