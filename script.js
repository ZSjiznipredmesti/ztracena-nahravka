"use strict";

const intro = document.querySelector("#intro");
const game = document.querySelector("#game");
const startButton = document.querySelector("#start-game");
const backButton = document.querySelector("#back-to-intro");
const openRhythm = document.querySelector("#open-rhythm");
const openArchive = document.querySelector("#open-archive");
const openRecordings = document.querySelector("#open-recordings");
const backToRhythm = document.querySelector("#back-to-rhythm");
const openMessage = document.querySelector("#open-message");
const backToRecordings = document.querySelector("#back-to-recordings");
const openDetective = document.querySelector("#open-detective");
const backToMessage = document.querySelector("#back-to-message");
const openInstrumentListening = document.querySelector("#open-instrument-listening");
const openFinale = document.querySelector("#open-finale");
const backToDetective = document.querySelector("#back-to-detective");
const backToInstrumentListening = document.querySelector("#back-to-instrument-listening");

const instruments = [
  { name: "Housle", group: "strunné", image: "01-housle.webp" },
  { name: "Trubka", group: "dechové", image: "02-trubka.jpg" },
  { name: "Triangl", group: "bicí", image: "03-triangl.jpg" },
  { name: "Kytara", group: "strunné", image: "04-kytara.jpg" },
  { name: "Dudy", group: "dechové", image: "05-dudy.jpg" },
  { name: "Činely", group: "bicí", image: "06-cinely.jpg" },
  { name: "Cimbál", group: "strunné", image: "07-cimbal.jpg" },
  { name: "Saxofon", group: "dechové", image: "08-saxofon.jpg" },
  { name: "Tamburína", group: "bicí", image: "09-tamburina.jpg" },
  { name: "Harfa", group: "strunné", image: "10-harfa.jpg" },
  { name: "Zobcová flétna", group: "dechové", image: "11-fletna.jpg" },
  { name: "Vozembouch", group: "bicí", image: "12-vozembouch.png" },
  { name: "Klarinet", group: "dechové", image: "13-klarinet.jpg" },
  { name: "Violoncello", group: "strunné", image: "14-violoncello.jpg" },
  { name: "Buben", group: "bicí", image: "15-buben.jpg" },
];
const names = instruments.map(({ name }) => name).sort((a, b) => a.localeCompare(b, "cs"));
const groups = ["strunné", "dechové", "bicí"];
const archiveNumber = instruments.reduce((sum, { group }, index) => {
  return group === "strunné" ? sum + index + 1 : sum;
}, 0) / 2;

// Délky v jednotkách osminové noty.
const notation = {
  C: { units: 8, id: "note-whole", label: "celá nota" },
  P: { units: 4, id: "note-half", label: "půlová nota" },
  Q: { units: 2, id: "note-quarter", label: "čtvrťová nota" },
  E: { units: 1, id: "note-eighth", label: "osminová nota" },
  rC: { units: 8, id: "rest-whole", label: "celá pomlka" },
  rP: { units: 4, id: "rest-half", label: "půlová pomlka" },
  rQ: { units: 2, id: "rest-quarter", label: "čtvrťová pomlka" },
  rE: { units: 1, id: "rest-eighth", label: "osminová pomlka" },
};
const rhythmChoices = ["Správně", "Příliš mnoho dob", "Příliš málo dob"];
const measures = [
  { beats: 2, symbols: ["P", "Q"] },
  { beats: 3, symbols: ["Q", "rQ", "E", "E"] },
  { beats: 4, symbols: ["C"] },
  { beats: 3, symbols: ["P", "E"] },
  { beats: 2, symbols: ["E", "rE", "Q"] },
  { beats: 4, symbols: ["rC"] },
  { beats: 4, symbols: ["P", "Q", "rQ", "E"] },
  { beats: 2, symbols: ["Q", "rE"] },
  { beats: 3, symbols: ["rP", "Q"] },
  { beats: 3, symbols: ["P", "Q", "rE", "E"] },
].map(({ beats, symbols }, index) => {
  const units = symbols.reduce((sum, symbol) => sum + notation[symbol].units, 0);
  const difference = units - beats * 2;
  const verdict = difference === 0 ? rhythmChoices[0] : rhythmChoices[difference > 0 ? 1 : 2];
  return { number: index + 1, beats, symbols, verdict };
});
const rhythmNumber = measures
  .filter(({ verdict }) => verdict === rhythmChoices[0])
  .reduce((sum, { number }) => sum + number, 0);

const recordings = [
  { file: "01.wav", characteristic: "Sólový klavír" },
  { file: "02.wav", characteristic: "Rap" },
  { file: "03.wav", characteristic: "Symfonický orchestr bez zpěvu" },
  { file: "04.wav", characteristic: "Lidová píseň" },
  { file: "05.wav", characteristic: "Rock" },
];
const recordingChoices = recordings.map(({ characteristic }) => characteristic).sort((a, b) => a.localeCompare(b, "cs"));
const folkRecording = recordings.findIndex(({ characteristic }) => characteristic === "Lidová píseň") + 1;
const rockRecording = recordings.findIndex(({ characteristic }) => characteristic === "Rock") + 1;
const recordingsNumber = folkRecording * rockRecording;

const messageKey = [
  "●●●", "●●━", "●━●", "●━━", "━●●", "━●━",
  "━━●", "━━━", "●●●●", "●●●━", "●●━●", "●●━━",
];
const messageSequence = [4, 9, 7, 3, 11, 10];
const messageNumber = messageSequence[0] + messageSequence[1];
const toneDuration = { "●": 0.15, "━": 0.45 };
const toneGap = 0.15;
const groupGap = 1.6;
const messageTones = [];
let messageDuration = 0;
for (const [groupIndex, number] of messageSequence.entries()) {
  const code = messageKey[number - 1];
  for (const [symbolIndex, symbol] of [...code].entries()) {
    const duration = toneDuration[symbol];
    messageTones.push({ start: messageDuration, duration });
    messageDuration += duration;
    if (symbolIndex < code.length - 1) messageDuration += toneGap;
  }
  if (groupIndex < messageSequence.length - 1) messageDuration += groupGap;
}
messageDuration = Math.round(messageDuration * 1000) / 1000;

const detectiveInstruments = [
  { name: "Klavír", number: 2 },
  { name: "Kytara", number: 4 },
  { name: "Housle", number: 6 },
  { name: "Saxofon", number: 7 },
  { name: "Bicí", number: 9 },
];
const musicians = [
  { name: "Adam", instrument: 9 },
  { name: "Ema", instrument: 6 },
  { name: "David", instrument: 7 },
  { name: "Klára", instrument: 2 },
  { name: "Filip", instrument: 4 },
];
const detectiveNumber = musicians
  .filter(({ name }) => ["Adam", "Ema", "Klára", "Filip"].includes(name))
  .reduce((sum, { instrument }) => sum + instrument, 0);
