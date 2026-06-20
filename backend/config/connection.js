const mongoose = require('mongoose');

function connection(){
     mongoose.connect(process.env.MONGOOSEURL).then(()=>{
    console.log('connection is estables')
})
}

module.exports = connection