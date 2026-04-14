const {model} =require("mongoose");

const {OrdersSchema} = require("../schemas/OrdersSchema");

//Holding converts to => holdings collection inside database
const OrdersModel = new model("Order" , OrdersSchema);

module.exports = {OrdersModel};