const instrumentSamples = [
  { file: "poslech-01.wav", name: "Klavír", number: 8 },
  { file: "poslech-02.m4a", name: "Trubka", number: 4 },
  { file: "poslech-03.wav", name: "Buben", number: 5 },
  { file: "poslech-04.m4a", name: "Housle", number: 2 },
  { file: "poslech-05.wav", name: "Zobcová flétna", number: 7 },
  { file: "poslech-06.m4a", name: "Kytara", number: 6 },
];
const instrumentListeningNumber = instrumentSamples[0].number + instrumentSamples[2].number + instrumentSamples[5].number;
const detectiveMarks = [
  { state: "empty", symbol: "", label: "prázdné pole" },
  { state: "check", symbol: "✓", label: "fajfka" },
  { state: "cross", symbol: "✕", label: "křížek" },
];
const finaleMedia = {
  file: "./video/finale.mp4",
  artist: "Michael Jackson",
};
const finalePassword = "RYTMUS";
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const archiveForm = document.querySelector("#archive-form");
const archiveGrid = document.querySelector("#archive-grid");
const checkArchive = document.querySelector("#check-archive");
const archiveFeedback = document.querySelector("#archive-feedback");
const numberPanel = document.querySelector("#archive-number-panel");
const numberForm = document.querySelector("#archive-number-form");
const numberInput = document.querySelector("#archive-number");
const checkNumber = document.querySelector("#check-archive-number");
const numberFeedback = document.querySelector("#archive-number-feedback");
const rhythmForm = document.querySelector("#rhythm-form");
const rhythmGrid = document.querySelector("#rhythm-grid");
const checkRhythm = document.querySelector("#check-rhythm");
const rhythmFeedback = document.querySelector("#rhythm-feedback");
const rhythmNumberPanel = document.querySelector("#rhythm-number-panel");
const rhythmNumberForm = document.querySelector("#rhythm-number-form");
const rhythmNumberInput = document.querySelector("#rhythm-number");
const checkRhythmNumber = document.querySelector("#check-rhythm-number");
const rhythmNumberFeedback = document.querySelector("#rhythm-number-feedback");
const recordingsForm = document.querySelector("#recordings-form");
const recordingsGrid = document.querySelector("#recordings-grid");
const checkRecordings = document.querySelector("#check-recordings");
const recordingsFeedback = document.querySelector("#recordings-feedback");
const recordingsMediaStatus = document.querySelector("#recordings-media-status");
const recordingsNumberPanel = document.querySelector("#recordings-number-panel");
const recordingsNumberForm = document.querySelector("#recordings-number-form");
const recordingsNumberInput = document.querySelector("#recordings-number");
const checkRecordingsNumber = document.querySelector("#check-recordings-number");
const recordingsNumberFeedback = document.querySelector("#recordings-number-feedback");
const messageKeyDisplay = document.querySelector("#message-key");
const messageFields = document.querySelector("#message-fields");
const messageForm = document.querySelector("#message-form");
const checkMessage = document.querySelector("#check-message");
const messageFeedback = document.querySelector("#message-feedback");
const playMessageButton = document.querySelector("#play-message");
const pauseMessageButton = document.querySelector("#pause-message");
const messagePositionSlider = document.querySelector("#message-position");
messagePositionSlider.max = String(messageDuration);
const messagePlaybackFeedback = document.querySelector("#message-playback-feedback");
const messageNumberPanel = document.querySelector("#message-number-panel");
const messageNumberForm = document.querySelector("#message-number-form");
const messageNumberInput = document.querySelector("#message-number");
const checkMessageNumber = document.querySelector("#check-message-number");
const messageNumberFeedback = document.querySelector("#message-number-feedback");
const detectiveColumnRow = document.querySelector("#detective-columns");
const detectiveRows = document.querySelector("#detective-rows");
const checkDetective = document.querySelector("#check-detective");
const clearDetective = document.querySelector("#clear-detective");
const detectiveFeedback = document.querySelector("#detective-feedback");
const detectiveNumberPanel = document.querySelector("#detective-number-panel");
const detectiveNumberForm = document.querySelector("#detective-number-form");
const detectiveNumberInput = document.querySelector("#detective-number");
const checkDetectiveNumbers = document.querySelector("#check-detective-numbers");
const detectiveNumberFeedback = document.querySelector("#detective-number-feedback");
const instrumentListeningForm = document.querySelector("#instrument-listening-form");
const instrumentListeningGrid = document.querySelector("#instrument-listening-grid");
const instrumentListeningMediaStatus = document.querySelector("#instrument-listening-media-status");
const checkInstrumentListening = document.querySelector("#check-instrument-listening");
const instrumentListeningFeedback = document.querySelector("#instrument-listening-feedback");
const instrumentListeningNumberPanel = document.querySelector("#instrument-listening-number-panel");
const instrumentListeningNumberForm = document.querySelector("#instrument-listening-number-form");
const instrumentListeningInput = document.querySelector("#instrument-listening-number");
const checkInstrumentListeningNumber = document.querySelector("#check-instrument-listening-number");
const instrumentListeningNumberFeedback = document.querySelector("#instrument-listening-number-feedback");
const finaleNumbers = document.querySelector("#finale-numbers");
const finaleStation = document.querySelector("#finale-station");
const finalePuzzle = document.querySelector("#finale-puzzle");
const finaleAlphabet = document.querySelector("#finale-alphabet");
const finalePasswordForm = document.querySelector("#finale-password-form");
const finalePasswordInput = document.querySelector("#finale-password");
const unlockFinaleVideo = document.querySelector("#unlock-finale-video");
const finalePasswordFeedback = document.querySelector("#finale-password-feedback");
const finaleReveal = document.querySelector("#finale-reveal");
const finaleVideoTitle = document.querySelector("#finale-video-title");
const finaleVideo = document.querySelector("#finale-video");
const finaleVideoPlaceholder = document.querySelector("#finale-video-placeholder");
const finaleArtistForm = document.querySelector("#finale-artist-form");
const finaleArtistFields = document.querySelector("#finale-artist-fields");
const checkFinaleArtist = document.querySelector("#check-finale-artist");
const finaleArtistFeedback = document.querySelector("#finale-artist-feedback");
const finaleVictory = document.querySelector("#finale-victory");
const finaleVictoryTitle = document.querySelector("#finale-victory-title");
const retryFinale = document.querySelector("#retry-finale");
const finaleConfetti = document.querySelector("#finale-confetti");
const numberCount = document.querySelector("#number-count");
const foundNumbers = document.querySelector("#found-numbers");
const stations = [
  { name: "archive", panel: "#archive-station", title: "#game-title", step: "#archive-step" },
  { name: "rhythm", panel: "#rhythm-station", title: "#rhythm-title", step: "#rhythm-step" },
  { name: "recordings", panel: "#recordings-station", title: "#recordings-title", step: "#recordings-step" },
  { name: "message", panel: "#message-station", title: "#message-title", step: "#message-step" },
  { name: "detective", panel: "#detective-station", title: "#detective-title", step: "#detective-step" },
  { name: "instrumentListening", panel: "#instrument-listening-station", title: "#instrument-listening-title", step: "#instrument-listening-step" },
  { name: "finale", panel: "#finale-station", title: "#finale-title", step: "#finale-step" },
].map(({ name, panel, title, step }) => ({
  name,
  panel: document.querySelector(panel),
  title: document.querySelector(title),
  step: document.querySelector(step),
}));
const archiveStatus = document.querySelector("#archive-step-status");
const rhythmStatus = document.querySelector("#rhythm-step-status");
const recordingsStatus = document.querySelector("#recordings-step-status");
const messageStatus = document.querySelector("#message-step-status");
const detectiveStatus = document.querySelector("#detective-step-status");
const instrumentListeningStatus = document.querySelector("#instrument-listening-step-status");
const finaleStatus = document.querySelector("#finale-step-status");
const restartButton = document.querySelector("#restart-game");
const archiveStorageKey = "ztracena-nahravka:archive:v1";
const rhythmStorageKey = "ztracena-nahravka:rhythm:v1";
const recordingsStorageKey = "ztracena-nahravka:recordings:v1";
const messageStorageKey = "ztracena-nahravka:message:v1";
const detectiveStorageKey = "ztracena-nahravka:detective:v1";
const detectiveBoardStorageKey = "ztracena-nahravka:detective-board:v1";
const instrumentListeningStorageKey = "ztracena-nahravka:instrument-listening:v1";
const finaleStorageKey = "ztracena-nahravka:finale:v1";
const preview = null;
const previewIndex = ["archiv", "trezor", "nahravky", "zprava", "detektiv", "nastroje", "finale"].indexOf(preview);
const isPreview = previewIndex >= 0;
let phase = isPreview
  ? (preview === "archiv" ? "number" : "complete")
  : loadTaskPhase(archiveStorageKey);
