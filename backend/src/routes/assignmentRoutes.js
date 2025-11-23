
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware')
const controller = require('../controllers/assignmentController');

router.use(auth);

router.post('/:teamId/assign',controller.assign);
router.post('/:teamId/unassign',controller.unassign);
router.get('/:teamId',controller.listTeamEmployees)

module.exports = router

