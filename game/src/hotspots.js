// The Last Light — hotspots: what happens when Pip is clicked on a thing.
// Walking there first, then the interaction; a held inventory item is used
// on the hotspot instead of the default action.

import { HOTSPOTS, LINES, BARNABY_LINES, OBJECTIVES } from './config.js';
import { barnabyMemory, addItem, removeItem, hasItem } from './state.js';

export function createHotspots(deps) {
  const { state, dialogue, inventory, walker, stage, objectiveEl, toast, sounds } = deps;

  function setObjective(text) {
    objectiveEl.textContent = text;
  }

  function showToast(text) {
    toast.textContent = text;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2400);
  }

  function markDone(id) {
    const el = document.getElementById(`hs-${id}`);
    if (el) el.classList.add('done');
  }

  // --- the puzzle chain, one hotspot at a time ---

  function useLamp() {
    const f = state.flags;
    if (f.lampLit) {
      dialogue.sayOne(LINES.lampLit);
      return;
    }
    if (state.selected === 'oil' && !f.lampOiled) {
      f.lampOiled = true;
      removeItem(state, 'oil');
      inventory.render();
      sounds.pour();
      dialogue.sayOne(LINES.oilUsed, () => {
        if (hasItem(state, 'flint')) dialogue.sayOne(LINES.lampNoFlint);
      });
      setObjective(OBJECTIVES.haveFlint);
      return;
    }
    if (state.selected === 'flint' && f.lampOiled) {
      f.lampLit = true;
      f.hasFlint = true;
      removeItem(state, 'flint');
      inventory.render();
      sounds.spark();
      stage.classList.add('lit');
      dialogue.sayOne(LINES.flintUsed, () => {
        dialogue.sayOne(LINES.lampLit, () => winGame());
      });
      setObjective(OBJECTIVES.lit);
      return;
    }
    if (state.selected) {
      dialogue.sayOne(LINES.wrongItem);
      return;
    }
    if (!f.lampOiled) dialogue.sayOne(LINES.lampNoOil);
    else dialogue.sayOne(LINES.lampNoFlint);
  }

  function useDoor() {
    if (state.flags.lampLit) {
      dialogue.sayOne(['Pip', 'The lamp is lit — the keeper’s door can wait for morning.']);
      return;
    }
    dialogue.sayOne(LINES.doorLocked);
  }

  function useMat() {
    const f = state.flags;
    if (f.foundKey) {
      dialogue.sayOne(LINES.matEmpty);
      return;
    }
    f.foundKey = true;
    addItem(state, 'key');
    inventory.render();
    sounds.pickup();
    showToast('Picked up: Brass Key');
    markDone('mat');
    dialogue.sayOne(LINES.matKey);
    setObjective(OBJECTIVES.haveKey);
  }

  function useChest() {
    const f = state.flags;
    if (f.chestOpen) {
      dialogue.sayOne(LINES.chestDone);
      return;
    }
    if (state.selected === 'key' || f.foundKey && state.selected === null && hasItem(state, 'key')) {
      // The key opens it — whether held in hand or just carried.
      f.chestOpen = true;
      f.hasOil = true;
      removeItem(state, 'key');
      addItem(state, 'oil');
      inventory.render();
      sounds.unlock();
      showToast('Picked up: Oil Can');
      markDone('chest');
      dialogue.sayOne(LINES.keyUsed, () => {
        dialogue.sayOne(LINES.chestOpen);
      });
      setObjective(OBJECTIVES.haveOil);
      return;
    }
    dialogue.sayOne(LINES.chestLocked);
  }

  function useBarnaby() {
    const f = state.flags;
    const memory = barnabyMemory(state);
    if (memory === 'hasOil' && !f.hasFlint) {
      f.hasFlint = true;
      addItem(state, 'flint');
      inventory.render();
      sounds.pickup();
      showToast('Picked up: Flint Striker');
      dialogue.say(BARNABY_LINES.hasOil, () => setObjective(OBJECTIVES.haveFlint));
      return;
    }
    f.metBarnaby = true;
    dialogue.say(BARNABY_LINES[memory]);
  }

  const ACTIONS = { lamp: useLamp, door: useDoor, mat: useMat, chest: useChest, barnaby: useBarnaby };

  function winGame() {
    state.won = true;
    sounds.fanfare();
    const ending = document.getElementById('ending');
    const stats = document.getElementById('endingStats');
    const minutes = Math.max(1, Math.round((Date.now() - state.startedAt) / 60000));
    stats.textContent = `Finished in about ${minutes} minute${minutes === 1 ? '' : 's'} · ${state.clicks} clicks · the Meridian is safe.`;
    setTimeout(() => ending.classList.add('show'), 1400);
  }

  // --- wiring: clicks, hover verbs, keyboard ---

  function interact(id) {
    if (state.won) return;
    if (dialogue.busy()) return; // finish the line first — pacing never waits on two things
    state.clicks += 1;
    const spot = HOTSPOTS[id];
    sounds.step();
    walker.walkTo(spot.walkTo, () => {
      if (dialogue.busy()) return;
      ACTIONS[id]();
    });
  }

  function wire() {
    document.querySelectorAll('.hotspot').forEach((button) => {
      const id = button.dataset.hotspot;
      const spot = HOTSPOTS[id];
      button.addEventListener('click', (event) => {
        event.stopPropagation();
        interact(id);
      });
      button.addEventListener('mouseenter', () => {
        const verb = document.getElementById('cursorVerb');
        verb.textContent = state.selected
          ? `Use ${state.selected === 'key' ? 'Brass Key' : state.selected === 'oil' ? 'Oil Can' : 'Flint Striker'} on ${spot.label}`
          : `${spot.verb} ${spot.label}`;
        verb.style.display = 'block';
      });
      button.addEventListener('mouseleave', () => {
        document.getElementById('cursorVerb').style.display = 'none';
      });
    });

    // Clicking open ground walks Pip there.
    stage.addEventListener('click', (event) => {
      if (event.target.closest('.hotspot, #dialogue, #inventory, .overlay, button')) return;
      if (dialogue.busy() || state.won) return;
      const rect = stage.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 1280;
      const y = ((event.clientY - rect.top) / rect.height) * 720;
      if (y < 440) {
        dialogue.sayOne(LINES.walkBlocked);
        return;
      }
      state.clicks += 1;
      sounds.step();
      walker.walkTo({ x, y });
    });

    // The verb label follows the mouse.
    stage.addEventListener('mousemove', (event) => {
      const verb = document.getElementById('cursorVerb');
      if (verb.style.display !== 'block') return;
      const rect = stage.getBoundingClientRect();
      verb.style.left = `${((event.clientX - rect.left) / rect.width) * 1280}px`;
      verb.style.top = `${((event.clientY - rect.top) / rect.height) * 720}px`;
    });

    document.addEventListener('keydown', (event) => {
      if (event.key >= '1' && event.key <= '3') inventory.selectByKey(event.key);
      if (event.key === 'Escape') inventory.clearSelection();
    });
  }

  return { wire, interact, setObjective, showToast };
}
