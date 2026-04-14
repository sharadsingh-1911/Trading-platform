const {model} =require("mongoose");

const {PositionsSchema} = require("../schemas/PositionsSchema");

//Holding converts to => holdings collection inside database
const PositionsModel = new model("Position" , PositionsSchema);

module.exports = {PositionsModel};