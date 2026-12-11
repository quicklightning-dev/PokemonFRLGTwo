export interface DelimiterObstacle {
  x: number;
  y: number;
  width: number;
  height: number;
  update(): void;
  collision(playerX: number, playerY: number): boolean;
}

export interface DelimiterTileConfig {
  tileSize?: number;
}

export type DelimiterObstacleConstructor = new (
  x: number,
  y: number,
  width: number,
  height: number,
  config?: DelimiterTileConfig
) => DelimiterObstacle;

export interface DelimiterRenderOptions {
  context: CanvasRenderingContext2D | null;
  playerX: number;
  playerY: number;
  canvasWidth: number;
  canvasHeight: number;
  tileSize?: number;
  graphicsEnabled?: boolean;
}

export class Delimiter {
  readonly obstacle: DelimiterObstacle;
  private readonly img: HTMLImageElement;

  constructor(
    ObstacleClass: DelimiterObstacleConstructor,
    x: number,
    y: number,
    width: number,
    height: number,
    spriteSrc = 'images/object/delimiter.png',
    config?: DelimiterTileConfig
  ) {
    const tileSize = config?.tileSize ?? 16;
    this.obstacle = new ObstacleClass(x, y, width, height, { tileSize });
    this.img = new Image();
    this.img.src = spriteSrc;
  }

  render({
    context,
    playerX,
    playerY,
    canvasWidth,
    canvasHeight,
    tileSize = 16,
    graphicsEnabled = true,
  }: DelimiterRenderOptions): void {
    if (!context) {
      return;
    }

    const baseX = this.obstacle.x - playerX + canvasWidth / 2;
    const baseY = this.obstacle.y - playerY + canvasHeight / 2;

    if (!graphicsEnabled) {
      context.fillStyle = '#000000';
      context.fillRect(baseX, baseY, this.obstacle.width, this.obstacle.height);
      return;
    }

    const step = tileSize > 0 ? tileSize : 1;
    for (let offsetX = 0; offsetX < this.obstacle.width; offsetX += step) {
      for (let offsetY = 0; offsetY < this.obstacle.height; offsetY += step) {
        context.drawImage(
          this.img,
          baseX + offsetX,
          baseY + offsetY,
          step,
          step
        );
      }
    }
  }

  update(): void {
    this.obstacle.update();
  }

  collision(playerX: number, playerY: number): boolean {
    return this.obstacle.collision(playerX, playerY);
  }
}