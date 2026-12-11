export interface MapEntity {
  x: number;
  y: number;
  render(
    context: CanvasRenderingContext2D | undefined,
    playerX: number,
    playerY: number
  ): void;
  collision(
    playerX: number,
    playerY: number,
    prevPlayerX?: number,
    prevPlayerY?: number
  ): boolean | [number, number];
}

export interface ObstacleEntity {
  x: number;
  y: number;
  collision(playerX: number, playerY: number): boolean;
  render(
    context: CanvasRenderingContext2D | undefined,
    playerX: number,
    playerY: number
  ): void;
}

export interface MapObstacleWrapper {
  obstacle: ObstacleEntity;
  render(
    context: CanvasRenderingContext2D | undefined,
    playerX: number,
    playerY: number
  ): void;
}

export interface MapData {
  houses: MapEntity[];
  grass: MapEntity[];
  obstacles: MapObstacleWrapper[];
  ledges: MapEntity[];
}

export type EncounterGenerator<TPokemon = unknown> = (level: number) => TPokemon;

export class WorldMap<TPokemon = unknown> {
  readonly map: MapData;
  encounterRate = 50;

  private readonly tileSize: number;
  private readonly generateWildPokemon?: EncounterGenerator<TPokemon>;

  constructor(
    map: MapData,
    options?: {
      tileSize?: number;
      encounterRate?: number;
      generateWildPokemon?: EncounterGenerator<TPokemon>;
    }
  ) {
    this.map = map;
    this.tileSize = options?.tileSize ?? 16;
    this.encounterRate = options?.encounterRate ?? 50;
    this.generateWildPokemon = options?.generateWildPokemon;
  }

  render(
    context: CanvasRenderingContext2D | undefined,
    playerX: number,
    playerY: number
  ): void {
    for (const house of this.map.houses) {
      house.render(context, playerX, playerY);
    }
    for (const patch of this.map.grass) {
      patch.render(context, playerX, playerY);
    }
    for (const item of this.map.obstacles) {
      item.render(context, playerX, playerY);
    }
    for (const ledge of this.map.ledges) {
      ledge.render(context, playerX, playerY);
    }
  }

  update(): void {}

  collision(
    playerX: number,
    playerY: number,
    prevPlayerX: number,
    prevPlayerY: number
  ): [number, number] {
    for (const house of this.map.houses) {
      if (house.collision(playerX, playerY)) {
        return [prevPlayerX, prevPlayerY];
      }
    }

    for (const item of this.map.obstacles) {
      if (item.obstacle.collision(playerX, playerY)) {
        return [prevPlayerX, prevPlayerY];
      }
    }

    for (const ledge of this.map.ledges) {
      const result = ledge.collision(playerX, playerY, prevPlayerX, prevPlayerY);
      if (Array.isArray(result)) {
        const [nextX, nextY] = result;
        if (nextX === prevPlayerX && nextY === prevPlayerY) {
          return [prevPlayerX, prevPlayerY];
        }
        if (nextX !== playerX || nextY !== playerY) {
          return [nextX, nextY];
        }
      }
    }

    return [playerX, playerY];
  }

  readSign(): void {}

  onGrass(playerX: number, playerY: number): boolean {
    for (const patch of this.map.grass) {
      if (patch.collision(playerX, playerY)) {
        return true;
      }
    }
    return false;
  }

  getEncounterRate(): number {
    return this.encounterRate;
  }

  getPokemon(): TPokemon | undefined {
    const randomLevel = Math.floor(Math.random() * 15) + 1;
    return this.generateWildPokemon?.(randomLevel);
  }

  offset(x: number, y: number): void {
    const deltaX = x * this.tileSize;
    const deltaY = y * this.tileSize;

    for (const house of this.map.houses) {
      house.x += deltaX;
      house.y += deltaY;
    }
    for (const patch of this.map.grass) {
      patch.x += deltaX;
      patch.y += deltaY;
    }
    for (const item of this.map.obstacles) {
      item.obstacle.x += deltaX;
      item.obstacle.y += deltaY;
    }
    for (const ledge of this.map.ledges) {
      ledge.x += deltaX;
      ledge.y += deltaY;
    }
  }
}