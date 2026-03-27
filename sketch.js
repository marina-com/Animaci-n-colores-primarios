let shapes = [];
let palettes;
let currentPalette = 0;

function setup() {
  createCanvas(600, 400);

  // Paletas de colores
  palettes = [
    // Primarios
    [
      color(255, 0, 0),
      color(0, 0, 255),
      color(255, 255, 0)
    ],
   
    // Saturados
    [
      color(255, 0, 150),
      color(0, 255, 200),
      color(255, 120, 0),
      color(0, 200, 255)
    ],
   
    // Pastel
    [
      color(255, 179, 186),
      color(255, 223, 186),
      color(186, 255, 201),
      color(186, 225, 255)
    ],
   
    // Neón
    [
      color(57, 255, 20),
      color(255, 20, 147),
      color(0, 255, 255),
      color(255, 255, 0)
    ]
  ];

  // Crear formas
  for (let i = 0; i < 12; i++) {
    shapes.push(createShape());
  }
}

function createShape() {
  return {
    x: random(width),
    y: random(height),
    dx: random(-2, 2),
    dy: random(-2, 2),
    size: random(20, 60),
    angle: random(TWO_PI),
    rotation: random(-0.05, 0.05),
    type: int(random(3)),
    col: random(palettes[currentPalette])
  };
}

function draw() {
  background(15, 15, 25, 80);

  for (let s of shapes) {
    s.x += s.dx;
    s.y += s.dy;
    s.angle += s.rotation;

    // Rebotes
    if (s.x < 0 || s.x > width) s.dx *= -1;
    if (s.y < 0 || s.y > height) s.dy *= -1;

    push();
    translate(s.x, s.y);
    rotate(s.angle);
    fill(s.col);
    noStroke();

    if (s.type === 0) {
      ellipse(0, 0, s.size);
    } else if (s.type === 1) {
      rectMode(CENTER);
      rect(0, 0, s.size, s.size);
    } else {
      triangle(
        -s.size/2, s.size/2,
         s.size/2, s.size/2,
         0, -s.size/2
      );
    }

    pop();
  }
}

// Cambiar paleta al hacer click
function mousePressed() {
  currentPalette = (currentPalette + 1) % palettes.length;
 
  for (let s of shapes) {
    s.col = random(palettes[currentPalette]);
  }
}