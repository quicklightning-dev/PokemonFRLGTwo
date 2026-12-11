import { House } from '../object/house';
import { Grass } from '../object/grass';
import { Ledge } from '../object/ledge';
import { PalletTown, PalletTownObstacleEntity } from './pallet_town';
import { Route1, RouteObstacleEntity } from './route1';

export type Map1ObstacleEntity = PalletTownObstacleEntity | RouteObstacleEntity;

export interface MapDataSource {
  houses: readonly House[];
  grass: readonly Grass[];
  obstacles: readonly Map1ObstacleEntity[];
  ledges: readonly Ledge[];
}

export interface OffsettableMapWrapper {
  map: MapDataSource;
  offset(tileOffsetX: number, tileOffsetY: number): void;
}

export type MapWrapperConstructor<T extends MapDataSource> = new (
  source: T
) => OffsettableMapWrapper;

export interface Map1Config {
  tileSize?: number;
}

export class Map1 {
  readonly houses: House[];
  readonly grass: Grass[];
  readonly obstacles: Map1ObstacleEntity[];
  readonly ledges: Ledge[];

  constructor(
    MapWrapperClass: MapWrapperConstructor<MapDataSource>,
    config?: Map1Config
  ) {
    this.houses = [];
    this.grass = [];
    this.obstacles = [];
    this.ledges = [];

    const mapConfig =
      config?.tileSize !== undefined ? { tileSize: config.tileSize } : undefined;

    const palletTownMap = new MapWrapperClass(new PalletTown(mapConfig));
    const route1Map = new MapWrapperClass(new Route1(mapConfig));

    route1Map.offset(3, -36);

    this.appendMap(palletTownMap);
    this.appendMap(route1Map);
  }

  appendMap(mapWrapper: OffsettableMapWrapper): void {
    this.houses.push(...mapWrapper.map.houses);
    this.grass.push(...mapWrapper.map.grass);
    this.obstacles.push(...mapWrapper.map.obstacles);
    this.ledges.push(...mapWrapper.map.ledges);
  }
}