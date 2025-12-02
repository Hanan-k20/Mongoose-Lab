const mongoose = require('mongoose')
const Recipe=require("../moduls/Recipe.js")




async function createRecipe(newRecipe){
  
    try{
        const createdRecipe = await Recipe.create(newRecipe)
        console.log(createdRecipe)
    }
    catch(err){
        console.error('Failed to create recipe ', err); 

    }   
}
createRecipe()


async function getAllRecipes()
{
    try{ const allRecipes =  await Recipe.find() // get all Books
    console.log(allRecipes)

    allRecipes.forEach(Recipe => {
       console.log(`${Recipe.name} is an ${Recipe.difficulty} recipe and takes ${Recipe.prepTime} minutes to prepare`) 
        
    })}
catch(err){
    console.error('Failed ', err); 
}   
}
getAllRecipes()

async function updateRecipe(recipeId, newRecipeData){
     // 2 arguments
    // 1. the id of the book we want to update
    // 2. the updated value
    try{
        const updatedRecipe = await Recipe.findByIdAndUpdate('692f162cc85ddff1dfc5aa5f',{name: "Classic Chocolate Chip Cookies"},
            {instructions: "bake at 180C"},{prepTime: 20},{difficulty: "Easy"},{new: true})
        console.log(updatedRecipe)

    }
    catch(error){
        console.error('Failed  ', err); 
    }
}
updateRecipe()

async function deleteRecipe(recipeId)
{
    try{
        await Recipe.findByIdAndDelete('692f1ee420fc7106fe327e0b')
        console.log("Recipe successfully deleted.")
    }
    catch(error){
        console.log('error occured ',error)
    }
}

deleteRecipe()


async function getRecipeById(){
try{    const foundRecipe = await Recipe.findById('692f162cc85ddff1dfc5aa5f') 

if(foundRecipe){
console.log(foundRecipe)
}
else{
 console.log("No recipe with this ID exists.")
}
}
catch(err){
    console.log("eroor")
}    
}
getRecipeById()