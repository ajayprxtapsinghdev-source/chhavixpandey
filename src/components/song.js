// One shared <audio> for the whole site, so a click on one page (the landing page CTA)
// can start the song that the music player on the next page then controls.
// Browsers only allow sound to start inside a click, so call playSong() from the click handler itself.
let audio = null;

export function getSong(src) {
  if (!audio) {
    audio = new Audio();
    audio.preload = 'auto';
    audio.loop = true;
  }
  if (src && !audio.src.endsWith(src)) audio.src = src;
  return audio;
}

export function playSong(src) {
  getSong(src).play().catch(() => {
    // blocked (no click yet) or the file is missing: the player's play button still works
  });
}

export function pauseSong() {
  audio?.pause();
}
