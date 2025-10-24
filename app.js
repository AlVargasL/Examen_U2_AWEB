const nombre = document.getElementById('inpName');
const animal = document.getElementById('inpAnimal');
const edad = document.getElementById('inpAge');
const raza = document.getElementById('inpRaza');
const estado = document.getElementById('inpEstado');

const btnSave = document.getElementById('btnSave');
const btnClose = document.getElementById('btnClose');

nombre,animal,edad,raza,estado.addEventListener('input', ()=>{
    const nombre = inpName.value;
    const animal = inpAnimal.value;
    const edad = inpAge.value;
    const raza = inpRaza.value;
    const estado = inpEstado.value;

    const pet = {
        name: nombre,
        animal,
        edad,
        raza,
        estado
    }
    const jsonString = JSON.stringify(pet);
    localStorage.setItem('pet', jsonString);
});

document.addEventListener('DOMContentLoaded', ()=>{
    const borradorMascota = localStorage.getItem('pet');
    if(borradorMascota){
        const petx = JSON.parse(borradorMascota);
        inpName.value = petx.name;
        inpAnimal.value = petx.animal;
        inpAge.value = petx.edad;
        inpRaza.value = petx.raza;
        inpEstado.value = petx.estado;
    }
})