import { AfterViewInit, Component, ElementRef, HostListener, OnDestroy, ViewChild } from '@angular/core';

@Component({
    selector: 'app-star-canvas',
    imports: [],
    templateUrl: './star-canvas.component.html',
    styleUrl: './star-canvas.component.scss'
})
export class StarCanvasComponent implements AfterViewInit, OnDestroy {
  @ViewChild('canvasRef', { static: false }) canvasRef!: ElementRef<HTMLCanvasElement>;

  private readonly frameDuration = 1000 / 60;
  private readonly reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  private context!: CanvasRenderingContext2D;
  private frameId?: number;
  private lastFrame = 0;
  private width = 0;
  private height = 0;
  private stars: Star[] = [];

  ngAfterViewInit(): void {
    this.context = this.canvasRef.nativeElement.getContext('2d')!;
    this.render();
    if (!this.reducedMotion) {
      this.frameId = requestAnimationFrame(this.animate);
    }
  }

  ngOnDestroy(): void {
    if (this.frameId !== undefined) {
      cancelAnimationFrame(this.frameId);
    }
  }

  @HostListener('window:resize')
  onResize(): void {
    // Mobile browsers change only the height when the address bar collapses
    if (window.innerWidth !== this.width) {
      this.render();
    }
  }

  // Create all the stars
  private render(): void {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    const canvas = this.canvasRef.nativeElement;
    canvas.width = this.width;
    canvas.height = this.height;

    const numStars = Math.round((this.height * this.width) / 10000);
    this.stars = Array.from(
      { length: numStars },
      () =>
        new Star(
          Math.round(Math.random() * this.width),
          Math.round(Math.random() * this.height),
          1 + Math.random() * 1.5,
          Math.random(),
        ),
    );
    this.drawStars();
  }

  // requestAnimationFrame pauses on hidden tabs; the check caps high refresh rate screens at 60 fps
  private readonly animate = (time: number): void => {
    this.frameId = requestAnimationFrame(this.animate);
    if (time - this.lastFrame >= this.frameDuration - 1) {
      this.lastFrame = time;
      this.drawStars();
    }
  };

  private drawStars(): void {
    this.context.clearRect(0, 0, this.width, this.height);
    this.stars.forEach((star) => star.draw(this.context, this.width, this.height));
  }
}

export class Star {
  posX: number;
  posY: number;
  length: number;
  opacity: number;
  factor: number;
  increment: number;

  constructor(posX: number, posY: number, length: number, opacity: number) {
    this.posX = posX;
    this.posY = posY;
    this.length = length;
    this.opacity = opacity;
    this.factor = 1;
    this.increment = Math.random() * 0.03;
  }

  draw(context: CanvasRenderingContext2D, screenW: number, screenH: number): void {
    const step = Math.PI / 5;
    let radiansRotation = (Math.PI * 3) / 2;
    let pointerX = this.posX;
    let pointerY = this.posY;

    // Handle the opacity
    if (this.opacity > 1) {
      this.factor = -1;
    } else if (this.opacity <= 0) {
      this.factor = 1;
      this.posX = Math.round(Math.random() * screenW);
      this.posY = Math.round(Math.random() * screenH);
    }

    this.opacity += this.increment * this.factor;

    context.beginPath();
    context.moveTo(this.posX, this.posY - this.length);
    for (var i = 5; i--; ) {
      pointerX = this.posX + Math.cos(radiansRotation) * this.length;
      pointerY = this.posY + Math.sin(radiansRotation) * this.length;
      context.lineTo(pointerX, pointerY);
      radiansRotation += step;

      pointerX = this.posX + (Math.cos(radiansRotation) * this.length) / 2;
      pointerY = this.posY + (Math.sin(radiansRotation) * this.length) / 2;
      context.lineTo(pointerX, pointerY);
      radiansRotation += step;
    }
    context.closePath();
    context.fillStyle = 'rgba(255, 255, 200, ' + this.opacity + ')';
    context.shadowBlur = 5;
    context.shadowColor = '#fff';
    context.fill();
  }
}
