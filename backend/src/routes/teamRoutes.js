
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware')
const controller = require('../controllers/teamController');

router.use(auth);

router.get('/',controller.list);
router.get('/:id',controller.get);
router.post('/',controller.create);
router.put('/:id',controller.update);
router.delete('/:id',controller.remove);
router.post('/assign',controller.assignEmployee);

router.get('/:id/employees', controller.getTeamEmployees);

// ⭐ Unassign employee from team
router.delete('/:team_id/unassign/:employee_id', controller.unassignEmployee);

// ⭐ Get team along with employee count
router.get('/:id/count', controller.getTeamEmployeeCount);

module.exports = router;