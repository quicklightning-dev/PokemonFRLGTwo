import { Delimiter } from '../object/delimiter';
import { Fence } from '../object/fence';
import { Grass } from '../object/grass';
import { House } from '../object/house';
import { Ledge } from '../object/ledge';
import { Obstacle } from '../object/obstacle';
import { Sign } from '../object/sign';
import { Tree } from '../object/tree';

export type RouteObstacleEntity = Delimiter | Tree | Sign | Fence | Obstacle;

export interface Route1Config {
  tileSize?: number;
}

export class Route1 {
  readonly houses: House[];
  readonly grass: Grass[];
  readonly obstacles: RouteObstacleEntity[];
  readonly ledges: Ledge[];

  constructor(config?: Route1Config) {
    const obstacleConfig = config?.tileSize !== undefined ? { tileSize: config.tileSize } : undefined;

    this.houses = [];

    this.grass = [
      new Grass(7, 32, 2, 4, obstacleConfig),
      new Grass(1, 30, 4, 2, obstacleConfig),
      new Grass(3, 28, 4, 2, obstacleConfig),
      new Grass(9, 30, 4, 2, obstacleConfig),
      new Grass(11, 28, 4, 2, obstacleConfig),
      new Grass(9, 22, 4, 4, obstacleConfig),
      new Grass(11, 12, 4, 4, obstacleConfig),
      new Grass(7, 6, 8, 4, obstacleConfig),
    ];

    this.obstacles = [
      // Delimiters
      new Delimiter(Obstacle, 0, 0, 1, 6),
      new Delimiter(Obstacle, 0, 15, 1, 14),
      new Delimiter(Obstacle, 15, 0, 1, 6),
      new Delimiter(Obstacle, 15, 15, 1, 14),
      new Delimiter(Obstacle, 1, 1, 6, 1),
      new Delimiter(Obstacle, 9, 1, 6, 1),
      new Delimiter(Obstacle, 6, 0, 1, 1),
      new Delimiter(Obstacle, 9, 0, 1, 1),
      new Delimiter(Obstacle, 1, 32, 6, 1),
      new Delimiter(Obstacle, 9, 32, 6, 1),
      new Delimiter(Obstacle, 6, 33, 1, 3),
      new Delimiter(Obstacle, 9, 33, 1, 3),

      // Trees
      new Tree(Obstacle, 0, 6, 1, 9),
      new Tree(Obstacle, 0, 28, 1, 8),
      new Tree(Obstacle, 15, 6, 1, 9),
      new Tree(Obstacle, 15, 28, 1, 8),
      new Tree(Obstacle, 1, 13, 2, 1),
      new Tree(Obstacle, 7, 13, 4, 1),
      new Tree(Obstacle, 1, 23, 8, 1),
      new Tree(Obstacle, 6, 4, 1, 6),

      // Signs
      new Sign(Obstacle, 6, 27, 1, 1),
    ];

    this.ledges = [
      new Ledge(1, 27, 2, 1, obstacleConfig),
      new Ledge(7, 27, 8, 1, obstacleConfig),
      new Ledge(13, 23, 2, 1, obstacleConfig),
      new Ledge(1, 19, 1, 1, obstacleConfig),
      new Ledge(3, 19, 3, 1, obstacleConfig),
      new Ledge(7, 19, 8, 1, obstacleConfig),
      new Ledge(3, 13, 4, 1, obstacleConfig),
      new Ledge(1, 9, 5, 1, obstacleConfig),
      new Ledge(1, 5, 5, 1, obstacleConfig),
      new Ledge(7, 5, 4, 1, obstacleConfig),
    ];
  }
}