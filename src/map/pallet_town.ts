import { Delimiter } from '../object/delimiter';
import { Fence } from '../object/fence';
import { Grass } from '../object/grass';
import { House } from '../object/house';
import { Ledge } from '../object/ledge';
import { Obstacle } from '../object/obstacle';
import { Sign } from '../object/sign';
import { Water } from '../object/water';

export type PalletTownObstacleEntity =
  | Delimiter
  | Sign
  | Fence
  | Water
  | Obstacle;

export interface PalletTownConfig {
  tileSize?: number;
}

export class PalletTown {
  readonly houses: House[];
  readonly grass: Grass[];
  readonly obstacles: PalletTownObstacleEntity[];
  readonly ledges: Ledge[];

  constructor(config?: PalletTownConfig) {
    const objectConfig =
      config?.tileSize !== undefined ? { tileSize: config.tileSize } : undefined;

    this.houses = [
      new House(4, 3, 4, 3, 1, 2, objectConfig),
      new House(12, 3, 4, 3, 1, 2, objectConfig),
      new House(10, 8, 6, 4, 2, 3, objectConfig),
    ];

    this.grass = [
      new Grass(10, 0, 2, 2, objectConfig),
    ];

    this.obstacles = [
      // Delimiters
      new Delimiter(Obstacle, 0, 1, 1, 17),
      new Delimiter(Obstacle, 1, 17, 1, 1),
      new Delimiter(Obstacle, 0, 18, 5, 1),
      new Delimiter(Obstacle, 8, 18, 12, 1),
      new Delimiter(Obstacle, 8, 17, 12, 1),
      new Delimiter(Obstacle, 19, 1, 1, 16),
      new Delimiter(Obstacle, 1, 1, 9, 1),
      new Delimiter(Obstacle, 12, 1, 7, 1),
      new Delimiter(Obstacle, 3, 0, 1, 1),
      new Delimiter(Obstacle, 9, 0, 1, 1),
      new Delimiter(Obstacle, 12, 0, 1, 1),
      new Delimiter(Obstacle, 18, 0, 1, 1),

      // Signs
      new Sign(Obstacle, 3, 5, 1, 1),
      new Sign(Obstacle, 11, 5, 1, 1),
      new Sign(Obstacle, 7, 9, 1, 1),
      new Sign(Obstacle, 13, 13, 1, 1),

      // Fences
      new Fence(Obstacle, 4, 9, 3, 1),
      new Fence(Obstacle, 10, 13, 3, 1),
      new Fence(Obstacle, 14, 13, 2, 1),

      // Water
      new Water(Obstacle, 4, 14, 4, 5),
    ];

    this.ledges = [];
  }
}