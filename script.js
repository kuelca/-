const audioPlayerOne = document.getElementById('audioPlayerOne');
const playPauseButtonOne = document.getElementById('playPauseButtonOne');

playPauseButtonOne.addEventListener('click', () => {
  if (audioPlayerOne.paused) {
  audioPlayerOne.play();  
  playPauseButtonOne.textContent = 'Pause Audio';  
  } else {
  audioPlayerOne.pause();  
  playPauseButtonOne.textContent = 'Play Audio';  
  }
});

const audioPlayerTwo = document.getElementById('audioPlayerTwo');
const playPauseButtonTwo = document.getElementById('playPauseButtonTwo');

playPauseButtonTwo.addEventListener('click', () => {
  if (audioPlayerTwo.paused) {
  audioPlayerTwo.play();  
  playPauseButtonTwo.textContent = 'Pause Audio';  
  } else {
  audioPlayerTwo.pause();  
  playPauseButtonTwo.textContent = 'Play Audio';  
  }
});

const audioPlayerThree = document.getElementById('audioPlayerThree');
const playPauseButtonThree = document.getElementById('playPauseButtonThree');

playPauseButtonThree.addEventListener('click', () => {
  if (audioPlayerThree.paused) {
  audioPlayerThree.play();  
  playPauseButtonThree.textContent = 'Pause Audio';  
  } else {   
  audioPlayerThree.pause();  
  playPauseButtonThree.textContent = 'Play Audio';  
  }
});






