const express = require('express')
const app = express()
const dotenv = require('dotenv')
dotenv.config()
const messageRouter = require('./routes/message.routes')
const connectdb = require('../src/utils/db')
const authRoute = require('./routes/auth.routes')
const cookieParser = require('cookie-parser')
const PORT = 8080;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

app.use('/auth', authRoute);
app.use('/messages', messageRouter);

app.listen(PORT, () => {
  connectdb()
  console.log(`server is listening on http://localhost:${PORT}`);
})