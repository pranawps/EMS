const express = require('express');
const {
  getCurrentPayroll,
  generateSalaryHistory,
  getSalaryHistory,
} = require('../controllers/salaryController');
const { authorizeRole } = require('../middleware/auth');

const router = express.Router();

router.use(authorizeRole('Boss'));

router.get('/current', getCurrentPayroll);
router.post('/generate', generateSalaryHistory);
router.get('/history', getSalaryHistory);

module.exports = router;
