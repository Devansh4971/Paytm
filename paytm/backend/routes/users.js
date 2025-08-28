const zod = require("zod");
const {User}= require("../db");
const jwt=require("jsonwebtoken");
const {JWT_SECRET}=require("../config");
const router = require(".");
const { authMiddleware } = require("../middleware");
const { mongo, default: mongoose } = require("mongoose");

const signUpBody=zod.object({
    username:zod.String().email(),
    firstName:zod.string(),
    lastNamwe:zod.string(),
    password:zod.string()

})
router.post("/signup",async(req,res)=>{
    const {sucess}=signUpBody.safeParse(req.body)
    if(!sucess){
        return res.status(411).json({
            message:"Email already registered / Invalid credentials"
        })
    }
    const existingUser=await User.findOne({
        username:req.body.username

    })
    if(existingUser){
        return res.status(411).json({
            message:"Email already registered / Invalid credentials"
        })
    }
    const user = await User.create({
        username:req.body.username,
        password:req.body.password,
        firstName:req.body.firstName,
        lastName:req.body.lastNamwe


    })
    const userId=user._id;
    await Account.create({
        userId,
        balance:1+Math.random()*1000
    })
    const token=jwt.sign({
        userId
    },JWT_SECRET)
    res.json({
        message:"User registered succesfully",
        token:token
    })
})

const signinBody=zod.object({
    username:zod.string().email(),
    password:zod.string()

})
router.post("/signin",async(req,res)=>{
    const {sucess}=signinBody.safeParse(req.body);
    if(!sucess){
        return res.status(411).json({
            message:"Invalid credentials"
        })
    }
    const user=await User.findOne({
        username:req.body.username,
        password:req.body.password
    })
    if(user){
        const token=jwt.sign({
            userId:user._id
        },JWT_SECRET);
        res.json({
            token:token
        })
        return;
    }
    res.status(411).json({
        message:"Error while logging in"
    })
})

const updateBody=zod.object({
    password:zod.string.optional(),
    firstName:zod.string.optional(),
    lastName:zod.string.optional()
})
router.put("/",authMiddleware,async(req,res)=>{
    const {sucess}=updateBody.safeParse(req,body);
    if(!sucess){
        res.status(411).json({
            message:"Error while updating credentials"
        })
    }
    await User.updateOne({_id:req.userId},req.body);
    res.json({
        message:"Updated Successfully"
    })
})


module.exports=router;