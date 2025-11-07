const searchbox = document.querySelector('.searchBox');
const searchbtn = document.querySelector('.searchBtn');
const recipeContainer = document.querySelector('.recipe-container');
const recipeDetailsContent = document.querySelector('.recipe-details-content');
const recipeCloseBtn = document.querySelector('.recipe-closeBtn');
const reloadPage = document.querySelector('.reload-page');


const fetchRecipes = async (query) => {
  recipeContainer.innerHTML="fetching recipes....";
  const data = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
  const response = await data.json();
  recipeContainer.innerHTML="";

  response.meals.forEach(meal =>{
const recipeDiv = document.createElement('div');
recipeDiv.classList.add('recipe');
recipeDiv.innerHTML=`
<img src="${meal.strMealThumb}">
<h3>${meal.strMeal}</h3>
<p><span>${meal.strArea}</span> Dish</p>
<p><span>${meal.strCategory}</span> Category</p>
`
const button = document.createElement('button');
button.textContent="View Recipe";
recipeDiv.appendChild(button);

//adding event listener to recipe button
button.addEventListener('click',()=>{

openRecipePopup(meal);

})

recipeContainer.appendChild(recipeDiv);
  })
};
//function to fetch ingrdient and measurments
const fetchIngredients=(meal)=>{
let IngredientsList = "";
for(let i = 1 ; i<=20 ; i++){
  const ingredient = meal[`strIngredient${i}`];
  if(ingredient){
    const measure = meal[`strMeasure${i}`];
    IngredientsList += `<li>${measure} ${ingredient}</li>`
  }
  else{
    break;
  }
}
return IngredientsList;

}

const openRecipePopup = (meal) =>{
recipeDetailsContent.innerHTML = `
<h2>${meal.strMeal}</h2>
<h3>Ingredients</h3>
<ul>${fetchIngredients(meal)}</ul>
<div>
<h3>Instructions:</h3>
<p>${meal.strInstructions}</p>
</div>

`

recipeDetailsContent.parentElement.style.display="block";

}


searchbtn.addEventListener('click', (e) => {
  e.preventDefault();
  const searchInput = searchbox.value.trim();
  fetchRecipes(searchInput);
});

reloadPage.addEventListener('click',()=>{
  window.location.reload();
})

recipeCloseBtn.addEventListener('click' , ()=>{
   recipeDetailsContent.parentElement.style.display="none";

})
