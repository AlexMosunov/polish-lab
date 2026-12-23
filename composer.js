// The keyboard draft and tile order survive a mode switch independently.
let blocksOnly = query.has("blocks");
function composition(item) {
  const data = WordBlocks[item?.polish];
  if (!data) return;
  const attempt = attemptFor(item);
  if (!attempt.composer)
    attempt.composer = {
      tiles: blocksOnly,
      words: false,
      order: BlockBuilder.shuffle(data.blocks),
      selected: [],
      hints: 0,
    };
  return attempt.composer;
}
function activeTiles(item, state) {
  const task = WordBlocks[item.polish];
  return state.words ? task.words : task.blocks;
}
function currentAnswer(item) {
  const state = composition(item);
  return state?.tiles
    ? BlockBuilder.assemble(activeTiles(item, state), state.selected)
    : $("draft").value;
}
function renderComposer(item) {
  const state = composition(item);
  $("composer").hidden = !state;
  $("draft").hidden = !item || !!state?.tiles;
  if (!state) return;
  const { hints } = WordBlocks[item.polish];
  const blocks = activeTiles(item, state);
  $("restartTiles").textContent = state.words
    ? label("Почати заново з фраз", "Ułóż od nowa z fraz")
    : label("Почати заново зі слів", "Ułóż od nowa ze słów");
  if (state.tiles) attemptFor(item).assisted = true;
  $("keyboardMode").setAttribute("aria-pressed", String(!state.tiles));
  $("tileMode").setAttribute("aria-pressed", String(state.tiles));
  $("board").hidden = !state.tiles;
  const tile = (id) => {
    const button = document.createElement("button");
    button.textContent = blocks[id];
    button.dataset.id = id;
    button.onclick = () => {
      state.selected = BlockBuilder.toggle(state.selected, id);
      refreshComposer(item);
    };
    return button;
  };
  $("sentence").replaceChildren(...state.selected.map(tile));
  $("bank").replaceChildren(
    ...state.order.filter((id) => !state.selected.includes(id)).map(tile),
  );
  $("emptyBoard").hidden = !!state.selected.length;
  $("clearBoard").hidden = !state.selected.length;
  $("clues").hidden = state.tiles || !state.hints;
  $("clues").textContent = hints.slice(0, state.hints).join("  ·  ");
  $("getHint").disabled = state.hints >= hints.length;
  $("getHint").textContent =
    label("Підказка", "Podpowiedź") +
    " · " +
    state.hints +
    " / " +
    hints.length;
}
function refreshComposer(item) {
  attemptFor(item).status = "";
  renderComposer(item);
  renderResult(item);
}
function setMode(tiles) {
  const item = tasks()[practiceIndex];
  const state = composition(item);
  if (state.tiles === tiles) return;
  state.tiles = tiles;
  renderPractice();
  refreshComposer(item);
}
$("keyboardMode").onclick = () => setMode(false);
$("tileMode").onclick = () => setMode(true);
$("restartTiles").onclick = () => {
  const item = tasks()[practiceIndex];
  const state = composition(item);
  // Positions are specific to a layout. Keep the draft and hints for this task.
  state.words = !state.words;
  state.selected = [];
  state.order = BlockBuilder.shuffle(activeTiles(item, state));
  refreshComposer(item);
};
$("clearBoard").onclick = () => {
  const item = tasks()[practiceIndex];
  composition(item).selected = [];
  refreshComposer(item);
};
$("getHint").onclick = () => {
  const item = tasks()[practiceIndex];
  attemptFor(item).assisted = true;
  composition(item).hints++;
  renderComposer(item);
};

// Derive feedback from the current selection so restored attempts behave alike.
function tileFeedback(item, state) {
  const task = WordBlocks[item.polish];
  const blocks = state.words ? task.words : task.blocks;
  return Answers.checkTiles(
    state.selected.map((id) => blocks[id]),
    item.polish,
    WritingTasks[item.polish]?.alternatives,
  );
}

function markSwap(pair) {
  $("swapTiles").hidden = !pair;
  Array.from($("sentence").children).forEach((button, index) => {
    if (pair?.includes(index)) button.setAttribute("aria-invalid", "true");
    else button.removeAttribute("aria-invalid");
  });
}

$("swapTiles").onclick = () => {
  const item = tasks()[practiceIndex];
  const state = composition(item);
  const pair = tileFeedback(item, state).swap;
  if (!pair) return;
  const [a, b] = pair;
  const ids = state.selected;
  [ids[a], ids[b]] = [ids[b], ids[a]];
  refreshComposer(item);
  $("verify").focus();
};
