var audioelement = document.getElementById("audio-player");
var nextBtn = document.getElementById("next");
var stopBtn = document.getElementById("stop");
var PlayBtn = document.getElementById("play");
var PrevBtn = document.getElementById("prev");
var Vol = document.getElementById("vol");
var hElement = document.getElementById("title");
var decription = document.getElementById("trackDesc");
var startAudio = document.getElementById("start");
var endAudio = document.getElementById("end");
var progress = document.getElementById("progress");
// console.log(Vol);
const playlist = [
  {
    title: "firstTrack",
    src: "AUDIOS/firstTrack.mp3",
    p: "track 1",
  },
  {
    title: "secondTrack",
    src: "AUDIOS/secondTrack.mp3",
    p: "track 2",
  },
];

let currentIndex = 0;

function loadAudio(index) {
  console.log(currentIndex);
  if (index >= playlist.length) return;
  let track = playlist[index];
  audioelement.src = track.src;
  hElement.textContent = track.title;
  decription.textContent = track.p;
}

loadAudio(currentIndex);

PlayBtn.addEventListener("click", () => {
  if (audioelement.paused) {
    audioelement.play();

    PlayBtn.innerHTML = "||";
  } else {
    audioelement.pause();
    PlayBtn.innerHTML = "▶️";
  }
});
Vol.addEventListener("input", function () {
  // console.log(this);
  audioelement.volume = parseFloat(this.value);
});
stopBtn.addEventListener("click", () => {
  audioelement.pause();
  PlayBtn.innerHTML = "▶️";
  audioelement.currentTime = 0;
});

function nextAudio() {
  currentIndex++;
  // console.log(currentIndex);
  if (currentIndex >= playlist.length) currentIndex = 0;
  loadAudio(currentIndex);
  audioelement.play();
  // console.log(currentIndex);
}
nextBtn.addEventListener("click", nextAudio);

function prevAudio() {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = playlist.length - 1;
  }
  loadAudio(currentIndex);
  audioelement.play();
}
PrevBtn.addEventListener("click", prevAudio);

audioelement.addEventListener("loadedmetadata", () => {
  progress.max = audioelement.duration;

  endAudio.textContent = formatDate(audioelement.duration);
});
audioelement.addEventListener("timeupdate", () => {
  progress.value = audioelement.currentTime;
  startAudio.textContent = formatDate(audioelement.currentTime);
});
audioelement.addEventListener("ended", () => {
  if (audioelement.ended) {
    currentIndex++;
  }
  if (currentIndex >= playlist.length) currentIndex = 0;
  loadAudio(currentIndex);
  audioelement.play();
});
progress.addEventListener("input", () => {
  audioelement.currentTime = progress.value;
});

function formatDate(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" + secs : secs}`;
}
