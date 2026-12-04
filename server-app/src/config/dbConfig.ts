import mongoose from "mongoose";
//async function returns a promises  
const connectDb = async()=>{
try{
    const connect=await mongoose.connect(`${process.env.MONGO_URI}`);
    console.log("Database Connected ",connect.connection.host,connect.connection.name);
}catch(error){
    console.log(error);
    process.exit(1);
}
};

export default connectDb;