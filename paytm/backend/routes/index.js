const express =require("express")
const userRouter=require("./users")
const accountRouter=require("./account");
const app=express();
const PORT=3000;

const router=express.Router();

router.use("/user",userRouter);
router.use("/account",accountRouter);



module.exports=router;
