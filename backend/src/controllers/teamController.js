

const {getDB} = require('../config/db');
const writeLog = require('../utils/logger');

exports.list = async (req,res) => {
    try{
        const db = getDB()
        const orgId = req.user.organisation_id;
        const [rows] = await db.query('SELECT * FROM teams WHERE organisation_id = ?',[orgId]);
        res.json(rows);

    }catch(err){
        console.error(err);
        res.status(500).json({message:'Failed to fetch teams'})
    }
};

exports.get = async (req,res) => {
    try{
        const db = getDB()
        const orgId = req.user.organisation_id;
        const  id = req.params.id;
        const [rows] = await db.query('SELECT * FROM teams WHERE id = ? AND organisation_id = ?',[id,orgId]);
        if(!rows[0]) return res.status(404).json({message:'Team not found'});
        res.json(rows[0]);
    }catch(err){
        console.error(err);
        res.status(500).json({message : 'Failed to fetch team'});
    }
};

exports.create = async (req,res) => {
    try{

        const db = getDB();
        const orgId = req.user.organisation_id;
        const userId = req.user.id;
        const {name,description} = req.body;
        const [result] = await db.query('INSERT INTO teams (organisation_id,name,description) VALUES (?,?,?)', [orgId,name,description  || null]);

        await writeLog({organisation_id:orgId,user_id:userId,action:'team_created',meta:{teamId:result.insertId}});
        res.status(201).json({id:result.insertId});
    }catch(err){
        console.error(err);
        res.status(500).json({message : 'Failed to create team'})
    }
    
};

exports.update = async (req,res) => {
    try{
        const db = getDB()
        const orgId = req.user.organisation_id;
        const userId = req.user.id;
        const  id = req.params.id;
        const {name,description} = req.body;

        const [rows] = await db.query('SELECT * FROM teams WHERE id = ? AND organisation_id = ?',[id,orgId]);
        if(!rows[0]) return req.status(404).json({message : 'Team not found'});

        await db.query('UPDATE teams SET name=?,description=? WHERE id=? AND organisation_id=?',[name || rows[0].name,description || rows[0].description,id,orgId]);
        await writeLog({
            organisation_id:orgId,user_id:userId,action:'team_updated',meta:{teamId:id,before:rows[0],after:{name,description}}
        });
        res.json({message: 'Updated'})
    }catch(err){
        console.error(err);
        res.status(500).json({message:'Failed to update team'});
    }
};


exports.remove = async (req,res) => {
    try{
        const db = getDB()
        const orgId = req.user.organisation_id;
        const userId = req.user.id;
        const  id = req.params.id;

        const [rows] = await db.query('SELECT * FROM teams WHERE id = ? AND organisation_id = ?',[id,orgId]);
        if(!rows[0]) return res.status(404).json({message : 'Team not found'});

        await db.query('DELETE  FROM teams WHERE id = ? AND organisation_id = ?',[id,orgId]);

        await writeLog({organisation_id:orgId,user_id:userId,action:'team_deleted',meta:{teamId:id}});
        res.json({message:'Deleted'})
    }catch(err){
        console.error(err);
        res.status(500).json({message: 'Failed to delete team'});
    }
};

exports.assignEmployee = async (req, res) => {
  try {
    const { employee_id, team_id } = req.body;

    if (!employee_id || !team_id) {
      return res.status(400).json({ message: "employee_id and team_id required" });
    }

    const db = getDB();

    await db.query(
      "INSERT INTO employee_teams (employee_id, team_id) VALUES (?, ?)",
      [employee_id, team_id]
    );

    res.json({ message: "Assigned successfully" });

  } catch (error) {
    console.log(error);
    res.status(400).json({ message: "Assignment failed", error });
  }
};
exports.getTeamEmployees = async (req, res) => {
  try {
    const team_id = req.params.id;
    const db = getDB();

    const [rows] = await db.query(
      `SELECT e.id, e.first_name, e.last_name, e.email 
       FROM employee_teams et
       JOIN employees e ON et.employee_id = e.id
       WHERE et.team_id = ?`,
      [team_id]
    );

    res.json(rows);
  } catch (error) {
    console.log(error);
    res.status(400).json({ message: "Failed to fetch team employees" });
  }
};
exports.unassignEmployee = async (req, res) => {
  try {
    const { team_id, employee_id } = req.params;

    const db = getDB();

    await db.query(
      "DELETE FROM employee_teams WHERE team_id = ? AND employee_id = ?",
      [team_id, employee_id]
    );

    res.json({ message: "Employee removed from team" });

  } catch (error) {
    console.log(error);
    res.status(400).json({ message: "Failed to unassign employee" });
  }
};
exports.getTeamEmployeeCount = async (req, res) => {
  try {
    const team_id = req.params.id;
    const db = getDB();

    const [result] = await db.query(
      `SELECT 
          t.id,
          t.name,
          t.description,
          COUNT(et.employee_id) AS employee_count
       FROM teams t
       LEFT JOIN employee_teams et ON t.id = et.team_id
       WHERE t.id = ?
       GROUP BY t.id`,
      [team_id]
    );

    res.json(result[0] || {});
  } catch (error) {
    console.log(error);
    res.status(400).json({ message: "Failed to fetch team count" });
  }
};