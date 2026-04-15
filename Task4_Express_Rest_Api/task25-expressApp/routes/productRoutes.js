const express=require('express');
const router=express.Router();
const {getProducts,addProduct}=require('../controllers/productController');
const {validateProduct}=require('../middleware/validate');
const auth=require('../middleware/auth');
router.get('/',getProducts);
router.post('/',auth,validateProduct,addProduct);
module.exports=router;