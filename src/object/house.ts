export interface HouseConfig {
  tileSize?: number;
  houseSpriteSrc?: string;
  labSpriteSrc?: string;
}

export interface HouseRenderOptions {
  context: CanvasRenderingContext2D | null;
  playerX: number;
  playerY: number;
  canvasWidth: number;
  canvasHeight: number;
  graphicsEnabled?: boolean;
}

export class House {
  x: number;
  y: number;
  readonly width: number;
  readonly height: number;

  readonly doorX: number;
  readonly doorY: number;
  readonly doorWidth: number;
  readonly doorHeight: number;

  private readonly img: HTMLImageElement;

  constructor(
    tileX: number,
    tileY: number,
    tileWidth: number,
    tileHeight: number,
    doorTileX: number,
    doorTileY: number,
    config?: HouseConfig
  ) {
    const tileSize = config?.tileSize ?? 60;

    // House
    this.x = tileX * tileSize;
    this.y = tileY * tileSize;
    this.width = tileWidth * tileSize;
    this.height = tileHeight * tileSize;

    // Door
    this.doorX = doorTileX * tileSize + this.x;
    this.doorY = doorTileY * tileSize + this.y;
    this.doorWidth = tileSize;
    this.doorHeight = tileSize;

    const isLab =
      this.width === 6 * tileSize && this.height === 4 * tileSize;
    const defaultSprite = isLab
      ? config?.labSpriteSrc ?? 'images/object/prof-oaks-lab.png'
      : config?.houseSpriteSrc ?? 'images/object/house.png';

    this.img = new Image();
    this.img.src = defaultSprite;
  }

  render({
    context,
    playerX,
    playerY,
    canvasWidth,
    canvasHeight,
    graphicsEnabled = true,
  }: HouseRenderOptions): void {
    if (!context) {
      return;
    }

    const houseDrawX = this.x - playerX + canvasWidth / 2;
    const houseDrawY = this.y - playerY + canvasHeight / 2;

    if (!graphicsEnabled) {
      context.fillStyle = '#A73B00';
      context.fillRect(houseDrawX, houseDrawY, this.width, this.height);

      const doorDrawX = this.doorX - playerX + canvasWidth / 2;
      const doorDrawY = this.doorY - playerY + canvasHeight / 2;
      context.fillStyle = '#FFFFFF';
      context.fillRect(doorDrawX, doorDrawY, this.doorWidth, this.doorHeight);
      return;
    }

    context.drawImage(this.img, houseDrawX, houseDrawY, this.width, this.height);
  }

  update(): void {}

  collision(playerX: number, playerY: number): boolean {
    const left = playerX < this.x;
    const right = this.x + this.width - 1 < playerX;
    const above = playerY < this.y;
    const below = this.y + this.height - 1 < playerY;

    const door = playerX === this.doorX && playerY === this.doorY;

    return !(left || right || above || below || door);
  }
}