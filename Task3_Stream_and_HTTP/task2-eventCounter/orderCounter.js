const EventEmitter=require('events');
const eventEmitter=new EventEmitter();
let orderCount=0;
eventEmitter.on('orderPlaced',()=>{
    orderCount++;
    console.log("\nOrder placed successfully");
    console.log("Total Orders:",orderCount);
});
for (let i=0;i<5;i++){
    eventEmitter.emit('orderPlaced');
}