let rhythmPhase = previewIndex >= 2 ? "complete" : "matching";
if (!isPreview && phase === "complete") rhythmPhase = loadTaskPhase(rhythmStorageKey);
let recordingsPhase = previewIndex >= 3 ? "complete" : "matching";
if (!isPreview && rhythmPhase === "complete") recordingsPhase = loadTaskPhase(recordingsStorageKey);
let messagePhase = previewIndex >= 4 ? "complete" : "matching";
if (!isPreview && recordingsPhase === "complete") messagePhase = loadTaskPhase(messageStorageKey);
let detectivePhase = previewIndex >= 5 ? "complete" : "matching";
if (!isPreview && messagePhase === "complete") detectivePhase = loadTaskPhase(detectiveStorageKey);
let instrumentListeningPhase = previewIndex >= 6 ? "complete" : "matching";
if (!isPreview && detectivePhase === "complete") instrumentListeningPhase = loadTaskPhase(instrumentListeningStorageKey);
const savedFinalePhase = instrumentListeningPhase === "complete" ? readGameStorage(finaleStorageKey) : null;
let finalePhase = savedFinalePhase === "video" || savedFinalePhase === "complete" ? savedFinalePhase : "password";
let messageAudioContext;
let messageAudioBuffer;
let messagePlayback;
let messagePosition = 0;

function readGameStorage(storageKey) {
  if (isPreview) return null;
  try {
    return localStorage.getItem(storageKey);
  } catch {
    // The game can also run when the browser blocks storage.
  }
  return null;
}

function writeGameStorage(storageKey, value) {
  if (isPreview) return;
  try {
    if (value === null) localStorage.removeItem(storageKey);
    else localStorage.setItem(storageKey, value);
  } catch {
    // In-memory progress still works for the open page.
  }
}

function loadTaskPhase(storageKey) {
  const saved = readGameStorage(storageKey);
  return saved === "number" || saved === "complete" ? saved : "matching";
}

function saveTaskPhase(storageKey, phase) {
  writeGameStorage(storageKey, phase === "matching" ? null : phase);
}

function addSelect(card, id, labelText, choices) {
  const label = document.createElement("label");
  label.htmlFor = id;
  label.textContent = labelText;

  const select = document.createElement("select");
  select.id = id;
  select.name = id;
  select.required = true;
  select.add(new Option("Vyberte…", ""));
  for (const choice of choices) select.add(new Option(choice, choice));
  card.append(label, select);
  return select;
}

const cards = instruments.map(({ image }, index) => {
  const number = index + 1;
  const card = document.createElement("fieldset");
  card.className = "archive-card";
  const legend = document.createElement("legend");
  legend.textContent = `Obrázek ${number}`;
  const photo = document.createElement("img");
  photo.src = `./images/${image}`;
  photo.alt = `Hudební nástroj na obrázku ${number}`;
  photo.width = 480;
  photo.height = 300;
  card.append(legend, photo);

  const instrumentSelect = addSelect(card, `instrument-${number}`, "Nástroj", names);
  const groupSelect = addSelect(card, `group-${number}`, "Skupina", groups);
  archiveGrid.append(card);
  return { card, photo, instrumentSelect, groupSelect };
});

const rhythmCards = measures.map(({ number, beats, symbols }) => {
  const card = document.createElement("fieldset");
  card.className = "rhythm-card";
  const legend = document.createElement("legend");
  legend.textContent = `Zápis ${number}`;

  const score = document.createElement("div");
  score.className = "rhythm-notation";
  score.setAttribute("role", "img");
  score.setAttribute("aria-label", `Takt ${beats}/4. ${symbols.map((symbol) => notation[symbol].label).join(", ")}.`);

  const meter = document.createElement("span");
  meter.className = "rhythm-meter";
  for (const digit of [beats, 4]) {
    const line = document.createElement("span");
    line.textContent = digit;
    meter.append(line);
  }
  score.append(meter);

  const svgNamespace = "http://www.w3.org/2000/svg";
  for (const symbol of symbols) {
    const icon = document.createElementNS(svgNamespace, "svg");
    icon.setAttribute("class", "rhythm-symbol");
    icon.setAttribute("viewBox", "0 0 32 44");
    icon.setAttribute("aria-hidden", "true");
    const drawing = document.createElementNS(svgNamespace, "use");
    drawing.setAttribute("href", `#${notation[symbol].id}`);
    icon.append(drawing);
    score.append(icon);
  }

  card.append(legend, score);
  const select = addSelect(card, `rhythm-answer-${number}`, "Hodnocení zápisu", rhythmChoices);
  rhythmGrid.append(card);
  return { card, select };
});

function createRecordingCards(items, grid, prefix, label, choices, updateAvailability) {
  const cards = items.map(({ file }, index) => {
    const number = index + 1;
    const card = document.createElement("fieldset");
    card.className = "recording-card";
    const legend = document.createElement("legend");
    legend.textContent = `Ukázka ${number}`;

    const player = document.createElement("audio");
    player.controls = true;
    player.preload = "metadata";
    player.hidden = true;
    player.setAttribute("aria-label", `Přehrávač ukázky ${number}`);
    const placeholder = document.createElement("p");
    placeholder.className = "recording-placeholder";
    placeholder.textContent = "Ukázka se načítá…";

    card.append(legend, player, placeholder);
    const select = addSelect(card, `${prefix}-${number}`, label, choices);
    grid.append(card);

    player.addEventListener("loadedmetadata", updateAvailability);
    player.addEventListener("error", updateAvailability);
    player.addEventListener("play", () => {
      for (const { player: otherPlayer } of cards) {
        if (otherPlayer !== player && !otherPlayer.paused) otherPlayer.pause();
      }
    });
    return { card, file, player, placeholder, select };
  });
  return cards;
}

const recordingCards = createRecordingCards(recordings, recordingsGrid, "recording-answer",
  "Charakteristika", recordingChoices, updateRecordingAvailability);
const instrumentChoices = instrumentSamples.map(({ name }) => name).sort((a, b) => a.localeCompare(b, "cs"));
const instrumentListeningCards = createRecordingCards(instrumentSamples, instrumentListeningGrid, "instrument-listening-answer",
  "Nástroj", instrumentChoices, updateInstrumentListeningAvailability);
instrumentListeningCards.forEach((sample, index) => {
  const number = document.createElement("p");
  number.className = "instrument-listening-tag";
  number.textContent = `Číslo nástroje: ${instrumentSamples[index].number}`;
  number.hidden = true;
  sample.card.append(number);
  sample.number = number;
});

messageKey.forEach((code, index) => {
  const entry = document.createElement("div");
  const number = document.createElement("dt");
  number.textContent = String(index + 1);
  const pattern = document.createElement("dd");
  const symbols = document.createElement("span");
  symbols.className = "message-pattern";
  symbols.setAttribute("role", "img");
  symbols.setAttribute("aria-label", [...code].map((symbol) => symbol === "●" ? "tečka" : "čárka").join(", "));
  for (const symbol of code) {
    const mark = document.createElement("span");
    mark.textContent = symbol;
    symbols.append(mark);
  }
  pattern.append(symbols);
  entry.append(number, pattern);
  messageKeyDisplay.append(entry);
});

const messageInputs = messageSequence.map((_, index) => {
  const number = index + 1;
  const label = document.createElement("label");
  label.textContent = `${number}. číslo`;
  const input = document.createElement("input");
  input.name = `message-answer-${number}`;
  input.inputMode = "numeric";
  input.autocomplete = "off";
  input.required = true;
  label.append(input);
  messageFields.append(label);
  return input;
});

for (const column of detectiveInstruments) {
  const heading = document.createElement("th");
  heading.scope = "col";
  heading.classList.add("detective-column-heading", "detective-instruments");

  const name = document.createElement("span");
  name.className = "detective-column-name";
  name.textContent = column.name;
  const number = document.createElement("span");
  number.className = "detective-column-number";
  number.textContent = String(column.number);
  heading.append(name, number);
  detectiveColumnRow.append(heading);
}

