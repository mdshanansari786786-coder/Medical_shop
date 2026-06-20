const express = require('express');
const morgan = require('morgan');
const dotenv = require('dotenv');
const bodyParser = require('body-parser');
const crypto = require("crypto");
dotenv.config();
const path = require('path');
const fs = require('fs');
const homerouter = require('./routes/index')
const userrouter = require('./routes/userroute')
const adminrouter = require('./routes/adminroute')
const dbconnection = require('./config/connection');
dbconnection();
const cookieParser = require('cookie-parser')
const Order = require("./models/order");

const app = express()
app.use(express.urlencoded({ extended: true })); // needed for HTML form
app.use(express.json()); // needed for JSON requests

var port = 3030;

// Serve frontend static files
app.use(express.static(path.join(__dirname, '../frontend')));

// Serve backend JSON
app.use('/backend', express.static(__dirname));

app.use(morgan('dev'))

// Register EJS for HTML rendering
app.engine('html', require('ejs').renderFile);
app.set('view engine', 'html');
app.use(cookieParser());
app.set('views', path.join(__dirname, '../frontend'));

// Use body-parser middleware
app.use(bodyParser.json());

app.use('/', homerouter)
app.use('/user', userrouter)
app.use('/admin', adminrouter)






app.get('/home', (req, res) => {
  res.sendFile(path.resolve(__dirname, '../frontend/home.html'));
});






app.listen(port, (req, res) => {
    console.log("server is running at port number 3030")
})