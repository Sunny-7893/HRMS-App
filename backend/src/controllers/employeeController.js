
const {getDB} = require('../config/db');
const writeLog = require('../utils/logger');

exports.list = async (req,res) => {
    try{
        const db = getDB()
        const orgId = req.user.organisation_id;
        const [rows] = await db.query('SELECT * FROM employees WHERE organisation_id = ?',[orgId]);
        res.json(rows);

    }catch(err){
        console.error(err);
        res.status(500).json({message:'Failed to fetch employees'})
    }
};

exports.get = async (req,res) => {
    try{
        const db = getDB()
        const orgId = req.user.organisation_id;
        const  id = req.params.id;
        const [rows] = await db.query('SELECT * FROM employees WHERE id = ? AND organisation_id = ?',[id,orgId]);
        if(!rows[0]) return res.status(404).json({message:'Employee not found'});
        res.json(rows[0]);
    }catch(err){
        console.error(err);
        res.status(500).json({message : 'Failed to fetch employees'});
    }
};

exports.create = async (req,res) => {
    try{

        const db = getDB();
        const orgId = req.user.organisation_id;
        const userId = req.user.id;
        const {first_name,last_name,email,phone} = req.body;
        const [result] = await db.query('INSERT INTO employees (organisation_id,first_name,last_name,email,phone) VALUES (?,?,?,?,?)', [orgId,first_name || null,last_name || null,email || null,phone || null]);

        await writeLog({organisation_id:orgId,user_id:userId,action:'employee_created',meta:{employeeId:result.insertId}});
        res.status(201).json({id:result.insertId});
    }catch(err){
        console.error(err);
        res.status(500).json({message : 'Failed to create employee'})
    }
    
};

exports.update = async (req,res) => {
    try{
        const db = getDB()
        const orgId = req.user.organisation_id;
        const userId = req.user.id;
        const  id = req.params.id;
        const {first_name,last_name,email,phone} = req.body;

        const [beforeRows] = await db.query('SELECT * FROM employees WHERE id = ? AND organisation_id = ?',[id,orgId]);
        if(!beforeRows[0]) return res.status(404).json({message : 'Employee not found'});

        await db.query('UPDATE employees SET first_name=?,last_name=?,email=?,phone=? WHERE id=? AND organisation_id=?',[first_name || beforeRows[0].first_name,last_name || beforeRows[0].last_name,email || beforeRows[0].email,phone || beforeRows[0].phone,id,orgId]);
        await writeLog({
            organisation_id:orgId,user_id:userId,action:'employee_updated',meta:{employeeId:id,before:beforeRows[0],after:{first_name:first_name || beforeRows[0].first_name,last_name:last_name || beforeRows[0].last_name,email:email || beforeRows[0].email,phone:phone || beforeRows[0].phone}}
        });
        res.json({message: 'Updated'})
    }catch(err){
        console.error(err);
        res.status(500).json({message:'Failed to update employee'});
    }
};


exports.remove = async (req,res) => {
    try{
        const db = getDB()
        const orgId = req.user.organisation_id;
        const userId = req.user.id;
        const  id = req.params.id;

        const [rows] = await db.query('SELECT * FROM employees WHERE id = ? AND organisation_id = ?',[id,orgId]);
        if(!rows[0]) return res.status(404).json({message : 'Employee not found'});

        await db.query('DELETE  FROM employees WHERE id = ? AND organisation_id = ?',[id,orgId]);

        await writeLog({organisation_id:orgId,user_id:userId,action:'employee_deleted',meta:{employeeId:id}});
        res.json({message:'Deleted'})
    }catch(err){
        console.error(err);
        res.status(500).json({message: 'Failed to delete employee'});
    }
};

