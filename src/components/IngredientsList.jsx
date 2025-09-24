export default function IngredientsList({getRecipeData, ingredients, recipeData, clear, ref}) {
    
    const ingredientsListItems = ingredients.map(ingredient => (
        <li key={ingredient}>{ingredient}</li>
    ))
    return(
        <section>
            <h2>Ingredients on hand:</h2>
            <ul className="ingredients-list" aria-live="polite">{ingredientsListItems}</ul>
            {ingredients.length > 3 && 
            <div className="get-recipe-container">
                <div ref={ref}>
                    <h3>Ready for a recipe?</h3>
                    <p>Generate a recipe from your list of ingredients.</p>
                </div>
                <div className="buttons">
                    <button onClick={clear} className="clear">Clear</button>
                    <button onClick={getRecipeData}>{!recipeData ? "Get a recipe" : "Get another recipe"}</button>
                </div>
            </div>}
        </section>
    )
}