const detectiveCells = musicians.flatMap((musician) => {
  const row = detectiveRows.insertRow();
  const name = document.createElement("th");
  name.scope = "row";
  name.className = "detective-person";
  name.textContent = musician.name;
  row.append(name);

  return detectiveInstruments.map((column) => {
    const tableCell = row.insertCell();
    const button = document.createElement("button");
    button.type = "button";
    button.className = "detective-cell";
    const symbol = document.createElement("span");
    symbol.setAttribute("aria-hidden", "true");
    button.append(symbol);
    tableCell.append(button);

    const cell = {
      button,
      symbol,
      description: `${musician.name}, ${column.name}`,
      expected: musician.instrument === column.number,
      mark: 0,
    };
    button.addEventListener("click", () => {
      if (latestStationIndex() < 4 || detectivePhase !== "matching") return;
      markDetectiveCell(cell, (cell.mark + 1) % detectiveMarks.length);
      writeGameStorage(detectiveBoardStorageKey, detectiveCells.map(({ mark }) => mark).join(""));
      showFeedback(detectiveFeedback, "");
    });
    return cell;
  });
});

function markDetectiveCell(cell, mark) {
  const { state, symbol, label } = detectiveMarks[mark];
  cell.mark = mark;
  cell.button.dataset.mark = state;
  cell.symbol.textContent = symbol;
  cell.button.setAttribute("aria-label", `${cell.description}, ${label}`);
}

let savedDetectiveBoard = messagePhase === "complete" ? readGameStorage(detectiveBoardStorageKey) : null;
if (savedDetectiveBoard?.length === detectiveCells.length * 2) {
  savedDetectiveBoard = savedDetectiveBoard.match(/.{10}/g).map((row) => row.slice(0, 5)).join("");
}
const validDetectiveBoard = savedDetectiveBoard?.length === detectiveCells.length && /^[012]+$/.test(savedDetectiveBoard);
detectiveCells.forEach((cell, index) => markDetectiveCell(cell, validDetectiveBoard ? Number(savedDetectiveBoard[index]) : 0));

function clearDetectiveBoard() {
  detectiveCells.forEach((cell) => markDetectiveCell(cell, 0));
  writeGameStorage(detectiveBoardStorageKey, null);
}

for (const [index, letter] of [...alphabet].entries()) {
  const entry = document.createElement("div");
  const name = document.createElement("dt");
  name.textContent = letter;
  const number = document.createElement("dd");
  number.textContent = String(index + 1);
  entry.append(name, number);
  finaleAlphabet.append(entry);
}

const finaleLetters = [];
for (const [wordIndex, word] of finaleMedia.artist.normalize("NFC").trim().split(/\s+/).entries()) {
  const group = document.createElement("div");
  group.className = "finale-artist-word";
  group.setAttribute("role", "group");
  group.setAttribute("aria-label", `Slovo ${wordIndex + 1}`);
  let letterIndex = 0;
  for (const letter of word) {
    if (!/\p{L}/u.test(letter)) {
      const separator = document.createElement("span");
      separator.textContent = letter;
      group.append(separator);
      continue;
    }

    const input = document.createElement("input");
    const index = finaleLetters.length;
    input.className = "finale-artist-letter";
    input.name = `artist-letter-${index + 1}`;
    input.autocomplete = "off";
    input.spellcheck = false;
    input.setAttribute("autocapitalize", "characters");
    input.setAttribute("aria-label", `Písmeno ${++letterIndex}, slovo ${wordIndex + 1}`);
    input.addEventListener("focus", () => input.select());
    input.addEventListener("input", (event) => {
      if (!event.isComposing) enterArtistLetters(index, input.value);
    });
    input.addEventListener("compositionend", () => enterArtistLetters(index, input.value));
    input.addEventListener("keydown", (event) => {
      if (event.key !== "Backspace" || input.value || index === 0) return;
      event.preventDefault();
      finaleLetters[index - 1].input.focus();
    });
    input.addEventListener("paste", (event) => {
      event.preventDefault();
      const letters = event.clipboardData?.getData("text") ?? "";
      if (letters) enterArtistLetters(index, letters, true);
    });
    group.append(input);
    finaleLetters.push({ input, letter });
  }
  finaleArtistFields.append(group);
}

function enterArtistLetters(index, text, paste = false) {
  const letters = text.normalize("NFC").match(/\p{L}/gu) ?? [];
  showFeedback(finaleArtistFeedback, "");
  if (!letters.length) {
    if (!paste) finaleLetters[index].input.value = "";
    return;
  }
  const start = paste && letters.length === finaleLetters.length ? 0 : index;
  const end = Math.min(start + letters.length, finaleLetters.length);
  for (let position = start; position < end; position++) {
    const letter = letters[position - start];
    const uppercase = letter.toLocaleUpperCase("cs");
    finaleLetters[position].input.value = [...uppercase].length === 1 ? uppercase : letter;
  }
  const next = finaleLetters[Math.min(end, finaleLetters.length - 1)].input;
  next.focus();
  if (end === finaleLetters.length) next.select();
}

function finaleVideoIsReady() {
  return !finaleVideo.error && finaleVideo.readyState >= HTMLMediaElement.HAVE_METADATA &&
    finaleVideo.videoWidth > 0 && Number.isFinite(finaleVideo.duration) && finaleVideo.duration > 0;
}

function loadFinaleVideo() {
  if (finalePhase !== "password" && !finaleVideo.hasAttribute("src")) finaleVideo.src = finaleMedia.file;
}

function pauseFinaleVideo() {
  if (!finaleVideo.paused) finaleVideo.pause();
}

function celebrateFinale() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const colors = ["#d7931d", "#347c57", "#d06a52", "#8272b0"];
  for (let index = 0; index < 32; index++) {
    const piece = document.createElement("span");
    piece.style.setProperty("--position", `${(index * 37) % 100}%`);
    piece.style.setProperty("--color", colors[index % colors.length]);
    piece.style.setProperty("--delay", `${(index % 8) * 55}ms`);
    piece.addEventListener("animationend", () => piece.remove(), { once: true });
    finaleConfetti.append(piece);
  }
}

function isRecordingReady({ player }) {
  return !player.error && player.readyState >= HTMLMediaElement.HAVE_METADATA &&
    Number.isFinite(player.duration) && player.duration > 0;
}

function updateAudioAvailability(cards, status, ...buttons) {
  let allReady = true;
  let missing = false;
  for (const recording of cards) {
    const ready = isRecordingReady(recording);
    const unavailable = !ready && (recording.player.error || recording.player.readyState >= HTMLMediaElement.HAVE_METADATA);
    allReady &&= ready;
    missing ||= Boolean(unavailable);
    recording.player.hidden = !ready;
    recording.placeholder.hidden = ready;
    recording.placeholder.textContent = unavailable
      ? "Zvuková ukázka není dostupná."
      : "Ukázka se načítá…";
  }
  for (const button of buttons) button.disabled = !allReady;
  const message = allReady ? "" : missing
    ? "Ověření se zpřístupní, až budou dostupné všechny zvukové ukázky."
    : "Zvukové ukázky se načítají…";
  if (status.textContent !== message) showFeedback(status, message);
}

function updateRecordingAvailability() {
  updateAudioAvailability(recordingCards, recordingsMediaStatus, checkRecordings, checkRecordingsNumber);
}

function updateInstrumentListeningAvailability() {
  updateAudioAvailability(instrumentListeningCards, instrumentListeningMediaStatus,
    checkInstrumentListening, checkInstrumentListeningNumber);
}

function loadRecordings(cards, updateAvailability) {
  for (const { file, player } of cards) {
    if (!player.hasAttribute("src")) player.src = `./audio/${file}`;
  }
  updateAvailability();
}

function pauseRecordings() {
  for (const { player } of [...recordingCards, ...instrumentListeningCards]) {
    if (!player.paused) player.pause();
  }
}

function setMessageControls(playing) {
  playMessageButton.disabled = playing;
  pauseMessageButton.disabled = !playing;
}

