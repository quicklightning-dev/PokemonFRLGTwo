export interface LedgeConfig {
  tileSize?: number;
  spriteSrc?: string;
}

export interface LedgeRenderOptions {
  context: CanvasRenderingContext2D | null;
  playerX: number;
  playerY: number;
  canvasWidth: number;
  canvasHeight: number;
  tileSize?: number;
  graphicsEnabled?: boolean;
}

export class Ledge {
  x: number;
  y: number;
  readonly width: number;
  readonly height: number;

  private readonly tileSize: number;
  private readonly img: HTMLImageElement;

  constructor(
    tileX: number,
    tileY: number,
    tileWidth: number,
    tileHeight: number,
    config?: LedgeConfig
  ) {
    this.tileSize = config?.tileSize ?? 16;
    this.x = tileX * this.tileSize;
    this.y = tileY * this.tileSize;
    this.width = tileWidth * this.tileSize;
    this.height = tileHeight * this.tileSize;

    this.img = new Image();
    this.img.src = config?.spriteSrc ?? 'images/object/ledge.png';
  }

  render({
    context,
    playerX,
    playerY,
    canvasWidth,
    canvasHeight,
    tileSize,
    graphicsEnabled = true,
  }: LedgeRenderOptions): void {
    if (!context) {
      return;
    }

    const baseX = this.x - playerX + canvasWidth / 2;
    const baseY = this.y - playerY + canvasHeight / 2;

    if (!graphicsEnabled) {
      context.fillStyle = '#310C0C';
      context.fillRect(baseX, baseY, this.width, this.height);
      return;
    }

    const activeTileSize = tileSize ?? this.tileSize;
    const step = activeTileSize > 0 ? activeTileSize : 1;

    for (let offsetX = 0; offsetX < this.width; offsetX += step) {
      for (let offsetY = 0; offsetY < this.height; offsetY += step) {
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

  update(): void {}

  collision(
    playerX: number,
    playerY: number,
    prevPlayerX: number,
    prevPlayerY: number
  ): [number, number] {
    const left = playerX < this.x;
    const right = this.x + this.width - 1 < playerX;
    const above = playerY < this.y;
    const below = this.y + this.height - 1 < playerY;

    const prevLeft = prevPlayerX < this.x;
    const prevRight = this.x + this.width - 1 < prevPlayerX;
    const prevAbove = prevPlayerY < this.y;
    const prevBelow = this.y + this.height - 1 < prevPlayerY;

    // Keep explicit previous-position checks intact for future directional rules
    void prevLeft;
    void prevRight;
    void prevBelow;

    if (!(left || right || above || below)) {
      if (prevAbove) {
        return [playerX, playerY + this.tileSize];
      }
      return [prevPlayerX, prevPlayerY];
    }

    return [playerX, playerY];
  }
}