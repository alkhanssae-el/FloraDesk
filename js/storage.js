async function loadPlants(){
    const savedPlants = localStorage.getItem("plants");
    if (savedPlants !== null){
        return JSON.parse(savedPlants);
    } else {
        const response = await fetch("data/plants.json");
        const data = await response.json();
        return data.plants;
    }
}


function savePlants(plants){
    localStorage.setItem("plants", JSON.stringify(plants));
}