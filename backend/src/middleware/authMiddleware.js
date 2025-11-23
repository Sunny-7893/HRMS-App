
const {verifyToken} = require('../utils/jwt');

function authMiddleware(req,res,next) {
    const header = req.headers.authorization || '';
    
    const parts = header.split(' ');
    const token = parts.length === 2 ? parts[1] : null;
    if(!token) {
        return res.status(401).json({message : 'No token provided'});
    }
    try{
        const payload = verifyToken(token);
        req.user = {
            id : payload.id || payload.userId  || payload.userId,
            organisation_id : payload.organisation_id || payload.orgId || payload.orgId
        };
        next();
    }catch(err){
        return res.status(401).json({message : 'Invalid token'});
    }
}

module.exports = authMiddleware;