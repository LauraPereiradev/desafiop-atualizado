
//car
let carArr = [];

class Car {
   

    constructor(nome, preco, alturaCacamba, alturaVeiculo, alturaSolo, capacidadeCarga, motor, potencia, volumeCacamba, roda, image){
        this.nome = nome;
        this.preco = preco;
        this.alturaCacamba = alturaCacamba;
        this.image = image;
       
    }
} 

// search on array if exist carClass returning 1 if not return -1
function GetCarArrPosition(arr, carClass) {
    for(let i = 0; i < arr.length; i++){
        if(arr[i].nome  === carClass.nome)
            return i;
    }
    return -1;
}

function SetCarToCompare(el, carClass) {

    if(el.checked && carArr.length >=2){
    alert("Selecione apenas 2 carros"); 
    el.checked=false;
    return;
    }
   
    // if(carClass instanceof Car){       
        if(el.checked){
            carArr.push(carClass);
        } else {
            const index = GetCarArrPosition(carArr,carClass);
            carArr.splice(index,1)
        } 
    // } else {
    //     throw "You need set a Car Class";
    // }
}

function ShowCompare() {
    
    if(carArr.length < 2) {
        alert("Precisa marcar 2 carros para apresentar a comparação");
        return;
    }

    UpdateCompareTable();
    document.getElementById("compare").style.display = "block";
}

function HideCompare(){
    document.getElementById("compare").style.display = "none"; 
}

function UpdateCompareTable() {

    const compare0 = carArr[0];
    const compare1 = carArr[1];
    
    document.getElementById("compare_image_0").innerHTML = ` <img src="${compare0.image}" alt="">`;
    document.getElementById("compare_image_1").innerHTML = ` <img src="${compare1.image}" alt="">`;

    // document.getElementById("compare_modelo_0").innerHTML

}
