import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
} from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { Attack } from './attack';
import { Battle, BattlerPokemon } from './battle';
import {
  MapEntity,
  MapObstacleWrapper,
  ObstacleEntity,
  WorldMap,
} from './map';
import { Map1, MapDataSource, OffsettableMapWrapper } from './map/map1';
import { Player } from './player';
import { Pokemon } from './pokemon';

const defaultTileSize = 16;

function loadSprite(src: string): HTMLImageElement {
  const img = new Image();
  img.src = src;
  return img;
}

function createPokemonInstance(species: string, level: number): Pokemon {
  const slug = species.toLowerCase();
  const maxHealth = 20 + level * 3;
  const attackStat = 10 + level * 2;
  const defenseStat = 10 + level * 2;
  const speedStat = 10 + level * 2;

  return new Pokemon({
    name: species,
    types: ['Normal'],
    level,
    maxHealth,
    hp: maxHealth,
    attack: attackStat,
    defense: defenseStat,
    specialAttack: attackStat,
    specialDefense: defenseStat,
    speed: speedStat,
    attack1: new Attack(),
    imgFront: loadSprite(`images/pokemon/${slug}-front.png`),
    imgBack: loadSprite(`images/pokemon/${slug}-back.png`),
  });
}

const route1WildPool: readonly string[] = ['Pidgey', 'Rattata'];

function generateRoute1WildPokemon(level: number): Pokemon {
  const poolIndex = Math.floor(Math.random() * route1WildPool.length);
  const species = route1WildPool[poolIndex] ?? 'Pidgey';
  return createPokemonInstance(species, level);
}

@Component({
  selector: 'app-root',
  template: `
    <div>
      <label for="width">Width:</label>
      <input
        id="width"
        type="text"
        [value]="widthInput"
        (input)="widthInput = $any($event.target).value"
      />
    </div>
    <div>
      <label for="height">Height:</label>
      <input
        id="height"
        type="text"
        [value]="heightInput"
        (input)="heightInput = $any($event.target).value"
      />
    </div>
    <div>
      <label for="graphics">Graphics:</label>
      <select
        id="graphics"
        [value]="graphicsInput"
        (change)="graphicsInput = $any($event.target).value"
      >
        <option value="true">On</option>
        <option value="false">Off</option>
      </select>
    </div>
    <button type="button" (click)="settingsUpdate()">Update</button>
    <div #gameContainer style="margin-top: 12px;"></div>
  `,
})
export class AppComponent implements AfterViewInit, OnDestroy {
  @ViewChild('gameContainer', { static: true })
  private gameContainer!: ElementRef<HTMLElement>;

  widthInput = '23';
  heightInput = '35';
  graphicsInput = 'true';

  private engine?: GameEngine;

  ngAfterViewInit(): void {
    this.createAndStartEngine();
  }

  ngOnDestroy(): void {
    this.engine?.stop();
  }

  settingsUpdate(): void {
    const tilesWide = Number(this.widthInput);
    const tilesHigh = Number(this.heightInput);
    const graphicsEnabled = this.graphicsInput === 'true';

    if (
      Number.isNaN(tilesWide) ||
      Number.isNaN(tilesHigh) ||
      tilesWide <= 0 ||
      tilesHigh <= 0
    ) {
      return;
    }

    this.createAndStartEngine(
      tilesWide * defaultTileSize,
      tilesHigh * defaultTileSize,
      graphicsEnabled
    );
  }

