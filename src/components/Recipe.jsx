import Markdown from "react-markdown"
export default function Recipe({recipeData}) {
    return(
       <section className="suggested-recipe-container">
            <h2>D'Nepo recommends:</h2>
            <Markdown>{recipeData}</Markdown>
       </section>
    )
}