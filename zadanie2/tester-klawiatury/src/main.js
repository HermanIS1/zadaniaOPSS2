import "./style.css";

const keyboard = document.getElementById("keyboard");

const rows = [
  [
    "ESC",
    "F1",
    "F2",
    "F3",
    "F4",
    "F5",
    "F6",
    "F7",
    "F8",
    "F9",
    "F10",
    "F11",
    "F12",
  ],

  [
    "`",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "0",
    "-",
    "=",
    "BACKSPACE",
    "HOME",
  ],

  [
    "TAB",
    "Q",
    "W",
    "E",
    "R",
    "T",
    "Y",
    "U",
    "I",
    "O",
    "P",
    "[",
    "]",
    "\\",
    "PGUP",
  ],

  [
    "CAPS",
    "A",
    "S",
    "D",
    "F",
    "G",
    "H",
    "J",
    "K",
    "L",
    ";",
    "'",
    "ENTER",
    "PGDN",
  ],

  ["SHIFT", "Z", "X", "C", "V", "B", "N", "M", ",", ".", "/", "RSHIFT", "END"],

  ["CTRL", "WIN", "ALT", "SPACE", "RALT", "FN", "MENU", "RCTRL", "DEL"],

  ["↑"],

  ["←", "↓", "→"],
];

const keyMap = {
  Escape: "ESC",
  Control: "CTRL",
  Shift: "SHIFT",
  Alt: "ALT",
  Enter: "ENTER",
  Backspace: "BACKSPACE",
  Tab: "TAB",
  Delete: "DEL",
  Home: "HOME",
  End: "END",
  PageUp: "PGUP",
  PageDown: "PGDN",
  CapsLock: "CAPS",
  Meta: "WIN",
  " ": "SPACE",
  ArrowLeft: "←",
  ArrowDown: "↓",
  ArrowUp: "↑",
  ArrowRight: "→",
};

function getKeyName(e) {
  switch (e.code) {
    case "ShiftLeft":
      return "SHIFT";

    case "ShiftRight":
      return "RSHIFT";

    case "ControlLeft":
      return "CTRL";

    case "ControlRight":
      return "RCTRL";

    case "AltLeft":
      return "ALT";

    case "AltRight":
      return "RALT";

    default:
      return keyMap[e.key] || e.key.toUpperCase();
  }
}

rows.forEach((row, index) => {
  const rowDiv = document.createElement("div");

  rowDiv.classList.add("row");

  if (index === rows.length - 2) {
    rowDiv.classList.add("arrowRowTop");
  }

  if (index === rows.length - 1) {
    rowDiv.classList.add("arrowRowBottom");
  }

  row.forEach((key) => {
    const button = document.createElement("div");

    button.classList.add("key");
    button.id = key;
    button.textContent = key;

    rowDiv.appendChild(button);
  });

  keyboard.appendChild(rowDiv);
});

const pressedKeys = new Set();

document.addEventListener("keydown", (e) => {
  const keyName = getKeyName(e);

  const key = document.getElementById(keyName);

  if (key) {
    key.classList.remove("used");

    key.classList.add("pressed");

    pressedKeys.add(keyName);

    document.getElementById("pressedKeys").textContent =
      "Wciśnięte klawisze: " + [...pressedKeys].join(", ");
  }
});

document.addEventListener("keyup", (e) => {
  const keyName = getKeyName(e);

  const key = document.getElementById(keyName);

  if (key) {
    key.classList.remove("pressed");

    key.classList.add("used");

    pressedKeys.delete(keyName);

    document.getElementById("pressedKeys").textContent =
      pressedKeys.size > 0
        ? "Wciśnięte klawisze: " + [...pressedKeys].join(", ")
        : "Wciśnięte klawisze: brak";
  }
});
