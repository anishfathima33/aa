/* ---------- DOM READY ---------- */
document.addEventListener("DOMContentLoaded", () => {
  startHearts();
});

/* ---------- Floating Hearts ---------- */
function startHearts() {
  const heartsContainer = document.querySelector(".hearts-container");
  if (!heartsContainer) return;

  setInterval(() => {
    const heart = document.createElement("span");
    heart.innerHTML = "💙";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (4 + Math.random() * 3) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 7000);
  }, 600);
}

/* ---------- Open Memories Modal ---------- */
function openMemories() {
  const modal = document.getElementById("memoryModal");
  if (!modal) return;

  modal.style.display = "block";
  document.body.style.overflow = "hidden";
}

/* ---------- Close Memories Modal ---------- */
function closeMemories() {
  const modal = document.getElementById("memoryModal");
  if (!modal) return;

  modal.style.display = "none";
  document.body.style.overflow = "auto";
}

/* ---------- Close Modal On Outside Click ---------- */
window.addEventListener("click", (e) => {
  const modal = document.getElementById("memoryModal");
  if (e.target === modal) {
    closeMemories();
  }
});

/* ---------- ESC Key Close Modal ---------- */
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeMemories();
  }
});

/* ---------- Show More Text ---------- */
function showMore() {
  const moreText = document.getElementById("moreText");
  if (!moreText) return;

  moreText.style.display = "block";
  moreText.style.animation = "fadeUp 1s ease";
}

/* ---------- Unsent Messages ---------- */
function toggleUnsent(el) {
  if (!el) return;
  el.classList.toggle("open");
}

/* ---------- Secret Message Unlock ---------- */
function unlockSecret() {
  const input = document.getElementById("secretInput");
  const secret = document.getElementById("secretMessage");

  if (!input || !secret) return;

  if (input.value.trim().toLowerCase() === "papa") {
    secret.style.display = "block";
    secret.style.animation = "fadeUp 1s ease";
  } else {
    secret.style.display = "none";
  }
}

/* ---------- Rose Fall Animation ---------- */
function dropRoses() {
  for (let i = 0; i < 6; i++) {
    const rose = document.createElement("img");
    rose.src = "./image/rose.png"; // correct path
    rose.className = "rose";
    rose.style.left = Math.random() * 100 + "vw";
    rose.style.animationDuration = (3 + Math.random() * 2) + "s";

    document.body.appendChild(rose);

    setTimeout(() => {
      rose.remove();
    }, 5000);
  }
}

/* ---------- Background Music ---------- */
let musicStarted = false;

function playMusic() {
  const music = document.getElementById("bgMusic");
  if (!music) return;

  if (!musicStarted) {
    music.volume = 0.7;
    music.play().then(() => {
      musicStarted = true;
    }).catch(() => {
      console.log("User interaction required to play music");
    });
  }
}
function dropRoses() {
  for (let i = 0; i < 6; i++) {
    const rose = document.createElement("div");
    rose.innerHTML = "🌹";
    rose.className = "rose";
    rose.style.left = Math.random() * 100 + "vw";
    rose.style.fontSize = "26px";
    rose.style.animationDuration = (3 + Math.random() * 2) + "s";

    document.body.appendChild(rose);

    setTimeout(() => rose.remove(), 5000);
  }
}
const heartsContainer = document.querySelector(".hearts-container");

setInterval(() => {
  // 💙 Heart
  const heart = document.createElement("span");
  heart.innerHTML = "💙";
  heart.className = "floating-heart";
  heart.style.left = Math.random() * 100 + "vw";
  heartsContainer.appendChild(heart);

  setTimeout(() => heart.remove(), 7000);

  // 🌹 Rose
  const rose = document.createElement("span");
  rose.innerHTML = "🌹";
  rose.className = "floating-rose";
  rose.style.left = Math.random() * 100 + "vw";
  heartsContainer.appendChild(rose);

  setTimeout(() => rose.remove(), 7000);

}, 900);
const music = document.getElementById("bgMusic");
const pulseHeart = document.getElementById("pulseHeart");

