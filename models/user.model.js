import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name:{
            type:String,
            required:[true,"user name is required"],
            trim:true,
            minLength:2,
            maxLength:50,
        },
        email:{
            type:String,
            required:[true,"user Email is required"],
            unique:true,
            lowercase:true,
            trim:true,
            match: [
                /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
                "Please enter a valid email address"
            ]                
        },
        password:{
            type:String,
            required:[true,"user password is required"],
            minLength:6,
        },
    },{timestamps:true}
);

const User = mongoose.model("User", userSchema);

export default User;    