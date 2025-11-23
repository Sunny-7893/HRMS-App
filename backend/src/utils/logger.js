
const {getDB} = require('../config/db')

async function writeLog({organisation_id = null,user_id = null,action = '',meta = {} }){
    try{
        const db = getDB()
        await db.query('INSERT INTO logs (organisation_id,user_id,action,meta) VALUES (?,?,?,?)', [organisation_id,user_id,action,JSON.stringify(meta)]);

        console.log(`[LOG] action = ${action} org = ${organisation_id} user = ${user_id}`,meta);
    }catch(err){
        console.error('Failed to write log',err)
    }
}
    

module.exports = writeLog;