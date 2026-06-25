class StatDebug {
  constructor(car) {
    this.car = car;

    this.last = performance.now();

    this.fps = document.getElementById("fps");
    this.x = document.getElementById("x");
    this.y = document.getElementById("y");
    this.speed = document.getElementById("speed");
    this.angle = document.getElementById("angle");

    this.keys = {
      w: document.getElementById("key-w"),
      a: document.getElementById("key-a"),
      s: document.getElementById("key-s"),
      d: document.getElementById("key-d"),
    };
  }

  update(time) {
    const fps = Math.round(1000 / Math.max(time - this.last, 1));
    this.last = time;

    this.fps.textContent = fps;
    this.x.textContent = this.car.x.toFixed(2);
    this.y.textContent = this.car.y.toFixed(2);
    this.speed.textContent = this.car.speed.toFixed(2);
    this.angle.textContent =
      ((this.car.angle * 180) / Math.PI).toFixed(1) + "°";

    this.keys.w.classList.toggle("active", this.car.controls.forward);
    this.keys.a.classList.toggle("active", this.car.controls.left);
    this.keys.s.classList.toggle("active", this.car.controls.reverse);
    this.keys.d.classList.toggle("active", this.car.controls.right);
  }
}
