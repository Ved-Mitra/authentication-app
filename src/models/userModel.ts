import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username : {
        type: String,
        required : [true, "Please provide a usrname"],
        unique: true,
    },
    email : {
        type : String,
        required: [true, "Please provide a email"],
        unique: true,
    },
    password: {
        types :String,
        required : [true, "Please provide a password"],
    },
    isVerified: {
        type: Boolean,
        default: false,
    },
    isAdmin: {
        type: Boolean,
        default: false,
    },

    forgotPaswordToken: String,
    forgotPasswordTokenExpiry: Date,
    verifyToken: String,
    verifyTokenExpiry: Date,
})

const User = mongoose.models.users || mongoose.model("users",userSchema);

export default User;