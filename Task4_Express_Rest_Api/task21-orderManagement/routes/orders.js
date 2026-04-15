const express=require('express');
const router=express.Router();
let orders=[
    {id:5001,product:"Laptop",quantity:1},
    {id:5002,product:"Phone",quantity:2}
];
const validateOrder=(order)=>{
    return (
        order.product&& typeof order.quantity==="number"&& order.quantity>0
    );
};
router.get('/',(req,res)=>{
    console.log("GET /api/orders");
    res.status(200).json({
        totalOrders:orders.length,
        orders
    });
});
router.post('/',(req,res)=>{
    console.log("POST /api/orders");
    const newOrder=req.body;
    if(!validateOrder(newOrder)){
        return res.status(400).json({ message:"Invalid order data "});
    }
    const newId=orders.length ?Math.max(...orders.map(o=>o.id))+1:5001;
    const order={
        id:newId,
        product:newOrder.product,
        quantity:newOrder.quantity
    };
    orders.push(order);
    res.status(201).json({
        message:"Order created successfully",
        order
    });
});
module.exports=router;