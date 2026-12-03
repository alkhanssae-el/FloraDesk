async function loadPlants(){
    const response = await fetch("data/plants.json");
    const data = await response.json();
    return data.plants;
}

function displayPlants(plants){
    const plantsContainer = document.getElementById("plantsContainer");
    for (let i = 0 ; i < plants.length ; i++){
        plantsContainer.innerHTML += `
        <div>
        <h3>${plants[i].name}</h3>
        <p>${plants[i].scientificName}</p>
        <p>${plants[i].category}</p>
        <p> Quantité: ${plants[i].quantity}</p>
        <p> Prix: ${plants[i].price} DH</p>
        </div>
        `
    }
}

async function start(){
    const plants = await loadPlants();
    displayPlants(plants);
}
start();