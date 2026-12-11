export interface ObstacleConfig {
  tileSize?: number;
}

export interface ObstacleRenderOptions {
  context: CanvasRenderingContext2D | null;
  playerX: number;
  playerY: number;
  canvasWidth: number;
  canvasHeight: number;
}

export class Obstacle {
  x: number;
  y: number;
  readonly width: number;
  readonly height: number;

  constructor(
    tileX: number,
    tileY: number,
    tileWidth: number,
    tileHeight: number,
    config?: ObstacleConfig
  ) {
    const tileSize = config?.tileSize ?? 60;

    this.x = tileX * tileSize;
    this.y = tileY * tileSize;
    this.width = tileWidth * tileSize;
    this.height = tileHeight * tileSize;
  }

  render({
    context,
    playerX,
    playerY,
    canvasWidth,
    canvasHeight,
  }: ObstacleRenderOptions): void {
    if (!context) {
      return;
    }

    const drawX = this.x - playerX + canvasWidth / 2;
    const drawY = this.y - playerY + canvasHeight / 2;

    context.fillStyle = '#000000';
    context.fillRect(drawX, drawY, this.width, this.height);
  }

  update(): void {}

  collision(playerX: number, playerY: number): boolean {
    const left = playerX < this.x;
    const right = this.x + this.width - 1 < playerX;
    const above = playerY < this.y;
    const below = this.y + this.height - 1 < playerY;

    return !(left || right || above || below);
  }
}