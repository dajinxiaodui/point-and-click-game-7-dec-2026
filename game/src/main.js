// The Last Light — bootstrap: scale the stage, wire the modules together,
// start the game when the player presses Begin, and hand ?shot= scenes
// to the screenshot stager.

import { createState } from './state.js';
import { createDialogue } from './dialogue.js';
import { createInventory } from './inventory.js';
import { createWalker } from './walk.js';
import { createHotspots } from './hotspots.js';
import { createSounds } from './audio.js';
import { stageShot } from './shots.js';
import { LINES, OBJECTIVES } from './config.js';

const stage = document.getElementById('stage');
const pipEl = document.getElementById('pip');

// Scale the fixed 1280x720 stage to fit any desktop window, keeping its
// aspect ratio, so clicks and hotspots always line up.
function fitStage() {
  const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
  stage.style.transform = `scale(${scale})`;
}
window.addEventListener('resize', fitStage);
fitStage();

const state = createState();
const sounds = createSounds();
const dialogue = createDialogue({
  box: document.getElementById('dialogue'),
  speakerEl: document.getElementById('speaker'),
  lineEl: document.getElementById('line'),
});
const inventory = createInventory(state, document.getElementById('slots'));
const walker = createWalker(pipEl);
const hotspots = createHotspots({
  state,
  dialogue,
  inventory,
  walker,
  stage,
  objectiveEl: document.getElementById('objectiveText'),
  toast: document.getElementById('toast'),
  sounds,
});
hotspots.wire();

document.getElementById('startBtn').addEventListener('click', () => {
  document.getElementById('title').classList.add('hide');
  state.started = true;
  state.startedAt = Date.now();
  sounds.pickup();
  dialogue.sayOne(LINES.intro, () => hotspots.setObjective(OBJECTIVES.start));
});

document.getElementById('againBtn').addEventListener('click', () => {
  window.location.search = '';
  window.location.reload();
});

// Screenshot scenes: ?shot=cover|talk|lit|start (with any &seed=).
const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot) {
  stageShot(shot, { state, dialogue, inventory, walker, stage, hotspots, sounds });
} else {
  window.__shotReady = true;
}
