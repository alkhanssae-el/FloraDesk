async function updateDashboard(){
    const plants = await loadPlants();
    const totalReferences = plants.filter(function(plant){
        return plant.quantity > 0;
    }).length;

    const totalUnits = plants.reduce(function(total, plant){
        return total + plant.quantity;
    }, 0);
    
    document.getElementById("totalUnits").textContent = totalUnits;



    const inventoryValue = plants.reduce(function(total, plant){
        return total + (plant.quantity * plant.price);
    }, 0);
    
    document.getElementById("inventoryValue").textContent = inventoryValue.toFixed(2) + " DH";

    
    document.getElementById("totalReferences").textContent = totalReferences;
}

updateDashboard();