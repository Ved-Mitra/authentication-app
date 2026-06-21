import {connect} from "@/dbConfig/dbConfig";
import User from "@/models/userModel";
import user from "@/models/userModel";
import bcrypt from "bcryptjs";
import bcryptjs from "bcryptjs";
import { NextRequest,NextResponse } from "next/server";

connect();

export async function POST(request:NextRequest) {
    try {
        const reqBody = await request.json()
        const {username,email,password} = reqBody
        console.log(reqBody); //REMOVE in PRODUCTION

        //check if user already exists
        const user = await User.findOne({email})
        if(user) {
            return NextResponse.json({error: "User alrady exists"}, {status: 400});
        }

        //hash password
        const salt = await bcryptjs.genSalt(10)
        const hashedPassword = await bcryptjs.hash(password,salt)

        //create new user
        const newUser = new User({
            username,
            email,
            password: hashedPassword
        })
        
        const savedUser = await newUser.save()
        console.log(savedUser); //REMOVE in PRODUCTION

        return NextResponse.json({message: "User created successfully", success: true, savedUser})
    } catch(error:any) {
        return NextResponse.json({error:error.message},{status:500})
    }
}