

const {getDB} = require('../config/db');
const writeLog = require('../utils/logger');

exports.assign = async (req,res) => {
    try{
        const db = getDB();
        const orgId = req.user.organisation_id;
        const userId = req.user.id;
        const teamId = req.params.teamId;
        const {employeeId} = req.body;

        const [empRows] = await db.query('SELECT * FROM employees WHERE id= ? AND organisation_id = ?',[employeeId,orgId]);
        if(!empRows[0]) return res.status(404).json({message:'Employee not found in your org'});

        const [teamRows] = await db.query('SELECT * FROM teams WHERE id = ? AND organisation_id = ?',[teamId,orgId]);
        if(!teamRows[0]) return res.status(404).json({message:'Team not found in your org'});

        const [exists] = await db.query('SELECT * FROM employee_teams WHERE employee_id = ? AND team_id = ?',[employeeId,teamId]);
        if(exists[0]) return res.status(400).json({message:'Employee already assigned to this team'});

        await db.query('INSERT INTO employee_teams (employee_id,team_id) VALUES (?,?)',[employeeId,teamId]);

        await writeLog({organisation_id:orgId,user_id:userId,action:'assigned_employee_to_team',meta:{employeeId,teamId}});

        res.json({message:'Assigned'});

    }catch(err){
        console.error(err);
        res.status(500).json({message:'Failed to assign employee'});
    }
};

exports.unassign = async (req,res) => {
    try{
        const db = getDB();
        const orgId = req.user.organisation_id;
        const userId = req.user.id;
        const teamId = req.params.teamId;
        const {employeeId} = req.body;


        await db.query('DELETE et FROM employee_teams et JOIN employees e ON et.employee_id = e.id JOIN teams t ON et.team_id = t.id WHERE et.employee_id = ? AND et.team_id = ? AND e.organisation_id = ? AND t.organisation_id = ?',[employeeId,teamId,orgId,orgId]);

        await writeLog({organisation_id:orgId,user_id:userId,action:'unassigned_employee_from_team',meta:{employeeId,teamId}});
        res.json({message:'Unassigned'})
    }catch(err){
        console.error(err);
        res.status(500).json({message:'Failed to unassign employee'});
    }
};

exports.listTeamEmployees = async (req, res) => {
  try {
    const db = getDB();
    const { teamId } = req.params;

    const [rows] = await db.query(
      `SELECT e.id, e.first_name, e.last_name
       FROM employees e
       JOIN employee_teams et ON et.employee_id = e.id
       WHERE et.team_id = ?`,
      [teamId]
    );

    res.json(rows);  // <-- VERY IMPORTANT
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Failed to fetch team members" });
  }
};