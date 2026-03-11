const content = document.querySelector(".content"),
  Playimage = content.querySelector(".music-image img"),
  musicName = content.querySelector(".music-titles .name"),
  musicArtist = content.querySelector(".music-titles .artist"),
  Audio = document.querySelector(".main-song"),
  playBtn = content.querySelector(".play"),
  playBtnIcon = content.querySelector(".play span"),
  prevBtn = content.querySelector("#prev"),
  nextBtn = content.querySelector("#next"),
  progressBar = content.querySelector(".progress-bar"),
  progressDetails = content.querySelector(".progress-details"),
  repeatBtn = content.querySelector("#repeat"),
  Shuffle = content.querySelector("#shuffle"),
  wave = document.getElementById('wave'),
  nowPlaying = content.querySelector(".now-playing");

let index = 1;//default song

//default song loaded when window loaded
window.addEventListener("load", () => {
  loadData(index);
});

function loadData(indexValue) {
  random_bg_color();
  nowPlaying.textContent = "Playing music " + indexValue + " of " + songs.length;//current and total song count
  musicName.textContent = songs[indexValue - 1].name;
  musicArtist.textContent = songs[indexValue - 1].artist;//getting object values from playlist script and 
  Playimage.src = "images/" + songs[indexValue - 1].img + ".jpg";//loading the default song 1
  Audio.src = "music/" + songs[indexValue - 1].audio + ".mp3";
}

//generating random gradient for each song
function random_bg_color() {
  let hex = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'a', 'b', 'c', 'd', 'e', 'f'];//Normally hex colors use digits 0–9 and letters a–f.
  let a;

  function populate(a) {
    for (let i = 0; i < 6; i++) {
      let x = Math.round(Math.random() * 14);//- Picks a random index x between 0 and 14 (since hex has 15 elements).
      let y = hex[x];
      a += y;
    }
    return a;//- Returns a full hex color like #a3c9d1.
  }
  let Color1 = populate('#');//passing# starts and runs 6 times hex is 6digits 
  let Color2 = populate('#');
  var angle = 'to right';

  let gradient = `linear-gradient(${angle},${Color1},${Color2})`;
  document.body.style.background = gradient;
}

//clicking play/pause button checks condition if it already plays or not 
playBtn.addEventListener("click", () => {
  const isMusicPlaying = content.classList.contains("playing");//check if songs are playing
  if (isMusicPlaying) {//if true then it pause the song
    pauseSong();
  }
  else {
    playSong();//if false plays song
  }
});

//called when song is paused
function playSong() {
  content.classList.add("playing");//setting class as playing 
  Playimage.classList.add("rotate");//setting class for rotate animation
  //setting class for wave animation
  wave.classList.add("loader");
  playBtnIcon.innerHTML = "pause";//setting the icon to pause using google icon
  Audio.play();//plays the song 
}

// called when song is playing
function pauseSong() {
  content.classList.remove("playing");//removing class when pausing...
  Playimage.classList.remove("rotate");//removing rotate class to stop rotation
  //removing for stoping wave
  wave.classList.remove("loader");
  playBtnIcon.innerHTML = "play_arrow";//changing to play icon
  Audio.pause();
}

nextBtn.addEventListener("click", () => {
  nextSong();
});

prevBtn.addEventListener("click", () => {
  prevSong();
});

// called when next button clicked
function nextSong() {
  random_bg_color();//random gradient each next song
  index++;//increase to next song from default song index=1 
  if (index > songs.length) {//if index exceeds total songs..reset to default song 1
    index = 1;
  }
  else {
    index = index;
  }
  loadData(index);
  playSong();
}

// called when prev button clicked
function prevSong() {
  random_bg_color();
  index--;
  if (index <= 0) {
    index = songs.length;
  }
  else {
    index = index;
  }
  loadData(index);
  playSong();
}

//1. Listening for audio progress
Audio.addEventListener("timeupdate", (e) => {// The timeupdate event fires continuously as the audio plays
  const initialTime = e.target.currentTime; // currentTime is how many seconds have played.
  const finalTime = e.target.duration; // duration is the total length of the audio.
  let BarWidth = (initialTime / finalTime) * 100;//(currentTime / duration) * 100 calculates the percentage played.
  progressBar.style.width = BarWidth + "%";//- That percentage is applied to the progress bar’s width, visually showing playback progress.

// 2. Seeking by clicking on the progress bar
  progressDetails.addEventListener("click", (e) => {
    let progressValue = progressDetails.clientWidth; // - clientWidth gives the total width of the bar.
    let clickedOffsetX = e.offsetX; //offsetX is where the user clicked relative to the bar.
    let MusicDuration = Audio.duration; // get total music duration

    //(clickedOffsetX / progressValue) * MusicDuration calculates the new playback time.
    Audio.currentTime = (clickedOffsetX / progressValue) * MusicDuration;//this lets user jump to specific point
  });

//3. Displaying total duration
  Audio.addEventListener("loadeddata", () => {
    let finalTimeData = content.querySelector(".final");

    //Update finalDuration
    let AudioDuration = Audio.duration;
    let finalMinutes = Math.floor(AudioDuration / 60);
    let finalSeconds = Math.floor(AudioDuration % 60);
    if (finalSeconds < 10) {
      finalSeconds = "0" + finalSeconds;
    }
    finalMinutes="0"+finalMinutes;
    finalTimeData.innerText = finalMinutes + ":" + finalSeconds;
  });

  //Update Current Duration
  let currentTimeData = content.querySelector(".current");
  let CurrentTime = Audio.currentTime;
  let currentMinutes =Math.floor(CurrentTime / 60);
  let currentSeconds = Math.floor(CurrentTime % 60);
  if (currentSeconds < 10 && currentMinutes <10) {
    currentSeconds = "0" + currentSeconds;
  }
  currentMinutes="0"+currentMinutes;
  currentTimeData.innerText = currentMinutes + ":" + currentSeconds;

  //repeat button logic
  repeatBtn.addEventListener("click", () => {
    Audio.currentTime = 0;
  });
});

//Shuffle Logic
Shuffle.addEventListener("click", () => {
  var randIndex = Math.floor(Math.random() * songs.length) + 1; // Select random betwn 1 and song array length
  loadData(randIndex);
  playSong();
});

// event when songs automatically ended 
Audio.addEventListener("ended", () => {
  index++;
  if (index > songs.length) {
    index = 1;
  }
  random_bg_color();
  loadData(index);
  playSong();
});