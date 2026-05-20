
class Raquete {
  constructor(x, y, width, height, upKey = UP_ARROW, downKey = DOWN_ARROW) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.upKey = upKey;
    this.downKey = downKey;
  }
  update() {
    if (keyIsDown(this.upKey)) {
      this.y -= 5;
    }
    if (keyIsDown(this.downKey)) {
      this.y += 5;
    }
    // limitar a raquete dentro da tela
    this.y = constrain(this.y, 0, canvasHeight - this.height);
  }

  desenha() {
    rect(this.x, this.y, this.width, this.height);
        // desenha a raquete usando a imagem carregada
    if (this.upKey === 87) { // jogador 1
      image(jogador1Imagem, this.x, this.y, this.width, this.height);
    } else { // jogador 2
      image(jogador2Imagem, this.x, this.y, this.width, this.height);
    }
  }
}


class Ball {
  constructor(x, y, size, speedX, speedY) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.speedX = speedX;
    this.speedY = speedY;
    // angulo de rotação da bola
    this.angle = 0;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    // rotaciona de acordo com a velocidade
    this.angle += 0.1 * (this.speedX + this.speedY);
    this.checkCollision();
    // verificar colisão com as raquetes
    [jogador1, jogador2].forEach((raquete) => {
      if (
        this.x - this.size / 2 < raquete.x + raquete.width &&
        this.x + this.size / 2 > raquete.x &&
        this.y > raquete.y &&
        this.y < raquete.y + raquete.height
      ) {
        this.speedX = -this.speedX;
      }
    });
  }

  reset() {
    this.x = canvasWidth / 2;
    this.y = canvasHeight / 2;
    this.speedX = -this.speedX;
  }

  checkCollision() {
    if (this.x > canvasWidth - this.size || this.x < this.size) {
      if(this.x < this.y) {
        pontosJogador2++;
      } else {
        pontosJogador1++;
      }
      falaPontos();
      this.reset();
    }
    if (this.y > canvasHeight - this.size || this.y < this.size) {
      this.speedY = -this.speedY;
    }
  }

  draw() {
    // rotaciona a bola
    push();
    translate(this.x, this.y);
    rotate(this.angle);
    imageMode(CENTER);
    // desenha a bola usando a imagem carregada
    image(bolaImagem, 0, 0, this.size, this.size);
    // se quiser desenhar a bola como um círculo simples, use:
    // fill(255, 0, 0); // cor vermelha
    //ellipse(this.x, this.y, this.size, this.size);
    pop();
  }
}

// tamanho da tela
const canvasWidth = 800;
const canvasHeight = 400;
// cor do fundo
const backgroundColor = 220;
// teclas de seta
const UP_ARROW = 38;
const DOWN_ARROW = 40;

const ball = new Ball(canvasWidth / 2, canvasHeight / 2, 20, 3, 2);
const jogador1 = new Raquete(30, canvasHeight / 2 - 50, 10, 60, 87, 83); // W / S
const jogador2 = new Raquete(canvasWidth - 40, canvasHeight / 2 - 50, 10, 60, UP_ARROW, DOWN_ARROW);
let bolaImagem;
let jogador1Imagem;
let jogador2Imagem;
let fundoImagem;
let pontosJogador1 = 0;
let pontosJogador2 = 0;

function preload() {
  bolaImagem = loadImage('bola.png');
  jogador1Imagem = loadImage('barra01.png');
  jogador2Imagem = loadImage('barra02.png');
  fundoImagem = loadImage('fundo2.png');
}

function falaPontos() {
  // fala pontos via navegador usando a speechapi
  let pontosTexto = `Pontos do Jogador 1: ${pontosJogador1}, Pontos do Jogador 2: ${pontosJogador2}`;
  let speech = new SpeechSynthesisUtterance(pontosTexto);
  speech.lang = 'pt-BR';

  window.speechSynthesis.speak(speech);
  
  
  console.log(`Jogador 1: ${pontosJogador1} - Jogador 2: ${pontosJogador2}`);
}

// codigo base do p5js
function setup() {
  createCanvas(canvasWidth, canvasHeight);
}
 
function draw() {

  // centralized fundoImagem, with canvas aspectRatio, and zoom out as maximun as possible
  let canvasAspectRatio = width / height;
  let fundoAspectRatio = fundoImagem.width / fundoImagem.height;
  let zoom = 1;
  if (canvasAspectRatio > fundoAspectRatio) {
      zoom = width / fundoImagem.width;
  } else {
      zoom = height / fundoImagem.height;
  }
  let scaledWidth = fundoImagem.width * zoom;
  let scaledHeight = fundoImagem.height * zoom;

  image(fundoImagem, (width - scaledWidth) / 2, (height - scaledHeight) / 2, scaledWidth, scaledHeight);

  ball.update();
  ball.draw();
  jogador1.update();
  jogador1.desenha();
  jogador2.update();
  jogador2.desenha();
}
