const express = require("express") //importing express package
const app = express() // creates an express application
app.use(express.static('public')) // serves all static files from public folder
require('dotenv').config() // allows us to use the .env variables

const mongoose = require('mongoose')
const Recipe=require("./moduls/Recipe.js")
const recipeUtils = require('./utils/recipeUtils.js');

async function connectToDB(){
    try{
        await mongoose.connect(process.env.MONGODB1_URL)
    }
    catch(err){
        console.error('Failed to create recipe ', err); 
    }
}
connectToDB()
  const newRecipe = {
        name: "Um Ali",
        instructions: "bake at 180C",
        prepTime: 120,
        difficulty: "Medium"
    }





app.listen(3000,()=>{
    console.log('App is running on port 3000')
}) // app will be waiting for requests on port 3000