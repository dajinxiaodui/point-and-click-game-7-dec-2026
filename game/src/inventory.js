// The Last Light — inventory strip: two slots, click to hold an item,
// click again (or press its number key) to put it down.

import { ITEMS, INVENTORY_SLOTS } from './config.js';

export function createInventory(state, slotsEl, onSelect) {
  // The strip always shows exactly INVENTORY_SLOTS slots: filled ones hold
  // an object, empty ones show a faint "empty pocket" label.
  function render() {
    slotsEl.innerHTML = '';
    for (let i = 0; i < INVENTORY_SLOTS; i++) {
      const id = state.inventory[i];
      const button = document.createElement('button');
      button.className = 'slot' + (id ? '' : ' empty');
      if (id) {
        const item = ITEMS[id];
        button.dataset.item = id;
        button.innerHTML =
          `<span class="key">${item.keyHint}</span>${item.icon}<span class="name">${item.name}</span>`;
        button.setAttribute('aria-label', item.name);
        if (state.selected === id) button.classList.add('selected');
        button.addEventListener('click', (event) => {
          event.stopPropagation();
          select(id);
        });
      } else {
        button.innerHTML = '<span>empty pocket</span>';
        button.disabled = true;
      }
      slotsEl.appendChild(button);
    }
  }

  function select(id) {
    state.selected = state.selected === id ? null : id;
    render();
    if (onSelect) onSelect(state.selected);
  }

  function selectByKey(key) {
    const item = Object.values(ITEMS).find((entry) => entry.keyHint === key);
    if (item && state.inventory.includes(item.id)) select(item.id);
  }

  function clearSelection() {
    if (state.selected !== null) {
      state.selected = null;
      render();
    }
  }

  render();
  return { render, select, selectByKey, clearSelection };
}
