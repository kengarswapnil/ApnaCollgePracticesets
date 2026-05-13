const express = require('express')
const {add,getStudent} = require('../controllers/UserController')

const router = express.Router();


router.post('/add',add);
router.get('/',getStudent);
module.exports = router;