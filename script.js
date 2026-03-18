gsap.registerPlugin(ScrollTrigger) //declarar el uso del plugin

let figura = document.getElementsByClassName("shape-fixed") //declarar una clase
//haremos une stado inicial que se modifica al hacer scroll

gsap.set(figura, { //estado inicial
rotation: 0,
backgroundColor: "hsl(0,100%,50%)", //hsl shout out, also el grupo no lo conoce, bro? no creo...
opacity: 1,
borderRadius:"5%"
});

let figuraB = document.getElementsByClassName("shape-fixedB") //declarar una clase
//haremos une stado inicial que se modifica al hacer scroll

gsap.set(figuraB, { //estado inicial
rotation: 0,
backgroundColor: "hsl(0,100%,50%)", //hsl shout out, also el grupo no lo conoce, bro? no creo...
opacity: 1,
borderRadius:"5%"
});

//definir animacion a partir del scroll

gsap.to(figura,{
 rotation: 360,
 borderRadius: "50%",
 opacity: 0.3,
 backgroundColor: "hsl(360,100%,50%)", //Darle la vuelta al circulo cromatico
 ease: "none",
 scrollTrigger:{
    trigger: "body", //donde sucede
    start: "top top",
    end: "bottom bottom",
    scrub: true
 }   
});

gsap.to(figuraB,{
   x: "80vw",
 rotation: 360,
 borderRadius: "50%",
 opacity: 0.3,
 backgroundColor: "hsl(360,100%,50%)", //Darle la vuelta al circulo cromatico
 ease: "none",
 scrollTrigger:{
    trigger: "body", //donde sucede
    start: "left left",
    end: "right right",
    scrub: true
 }   
});