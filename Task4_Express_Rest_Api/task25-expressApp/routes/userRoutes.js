const express=require('express');
const router=express.Router();
const {getUsers,addUser}=require('../controllers/userController');
const {validateUser}=require('../middleware/validate');
const auth=require('../middleware/auth');
router.get('/',getUsers);
router.post('/',auth, validateUser,addUser);
module.exports=router;