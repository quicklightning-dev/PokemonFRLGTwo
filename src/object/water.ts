export interface WaterObstacle {
  x: number;
  y: number;
  width: number;
  height: number;
  update(): void;
  collision(playerX: number, playerY: number): boolean;
}

export type WaterObstacleConstructor = new (
  x: number,
  y: number,
  width: number,
  height: number
) => WaterObstacle;

export interface WaterRenderOptions {
  context: CanvasRenderingContext2D | null;
  playerX: number;
  playerY: number;
  canvasWidth: number;
  canvasHeight: number;
  graphicsEnabled?: boolean;
}

export class Water {
  readonly obstacle: WaterObstacle;
  private readonly img: HTMLImageElement;

  constructor(
    ObstacleClass: WaterObstacleConstructor,
    x: number,
    y: number,
    width: number,
    height: number,
    spriteSrc = 'images/object/water.png'
  ) {
    this.obstacle = new ObstacleClass(x, y, width, height);
    this.img = new Image();
    this.img.src = spriteSrc;
  }

  render({
    context,
    playerX,
    playerY,
    canvasWidth,
    canvasHeight,
    graphicsEnabled = true,
  }: WaterRenderOptions): void {
    if (!context) {
      return;
    }

    const drawX = this.obstacle.x - playerX + canvasWidth / 2;
    const drawY = this.obstacle.y - playerY + canvasHeight / 2;

    if (!graphicsEnabled) {
      context.fillStyle = '#6666ff';
      context.fillRect(drawX, drawY, this.obstacle.width, this.obstacle.height);
      return;
    }

    context.drawImage(
      this.img,
      drawX,
      drawY,
      this.obstacle.width,
      this.obstacle.height
    );
  }

  update(): void {
    this.obstacle.update();
  }

  collision(playerX: number, playerY: number): boolean {
    return this.obstacle.collision(playerX, playerY);
  }
}