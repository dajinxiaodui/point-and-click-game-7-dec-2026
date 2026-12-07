// The Last Light — game state: flags, inventory and the NPC's memory.
// One small object holds everything the story needs to remember.

export function createState() {
  return {
    started: false,
    won: false,
    // Puzzle flags, in the order the story solves them.
    flags: {
      metBarnaby: false, // Barnaby has been talked to at least once
      foundKey: false, // key taken from under the doormat
      chestOpen: false, // chest unlocked with the key
      hasOil: false, // oil can taken from the chest
      hasFlint: false, // striker given by Barnaby (he only gives it once he sees the oil)
      lampOiled: false, // oil poured into the lamp
      lampLit: false, // the lamp is burning
    },
    // Inventory: the key is spent on the chest, so the strip ends up
    // holding exactly the two objects the game is about: oil and flint.
    inventory: [],
    selected: null, // id of the held item, or null
    clicks: 0, // total clicks, shown on the ending screen
    startedAt: 0,
  };
}

// Barnaby's memory: which conversation the player gets depends on what
// Pip has already done. He never repeats the introduction.
export function barnabyMemory(state) {
  const f = state.flags;
  if (f.lampLit) return 'lit';
  if (f.hasFlint) return 'hasFlint';
  if (f.hasOil) return 'hasOil';
  if (f.foundKey) return 'hasKey';
  return 'first';
}

export function addItem(state, id) {
  if (!state.inventory.includes(id)) state.inventory.push(id);
}

export function removeItem(state, id) {
  state.inventory = state.inventory.filter((item) => item !== id);
  if (state.selected === id) state.selected = null;
}

export function hasItem(state, id) {
  return state.inventory.includes(id);
}
