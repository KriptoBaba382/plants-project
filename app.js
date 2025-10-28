
let plants = [];


const plantForm = document.getElementById('plantForm');
const plantTypeSelect = document.getElementById('plantType');
const fernFields = document.getElementById('fernFields');
const spruceFields = document.getElementById('spruceFields');
const plantsTableBody = document.getElementById('plantsTableBody');


plantTypeSelect.addEventListener('change', function () {

    document.querySelectorAll('.specific-fields').forEach(field => {
        field.style.display = 'none';

        const inputs = field.querySelectorAll('input, select');
        inputs.forEach(input => {
            input.required = false;
        });
    });


    if (this.value === 'fern') {
        fernFields.style.display = 'block';

        const inputs = fernFields.querySelectorAll('input, select');
        inputs.forEach(input => {
            input.required = true;
        });
    } else if (this.value === 'spruce') {
        spruceFields.style.display = 'block';

        const inputs = spruceFields.querySelectorAll('input, select');
        inputs.forEach(input => {
            input.required = true;
        });
    }
});


plantForm.addEventListener('submit', function (e) {
    e.preventDefault();


    const plantType = document.getElementById('plantType').value;
    const name = document.getElementById('name').value;
    const description = document.getElementById('description').value;
    const species = document.getElementById('species').value;
    const age = parseInt(document.getElementById('age').value);
    const plantClass = document.getElementById('plantClass').value;
    const habitat = document.getElementById('habitat').value;
    const uses = document.getElementById('uses').value;
    const discoverer = document.getElementById('discoverer').value;
    const location = document.getElementById('location').value;

    let newPlant;


    if (plantType === 'fern') {
        const sporeSize = parseFloat(document.getElementById('sporeSize').value);
        const toxicityLevel = document.getElementById('toxicityLevel').value;
        newPlant = new Fern(name, description, species, age, plantClass, habitat, uses, discoverer, location, sporeSize, toxicityLevel);
    } else if (plantType === 'spruce') {
        const coneSize = parseFloat(document.getElementById('coneSize').value);
        const needleLength = parseFloat(document.getElementById('needleLength').value);
        newPlant = new Spruce(name, description, species, age, plantClass, habitat, uses, discoverer, location, coneSize, needleLength);
    } else {
        alert('Пожалуйста, выберите тип растения');
        return;
    }


    plants.push(newPlant);


    savePlantsToLocalStorage();


    updatePlantsTable();


    plantForm.reset();


    fernFields.style.display = 'none';
    spruceFields.style.display = 'none';
});


function savePlantsToLocalStorage() {
    localStorage.setItem('plants', JSON.stringify(plants));
}


function loadPlantsFromLocalStorage() {
    const plantsData = JSON.parse(localStorage.getItem('plants')) || [];
    plants = [];

    plantsData.forEach(plantData => {
        let plant;

        if (plantData.type === 'Папоротник') {
            plant = new Fern(
                plantData.name,
                plantData.description,
                plantData.species,
                plantData.age,
                plantData.plantClass,
                plantData.habitat,
                plantData.uses,
                plantData.discoverer,
                plantData.location,
                plantData.sporeSize,
                plantData.toxicityLevel
            );
        } else if (plantData.type === 'Ель обыкновенная') {
            plant = new Spruce(
                plantData.name,
                plantData.description,
                plantData.species,
                plantData.age,
                plantData.plantClass,
                plantData.habitat,
                plantData.uses,
                plantData.discoverer,
                plantData.location,
                plantData.coneSize,
                plantData.needleLength
            );
        } else {
            plant = new Plant(
                plantData.name,
                plantData.description,
                plantData.species,
                plantData.age,
                plantData.plantClass,
                plantData.habitat,
                plantData.uses,
                plantData.discoverer,
                plantData.location
            );
        }

        plants.push(plant);
    });
}


function updatePlantsTable() {
    plantsTableBody.innerHTML = '';

    plants.forEach((plant, index) => {
        const row = document.createElement('tr');

        row.innerHTML = `
            <td>${plant.getType()}</td>
            <td>${plant.getName()}</td>
            <td>${plant.getDescription()}</td>
            <td>${plant.getSpecies()}</td>
            <td>${plant.getAge()}</td>
            <td>${plant.getPlantClass()}</td>
            <td>${plant.getSpecificProperties()}</td>
            <td>${plant.getHabitat()}</td>
            <td>${plant.getUses()}</td>
            <td>${plant.getDiscoverer()}</td>
            <td>${plant.getLocation()}</td>
            <td>
                <button class="btn-delete" data-index="${index}">Удалить</button>
            </td>
        `;

        plantsTableBody.appendChild(row);
    });


    document.querySelectorAll('.btn-delete').forEach(button => {
        button.addEventListener('click', function () {
            const index = parseInt(this.getAttribute('data-index'));
            const plant = plants[index];

            if (plant.deletePlant()) {
                plants.splice(index, 1);
                savePlantsToLocalStorage();
                updatePlantsTable();
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', function () {
    loadPlantsFromLocalStorage();
    updatePlantsTable();
});