  private createAndStartEngine(
    width = Number(this.widthInput) * defaultTileSize,
    height = Number(this.heightInput) * defaultTileSize,
    graphicsEnabled = this.graphicsInput === 'true'
  ): void {
    this.engine?.stop();
    this.gameContainer.nativeElement.innerHTML = '';

    const rawMap1 = new Map1(
      class implements OffsettableMapWrapper {
        map: MapDataSource;
        constructor(source: MapDataSource) {
          this.map = source;
        }
        offset(tileOffsetX: number, tileOffsetY: number): void {
          const deltaX = tileOffsetX * defaultTileSize;
          const deltaY = tileOffsetY * defaultTileSize;

          const shiftPosition = (item: unknown): void => {
            const obj = item as {
              x?: number;
              y?: number;
              obstacle?: { x?: number; y?: number };
            };
            const target = obj.obstacle ?? obj;
            if (typeof target.x === 'number' && typeof target.y === 'number') {
              target.x += deltaX;
              target.y += deltaY;
            }
          };

          for (const h of this.map.houses) {
            h.x += deltaX;
            h.y += deltaY;
          }
          for (const g of this.map.grass) {
            g.x += deltaX;
            g.y += deltaY;
          }
          for (const o of this.map.obstacles) {
            shiftPosition(o);
          }
          for (const l of this.map.ledges) {
            l.x += deltaX;
            l.y += deltaY;
          }
        }
      },
      { tileSize: defaultTileSize }
    );

    const adaptedHouses: MapEntity[] = rawMap1.houses.map((house) => ({
      get x() {
        return house.x;
      },
      set x(v: number) {
        house.x = v;
      },
      get y() {
        return house.y;
      },
      set y(v: number) {
        house.y = v;
      },
      render: (context, playerX, playerY) => {
        house.render({
          context: context ?? null,
          playerX,
          playerY,
          canvasWidth: width,
          canvasHeight: height,
          graphicsEnabled,
        });
      },
      collision: (playerX, playerY) => house.collision(playerX, playerY),
    }));

    const adaptedGrass: MapEntity[] = rawMap1.grass.map((patch) => ({
      get x() {
        return patch.x;
      },
      set x(v: number) {
        patch.x = v;
      },
      get y() {
        return patch.y;
      },
      set y(v: number) {
        patch.y = v;
      },
      render: (context, playerX, playerY) => {
        patch.render({
          context: context ?? null,
          playerX,
          playerY,
          canvasWidth: width,
          canvasHeight: height,
          tileSize: defaultTileSize,
          graphicsEnabled,
        });
      },
      collision: (playerX, playerY) => patch.collision(playerX, playerY),
    }));

    const adaptedObstacles: MapObstacleWrapper[] = rawMap1.obstacles.map(
      (item) => {
        const candidate = item as unknown as {
          obstacle?: ObstacleEntity & {
            render?: (opts: {
              context: CanvasRenderingContext2D | null;
              playerX: number;
              playerY: number;
              canvasWidth: number;
              canvasHeight: number;
              tileSize?: number;
              graphicsEnabled?: boolean;
            }) => void;
          };
          x: number;
          y: number;
          collision: (px: number, py: number) => boolean;
          render?: (opts: {
            context: CanvasRenderingContext2D | null;
            playerX: number;
            playerY: number;
            canvasWidth: number;
            canvasHeight: number;
            tileSize?: number;
            graphicsEnabled?: boolean;
          }) => void;
        };

        const target = candidate.obstacle ?? candidate;
        const obstacleEntity: ObstacleEntity = {
          get x() {
            return target.x;
          },
          set x(v: number) {
            target.x = v;
          },
          get y() {
            return target.y;
          },
          set y(v: number) {
            target.y = v;
          },
          collision: (px, py) => target.collision(px, py),
          render: (context, playerX, playerY) => {
            candidate.render?.({
              context: context ?? null,
              playerX,
              playerY,
              canvasWidth: width,
              canvasHeight: height,
              tileSize: defaultTileSize,
              graphicsEnabled,
            });
          },
        };

        return {
          obstacle: obstacleEntity,
          render: (context, playerX, playerY) => {
            if (typeof candidate.render === 'function') {
              candidate.render({
                context: context ?? null,
                playerX,
                playerY,
                canvasWidth: width,
                canvasHeight: height,
                tileSize: defaultTileSize,
                graphicsEnabled,
              });
            } else if (typeof target.render === 'function') {
              target.render({
                context: context ?? null,
                playerX,
                playerY,
                canvasWidth: width,
                canvasHeight: height,
              });
            }
          },
        };
      }
    );

    const adaptedLedges: MapEntity[] = rawMap1.ledges.map((ledge) => ({
      get x() {
        return ledge.x;
      },
      set x(v: number) {
        ledge.x = v;
      },
      get y() {
        return ledge.y;
      },
      set y(v: number) {
        ledge.y = v;
      },
      render: (context, playerX, playerY) => {
        ledge.render({
          context: context ?? null,
          playerX,
          playerY,
          canvasWidth: width,
          canvasHeight: height,
          tileSize: defaultTileSize,
          graphicsEnabled,
        });
      },
      collision: (playerX, playerY, prevPlayerX, prevPlayerY) =>
        ledge.collision(
          playerX,
          playerY,
          prevPlayerX ?? playerX,
          prevPlayerY ?? playerY
        ),
    }));

    const worldMap = new WorldMap<BattlerPokemon>(
      {
        houses: adaptedHouses,
        grass: adaptedGrass,
        obstacles: adaptedObstacles,
        ledges: adaptedLedges,
      },
      {
        tileSize: defaultTileSize,
        encounterRate: 50,
        generateWildPokemon: generateRoute1WildPokemon,
      }
    );

    const playerPokemon = createPokemonInstance('Squirtle', 5);

    const rawPlayer = new Player(
      6,
      6,
      { tileSize: defaultTileSize },
      {
        onEncounterWildPokemon: (wildPokemon) => {
          const enemy = wildPokemon as BattlerPokemon | undefined;
          if (enemy) {
            this.engine?.setBattle(
              new Battle(playerPokemon, enemy, {
                onExitBattle: () => {
                  this.engine?.setBattle(undefined);
                },
              })
            );
          }
        },
      }
    );

    const playerAdapter: GamePlayer = {
      get x() {
        return rawPlayer.x;
      },
      set x(value: number) {
        rawPlayer.x = value;
      },
      get y() {
        return rawPlayer.y;
      },
      set y(value: number) {
        rawPlayer.y = value;
      },
      update: (map, keysDown) => {
        rawPlayer.update(map as unknown as PlayerMapLike, keysDown ?? {});
      },
      render: (context) => {
        rawPlayer.render(context, width, height, graphicsEnabled);
      },
    };

    this.engine = new GameEngine(
      { width, height, graphicsEnabled },
      { player: playerAdapter, map: worldMap }
    );
    this.engine.start(this.gameContainer.nativeElement);
  }
}

