let allPlants = [];


const plantForm = document.getElementById("plantForm");

plantForm.addEventListener("submit", async function(event){
    event.preventDefault();

    const commonName = document.getElementById("commonName").value.trim();
    const scientificName = document.getElementById("scientificName").value.trim();
    const category = document.getElementById("category").value;
    const exposure = document.getElementById("exposure").value;
    const quantity = document.getElementById("quantity").value;
    const unitPrice = document.getElementById("unitPrice").value;
    const imageUrl = document.getElementById("imageUrl").value;

    const commonNameRegex = /^(?=.*[a-zA-ZÀ-ÿ])[a-zA-ZÀ-ÿ\s'-]+$/;
    const scientificNameRegex = /^(?=.*[a-zA-ZÀ-ÿ])[a-zA-ZÀ-ÿ\s'-]+$/;
    const quantityRegex = /^\d+$/;
    const priceRegex = /^\d+(\.\d{1,2})?$/;
    const imageUrlRegex = /^https?:\/\/.+\..+/;

    let isValid = true;


    if (!commonNameRegex.test(commonName)){
        document.getElementById("commonNameError").textContent = "Veuillez saisir un nom valide.";
        isValid = false;
    } else {
        document.getElementById("commonNameError").textContent = "";
    };

    

    if (!scientificNameRegex.test(scientificName)){
        document.getElementById("scientificNameError").textContent = "Veuillez saisir un nom scientifique valide.";
        isValid = false;
    } else {
        document.getElementById("scientificNameError").textContent = "";
    };


    if (category === ""){
        document.getElementById("categoryError").textContent = "Veuillez sélectionner une catégorie.";
        isValid = false;
    } else {
        document.getElementById("categoryError").textContent = "";
    };


    if (exposure === ""){
        document.getElementById("exposureError").textContent = "Veuillez sélectionner une exposition.";
        isValid = false;
    } else {
        document.getElementById("exposureError").textContent = "";
    };



    if (!quantityRegex.test(quantity)){
        document.getElementById("quantityError").textContent = "Veuillez saisir une quantité valide.";
        isValid = false;
    } else {
        document.getElementById("quantityError").textContent = "";
    };


    if (!priceRegex.test(unitPrice)){
        document.getElementById("unitPriceError").textContent = "Veuillez saisir un prix valide.";
        isValid = false;
    } else {
        document.getElementById("unitPriceError").textContent = "";
    };



    if (imageUrl !== "" && !imageUrlRegex.test(imageUrl)){
        document.getElementById("imageUrlError").textContent = "Veuillez saisir une URL valide."
        isValid = false;
    } else {
        document.getElementById("imageUrlError").textContent = "";
    };



    if (isValid === false){
        return;
    };



    const newPlant = {
        id: Date.now().toString(),
        name: commonName,
        scientificName: scientificName,
        category: category,
        exposition: exposure,
        quantity: Number(quantity),
        price: Number(unitPrice),
        image: imageUrl
    };


    allPlants = await loadPlants();

    allPlants.push(newPlant);

    savePlants(allPlants);

    alert("La plante a été ajoutée avec succès!");

    plantForm.reset();
});