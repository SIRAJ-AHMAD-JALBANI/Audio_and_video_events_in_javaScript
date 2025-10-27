// Get all drum pad buttons by their IDs
const heater1 = document.getElementById("Heater-1");
const heater2 = document.getElementById("Heater-2");
const heater3 = document.getElementById("Heater-3");
const heater4 = document.getElementById("Heater-4");
const clap = document.getElementById("Clap");
const openHH = document.getElementById("Open-HH");
const kickNHat = document.getElementById("Kick-n-Hat");
const kick = document.getElementById("Kick");
const closedHH = document.getElementById("Closed-HH");
 
// Get display element
const display = document.getElementById("display");

// Heater 1
heater1.addEventListener("click", function() {
  document.getElementById("Q").play();
  display.textContent = heater1.id;
});

// Heater 2
heater2.addEventListener("click", function() {
  document.getElementById("W").play();
  display.textContent = heater2.id;
});

// Heater 3
heater3.addEventListener("click", function() {
  document.getElementById("E").play();
  display.textContent = heater3.id;
});

// Heater 4
heater4.addEventListener("click", function() {
  document.getElementById("A").play();
  display.textContent = heater4.id;
});

// Clap
clap.addEventListener("click", function() {
  document.getElementById("S").play();
  display.textContent = clap.id;
});

// Open-HH
openHH.addEventListener("click", function() {
  document.getElementById("D").play();
  display.textContent = openHH.id;
});

// Kick-n-Hat
kickNHat.addEventListener("click", function() {
  document.getElementById("Z").play();
  display.textContent = kickNHat.id;
});

// Kick
kick.addEventListener("click", function() {
  document.getElementById("X").play();
  display.textContent = kick.id;
});

// Closed-HH
closedHH.addEventListener("click", function() {
  document.getElementById("C").play();
  display.textContent = closedHH.id;
});

document.addEventListener("keydown", (e) => {
  const pressedKey = e.key.toUpperCase()
  const audio = document.getElementById(pressedKey)
  if(audio){
  audio.currentTime = 0;
  audio.play();
  display.textContent = audio.parentElement.id;
  }
})