type PlayerMapLike = Parameters<Player['update']>[0];

@Component({
  selector: 'app-index',
  template: ``,
})
export class IndexComponent {}

export type GameMode = 'Roam' | 'Battle';

export interface GameConfig {
  width: number;
  height: number;
  fps?: number;
  graphicsEnabled?: boolean;
}

export interface GamePlayer {
  x: number;
  y: number;
  update(map: GameMap, keysDown?: Record<number, boolean>): void;
  render(context: CanvasRenderingContext2D): void;
}

export interface GameMap {
  update(): void;
  render(
    context: CanvasRenderingContext2D,
    playerX: number,
    playerY: number
  ): void;
}

export interface GameEntities {
  player: GamePlayer;
  map: GameMap;
  battle?: Battle;
}

function syncBattlerRenderState(
  battler: BattlerPokemon | undefined,
  context: CanvasRenderingContext2D,
  graphicsEnabled: boolean
): void {
  if (!battler || !(battler instanceof Pokemon)) {
    return;
  }
  battler.context = context;
  battler.graphicsEnabled = graphicsEnabled;
}

export class GameEngine {
  readonly width: number;
  readonly height: number;
  readonly fps: number;
  graphicsEnabled: boolean;

  mode: GameMode = 'Roam';

  private readonly canvas: HTMLCanvasElement;
  private readonly context: CanvasRenderingContext2D | null;
  private readonly keysDown: Record<number, boolean> = {};
  private readonly entities: GameEntities;

  private animationFrameId: number | null = null;
  private timeoutId: number | null = null;
  private running = false;

  private readonly handleKeyDown = (event: KeyboardEvent): void => {
    this.keysDown[event.keyCode] = true;
  };

  private readonly handleKeyUp = (event: KeyboardEvent): void => {
    delete this.keysDown[event.keyCode];
  };

  constructor(config: GameConfig, entities: GameEntities) {
    this.width = config.width;
    this.height = config.height;
    this.fps = config.fps ?? 60;
    this.graphicsEnabled = config.graphicsEnabled ?? true;
    this.entities = entities;

    this.canvas = document.createElement('canvas');
    this.canvas.width = this.width;
    this.canvas.height = this.height;
    this.context = this.canvas.getContext('2d');
  }

  start(container: HTMLElement = document.body): void {
    if (this.running) {
      return;
    }

    if (!this.isCanvasSupported() || !this.context) {
      console.error('No support for <canvas>');
      return;
    }

    this.running = true;

    if (!this.canvas.isConnected) {
      container.appendChild(this.canvas);
    }

    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('keyup', this.handleKeyUp);

    this.scheduleNextFrame();
  }

  stop(): void {
    this.running = false;

    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('keyup', this.handleKeyUp);

    if (this.animationFrameId !== null) {
      window.cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }

    if (this.timeoutId !== null) {
      window.clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
  }

  setBattle(battle: Battle | undefined): void {
    this.entities.battle = battle;
    this.mode = battle ? 'Battle' : 'Roam';
  }

  private scheduleNextFrame(): void {
    if (!this.running) {
      return;
    }

    if (typeof window.requestAnimationFrame === 'function') {
      this.animationFrameId = window.requestAnimationFrame(() => this.step());
    } else {
      this.timeoutId = window.setTimeout(() => this.step(), 1000 / this.fps);
    }
  }

  private step(): void {
    if (!this.running) {
      return;
    }

    this.update();
    this.render();
    this.scheduleNextFrame();
  }

  private update(): void {
    if (this.mode === 'Roam') {
      this.entities.map.update();
      this.entities.player.update(this.entities.map, this.keysDown);
    } else if (this.mode === 'Battle') {
      this.entities.battle?.update(this.keysDown);
    }
  }

  private render(): void {
    const context = this.context;
    if (!context) {
      return;
    }

    context.beginPath();
    context.fillStyle = '#D3ECE5';
    context.fillRect(0, 0, this.width, this.height);

    if (this.mode === 'Roam') {
      this.entities.map.render(context, this.entities.player.x, this.entities.player.y);
      this.entities.player.render(context);
    } else if (this.mode === 'Battle') {
      syncBattlerRenderState(
        this.entities.battle?.pokemon1,
        context,
        this.graphicsEnabled
      );
      syncBattlerRenderState(
        this.entities.battle?.pokemon2,
        context,
        this.graphicsEnabled
      );
      this.entities.battle?.render(this.canvas, context);
    }
  }

  private isCanvasSupported(): boolean {
    const elem = document.createElement('canvas');
    return Boolean(elem.getContext && elem.getContext('2d'));
  }
}

bootstrapApplication(AppComponent).catch((err) => console.error(err));