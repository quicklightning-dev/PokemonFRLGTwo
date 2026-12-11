export interface SignObstacle {
  x: number;
  y: number;
  width: number;
  height: number;
  update(): void;
  collision(playerX: number, playerY: number): boolean;
}

export type SignObstacleConstructor = new (
  x: number,
  y: number,
  width: number,
  height: number
) => SignObstacle;

export interface SignRenderOptions {
  context: CanvasRenderingContext2D | null;
  playerX: number;
  playerY: number;
  canvasWidth: number;
  canvasHeight: number;
  tileSize?: number;
  graphicsEnabled?: boolean;
}

export class Sign {
  readonly obstacle: SignObstacle;
  private readonly img: HTMLImageElement;

  constructor(
    ObstacleClass: SignObstacleConstructor,
    x: number,
    y: number,
    width: number,
    height: number,
    spriteSrc = 'images/object/sign.png'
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
    tileSize = 60,
    graphicsEnabled = true,
  }: SignRenderOptions): void {
    if (!context) {
      return;
    }

    const drawX = this.obstacle.x - playerX + canvasWidth / 2;
    const drawY = this.obstacle.y - playerY + canvasHeight / 2;

    if (!graphicsEnabled) {
      context.fillStyle = '#000000';
      context.fillRect(drawX, drawY, this.obstacle.width, this.obstacle.height);
      return;
    }

    context.drawImage(this.img, drawX, drawY, tileSize, tileSize);
  }

  update(): void {
    this.obstacle.update();
  }

  collision(playerX: number, playerY: number): boolean {
    return this.obstacle.collision(playerX, playerY);
  }
}