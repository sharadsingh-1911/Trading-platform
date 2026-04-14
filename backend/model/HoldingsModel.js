const {model} =require("mongoose");

const {HoldingsSchema} = require("../schemas/HoldingsSchema");

//Holding converts to => holdings collection inside database
const HoldingsModel = new model("Holding" , HoldingsSchema);

module.exports = {HoldingsModel};