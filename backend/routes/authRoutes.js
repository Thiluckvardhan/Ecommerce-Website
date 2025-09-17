import express from 'express'
import { connecttodb } from '../lib/db.js';
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const router=express.Router()

router.post('/register',async(req, res)=>{
    const {username,email,password}=req.body;
    try{
        const db=await connecttodb();
        const [rows]=await db.query('SELECT * FROM users WHERE email=?',[email])
        if(rows.length>0){
            return res.status(409).json({message:"user already exists"})
        }

        const hashpassword= await bcrypt.hash(password,10)
    await db.query('INSERT INTO users (username, email, password) VALUES (?, ?, ?)', [username, email, hashpassword])
        res.status(201).json({message:"user created successfully"})
    }catch(err){
        console.error('Register route error:', err);
        res.status(500).json({ error: 'Internal server error', details: err.message });
    }
})

router.post('/login',async(req, res)=>{
    const {email,password}=req.body;
    try{
        const db=await connecttodb();
        const [rows]=await db.query('SELECT * FROM users WHERE email=?',[email])
        if(rows.length==0){
            return res.status(404).json({message:"user not exists"})
        }

       const isMatch=await bcrypt.compare(password,rows[0].password)
             if(!isMatch){
                 return res.status(401).json({message:"Wrong Password"});
             }
             const token = jwt.sign({ id: rows[0].id }, process.env.JWT_KEY, { expiresIn: '3h' });
             res.status(201).json({ token:token })
    }catch(err){
        console.error('Login route error:', err);
        res.status(500).json({ error: 'Internal server error', details: err.message });
    }
})

const verifyToken=async(req,res,next)=>{
    try{
        const token=req.headers['Authorization'].split(' ')[1]
        if(!token){
            return res.status(403).json({message:"No Token Provided"})
        }
        const decoded= jwt.verify(token,process.env.JWT_KEY)
        req.userId=decoded.id;
        next()
    }catch{
        return res.catch(500).json({messgae:"server error"})
    }
}
router.get('/home',verifyToken,async(req,res)=>{
    try{
        const db=await connecttodb();
        const [rows]=await db.query('SELECT * FROM users WHERE id=?',[req.userId])
        if(rows.length==0){
            return res.status(404).json({message:"user not exists"})
        }
        return res.status(201).json({user:rows[0]})
    }catch(err){
        return res.status(500).json({message: "server error"})
    }
})
export default router;