// The Last Light — game data: items, hotspots, dialogue and the puzzle chain.
// Everything here is original: names, lines and the story are invented for this game.

export const ITEMS = {
  key: {
    id: 'key',
    name: 'Brass Key',
    keyHint: '1',
    // A small brass key, drawn as inline SVG so the game needs no image files.
    icon: '<svg viewBox="0 0 40 40"><circle cx="14" cy="20" r="9" fill="none" stroke="#e8c25a" stroke-width="4"/><path d="M22 20 h14 M30 20 v7 M36 20 v5" stroke="#e8c25a" stroke-width="4" stroke-linecap="round" fill="none"/></svg>',
  },
  oil: {
    id: 'oil',
    name: 'Oil Can',
    keyHint: '2',
    icon: '<svg viewBox="0 0 40 40"><path d="M10 18 h16 a8 8 0 0 1 8 8 v8 a3 3 0 0 1 -3 3 h-21 a3 3 0 0 1 -3 -3 v-8 a8 8 0 0 1 3 -8Z" fill="#7a8a9a" stroke="#3a4a5a" stroke-width="2"/><path d="M26 18 L34 8" stroke="#c9a86a" stroke-width="4" stroke-linecap="round"/><path d="M10 24 h18" stroke="#5a6a7a" stroke-width="2"/></svg>',
  },
  flint: {
    id: 'flint',
    name: 'Flint Striker',
    keyHint: '3',
    icon: '<svg viewBox="0 0 40 40"><path d="M8 28 L24 10 L32 18 L16 34 Z" fill="#9aa4ae" stroke="#5a646e" stroke-width="2"/><path d="M12 30 L28 14" stroke="#dfe6ec" stroke-width="2"/><path d="M26 26 q6 -2 8 4" stroke="#e8c25a" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',
  },
};

// The two pockets the inventory strip starts with once the player has them.
// (The strip holds two slots; the key is spent the moment it opens the chest.)
export const INVENTORY_SLOTS = 2;

// Where Pip stands when he walks to a hotspot (stage coordinates, 1280x720).
export const HOTSPOTS = {
  lamp: { walkTo: { x: 350, y: 470 }, verb: 'Look at', label: 'The lamp room' },
  door: { walkTo: { x: 400, y: 500 }, verb: 'Open', label: "The keeper's door" },
  mat: { walkTo: { x: 400, y: 520 }, verb: 'Lift', label: 'The doormat' },
  chest: { walkTo: { x: 940, y: 580 }, verb: 'Open', label: 'The supply chest' },
  barnaby: { walkTo: { x: 760, y: 580 }, verb: 'Talk to', label: 'Old Barnaby' },
};

export const OBJECTIVES = {
  start: 'Light the lamp before the ship reaches the rocks.',
  haveKey: 'The chest is locked no more. See what the keeper left inside.',
  haveOil: 'Oil in hand. Now you need a spark — Barnaby keeps a striker.',
  haveFlint: 'Oil and flint. Climb to the lamp room and light it.',
  lit: 'The light is lit. The Meridian is safe.',
};

// Barnaby remembers what Pip has done: his lines change as the story moves.
export const BARNABY_LINES = {
  first: [
    ['Barnaby', 'Evening, Pip. Lamp’s dark, tide’s coming, and the Meridian’s out there blind. Your master would be pacing.'],
    ['Pip', 'The oil can’s in the supply chest, but it’s locked. And I’ve no spark at all.'],
    ['Barnaby', 'Aye. The keeper hid the key where nobody looks — right under everybody’s feet. And as for a spark... show me the oil first, and we’ll talk.'],
  ],
  hasKey: [
    ['Barnaby', 'A key! Ha. Told you — under everybody’s feet. Open that chest, lad.'],
  ],
  hasOil: [
    ['Barnaby', 'That’s the oil, sure enough. Here — my striker. Forty years it’s lit my pipe; tonight it lights the cliff.'],
    ['Pip', 'Thank you, Barnaby. I won’t waste it.'],
    ['Barnaby', 'Strike it true, Pip. One spark is all a lamp ever asks for.'],
  ],
  hasFlint: [
    ['Barnaby', 'Go on, then. The lamp room’s waiting, and so’s the Meridian.'],
  ],
  lit: [
    ['Barnaby', 'Look at her shine! You did it, Pip. The old keeper would be proud.'],
  ],
};

export const LINES = {
  intro: ['Pip', 'Dusk already... The Meridian will be at the rocks by moonrise. I have to light the lamp — but the chest is locked and I have no spark.'],
  matEmpty: ['Pip', 'Just a doormat. Worn thin by forty years of keeper’s boots.'],
  matKey: ['Pip', 'Under the mat — a brass key! The keeper hid it where nobody looks.'],
  chestLocked: ['Pip', 'Locked tight. The brass key must be somewhere around here.'],
  chestOpen: ['Pip', 'The oil can! Full, by the weight of it. One problem solved.'],
  chestDone: ['Pip', 'Empty now, except for dust and the smell of old rope.'],
  doorLocked: ['Pip', 'The keeper’s door is shut — but the lamp room is up top, outside. I need oil and a spark first.'],
  lampNoOil: ['Pip', 'The lamp room is dark and dry. Without oil, there’s nothing to burn.'],
  lampNoFlint: ['Pip', 'The lamp is oiled and ready... but I have no spark. Barnaby keeps a striker.'],
  lampLit: ['Pip', 'It catches! The wick takes, the glass warms, and the beam rolls out over the sea like a slow golden arm.'],
  walkBlocked: ['Pip', 'Not that way — the cliff edge is no place for a shortcut.'],
  wrongItem: ['Pip', 'That won’t help here.'],
  keyUsed: ['Pip', 'The key turns with a rusty click. The chest is open!'],
  oilUsed: ['Pip', 'I pour the oil into the lamp’s reservoir. It glugs, dark and ready.'],
  flintUsed: ['Pip', 'Strike — a spark jumps, the wick catches, and the lamp room floods with gold.'],
};
