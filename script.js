const notes = ["A", "B", "C", "D", "E", "F", "G"];
let currentMode = null;

function selectMode(mode) {
  currentMode = mode;
  document.getElementById("modeDisplay").textContent = `Mode sélectionné : ${mode === "acoustic" ? "Acoustique 🎻" : "Numérique 🎧"}`;

  Swal.fire({
    title: "Mode activé !",
    text: mode === "acoustic" ? "Vous êtes en mode Acoustique 🎻" : "Vous êtes en mode Numérique 🎧",
    icon: "success",
    confirmButtonText: "OK",
    background: '#212529',
    color: '#fff'
  });

  generateKeys();
}

function generateKeys() {
  const piano = document.getElementById("piano");
  piano.innerHTML = ""; // clear keys

  notes.forEach(note => {
    const btn = document.createElement("button");
    btn.innerText = note;
    btn.onclick = () => playNote(note);
    piano.appendChild(btn);
  });
}

function playNote(note) {
  if (!currentMode) {
    Swal.fire({
      title: "Choisissez un mode !",
      text: "Veuillez sélectionner le mode Acoustique ou Numérique avant de jouer.",
      icon: "warning",
      confirmButtonText: "OK",
      background: '#212529',
      color: '#fff'
    });
    return;
  }

  const audio = new Audio(`Sound/${note}-${currentMode}.mp3`);
  audio.play();
}
