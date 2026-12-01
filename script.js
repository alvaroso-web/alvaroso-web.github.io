const nameInput = document.getElementById("input-name");
const numInput = document.getElementById("input-number");
const button = document.getElementById("btn-search");

const pkmnImg = document.getElementById("pkmnImg");
const pkmnName = document.getElementById("pkmnName");
const pkmnNum = document.getElementById("pkmnNum");
const pkmnType = document.getElementById("pkmnType");
const pkmnStats = document.getElementById("pkmnStats");
const pkmnSpecies = document.getElementById("pkmnSpecies");
const pkmnDescription = document.getElementById("pkmnDescription");
const pkmnEvo = document.getElementById("pkmnEvo");
const pkmnAbility = document.getElementById("pkmnAbility");

button.addEventListener("click", ()=>{
    const value = numInput.value;
    const pokemon = pokedex[value-1];

    pkmnImg.src = pokemon.image.hires;
})
