// The Last Light — screenshot staging: deterministic scenes for ?shot=.
// The screenshot script loads ?shot=<name> and waits for window.__shotReady.
// Each scene sets the game to a real, reachable state and finishes typing
// the dialogue line, so the shot shows the game as a player would see it.

import { LINES, BARNABY_LINES, OBJECTIVES } from './config.js';
import { addItem } from './state.js';

export function stageShot(shot, deps) {
  const { state, dialogue, inventory, walker, stage, hotspots, sounds } = deps;
  const finish = () => {
    // The dialogue box waits for the player's click to advance, and a
    // screenshot has no player: signal readiness on a timer instead, long
    // enough for the first line to finish typing out (about 1.5s a line).
    // Scheduled once here, not as a dialogue callback, so it always fires.
    if (!finish.scheduled) {
      finish.scheduled = true;
      setTimeout(() => { window.__shotReady = true; }, 4500);
    }
  };
  finish();

  document.getElementById('title').classList.add('hide');
  state.started = true;
  state.startedAt = Date.now();

  if (shot === 'start') {
    // Title screen, untouched.
    document.getElementById('title').classList.remove('hide');
    window.__shotReady = true;
    return;
  }

  if (shot === 'cover') {
    // Mid-game, at its most complete: oil can and flint in the pockets,
    // Barnaby talking, every hotspot glowing, lamp still dark.
    state.flags.foundKey = true;
    state.flags.chestOpen = true;
    state.flags.hasOil = true;
    state.flags.hasFlint = true;
    addItem(state, 'oil');
    addItem(state, 'flint');
    inventory.render();
    inventory.select('flint');
    walker.place({ x: 700, y: 580 });
    hotspots.setObjective(OBJECTIVES.haveFlint);
    dialogue.say(BARNABY_LINES.hasOil, finish);
    return;
  }

  if (shot === 'talk') {
    // First meeting with Barnaby: he remembers nothing yet, and tells
    // Pip where the key is hidden.
    state.flags.metBarnaby = true;
    walker.place({ x: 760, y: 580 });
    dialogue.say(BARNABY_LINES.first, finish);
    return;
  }

  if (shot === 'lit') {
    // The ending: lamp lit, beam sweeping, ship answering, Pip proud.
    state.flags.foundKey = true;
    state.flags.chestOpen = true;
    state.flags.hasOil = true;
    state.flags.hasFlint = true;
    state.flags.lampOiled = true;
    state.flags.lampLit = true;
    state.won = true;
    stage.classList.add('lit');
    walker.place({ x: 420, y: 520 });
    hotspots.setObjective(OBJECTIVES.lit);
    dialogue.sayOne(LINES.lampLit, finish);
    return;
  }

  // Unknown ?shot=: plain game, ready to play.
  finish();
}
