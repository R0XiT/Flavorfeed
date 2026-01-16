const mongoose=require('mongoose');

function connectDB(){
    const DB_URL=process.env.ATLAS_URL;
    mongoose.connect(DB_URL)
    .then(()=>{
        console.log("DB connected");
    })
    .catch((err)=>{
        console.log("DB error:", err);
    })
}

module.exports=connectDB;