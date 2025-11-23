
const {getDB} = require('../config/db');

exports.list = async (req,res) => {
    try{
        const db = getDB()
        const orgId = req.user.organisation_id;
        const [rows] = await db.query('SELECT * FROM logs WHERE organisation_id = ? ORDER BY timestamp DESC LIMIT 500',[orgId]);
        res.json(rows);

    }catch(err){
        console.error(err);
        res.status(500).json({message:'Failed to fetch logs'})
    }
};