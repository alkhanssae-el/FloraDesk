let allPlants = [];



function displayPlants(plants){
    const plantsContainer = document.getElementById("plantsContainer");

    plantsContainer.innerHTML = "";

    const emptyMessage = document.getElementById("emptyMessage");

    if (plants.length === 0){
        emptyMessage.classList.remove("hidden");
    } else {
        emptyMessage.classList.add("hidden")
    }


    for (let i = 0 ; i < plants.length ; i++){
        let stockBadge = "";
        if (plants[i].quantity <= 5){
            stockBadge = '<span class="bg-red-100 text-red-700 px-2 py-1 rounded text-sm">Stock critique</span>'
        }
        plantsContainer.innerHTML += `
        <div class="bg-white rounded-lg shadow-lg border p-4 hover:scale-105 transition duration-250 hover:cursor-pointer">
        <img src="${plants[i].image}" alt="${plants[i].name}" class="w-full h-48 object-cover rounded">
        <h3 class="text-xl font-bold mt-3">${plants[i].name}</h3>
        <p class="text-gray-500 italic">${plants[i].scientificName}</p>
        <p class="mt-2">${plants[i].category}</p>
        <p> Quantité: ${plants[i].quantity}</p>
        ${stockBadge}
        <p> Prix: ${plants[i].price} DH</p>
        <button id="${plants[i].id}" class="bg-red-600 hover:bg-red-500 font-semibold text-white px-3 py-2 rounded mt-3 cursor-pointer">Supprimer</button>
        </div>
        `
    }
}



async function start(){
    allPlants = await loadPlants();
    displayPlants(allPlants);
}

start();




const searchButton = document.getElementById("searchButton");
const categoryFilter = document.getElementById("categoryFilter");
const sortSelect = document. getElementById("sortSelect");

function filteredPlants(){
    const searchText = document.getElementById("searchPlantInput").value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    const sortValue = sortSelect.value;
    const filteredPlants = allPlants.filter(function(plant){
        const matchesName = plant.name.toLowerCase().includes(searchText) || plant.scientificName.toLowerCase().includes(searchText);
        const matchesCategory = plant.category === selectedCategory || selectedCategory === "";
        return matchesName && matchesCategory;
    })



    if (sortValue === "name-asc"){
        for (let i = 0 ; i < filteredPlants.length ; i++){
            for (let j = i + 1 ; j < filteredPlants.length ; j++){
                if (filteredPlants[i].name > filteredPlants[j].name){
                    let temp = filteredPlants[i];
                    filteredPlants[i] = filteredPlants[j];
                    filteredPlants[j] = temp;
                }
            }
        }
    }


    if (sortValue === "name-desc"){
        for (let i = 0 ; i < filteredPlants.length ; i++){
            for (let j = i + 1 ; j < filteredPlants.length ; j++){
                if (filteredPlants[i].name < filteredPlants[j].name){
                    let temp = filteredPlants[i];
                    filteredPlants[i] = filteredPlants[j];
                    filteredPlants[j] = temp;
                }
            }
        }
    }


    if (sortValue === "price-asc"){
        for (let i = 0 ; i < filteredPlants.length ; i++){
            for (let j = i + 1 ; j < filteredPlants.length ; j++){
                if (filteredPlants[i].price > filteredPlants[j].price){
                    let temp = filteredPlants[i];
                    filteredPlants[i] = filteredPlants[j];
                    filteredPlants[j] = temp; 
                }
            }
        }
    }


    if (sortValue === "price-desc"){
        for (let i = 0 ; i < filteredPlants.length ; i++){
            for (let j = i + 1 ; j < filteredPlants.length ; j++){
                if (filteredPlants[i].price < filteredPlants[j].price){
                    let temp = filteredPlants[i];
                    filteredPlants[i] = filteredPlants[j];
                    filteredPlants[j] = temp; 
                }
            }
        }
    }



    if (sortValue === "quantity-asc"){
        for (let i = 0; i < filteredPlants.length; i++){
            for (let j = i + 1; j < filteredPlants.length; j++){
                if (filteredPlants[i].quantity > filteredPlants[j].quantity){
                    let temp = filteredPlants[i];
                    filteredPlants[i] = filteredPlants[j];
                    filteredPlants[j] = temp;
                }
            }
        }
    }


    if (sortValue === "quantity-desc"){
        for (let i = 0; i < filteredPlants.length; i++){
            for (let j = i + 1; j < filteredPlants.length; j++){
                if (filteredPlants[i].quantity < filteredPlants[j].quantity){
                    let temp = filteredPlants[i];
                    filteredPlants[i] = filteredPlants[j];
                    filteredPlants[j] = temp;
                }
            }
        }
    }

    displayPlants(filteredPlants);
}

searchButton.addEventListener("click", filteredPlants);

const plantsContainer = document.getElementById("plantsContainer");

plantsContainer.addEventListener("click", function(event){
    if (event.target.tagName === "BUTTON"){
        const plantId = event.target.id;
        const plantIndex = allPlants.findIndex(function(plant){
            return plant.id === plantId;
        });

        if (confirm("Voulez-vous vraiment supprimer cette splante?")){
            allPlants.splice(plantIndex, 1);
            savePlants(allPlants);
            filteredPlants();
            alert("La plante a été supprimée avec succès!")
        }
    }
});