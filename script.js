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
    if (value){
        const pokemon = pokedex[value-1];
        
        document.getElementsByClassName("hiddenContent")[0].style.visibility = "visible";
        document.getElementsByClassName("hiddenContent")[1].style.visibility = "visible";

        pkmnImg.src = pokemon.image.hires;
        pkmnImg.alt = pokemon.name.english;
        pkmnName.textContent = `Name: ${pokemon.name.english}`;
        pkmnNum.textContent = `Number: ${pokemon.id}`;
        pkmnType.textContent = `Type/s: ${pokemon.type}`;
        pkmnStats.textContent = `Stats:
            HP: ${pokemon.base.HP} 
            Attack: ${pokemon.base.Attack}
            Defense: ${pokemon.base.Defense}
            Sp. Attack: ${pokemon.base["Sp. Attack"]}
            Sp. Defense: ${pokemon.base["Sp. Defense"]}
            Speed: ${pokemon.base.Speed}`;
        pkmnSpecies.textContent = `Species: ${pokemon.species}`;
        pkmnDescription.textContent = `Description: ${pokemon.description}`;
        /*pkmnEvo.textContent = `Evolution: ${pokedex[parseInt[pokemon.evolution.next[0]] - 1].name.english}, ${pokemon.evolution.next[1]}`;
        */pkmnAbility.textContent = `Principal ability: ${pokemon.profile.ability[0][0]}`;
    }
    else{
        alert("Insert a number");
    }
})
