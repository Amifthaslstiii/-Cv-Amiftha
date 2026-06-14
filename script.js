

const typingText = document.querySelector(".typing");

const words = [
"Future Game Programmer 🎮",
"Web Developer 💻",
"Digital Artist 🎨",
"UI/UX Enthusiast ✨"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect(){

const currentWord =
words[wordIndex];

if(!deleting){

    typingText.textContent =
    currentWord.substring(0,charIndex);

    charIndex++;

    if(charIndex >
    currentWord.length){

        deleting = true;

        setTimeout(
            typeEffect,
            1500
        );

        return;
    }

}else{

    typingText.textContent =
    currentWord.substring(
        0,
        charIndex
    );

    charIndex--;

    if(charIndex < 0){

        deleting = false;

        wordIndex++;

        if(wordIndex >= words.length){
            wordIndex = 0;
        }

    }

}

setTimeout(
    typeEffect,
    deleting ? 50 : 100
);

}

typeEffect();


const photoCard =
document.querySelector(".photo-card");

const photo =
document.querySelector(".profile-img");

photoCard.addEventListener(
"mousemove",
(e)=>{

    const rect =
    photoCard.getBoundingClientRect();

    const x =
    e.clientX - rect.left;

    const y =
    e.clientY - rect.top;

    const rotateY =
    ((x / rect.width)-0.5)
    * 30;

    const rotateX =
    ((y / rect.height)-0.5)
    * -30;

    photo.style.transform =

    `rotateX(${rotateX}deg)
     rotateY(${rotateY}deg)
     scale(1.08)`;

}

);

photoCard.addEventListener(
"mouseleave",
()=>{

    photo.style.transform =
    "rotateX(0deg) rotateY(0deg) scale(1)";

}

);


const reveals =
document.querySelectorAll(".reveal");

const observer =
new IntersectionObserver(

(entries)=>{

entries.forEach((entry)=>{

if(entry.isIntersecting){

    entry.target.classList.add(
        "active"
    );

}

});

},
{
threshold:0.15
}

);

reveals.forEach((el)=>{

observer.observe(el);

});


const skillBars =
document.querySelectorAll(
".skill-fill"
);

const skillObserver =
new IntersectionObserver(

(entries)=>{

entries.forEach((entry)=>{

if(entry.isIntersecting){

const width =
entry.target.style.width;

entry.target.style.width =
"0";

setTimeout(()=>{

entry.target.style.width =
width;

},200);

}

});

});

skillBars.forEach((bar)=>{

observer.observe(bar);

});



const glow =
document.createElement("div");

glow.classList.add(
"cursor-glow"
);

document.body.appendChild(glow);

document.addEventListener(

"mousemove",

(e)=>{

glow.style.left =
e.clientX + "px";

glow.style.top =
e.clientY + "px";

}

);



const canvas =
document.createElement("canvas");

canvas.id = "particleCanvas";

document.body.appendChild(canvas);

const ctx =
canvas.getContext("2d");

canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;

let particles = [];

for(let i=0;i<60;i++){

particles.push({

x:Math.random()

* canvas.width,

y:Math.random()

* canvas.height,

size:Math.random()*3,

speedX:
(Math.random()-0.5),

speedY:
(Math.random()-0.5)

});

}

function animateParticles(){

ctx.clearRect(
0,
0,
canvas.width,
canvas.height
);

particles.forEach((p)=>{

ctx.fillStyle =
"rgba(56,189,248,.6)";

ctx.beginPath();

ctx.arc(
p.x,
p.y,
p.size,
0,
Math.PI*2
);

ctx.fill();

p.x += p.speedX;
p.y += p.speedY;

if(
p.x < 0 ||
p.x > canvas.width
){

p.speedX *= -1;

}

if(
p.y < 0 ||
p.y > canvas.height
){

p.speedY *= -1;

}

});

requestAnimationFrame(
animateParticles
);

}

animateParticles();

window.addEventListener(

"resize",

()=>{

canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;

}

);



window.addEventListener("load", () => {

    const music = document.getElementById("bgMusic");

    music.play().catch(() => {

        document.addEventListener("click", () => {
            music.play();
        }, { once: true });

    });

});
