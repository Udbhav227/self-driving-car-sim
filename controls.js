class Controls {
  constructor(type) {
    this.forward = false;
    this.left = false;
    this.right = false;
    this.reverse = false;

    this.keyMap = {
      w: "forward",
      arrowup: "forward",
      s: "reverse",
      arrowdown: "reverse",
      a: "left",
      arrowleft: "left",
      d: "right",
      arrowright: "right",
    };

    switch (type) {
      case "KEYS":
        this.#addKeyboardListeners();
        break;
      case "DUMMY":
        this.forward = true;
        break;
    }

  }

  #addKeyboardListeners() {
    document.addEventListener("keydown", (e) => this.#updateKey(e, true));
    document.addEventListener("keyup", (e) => this.#updateKey(e, false));
  }

  #updateKey(event, pressed) {
    const key = event.key.toLowerCase();
    const action = this.keyMap[key];

    if (!action) return;

    this[action] = pressed;

    // console.clear();
    console.table({
      key,
      pressed,
      forward: this.forward,
      left: this.left,
      right: this.right,
      reverse: this.reverse,
    });
  }
}
