/* DARK MODE */

const themeBtn =
document.getElementById("themeBtn");

themeBtn.addEventListener("click",()=>{

``
document.body.classList.toggle("dark-mode");

localStorage.setItem(
    "theme",
    document.body.classList.contains("dark-mode")
        ? "dark"
        : "light"
);
``

});

if(localStorage.getItem("theme")==="dark"){
document.body.classList.add("dark-mode");
}

/* CONTADORES */

const counters =
document.querySelectorAll(".counter");

counters.forEach(counter=>{

``
const target =
    Number(counter.dataset.target);

let count = 0;

const updateCounter = ()=>{

    count += target/100;

    if(count < target){

        counter.innerText =
            Math.floor(count);

        requestAnimationFrame(updateCounter);

    }else{

        counter.innerText = target;

    }

};

updateCounter();
``

});

/* FORMULARIO */

const form =
document.getElementById("contactForm");

form.addEventListener("submit",(e)=>{

``
e.preventDefault();

const name =
    document.getElementById("name").value;

const email =
    document.getElementById("email").value;

const message =
    document.getElementById("message").value;

if(!name || !email || !message){

    alert("Completa todos los campos.");

    return;
}

alert("Mensaje enviado correctamente.");

form.reset();
``

});
