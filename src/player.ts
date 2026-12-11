export type PlayerDirection = 0 | 1 | 2 | 3; // 0: up, 1: down, 2: left, 3: right

export interface PlayerMap {
  onGrass(x: number, y: number): boolean;
  getEncounterRate(): number;
  getPokemon(): unknown;
  collision(
    nextX: number,
    nextY: number,
    prevX: number,
    prevY: number
  ): [number, number];
}

export interface PlayerConfig {
  tileSize?: number;
  moveDelay?: number;
  spriteBasePath?: string;
}

export interface PlayerCallbacks {
  onEncounterWildPokemon?: (wildPokemon: unknown) => void;
  onSelect?: () => void;
  onBack?: () => void;
}

export class Player {
  x: number;
  y: number;
  readonly width: number;
  readonly height: number;

  xOld: number;
  xNew: number;
  yOld: number;
  yNew: number;

  readonly moveDelay: number;
  lastMove = Date.now();
  justMoved = false;

  direction: PlayerDirection = 1; // down

  private readonly tileSize: number;
  private readonly img: HTMLImageElement;
  private readonly imgs: HTMLImageElement[];
  private readonly onEncounterWildPokemon?: (wildPokemon: unknown) => void;
  private readonly onSelect?: () => void;
  private readonly onBack?: () => void;
  private currentSrc = '';
  private lastFailedSrc = '';

  constructor(
    tileX: number,
    tileY: number,
    config?: PlayerConfig,
    callbacks?: PlayerCallbacks
  ) {
    this.tileSize = config?.tileSize ?? 16;
    this.moveDelay = config?.moveDelay ?? 250;

    this.x = tileX * this.tileSize;
    this.y = tileY * this.tileSize;
    this.width = this.tileSize;
    this.height = this.tileSize;

    this.xOld = this.x;
    this.xNew = this.x;
    this.yOld = this.y;
    this.yNew = this.y;

    this.onEncounterWildPokemon = callbacks?.onEncounterWildPokemon;
    this.onSelect = callbacks?.onSelect;
    this.onBack = callbacks?.onBack;

    const imgDir = config?.spriteBasePath ?? 'images/player/red-';
    const imgFormat = '.png';

    this.img = new Image();
    this.img.addEventListener('error', () => {
      this.lastFailedSrc = this.img.src;
    });

    const directions = ['up', 'down', 'left', 'right', 'up-move', 'down-move', 'left-move', 'right-move'];
    this.imgs = directions.map((suffix) => {
      const sprite = new Image();
      sprite.src = `${imgDir}${suffix}${imgFormat}`;
      return sprite;
    });

    this.setSpriteSrc(this.imgs[this.direction].src);
  }

  private setSpriteSrc(nextSrc: string): void {
    if (nextSrc === this.currentSrc || nextSrc === this.lastFailedSrc) {
      return;
    }
    this.currentSrc = nextSrc;
    this.img.src = nextSrc;
  }

  render(
    context: CanvasRenderingContext2D | null,
    canvasWidth: number,
    canvasHeight: number,
    graphicsEnabled = true
  ): void {
    if (!context) {
      return;
    }

    const drawX = canvasWidth / 2;
    const drawY = canvasHeight / 2;

    if (!graphicsEnabled) {
      context.fillStyle = '#0000FF';
      context.fillRect(drawX, drawY, this.width, this.height);
      return;
    }

    const spriteIndex = this.halfRecentlyMoved()
      ? ((this.direction + 4) as 4 | 5 | 6 | 7)
      : this.direction;
    this.setSpriteSrc(this.imgs[spriteIndex].src);

    if (this.img.complete && this.img.naturalWidth > 0) {
      context.drawImage(this.img, drawX, drawY, this.width, this.height);
    } else {
      context.fillStyle = '#FF0000';
      context.fillRect(drawX, drawY, this.width, this.height);
    }
  }

  update(map: PlayerMap, keysDown: Record<number, boolean>): void {
    if (this.recentlyMoved()) {
      this.moveFrom(this.xOld, this.yOld, this.xNew, this.yNew);
      this.justMoved = true;
      return;
    }

    if (this.justMoved) {
      this.justMoved = false;
      this.x = this.xNew;
      this.y = this.yNew;

      if (map.onGrass(this.x, this.y)) {
        const random = Math.random() * 256;
        if (random < map.getEncounterRate()) {
          const wildPokemon = map.getPokemon();
          this.onEncounterWildPokemon?.(wildPokemon);
        }
      }
    }

    for (const key of Object.keys(keysDown)) {
      const value = Number(key);
      if (value === 8) this.back(); // backspace
      else if (value === 13) this.select(); // enter
      else if (value === 37) this.moveLeft(map); // left arrow
      else if (value === 38) this.moveUp(map); // up arrow
      else if (value === 39) this.moveRight(map); // right arrow
      else if (value === 40) this.moveDown(map); // down arrow

      if (
        value === 8 ||
        value === 13 ||
        value === 37 ||
        value === 38 ||
        value === 39 ||
        value === 40
      ) {
        break; // No multiple actions
      }
    }
  }

  recentlyMoved(): boolean {
    return Date.now() - this.lastMove < this.moveDelay;
  }

  halfRecentlyMoved(): boolean {
    return Date.now() - this.lastMove < this.moveDelay / 2;
  }

  back(): void {
    this.onBack?.();
  }

  select(): void {
    this.onSelect?.();
  }

  moveLeft(map: PlayerMap): void {
    this.direction = 2;
    this.move(map, -1, 0);
  }

  moveUp(map: PlayerMap): void {
    this.direction = 0;
    this.move(map, 0, -1);
  }

  moveRight(map: PlayerMap): void {
    this.direction = 3;
    this.move(map, 1, 0);
  }

  moveDown(map: PlayerMap): void {
    this.direction = 1;
    this.move(map, 0, 1);
  }

  moveFrom(xOld: number, yOld: number, xNew: number, yNew: number): void {
    const ratio = Math.min(1, (Date.now() - this.lastMove) / this.moveDelay);
    this.x = xOld + (xNew - xOld) * ratio;
    this.y = yOld + (yNew - yOld) * ratio;
  }

  move(map: PlayerMap, deltaTilesX: number, deltaTilesY: number): void {
    if (this.recentlyMoved()) {
      return;
    }

    this.xOld = this.x;
    this.yOld = this.y;

    this.xNew += deltaTilesX * this.tileSize;
    this.yNew += deltaTilesY * this.tileSize;
    this.lastMove = Date.now();

    const [nextX, nextY] = map.collision(
      this.xNew,
      this.yNew,
      this.xOld,
      this.yOld
    );
    this.xNew = nextX;
    this.yNew = nextY;
  }
}