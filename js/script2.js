// CARRUSEL

let indiceActual = 0;
mostrarSlide(indiceActual);

function cambiarSlide(n) {
    mostrarSlide(indiceActual += n);
}

function mostrarSlide(n) {
    let slides = document.getElementsByClassName("slide");
    if (n >= slides.length) {indiceActual = 0}
    if (n < 0) {indiceActual = slides.length - 1}
    
    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove("active");
    }
    slides[indiceActual].classList.add("active");
}

// ALTERNAR

function alternar(num){
    let imag=document.getElementById("articulo"+num);
    let botn=document.getElementById("contador"+num);
    if(botn.value=="0"){
        imag.src="img/0/"+num+"/0.jpg";
        botn.value++;     
    }else if (botn.value=="1"){
        imag.src="img/0/"+num+"/1.jpg";
        botn.value++;
    }else if (botn.value=="2"){
        imag.src="img/0/"+num+"/2.jpg";
        botn.value="0"; 
    }
}