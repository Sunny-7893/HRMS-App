

const {getDB} = require('../config/db');
const {hashPassword,comparePassword} = require('../utils/hash')

const {generateToken} = require('../utils/jwt');
const writeLog = require('../utils/logger');


exports.register = async (req,res) => {
    const {orgName,adminName,email,password} = req.body;
    if(!orgName || !adminName || !email || !password)
        return res.status(400).json({message : 'Missing Fields'});

    try{
        const db = getDB()
        const [orgResult] = await db.query('INSERT INTO organisations (name) VALUES (?)',[orgName]);
        const orgId = orgResult.insertId;

        const password_hash = await hashPassword(password);
        const [userResult] = await db.query('INSERT INTO users (organisation_id,name,email,password_hash) VALUES (?,?,?,?)',[orgId,adminName || null,email,password_hash]);
        const userId = userResult.insertId;

        const token = generateToken({id: userId,organisation_id: orgId});

        await writeLog({organisation_id: orgId,user_id: userId,action: 'Organisation_created',meta: {orgName}});

        return res.json({token,message:'Organisation & admin created'})
    }catch(err){
        if(err.code === 'ER_DUP_ENTRY'){
            return res.status(400).json({message:'Email already registered'})
        }
        console.log(err);
        return res.status(500).json({message:'Registration failed'});
    }
};

exports.login = async (req,res) => {
    const {email,password} = req.body;
    try{
        const db = getDB()
        const [rows] = await db.query('SELECT * FROM users WHERE email = ?',[email]);
        const user = rows[0];
        if(!user) return res.status(404).json({message:'User not found'});

        const ok = await comparePassword(password,user.password_hash);
        if(!ok) return res.status(400).json({message:'Invalid Credentials'});
        const token = generateToken({id:user.id,organisation_id:user.organisation_id});

        await writeLog({organisation_id:user.organisation_id,user_id:user.id,action:'login Successful'});
        return res.json({token});
    }catch(err){
        console.log(err);
        return res.status(500).json({message:'Login failed'});
    }
};