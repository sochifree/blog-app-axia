const express = require ('express');
const cookieParser = require('cookie-parser')
const mongoose = require ('mongoose');
require ('dotenv').config()

const userRoute = require('./routers/userRoute')
const postRoute = require('./routers/postRoute')
const kycRoute = require('./routers/kycRoute')
const bookRoute = require('./routers/bookRoute')

const app = express()

const PORT = process.env.PORT
const mongoURI = process.env.MONGODB_URI

mongoose.connect(mongoURI)
    .then(()=> console.log('DB connected'))
    .catch((error)=> console.log(error))

app.use(express.json());
app.use(cookieParser());

app.use(express.text({type:[ 
    "text/plain",
    "application/javascript",
    "text/html",
    "application/xml"
]
    }
))

app.get('/', (req, res)=>{
    console.log('App is Running')
    res.status(200)
})

app.use('/user', userRoute)
app.use('/post', postRoute)
app.use('/kyc', kycRoute)
app.use('/book', bookRoute)

app.listen(PORT, ()=>{
    console.log(`speak Lord! your servant  on port: ${PORT} is listening`)
})