function setMessagePosition(position) {
  messagePosition = Math.max(0, Math.min(messageDuration, position));
  messagePositionSlider.value = String(messagePosition);
}

function currentMessagePosition(playback) {
  if (playback.startTime === undefined) return playback.offset;
  return playback.offset + Math.max(0, messageAudioContext.currentTime - playback.startTime);
}

function pauseMessagePlayback() {
  if (!messagePlayback) return;
  const playback = messagePlayback;
  messagePlayback = undefined;
  if (playback.source) playback.source.stop();
  if (playback.frame !== undefined) cancelAnimationFrame(playback.frame);
  setMessagePosition(currentMessagePosition(playback));
  setMessageControls(false);
  showFeedback(messagePlaybackFeedback, "");
}

function createMessageBuffer(context) {
  const sampleRate = context.sampleRate;
  const buffer = context.createBuffer(1, Math.round(messageDuration * sampleRate), sampleRate);
  const samples = buffer.getChannelData(0);
  for (const { start, duration } of messageTones) {
    const first = Math.round(start * sampleRate);
    const last = Math.round((start + duration) * sampleRate);
    for (let index = first; index < last; index++) {
      const elapsed = (index - first) / sampleRate;
      const envelope = Math.min(1, elapsed / 0.008, (duration - elapsed) / 0.012);
      samples[index] = 0.16 * envelope * Math.sin(2 * Math.PI * 520 * elapsed);
    }
  }
  return buffer;
}

async function playMessage(moveFocus = false) {
  if (latestStationIndex() < 3 || messagePlayback) return;

  if (messagePosition >= messageDuration) setMessagePosition(0);
  const playback = { offset: messagePosition };
  messagePlayback = playback;
  setMessageControls(true);
  if (moveFocus) pauseMessageButton.focus();
  showFeedback(messagePlaybackFeedback, "Zpráva se přehrává.");
  try {
    const AudioContext = window.AudioContext ?? window.webkitAudioContext;
    if (!AudioContext) throw new Error("AudioContext unavailable");
    messageAudioContext ??= new AudioContext();
    const context = messageAudioContext;
    if (context.state !== "running") await context.resume();
    if (messagePlayback !== playback) return;

    messageAudioBuffer ??= createMessageBuffer(context);
    const source = context.createBufferSource();
    source.buffer = messageAudioBuffer;
    source.connect(context.destination);
    source.onended = () => {
      source.disconnect();
      if (messagePlayback !== playback) return;
      cancelAnimationFrame(playback.frame);
      messagePlayback = undefined;
      const restoreFocus = document.activeElement === pauseMessageButton;
      setMessageControls(false);
      if (restoreFocus) playMessageButton.focus();
      setMessagePosition(messageDuration);
      showFeedback(messagePlaybackFeedback, "Zpráva dohrála. Můžete si ji pustit znovu.");
    };
    playback.startTime = context.currentTime;
    source.start(playback.startTime, playback.offset);
    playback.source = source;
    function updateProgress() {
      if (messagePlayback !== playback) return;
      setMessagePosition(currentMessagePosition(playback));
      playback.frame = requestAnimationFrame(updateProgress);
    }
    playback.frame = requestAnimationFrame(updateProgress);
  } catch {
    if (messagePlayback !== playback) return;
    const restoreFocus = document.activeElement === pauseMessageButton;
    pauseMessagePlayback();
    if (restoreFocus) playMessageButton.focus();
    showFeedback(messagePlaybackFeedback, "Zvuk se nepodařilo spustit. Zkuste přehrát zprávu znovu.", "error");
  }
}

function showFeedback(element, message, outcome = "") {
  element.textContent = message;
  element.dataset.outcome = outcome;
}

function renderArchive() {
  const matched = phase !== "matching";
  const complete = phase === "complete";
  cards.forEach(({ card, instrumentSelect, groupSelect }, index) => {
    card.disabled = matched;
    if (matched) {
      instrumentSelect.value = instruments[index].name;
      groupSelect.value = instruments[index].group;
    }
  });
  checkArchive.hidden = matched;
  showFeedback(archiveFeedback, matched ? "Všechna přiřazení jsou správně." : "", matched ? "success" : "");
  numberPanel.hidden = !matched;
  numberInput.readOnly = complete;
  checkNumber.hidden = complete;
  if (complete) numberInput.value = String(archiveNumber);
  showFeedback(numberFeedback, complete ? "Tajné číslo jste získali. Notový trezor je odemčený." : "", complete ? "success" : "");
  openRhythm.hidden = !complete;
}

function renderRhythm() {
  const checked = rhythmPhase !== "matching";
  const complete = rhythmPhase === "complete";
  rhythmCards.forEach(({ card, select }, index) => {
    card.disabled = checked;
    if (checked) select.value = measures[index].verdict;
  });
  checkRhythm.hidden = checked;
  showFeedback(rhythmFeedback, checked ? "Všechna hodnocení jsou správně." : "", checked ? "success" : "");
  rhythmNumberPanel.hidden = !checked;
  rhythmNumberInput.readOnly = complete;
  checkRhythmNumber.hidden = complete;
  if (complete) rhythmNumberInput.value = String(rhythmNumber);
  showFeedback(rhythmNumberFeedback, complete ? "Tajné číslo jste získali. Ztracené zvukové nahrávky jsou odemčené." : "", complete ? "success" : "");
  openRecordings.hidden = !complete;
}

function renderRecordings() {
  const checked = recordingsPhase !== "matching";
  const complete = recordingsPhase === "complete";
  recordingCards.forEach(({ select }, index) => {
    select.disabled = checked;
    if (checked) select.value = recordings[index].characteristic;
  });
  checkRecordings.hidden = checked;
  showFeedback(recordingsFeedback, checked ? "Všechna přiřazení jsou správně." : "", checked ? "success" : "");
  recordingsNumberPanel.hidden = !checked;
  recordingsNumberInput.readOnly = complete;
  checkRecordingsNumber.hidden = complete;
  if (complete) recordingsNumberInput.value = String(recordingsNumber);
  showFeedback(recordingsNumberFeedback, complete ? "Tajné číslo jste získali. Zachycená rytmická zpráva je odemčená." : "", complete ? "success" : "");
  openMessage.hidden = !complete;
  updateRecordingAvailability();
}

function renderMessage() {
  const decoded = messagePhase !== "matching";
  const complete = messagePhase === "complete";
  messageInputs.forEach((input, index) => {
    input.disabled = decoded;
    if (decoded) input.value = String(messageSequence[index]);
  });
  checkMessage.hidden = decoded;
  showFeedback(messageFeedback, decoded ? "Posloupnost jste rozluštili správně." : "", decoded ? "success" : "");
  messageNumberPanel.hidden = !decoded;
  messageNumberInput.readOnly = complete;
  checkMessageNumber.hidden = complete;
  if (complete) messageNumberInput.value = String(messageNumber);
  showFeedback(messageNumberFeedback, complete ? "Tajné číslo jste získali. Hudební detektiv je odemčený." : "", complete ? "success" : "");
  openDetective.hidden = !complete;
}

function renderDetective() {
  const checked = detectivePhase !== "matching";
  const complete = detectivePhase === "complete";
  for (const cell of detectiveCells) {
    cell.button.disabled = checked;
    if (checked && cell.expected) markDetectiveCell(cell, 1);
  }
  checkDetective.hidden = checked;
  clearDetective.hidden = checked;
  showFeedback(detectiveFeedback, checked ? "Tabulku jste vyřešili správně." : "", checked ? "success" : "");
  detectiveNumberPanel.hidden = !checked;
  detectiveNumberInput.readOnly = complete;
  if (complete) detectiveNumberInput.value = String(detectiveNumber);
  checkDetectiveNumbers.hidden = complete;
  openInstrumentListening.hidden = !complete;
  showFeedback(detectiveNumberFeedback, complete ? "Poslech nástrojů je odemčený." : "", complete ? "success" : "");
}

