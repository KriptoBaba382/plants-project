
class Plant {
    constructor(name, description, species, age, plantClass, habitat, uses, discoverer, location) {
        this.name = name;
        this.description = description;
        this.species = species;
        this.age = age;
        this.plantClass = plantClass;
        this.habitat = habitat;
        this.uses = uses;
        this.discoverer = discoverer;
        this.location = location;
        this.type = "Растение";
    }


    getName() {
        return this.name;
    }

    getDescription() {
        return this.description;
    }

    getSpecies() {
        return this.species;
    }

    getAge() {
        return this.age;
    }

    getPlantClass() {
        return this.plantClass;
    }

    getHabitat() {
        return this.habitat;
    }

    getUses() {
        return this.uses;
    }

    getDiscoverer() {
        return this.discoverer;
    }

    getLocation() {
        return this.location;
    }

    getType() {
        return this.type;
    }


    setName(name) {
        this.name = name;
    }

    setDescription(description) {
        this.description = description;
    }

    setSpecies(species) {
        this.species = species;
    }

    setAge(age) {
        this.age = age;
    }

    setPlantClass(plantClass) {
        this.plantClass = plantClass;
    }

    setHabitat(habitat) {
        this.habitat = habitat;
    }

    setUses(uses) {
        this.uses = uses;
    }

    setDiscoverer(discoverer) {
        this.discoverer = discoverer;
    }

    setLocation(location) {
        this.location = location;
    }


    deletePlant() {
        const plants = JSON.parse(localStorage.getItem('plants')) || [];
        const index = plants.findIndex(p =>
            p.name === this.name &&
            p.species === this.species &&
            p.discoverer === this.discoverer
        );

        if (index !== -1) {
            plants.splice(index, 1);
            localStorage.setItem('plants', JSON.stringify(plants));
            return true;
        }
        return false;
    }


    getSpecificProperties() {
        return "Нет специфических свойств";
    }
}


class Fern extends Plant {
    constructor(name, description, species, age, plantClass, habitat, uses, discoverer, location, sporeSize, toxicityLevel) {
        super(name, description, species, age, plantClass, habitat, uses, discoverer, location);
        this.sporeSize = sporeSize;
        this.toxicityLevel = toxicityLevel;
        this.type = "Папоротник";
    }


    getSporeSize() {
        return this.sporeSize;
    }

    getToxicityLevel() {
        return this.toxicityLevel;
    }


    setSporeSize(sporeSize) {
        this.sporeSize = sporeSize;
    }

    setToxicityLevel(toxicityLevel) {
        this.toxicityLevel = toxicityLevel;
    }


    getSpecificProperties() {
        return `Размер спорангия: ${this.sporeSize} мм, Уровень токсичности: ${this.toxicityLevel}`;
    }
}


class Spruce extends Plant {
    constructor(name, description, species, age, plantClass, habitat, uses, discoverer, location, coneSize, needleLength) {
        super(name, description, species, age, plantClass, habitat, uses, discoverer, location);
        this.coneSize = coneSize;
        this.needleLength = needleLength;
        this.type = "Ель обыкновенная";
    }


    getConeSize() {
        return this.coneSize;
    }

    getNeedleLength() {
        return this.needleLength;
    }


    setConeSize(coneSize) {
        this.coneSize = coneSize;
    }

    setNeedleLength(needleLength) {
        this.needleLength = needleLength;
    }


    getSpecificProperties() {
        return `Размер шишки: ${this.coneSize} см, Длина хвои: ${this.needleLength} см`;
    }
}