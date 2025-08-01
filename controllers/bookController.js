const bookModel = require("../models/bookModel")
const userModel = require("../models/userModel")

const createBook = async (req, res)=>{
    const { authors, ...others} = req.body;
    const { id } = req.user;
    const allAuthors = [...authors, id]

    try {
        const newBook = new bookModel({authors: allAuthors, ...others})
        const savedBook = await newBook.save()

        for (const authorId of allAuthors){
            await userModel.findByIdAndUpdate(authorId,
                {$push: {books:savedBook.id}},
            {new: true}
            )
        }

        return res.send("Book created successfully")
        
    } catch (error) {
        console.log(error)
        res.send(error.message)
    }
}

const getBook = async (req, res)=>{
    const { bookId } = req.query
    try {
        const book = await bookModel.findById(bookId).populate('authors')

        return res.json(book)

    } catch (error) {
        console.log(error)
        res.send(error.message)
    }
}

module.exports = { createBook, getBook }