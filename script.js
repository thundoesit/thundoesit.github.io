function loadGame(path){
  const frame = document.getElementById('gameFrame');
  frame.src = path;
  // save "last played" so you can show recently played later
  localStorage.setItem('lastGame', path);
}

// optional: auto-load last played on open
window.addEventListener('load', ()=>{
  const last = localStorage.getItem('lastGame');
  if(last) document.getElementById('gameFrame').src = last;
});