music.addEventListener("play", () => {
  pulseHeart.style.animation = "beat 0.8s infinite";
});

music.addEventListener("pause", () => {
  pulseHeart.style.animation = "none";
});
const nameInput = document.getElementById("nameInput");
const nameHeart = document.getElementById("nameHeart");

nameInput.addEventListener("input", () => {
  if (nameInput.value.length > 0) {
    nameHeart.innerHTML = "💙";
  } else {
    nameHeart.innerHTML = "🤍";
  }
});
function vibrateHeart() {
  const heart = document.getElementById("pulseHeart");
  heart.style.animation = "heartVibe 0.6s";

  if (navigator.vibrate) {
    navigator.vibrate([80, 40, 80]);
  }

  setTimeout(() => {
    heart.style.animation = "";
  }, 600);
}

setInterval(vibrateHeart, 1200);
document.querySelectorAll(".memory-img").forEach(img => {
  img.addEventListener("click", () => {
    img.classList.toggle("active");

    document.body.style.transition = "filter 0.5s";
    document.body.style.filter = "blur(2px) brightness(0.8)";

    setTimeout(() => {
      document.body.style.filter = "none";
    }, 1200);
  });
});
const secretInput = document.getElementById("secretName");
const unlockText = document.getElementById("unlockText");

secretInput.addEventListener("input", () => {
  if (secretInput.value.toLowerCase() === "hername") {
    unlockText.innerHTML = "💙 You unlocked my heart";
    unlockText.style.opacity = 1;
  } else {
    unlockText.style.opacity = 0;
  }
});
window.onload = () => {
  setTimeout(() => {
    alert("Some bonds never fade 💙");
  }, 1200);
};

function openMemories(){
  document.getElementById("memoryModal").style.display = "block";
  document.body.style.overflow = "hidden";
}

function closeMemories(){
  document.getElementById("memoryModal").style.display = "none";
  document.body.style.overflow = "auto";
}


/* Tap outside image to close (mobile friendly) */
document.getElementById("imageViewer").addEventListener("click", function(e) {
  if (e.target.id === "imageViewer") {
    closeImage();
  }
});
let images = document.querySelectorAll(".memory-img");
let currentIndex = 0;

function openImage(img){
  const viewer = document.getElementById("imageViewer");
  const viewerImg = document.getElementById("viewerImg");

  currentIndex = [...images].indexOf(img);
  viewerImg.src = img.src;
  viewer.style.display = "flex";
}

function closeImage(){
  document.getElementById("imageViewer").style.display = "none";
}
let startX = 0;

viewerImg.addEventListener("touchstart", e=>{
  startX = e.touches[0].clientX;
});

viewerImg.addEventListener("touchend", e=>{
  let endX = e.changedTouches[0].clientX;

  if(startX - endX > 50) nextImage();
  if(endX - startX > 50) prevImage();
});

function nextImage(){
  currentIndex = (currentIndex + 1) % images.length;
  viewerImg.src = images[currentIndex].src;
}

function prevImage(){
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  viewerImg.src = images[currentIndex].src;
}
let lastTap = 0;

viewerImg.addEventListener("click", e=>{
  let now = Date.now();
  if(now - lastTap < 300){
    burstHearts(e.clientX, e.clientY);
  }
  lastTap = now;
});

function burstHearts(x,y){
  for(let i=0;i<6;i++){
    let heart = document.createElement("div");
    heart.innerHTML = "💙🌹";
    heart.style.position="fixed";
    heart.style.left=x+"px";
    heart.style.top=y+"px";
    heart.style.fontSize="24px";
    heart.style.animation="burst 1s ease-out";
    document.body.appendChild(heart);

    setTimeout(()=>heart.remove(),1000);
  }
}
document.addEventListener("DOMContentLoaded", () => {

  const music = document.getElementById("bgMusic");
  const viewerImg = document.getElementById("viewerImg");

  if (music && viewerImg) {

    music.addEventListener("play", () => {
      viewerImg.style.animation = "heartbeat 1s infinite";
    });

    music.addEventListener("pause", () => {
      viewerImg.style.animation = "none";
    });

  }

});
