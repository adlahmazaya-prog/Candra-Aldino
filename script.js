// ======================
// LOGIN
// ======================

const loginBtn = document.getElementById("loginBtn");
const loginPage = document.getElementById("loginPage");
const mainContent = document.getElementById("mainContent");
const loginError = document.getElementById("loginError");

loginBtn.addEventListener("click", () => {

const username =
document.getElementById("username").value.trim();

const password =
document.getElementById("password").value.trim();

if(
username.toLowerCase() === "candra aldino" &&
password.toLowerCase() === "momo"
){

loginPage.style.transition = ".8s";
loginPage.style.opacity = "0";

setTimeout(()=>{

loginPage.style.display = "none";
mainContent.classList.remove("hidden");

const song = document.getElementById("song");

song.play().catch(()=>{});

},800);

}else{

loginError.textContent =
"Wrong username or password ♡";

}

});

// ======================
// MUSIC PLAYER
// ======================

const song = document.getElementById("song");
const playBtn = document.getElementById("playBtn");
const progress = document.getElementById("progress");

let playing = false;

playBtn.addEventListener("click",()=>{

if(playing){

song.pause();
playBtn.innerHTML = "▶";

}else{

song.play();
playBtn.innerHTML = "⏸";

}

playing = !playing;

});

song.addEventListener("loadedmetadata",()=>{

progress.max = song.duration;

});

song.addEventListener("timeupdate",()=>{

progress.value = song.currentTime;

});

progress.addEventListener("input",()=>{

song.currentTime = progress.value;

});

// ======================
// SECRET MESSAGE
// ======================

const unlockBtn =
document.getElementById("unlockBtn");

const pinInput =
document.getElementById("pin");

const lock =
document.getElementById("lock");

const pinError =
document.getElementById("pinError");

const letterSection =
document.getElementById("letterSection");

unlockBtn.addEventListener("click",()=>{

const pin = pinInput.value.trim();

if(pin === "031009"){

lock.innerHTML = "🔓";

pinError.textContent = "";

setTimeout(()=>{

letterSection.classList.remove("hidden");

letterSection.scrollIntoView({
behavior:"smooth"
});

},700);

}else{

pinError.textContent =
"Wrong PIN ♡";

}

});

// ======================
// FLOATING HEARTS
// ======================

const heartsContainer =
document.getElementById("hearts");

function createHeart(){

const heart =
document.createElement("div");

heart.innerHTML = "♡";

heart.style.position = "fixed";
heart.style.left =
Math.random()*100 + "vw";

heart.style.bottom = "-50px";

heart.style.fontSize =
Math.random()*15 + 15 + "px";

heart.style.color =
"rgba(239,163,200,.6)";

heart.style.pointerEvents =
"none";

heart.style.zIndex = "-1";

heart.style.animation =
"heartFloat ${Math.random()*4+5}s linear forwards";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},9000);

}

setInterval(createHeart,700);

// ======================
// HEART ANIMATION
// ======================

const style =
document.createElement("style");

style.innerHTML = `

@keyframes heartFloat{

0%{
transform:
translateY(0)
rotate(0deg);

opacity:0;
}

10%{
opacity:1;
}

100%{
transform:
translateY(-120vh)
rotate(360deg);

opacity:0;
}

}

`;

document.head.appendChild(style);

// ======================
// SCROLL REVEAL
// ======================

const observer =
new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity = "1";

entry.target.style.transform =
"translateY(0)";

}

});

},{
threshold:0.15
});

document
.querySelectorAll("section")
.forEach(section=>{

section.style.opacity = "0";

section.style.transform =
"translateY(60px)";

section.style.transition =
"all 1s ease";

observer.observe(section);

});

// ======================
// LETTER APPEAR EFFECT
// ======================

if(letterSection){

letterSection.style.opacity = "0";

}

unlockBtn.addEventListener("click",()=>{

if(pinInput.value === "031009"){

setTimeout(()=>{

letterSection.style.opacity = "1";

letterSection.style.transition =
"1.5s";

},800);

}

});