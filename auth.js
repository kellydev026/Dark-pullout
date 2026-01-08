const router=require('express').Router();
const User=require('../models/User');
const jwt=require('jsonwebtoken');
const bcrypt=require('bcryptjs');

router.post('/register',async(req,res)=>{
const h=await bcrypt.hash(req.body.password,10);
await User.create({email:req.body.email,password:h});
res.sendStatus(201);
});

router.post('/login',async(req,res)=>{
const u=await User.findOne({email:req.body.email});
if(!u||!await bcrypt.compare(req.body.password,u.password)) return res.sendStatus(401);
const t=jwt.sign({id:u._id},process.env.JWT_SECRET);
res.json({token:t});
});
module.exports=router;