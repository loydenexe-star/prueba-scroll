gsap.registerPlugin(ScrollTrigger);
let figura = document.getElementsByClassName("shape-fixed");


gsap.set(figura, {

    rotation: 0,
    backgroundColor: "hsl(0,100%,50%)",
    opacity: 1,
    borderRadious: "5%"

});

gsap.to(figura,{

    rotation: 360,
    borderRadius: "50%",
    opacity: 0.3,
    backgroundColor: "hsl(360,100%,50%)",
    ease: "none",
    scrollTrigger:{
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: true
    }
});

let figura2 = document.getElementsByClassName("shape-fixed2");


gsap.set(figura2, {

    rotation: 0,
    x: 0,
    backgroundColor: "hsl(202, 100%, 50%)",
    opacity: 1,
    borderRadious: "5%"

});

gsap.to(figura2,{

    rotation: 360,
    x: 1200,
    borderRadius: "50%",
    opacity: 0.3,
    backgroundColor: "hsl(360,100%,50%)",
    ease: "none",
    /*translateX: 50,*/
    scrollTrigger:{
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: true
    }
});