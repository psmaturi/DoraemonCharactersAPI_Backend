const mongoose = require("mongoose")

const connectDb = async()=>{
    try{
        await mongoose.connect(
      "mongodb+srv://pardhasaradhi20053730_db_user:d2f5RnQldOGNkfsZ@cluster0.0f6wghs.mongodb.net/mydb?retryWrites=true&w=majority"
    );
       console.log("db connected")
    }catch(err){
       console.log(err)
    }
}

module.exports = connectDb;
