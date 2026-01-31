const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const gif = document.getElementById("gif");
const question = document.getElementById("question");

const mainScreen = document.getElementById("mainScreen");
const finalScreen = document.getElementById("finalScreen");

let noClicks = 0;

const stages = [
  { text: "No", gif: "assets/1.gif", scale: 1 },
  { text: "Huh!? Are you sure?", gif: "assets/2.gif", scale: 1.15 },
  { text: "Really sure?", gif: "assets/3.gif", scale: 1.3 },
  { text: "Are you positive?", gif: "assets/4.gif", scale: 1.45 },
  { text: "Just think about it", gif: "assets/5.gif", scale: 1.65 },
  { text: "If you say no, I will be sad", gif: "assets/6.gif", scale: 1.9 },
  { text: "I will be very sad", gif: "assets/7.gif", scale: 2.2 },
  { text: "I will be very very sad", gif: "assets/8.gif", scale: 2.6 }
];

// Add this after your existing stages array
const resetYesBtn = () => {
  yesBtn.style.transform = 'scale(1)';
  yesBtn.classList.remove("fullscreen-yes");
};

// Update your noBtn event listener:
noBtn.addEventListener("click", () => {
  noClicks++;

  if (noClicks < stages.length) {
    const stage = stages[noClicks];
    noBtn.textContent = stage.text;
    gif.src = stage.gif;
    resetYesBtn(); // Reset before new scale
    yesBtn.style.transform = `scale(${stage.scale})`;
  } else {
    // CREATE NEW FULLSCREEN BUTTON - don't fight existing one
    const fullscreenBtn = document.createElement('button');
    fullscreenBtn.textContent = 'YES 😁';
    fullscreenBtn.className = 'fullscreen-yes';
    fullscreenBtn.onclick = () => {
      mainScreen.classList.add("hidden");
      finalScreen.classList.remove("hidden");
      document.body.removeChild(fullscreenBtn);
    };
    
    document.body.appendChild(fullscreenBtn);
    
    // Hide main screen
    mainScreen.style.display = "none";
  }
});


// noBtn.addEventListener("click", () => {
//   noClicks++;

//   if (noClicks < stages.length) {
//     const stage = stages[noClicks];
//     noBtn.textContent = stage.text;
//     gif.src = stage.gif;
//     yesBtn.style.transform = `scale(${stage.scale})`;
//   } else {
//     // After 8 NO clicks → full screen YES
//     question.style.display = "none";
//     gif.style.display = "none";
//     noBtn.style.display = "none";

//     yesBtn.classList.add("fullscreen-yes");
//     yesBtn.textContent = "YES ❤️";
//   }
// });

yesBtn.addEventListener("click", () => {
  mainScreen.classList.add("hidden");
  finalScreen.classList.remove("hidden");
});
