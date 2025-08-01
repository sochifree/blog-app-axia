const express = require("express");
const { createBook, getBook } = require("../controllers/bookController");

const auth = require("../middlewares/auth")

const route = express.Router();

route.post('/create-book', auth, createBook)
route.get('/get-book', getBook)

module.exports = route