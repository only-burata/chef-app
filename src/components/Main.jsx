import React, { useEffect, useRef } from "react"
import Recipe from "./Recipe"
import IngredientsList from "./IngredientsList"
import { getRecipeFromMistral } from "../../ai"
const defaultIngredients = ["Eggs", "Spring onions", "Bell peppers", "Peppers", "Vegetable oil" ]

export default function Main() {
   
    const [ingredients, setIngredients] = React.useState(
        defaultIngredients
    )
    const [recipeData, setRecipeData] = React.useState("")
    const recipeSection = useRef(null)
    console.log(recipeSection)
    
    useEffect(() => {
        if (recipeSection.current !== null && recipeData !== ""){
            recipeSection.current.scrollIntoView({behavior: "smooth"})
        }
    }, [recipeData])
   
   

    function addIngredient(formData) {
        const newIngredient = formData.get("ingredient")
        if(newIngredient === ""){return}
        setIngredients(prevIngredients => [...prevIngredients, newIngredient])

    }

    function clear() {
        setIngredients([])
        setRecipeData("")
    }

    async function getRecipeData() {
        const data = await getRecipeFromMistral(ingredients)    
        setRecipeData(data)
    }

    return (
        <main>
            <form action={addIngredient} className="add-ingredient-form">
                <input
                    type="text"
                    placeholder="e.g. oregano"
                    aria-label="Add ingredient"
                    name="ingredient"
                />
                <button>Add ingredient</button>
            </form>

            {ingredients.length > 0 && 
            
            <IngredientsList 
                ref={recipeSection}
                getRecipeData={getRecipeData} 
                ingredients={ingredients}
                recipeData={recipeData}
                clear={clear}
            />}

            {recipeData ? <Recipe recipeData={recipeData}/>:null}
            
            
        </main>
    )
}