function renderInstrumentListening() {
  const checked = instrumentListeningPhase !== "matching";
  const complete = instrumentListeningPhase === "complete";
  instrumentListeningCards.forEach(({ select, number }, index) => {
    select.disabled = checked;
    number.hidden = !checked;
    if (checked) select.value = instrumentSamples[index].name;
  });
  checkInstrumentListening.hidden = checked;
  showFeedback(instrumentListeningFeedback, checked ? "Všechny nástroje jste poznali správně." : "", checked ? "success" : "");
  instrumentListeningNumberPanel.hidden = !checked;
  instrumentListeningInput.readOnly = complete;
  if (complete) instrumentListeningInput.value = String(instrumentListeningNumber);
  checkInstrumentListeningNumber.hidden = complete;
  openFinale.hidden = !complete;
  showFeedback(instrumentListeningNumberFeedback, complete ? "Finále je odemčené." : "", complete ? "success" : "");
  updateInstrumentListeningAvailability();
}

function finaleIsComplete() {
  return finalePhase === "complete" && (isPreview || finaleVideoIsReady());
}

function syncFinaleLayout() {
  const active = !finaleStation.hidden;
  const showingVictory = active && !finaleVictory.hidden;
  game.classList.toggle("show-finale-victory", showingVictory);
  if (showingVictory) game.setAttribute("aria-labelledby", finaleVictoryTitle.id);
  else if (active) game.setAttribute("aria-labelledby", "finale-title");
  return showingVictory;
}

function renderFinale() {
  const revealed = finalePhase !== "password";
  const ready = revealed && finaleVideoIsReady();
  const won = finaleIsComplete();
  const focusVictory = won && finalePuzzle.contains(document.activeElement);
  finalePasswordInput.readOnly = revealed;
  if (revealed) finalePasswordInput.value = finalePassword;
  unlockFinaleVideo.hidden = revealed;
  showFeedback(finalePasswordFeedback, revealed ? "Heslo je správné. Nahrávka je odemčená." : "", revealed ? "success" : "");
  finaleReveal.hidden = !revealed;
  finaleVideo.hidden = !ready;
  finaleVideoPlaceholder.hidden = ready;
  finaleVideoPlaceholder.textContent = finaleVideo.error || finaleVideo.readyState >= HTMLMediaElement.HAVE_METADATA
    ? isPreview
      ? "Video zatím není k dispozici. V náhledu můžete vyzkoušet zadání a kontrolu pracovního jména."
      : "Video zatím není k dispozici. Jméno můžete vyplnit, ověření se zpřístupní po doplnění videa."
    : "Video se načítá…";

  for (const { input } of finaleLetters) {
    input.disabled = !revealed || won;
    if (won) input.value = "";
  }
  checkFinaleArtist.disabled = !revealed || (!ready && !isPreview) || won;
  checkFinaleArtist.hidden = won;
  finalePuzzle.hidden = won;
  finaleVictory.hidden = !won;
  syncFinaleLayout();
  if (focusVictory) finaleVictoryTitle.focus();
}

function renderNumberList(list, numbers) {
  list.replaceChildren();
  for (const number of numbers) {
    const item = document.createElement("li");
    item.textContent = String(number);
    list.append(item);
  }
}

function renderProgress() {
  const archiveComplete = phase === "complete";
  const rhythmComplete = archiveComplete && rhythmPhase === "complete";
  const recordingsComplete = rhythmComplete && recordingsPhase === "complete";
  const messageComplete = recordingsComplete && messagePhase === "complete";
  const detectiveComplete = messageComplete && detectivePhase === "complete";
  const instrumentListeningComplete = detectiveComplete && instrumentListeningPhase === "complete";
  const numbers = [];
  if (archiveComplete) numbers.push(archiveNumber);
  if (rhythmComplete) numbers.push(rhythmNumber);
  if (recordingsComplete) numbers.push(recordingsNumber);
  if (messageComplete) numbers.push(messageNumber);
  if (detectiveComplete) numbers.push(detectiveNumber);
  if (instrumentListeningComplete) numbers.push(instrumentListeningNumber);

  numberCount.textContent = `${numbers.length} ze 6`;
  foundNumbers.hidden = numbers.length === 0;
  renderNumberList(foundNumbers, numbers);
  renderNumberList(finaleNumbers, numbers);
  archiveStatus.textContent = archiveComplete ? "Splněno" : "Odemčeno";
  rhythmStatus.textContent = rhythmComplete ? "Splněno" : archiveComplete ? "Odemčeno" : "Zamčeno";
  rhythmStatus.classList.toggle("step-locked", !archiveComplete);
  recordingsStatus.textContent = recordingsComplete ? "Splněno" : rhythmComplete ? "Odemčeno" : "Zamčeno";
  recordingsStatus.classList.toggle("step-locked", !rhythmComplete);
  messageStatus.textContent = messageComplete ? "Splněno" : recordingsComplete ? "Odemčeno" : "Zamčeno";
  messageStatus.classList.toggle("step-locked", !recordingsComplete);
  detectiveStatus.textContent = detectiveComplete ? "Splněno" : messageComplete ? "Odemčeno" : "Zamčeno";
  detectiveStatus.classList.toggle("step-locked", !messageComplete);
  instrumentListeningStatus.textContent = instrumentListeningComplete ? "Splněno" : detectiveComplete ? "Odemčeno" : "Zamčeno";
  instrumentListeningStatus.classList.toggle("step-locked", !detectiveComplete);
  const finaleComplete = instrumentListeningComplete && finaleIsComplete();
  finaleStatus.textContent = finaleComplete ? "Splněno" : instrumentListeningComplete ? "Odemčeno" : "Zamčeno";
  finaleStatus.classList.toggle("step-locked", !instrumentListeningComplete);
}

function setArchivePhase(nextPhase) {
  phase = nextPhase;
  saveTaskPhase(archiveStorageKey, phase);
  renderArchive();
  renderProgress();
}

function setRhythmPhase(nextPhase) {
  rhythmPhase = nextPhase;
  saveTaskPhase(rhythmStorageKey, rhythmPhase);
  renderRhythm();
  renderProgress();
}

function setRecordingsPhase(nextPhase) {
  recordingsPhase = nextPhase;
  saveTaskPhase(recordingsStorageKey, recordingsPhase);
  renderRecordings();
  renderProgress();
}

function setMessagePhase(nextPhase) {
  messagePhase = nextPhase;
  saveTaskPhase(messageStorageKey, messagePhase);
  renderMessage();
  renderProgress();
}

function setDetectivePhase(nextPhase) {
  detectivePhase = nextPhase;
  saveTaskPhase(detectiveStorageKey, detectivePhase);
  renderDetective();
  renderProgress();
}

function setInstrumentListeningPhase(nextPhase) {
  instrumentListeningPhase = nextPhase;
  saveTaskPhase(instrumentListeningStorageKey, instrumentListeningPhase);
  renderInstrumentListening();
  renderProgress();
}

function setFinalePhase(nextPhase) {
  finalePhase = nextPhase;
  writeGameStorage(finaleStorageKey, finalePhase === "password" ? null : finalePhase);
  renderFinale();
  renderProgress();
}

function latestStationIndex() {
  if (phase !== "complete") return 0;
  if (rhythmPhase !== "complete") return 1;
  if (recordingsPhase !== "complete") return 2;
  if (messagePhase !== "complete") return 3;
  if (detectivePhase !== "complete") return 4;
  return instrumentListeningPhase === "complete" ? 6 : 5;
}

