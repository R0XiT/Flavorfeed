
require('dotenv').config();
const app=require('./src/app');
const connectDB=require('./src/db/db');
// Start BullMQ queue processors
require('./src/queues/processors');

// Connect to database
connectDB();

app.listen(3000,()=>{
    console.log("Server running on port 3000");
})