const mongoose = require('mongoose')


const Recipeechema = new mongoose.Schema({
name:String,
instructions:String,
prepTime:Number,
difficulty:String
})

//2.model
const Recipe= mongoose.model("Recipe",Recipeechema)

module.exports=Recipe