function showStation(name) {
  const requestedIndex = stations.findIndex((station) => station.name === name);
  const activeIndex = Math.min(requestedIndex, latestStationIndex());
  const { name: activeName, title } = stations[activeIndex];
  stations.forEach(({ panel, step }, index) => {
    panel.hidden = index !== activeIndex;
    if (index === activeIndex) step.setAttribute("aria-current", "step");
    else step.removeAttribute("aria-current");
  });
  game.setAttribute("aria-labelledby", title.id);
  pauseRecordings();
  if (activeName === "recordings") loadRecordings(recordingCards, updateRecordingAvailability);
  if (activeName === "instrumentListening") loadRecordings(instrumentListeningCards, updateInstrumentListeningAvailability);
  if (activeName !== "message") pauseMessagePlayback();
  if (activeName === "finale") loadFinaleVideo();
  else pauseFinaleVideo();
  const showingVictory = syncFinaleLayout();
  window.scrollTo(0, 0);
  (showingVictory ? finaleVictoryTitle : title).focus({ preventScroll: true });
}

startButton.addEventListener("click", () => {
  intro.hidden = true;
  game.hidden = false;
  showStation(stations[latestStationIndex()].name);
});

openRhythm.addEventListener("click", () => showStation("rhythm"));
openArchive.addEventListener("click", () => showStation("archive"));
openRecordings.addEventListener("click", () => showStation("recordings"));
backToRhythm.addEventListener("click", () => showStation("rhythm"));
openMessage.addEventListener("click", () => showStation("message"));
backToRecordings.addEventListener("click", () => showStation("recordings"));
openDetective.addEventListener("click", () => showStation("detective"));
backToMessage.addEventListener("click", () => showStation("message"));
openInstrumentListening.addEventListener("click", () => showStation("instrumentListening"));
openFinale.addEventListener("click", () => showStation("finale"));
backToDetective.addEventListener("click", () => showStation("detective"));
backToInstrumentListening.addEventListener("click", () => showStation("instrumentListening"));
playMessageButton.addEventListener("click", () => playMessage(true));
pauseMessageButton.addEventListener("click", () => {
  if (!messagePlayback) return;
  pauseMessagePlayback();
  showFeedback(messagePlaybackFeedback, "Přehrávání pozastaveno.");
  playMessageButton.focus();
});
messagePositionSlider.addEventListener("input", () => {
  const position = messagePositionSlider.valueAsNumber;
  const wasPlaying = Boolean(messagePlayback);
  pauseMessagePlayback();
  setMessagePosition(position);
  if (wasPlaying && position < messageDuration) playMessage();
});

function showIntro() {
  pauseRecordings();
  pauseMessagePlayback();
  pauseFinaleVideo();
  game.hidden = true;
  intro.hidden = false;
  startButton.focus();
}

backButton.addEventListener("click", () => {
  if (isPreview) {
    pauseMessagePlayback();
    pauseFinaleVideo();
    location.href = "./ucitelsky-nahled.html";
    return;
  }
  showIntro();
});

archiveForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (phase !== "matching") return;

  if (cards.some(({ photo }) => photo.complete && !photo.naturalWidth)) {
    showFeedback(archiveFeedback, "Některé obrázky se nepodařilo načíst. Obnovte stránku a zkuste to znovu.", "error");
    return;
  }
  if (cards.some(({ photo }) => !photo.complete)) {
    showFeedback(archiveFeedback, "Obrázky se ještě načítají. Za chvíli zkuste odpovědi zkontrolovat znovu.", "error");
    return;
  }

  const firstEmpty = [...archiveForm.querySelectorAll("select")].find((select) => !select.value);
  if (firstEmpty) {
    showFeedback(archiveFeedback, "U všech 15 obrázků vyberte nástroj i jeho skupinu.", "error");
    firstEmpty.focus();
    return;
  }

  const allCorrect = cards.every(({ instrumentSelect, groupSelect }, index) => {
    const { name, group } = instruments[index];
    return instrumentSelect.value === name && groupSelect.value === group;
  });
  if (!allCorrect) {
    showFeedback(archiveFeedback, "Některá přiřazení nesedí. Zkontrolujte své volby a zkuste to znovu.", "error");
    return;
  }

  setArchivePhase("number");
  numberInput.focus();
});

function readWholeNumber(input) {
  const text = input.value.trim();
  return /^\d+$/.test(text) ? Number(text) : NaN;
}

function validateSecretNumber(input, feedback, expectedNumber) {
  if (readWholeNumber(input) !== expectedNumber) {
    showFeedback(feedback, input.value.trim() ? "Tajné číslo nesedí. Zkuste to znovu." : "Nejprve zadejte výsledek.", "error");
    input.setAttribute("aria-invalid", "true");
    input.focus();
    return false;
  }
  input.removeAttribute("aria-invalid");
  return true;
}

numberForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (phase !== "number" || !validateSecretNumber(numberInput, numberFeedback, archiveNumber)) return;
  setArchivePhase("complete");
  openRhythm.focus();
});

rhythmForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (phase !== "complete" || rhythmPhase !== "matching") return;

  const firstEmpty = rhythmCards.find(({ select }) => !select.value);
  if (firstEmpty) {
    showFeedback(rhythmFeedback, "Vyberte hodnocení u všech 10 zápisů.", "error");
    firstEmpty.select.focus();
    return;
  }

  if (!rhythmCards.every(({ select }, index) => select.value === measures[index].verdict)) {
    showFeedback(rhythmFeedback, "Některá hodnocení nesedí. Zkontrolujte své volby a zkuste to znovu.", "error");
    return;
  }

  setRhythmPhase("number");
  rhythmNumberInput.focus();
});

rhythmNumberForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (phase !== "complete" || rhythmPhase !== "number") return;
  if (!validateSecretNumber(rhythmNumberInput, rhythmNumberFeedback, rhythmNumber)) return;
  setRhythmPhase("complete");
  openRecordings.focus();
});

recordingsForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (latestStationIndex() < 2 || recordingsPhase !== "matching" || !recordingCards.every(isRecordingReady)) return;

  const firstEmpty = recordingCards.find(({ select }) => !select.value);
  if (firstEmpty) {
    showFeedback(recordingsFeedback, "Vyberte charakteristiku u všech pěti ukázek.", "error");
    firstEmpty.select.focus();
    return;
  }
  const selected = recordingCards.map(({ select }) => select.value);
  if (new Set(selected).size < recordings.length) {
    showFeedback(recordingsFeedback, "Každou charakteristiku použijte právě jednou.", "error");
    return;
  }
  if (selected.some((choice, index) => choice !== recordings[index].characteristic)) {
    showFeedback(recordingsFeedback, "Některá přiřazení nesedí. Zkontrolujte své volby a zkuste to znovu.", "error");
    return;
  }
  setRecordingsPhase("number");
  recordingsNumberInput.focus();
});

recordingsNumberForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (latestStationIndex() < 2 || recordingsPhase !== "number" || !recordingCards.every(isRecordingReady)) return;
  if (!validateSecretNumber(recordingsNumberInput, recordingsNumberFeedback, recordingsNumber)) return;
  setRecordingsPhase("complete");
  openMessage.focus();
});

messageForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (latestStationIndex() < 3 || messagePhase !== "matching") return;

  const firstEmpty = messageInputs.find((input) => !input.value.trim());
  if (firstEmpty) {
    showFeedback(messageFeedback, "Zadejte všech šest čísel.", "error");
    firstEmpty.focus();
    return;
  }
  const answers = messageInputs.map(readWholeNumber);
  const firstInvalid = answers.findIndex((number) => !Number.isInteger(number) || number < 1 || number > messageKey.length);
  if (firstInvalid >= 0) {
    showFeedback(messageFeedback, "Do každého pole zadejte celé číslo od 1 do 12.", "error");
    messageInputs[firstInvalid].focus();
    return;
  }
  if (answers.some((number, index) => number !== messageSequence[index])) {
    showFeedback(messageFeedback, "Posloupnost nesedí. Zkontrolujte čísla a jejich pořadí.", "error");
    return;
  }

  setMessagePhase("number");
  messageNumberInput.focus();
});

messageNumberForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (latestStationIndex() < 3 || messagePhase !== "number") return;
  if (!validateSecretNumber(messageNumberInput, messageNumberFeedback, messageNumber)) return;
  setMessagePhase("complete");
  openDetective.focus();
});

