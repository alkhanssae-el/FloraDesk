let allPlants = [];

let selectedPlantId = null;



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
        <div id="${plants[i].id}" class="bg-white rounded-lg shadow-lg border p-4 hover:scale-105 transition duration-250 hover:cursor-pointer">
        <img src="${plants[i].image}" alt="${plants[i].name}" class="w-full h-48 object-cover rounded">
        <h3 class="text-xl font-bold mt-3">${plants[i].name}</h3>
        <p class="text-gray-500 italic">${plants[i].scientificName}</p>
        <p class="mt-2">${plants[i].category}</p>
        <p> Quantité: ${plants[i].quantity}</p>
        ${stockBadge}
        <p> Prix: ${plants[i].price} DH</p>
        <div class="flex gap-2 mt-3">
        <button id="${plants[i].id}" class="deleteButton bg-red-600 hover:bg-red-500 font-semibold text-white px-3 py-2 rounded mt-3 cursor-pointer">Supprimer</button>
        <button id="${plants[i].id}" class="editButton bg-[#183B2B] hover:bg-[#254D3A] font-semibold text-white px-3 py-2 rounded mt-3 cursor-pointer">Modifier</button>
        </div>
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
    if (event.target.classList.contains("deleteButton")){
        const plantId = event.target.id;
        const plantIndex = allPlants.findIndex(function(plant){
            return plant.id === plantId;
        });

        if (confirm("Voulez-vous vraiment supprimer cette plante?")){
            allPlants.splice(plantIndex, 1);
            savePlants(allPlants);
            filteredPlants();
            alert("La plante a été supprimée avec succès!")
        }
    } else if (event.target.classList.contains("editButton")){
        const plantCard = event.target.closest("div[id]");
        selectedPlantId = plantCard.id;
        document.getElementById("editModal").classList.remove("hidden");
        const selectedPlant = allPlants.find(function(plant){
            return plant.id === selectedPlantId;
        });

        document.getElementById("editCommonName").value = selectedPlant.name;
        document.getElementById("editScientificName").value = selectedPlant.scientificName;
        document.getElementById("editCategory").value = selectedPlant.category;
        document.getElementById("editExposure").value = selectedPlant.exposition;
        document.getElementById("editQuantity").value = selectedPlant.quantity;
        document.getElementById("editPrice").value = selectedPlant.price;
        document.getElementById("editImage").value = selectedPlant.image;
    }
});


const cancelEdit = document.getElementById("cancelEdit");

cancelEdit.addEventListener("click", function(){
    document.getElementById("editModal").classList.add("hidden");
});


const editPlantForm = document.getElementById("editPlantForm");

editPlantForm.addEventListener("submit", function(event){
    event.preventDefault();

    const commonName = document.getElementById("editCommonName").value.trim();
    const scientificName = document.getElementById("editScientificName").value.trim();
    const category = document.getElementById("editCategory").value;
    const exposure = document.getElementById("editExposure").value;
    const quantity = document.getElementById("editQuantity").value;
    const price = document.getElementById("editPrice").value;
    const image = document.getElementById("editImage").value.trim();

    const commonNameRegex = /^(?=.*[a-zA-ZÀ-ÿ])[a-zA-ZÀ-ÿ\s'-]+$/;
    const scientificNameRegex = /^(?=.*[a-zA-ZÀ-ÿ])[a-zA-ZÀ-ÿ\s'-]+$/;
    const quantityRegex = /^\d+$/;
    const priceRegex = /^\d+(\.\d{1,2})?$/;
    const imageUrlRegex = /^https?:\/\/.+\..+/;

    let isValid = true;



    const commonNameError = document.getElementById("editCommonNameError");
    commonNameError.textContent = "";
    
    if (!commonNameRegex.test(commonName)){
        commonNameError.textContent = "Veuillez entrer un nom commun valide.";
        commonNameError.classList.remove("hidden");
        isValid = false;
    } else {
        commonNameError.classList.add("hidden");
    }




    const scientificNameError = document.getElementById("editScientificNameError");
    scientificNameError.textContent = "";
    
    if (!scientificNameRegex.test(scientificName)){
        scientificNameError.textContent = "Veuillez entrer un nom scientifique valide.";
        scientificNameError.classList.remove("hidden");
        isValid = false;
    } else {
        scientificNameError.classList.add("hidden");
    }




    const quantityError = document.getElementById("editQuantityError");
    quantityError.textContent = "";

    if (!quantityRegex.test(quantity)){
        quantityError.textContent = "Veuillez entrer une quantité valide.";
        quantityError.classList.remove("hidden");
        isValid = false;
    } else {
        quantityError.classList.add("hidden");
    }





    const priceError = document.getElementById("editPriceError");
    priceError.textContent = "";
    
    if (!priceRegex.test(price)){
        priceError.textContent = "Veuillez entrer un prix valide.";
        priceError.classList.remove("hidden");
        isValid = false;
    } else {
        priceError.classList.add("hidden");
    }
    
    
    

    
    const imageError = document.getElementById("editImageError");
    imageError.textContent = "";
    
    if (image !== "" && !imageUrlRegex.test(image)){
        imageError.textContent = "Veuillez entrer une URL d'image valide.";
        imageError.classList.remove("hidden");
        isValid = false;
    } else {
        imageError.classList.add("hidden");
    }


    if (isValid === false){
        return;
    }



    const plantIndex = allPlants.findIndex(function(plant){
        return plant.id === selectedPlantId;
    });

    allPlants[plantIndex].name = commonName;
    allPlants[plantIndex].scientificName = scientificName;
    allPlants[plantIndex].category = category;
    allPlants[plantIndex].exposition = exposure;
    allPlants[plantIndex].quantity = Number(quantity);
    allPlants[plantIndex].price = Number(price);
    allPlants[plantIndex].image = image;
    
    savePlants(allPlants);

    filteredPlants();

    document.getElementById("editModal").classList.add("hidden");

    alert("La plante a été modifiée avec succès!");

});