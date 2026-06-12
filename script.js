let songs = [
  {
    title: "Song 1",
    artist: "Artist A",
    src: "assets/songs/song1.mp3",
    cover: "assets/images/cover1.jpg"
  },
  {
    title: "Song 2",
    artist: "Artist B",
    src: "assets/songs/song2.mp3",
    cover: "assets/images/cover2.jpg"
  },
  {
    title: "Song 3",
    artist: "Artist C",
    src: "assets/songs/song3.mp3",
    cover: "assets/images/cover3.jpg"
  }
];

let index = 0;

// elements
let audio = document.getElementById("audio");
let title = document.getElementById("title");
let artist = document.getElementById("artist");
let cover = document.getElementById("cover");
let progress = document.getElementById("progress");
let volume = document.getElementById("volume");
let playlist = document.getElementById("playlist");

// load song
function loadSong(i) {
  audio.src = songs[i].src;
  title.innerText = songs[i].title;
  artist.innerText = songs[i].artist;
  cover.src = songs[i].cover;
}

loadSong(index);

// play / pause
function playPause() {
  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
}

// next song
function nextSong() {
  index = (index + 1) % songs.length;
  loadSong(index);
  audio.play();
}

// previous song
function prevSong() {
  index = (index - 1 + songs.length) % songs.length;
  loadSong(index);
  audio.play();
}

// autoplay next song
audio.addEventListener("ended", () => {
  nextSong();
});

// progress bar update
audio.addEventListener("timeupdate", () => {
  progress.value = (audio.currentTime / audio.duration) * 100 || 0;
});

// seek song
progress.addEventListener("input", () => {
  audio.currentTime = (progress.value * audio.duration) / 100;
});

// volume control
volume.addEventListener("input", () => {
  audio.volume = volume.value;
});

// playlist render
function showPlaylist() {
  if (!playlist) return;

  playlist.innerHTML = "";

  songs.forEach((song, i) => {
    let item = document.createElement("div");
    item.classList.add("item");
    item.innerText = `${song.title} - ${song.artist}`;

    item.onclick = () => {
      index = i;
      loadSong(index);
      audio.play();
    };

    playlist.appendChild(item);
  });
}

showPlaylist();