clearDetective.addEventListener("click", () => {
  if (latestStationIndex() < 4 || detectivePhase !== "matching") return;
  clearDetectiveBoard();
  showFeedback(detectiveFeedback, "Tabulka je prázdná.");
});

checkDetective.addEventListener("click", () => {
  if (latestStationIndex() < 4 || detectivePhase !== "matching") return;
  if (!detectiveCells.every(({ mark, expected }) => (mark === 1) === expected)) {
    showFeedback(detectiveFeedback, "Tabulka ještě nesedí. Zkontrolujte všech pět fajfek podle indicií.", "error");
    return;
  }
  setDetectivePhase("number");
  detectiveNumberInput.focus();
});

detectiveNumberForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (latestStationIndex() < 4 || detectivePhase !== "number") return;
  if (!validateSecretNumber(detectiveNumberInput, detectiveNumberFeedback, detectiveNumber)) return;
  setDetectivePhase("complete");
  openInstrumentListening.focus();
});

instrumentListeningForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (latestStationIndex() < 5 || instrumentListeningPhase !== "matching" || !instrumentListeningCards.every(isRecordingReady)) return;
  const firstEmpty = instrumentListeningCards.find(({ select }) => !select.value);
  if (firstEmpty) {
    showFeedback(instrumentListeningFeedback, "Vyberte nástroj u všech šesti ukázek.", "error");
    firstEmpty.select.focus();
    return;
  }
  if (instrumentListeningCards.some(({ select }, index) => select.value !== instrumentSamples[index].name)) {
    showFeedback(instrumentListeningFeedback, "Některá odpověď nesedí. Poslechněte si ukázky ještě jednou.", "error");
    return;
  }
  setInstrumentListeningPhase("number");
  instrumentListeningInput.focus();
});

instrumentListeningNumberForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (latestStationIndex() < 5 || instrumentListeningPhase !== "number" || !instrumentListeningCards.every(isRecordingReady)) return;
  if (!validateSecretNumber(instrumentListeningInput, instrumentListeningNumberFeedback, instrumentListeningNumber)) return;
  setInstrumentListeningPhase("complete");
  openFinale.focus();
});

finalePasswordForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (latestStationIndex() < 6 || finalePhase !== "password") return;
  if (finalePasswordInput.value.trim().toUpperCase() !== finalePassword) {
    showFeedback(finalePasswordFeedback, "Heslo není správné. Zkuste to znovu.", "error");
    finalePasswordInput.setAttribute("aria-invalid", "true");
    finalePasswordInput.focus();
    return;
  }
  finalePasswordInput.removeAttribute("aria-invalid");
  setFinalePhase("video");
  loadFinaleVideo();
  finaleVideoTitle.focus();
});

finalePasswordInput.addEventListener("input", () => {
  finalePasswordInput.removeAttribute("aria-invalid");
  showFeedback(finalePasswordFeedback, "");
});

for (const eventName of ["loadedmetadata", "error", "emptied"]) {
  finaleVideo.addEventListener(eventName, () => {
    if (finalePhase === "password") return;
    renderFinale();
    renderProgress();
  });
}

finaleArtistForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const ready = finaleVideoIsReady();
  if (latestStationIndex() < 6 || finalePhase !== "video" || (!ready && !isPreview)) return;
  const incorrect = finaleLetters.some(({ input, letter }) => (
    input.value.normalize("NFC").toLocaleLowerCase("cs") !== letter.toLocaleLowerCase("cs")
  ));
  if (incorrect) {
    showFeedback(finaleArtistFeedback, "Zadaný interpret není správný. Zkuste to znovu.", "error");
    const firstEmpty = finaleLetters.find(({ input }) => !input.value);
    (firstEmpty ?? finaleLetters[0]).input.focus();
    return;
  }
  showFeedback(finaleArtistFeedback, "");
  pauseFinaleVideo();
  setFinalePhase("complete");
  celebrateFinale();
  finaleVictoryTitle.focus();
});

archiveForm.addEventListener("change", () => showFeedback(archiveFeedback, ""));
rhythmForm.addEventListener("change", () => showFeedback(rhythmFeedback, ""));
recordingsForm.addEventListener("change", () => showFeedback(recordingsFeedback, ""));
messageForm.addEventListener("input", () => showFeedback(messageFeedback, ""));
numberInput.addEventListener("input", () => {
  numberInput.removeAttribute("aria-invalid");
  showFeedback(numberFeedback, "");
});
rhythmNumberInput.addEventListener("input", () => {
  rhythmNumberInput.removeAttribute("aria-invalid");
  showFeedback(rhythmNumberFeedback, "");
});
recordingsNumberInput.addEventListener("input", () => {
  recordingsNumberInput.removeAttribute("aria-invalid");
  showFeedback(recordingsNumberFeedback, "");
});
messageNumberInput.addEventListener("input", () => {
  messageNumberInput.removeAttribute("aria-invalid");
  showFeedback(messageNumberFeedback, "");
});
detectiveNumberInput.addEventListener("input", () => {
  detectiveNumberInput.removeAttribute("aria-invalid");
  showFeedback(detectiveNumberFeedback, "");
});
instrumentListeningForm.addEventListener("change", () => showFeedback(instrumentListeningFeedback, ""));
instrumentListeningInput.addEventListener("input", () => {
  instrumentListeningInput.removeAttribute("aria-invalid");
  showFeedback(instrumentListeningNumberFeedback, "");
});

function resetFinale() {
  finalePasswordForm.reset();
  finaleArtistForm.reset();
  finalePasswordInput.removeAttribute("aria-invalid");
  showFeedback(finaleArtistFeedback, "");
  finaleConfetti.replaceChildren();
  pauseFinaleVideo();
  setFinalePhase("password");
  if (finaleVideo.hasAttribute("src")) {
    finaleVideo.removeAttribute("src");
    finaleVideo.load();
  }
}

function restartGame() {
  if (!window.confirm("Chcete začít od začátku? Dosavadní postup se smaže.")) return;
  archiveForm.reset();
  numberForm.reset();
  rhythmForm.reset();
  rhythmNumberForm.reset();
  recordingsForm.reset();
  recordingsNumberForm.reset();
  messageForm.reset();
  messageNumberForm.reset();
  detectiveNumberForm.reset();
  instrumentListeningForm.reset();
  instrumentListeningNumberForm.reset();
  resetFinale();
  clearDetectiveBoard();
  pauseMessagePlayback();
  setMessagePosition(0);
  showFeedback(messagePlaybackFeedback, "");
  numberInput.removeAttribute("aria-invalid");
  rhythmNumberInput.removeAttribute("aria-invalid");
  recordingsNumberInput.removeAttribute("aria-invalid");
  messageNumberInput.removeAttribute("aria-invalid");
  detectiveNumberInput.removeAttribute("aria-invalid");
  instrumentListeningInput.removeAttribute("aria-invalid");
  setInstrumentListeningPhase("matching");
  setDetectivePhase("matching");
  setMessagePhase("matching");
  setRecordingsPhase("matching");
  setRhythmPhase("matching");
  setArchivePhase("matching");
  showIntro();
}

restartButton.addEventListener("click", restartGame);
retryFinale.addEventListener("click", () => {
  if (!isPreview) {
    restartGame();
    return;
  }
  resetFinale();
  showStation("finale");
  finalePasswordInput.focus();
});

renderArchive();
renderRhythm();
renderRecordings();
renderMessage();
renderDetective();
renderInstrumentListening();
renderFinale();
renderProgress();

if (isPreview) {
  document.querySelector("#preview-note").hidden = false;
  backButton.textContent = "Zpět k výběru náhledu";
  restartButton.hidden = true;
  intro.hidden = true;
  game.hidden = false;
  showStation(stations[latestStationIndex()].name);
  if (preview === "archiv") numberInput.focus();
}
