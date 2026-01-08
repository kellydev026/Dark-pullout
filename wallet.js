const router=require('express').Router();
const User=require('../models/User');
const jwt=require('jsonwebtoken');

function auth(req,res,next){
try{req.user=jwt.verify(req.headers.authorization,process.env.JWT_SECRET);next();}
catch{res.sendStatus(401)}
}

router.get('/',auth,async(req,res)=>{
const u=await User.findById(req.user.id);
res.json({balance:u.balance});
});

router.post('/deposit',auth,async(req,res)=>{
res.json({status:"pending"});
});

router.post('/withdraw',auth,async(req,res)=>{
res.json({status:"pending"});
});

module.exports=router;