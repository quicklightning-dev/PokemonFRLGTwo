import { Component } from '@angular/core';
import { Battle } from './battle';

@Component({
  selector: 'app-index',
  templateUrl: './index.html',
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
  update(map: GameMap): void;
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
      this.entities.player.update(this.entities.map);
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
      if (!this.graphicsEnabled) {
        this.entities.map.render(context, this.entities.player.x, this.entities.player.y);
        this.entities.player.render(context);
      } else {
        this.entities.player.render(context);
        this.entities.map.render(context, this.entities.player.x, this.entities.player.y);
      }
    } else if (this.mode === 'Battle') {
      this.entities.battle?.render(this.canvas, context);
    }
  }

  private isCanvasSupported(): boolean {
    const elem = document.createElement('canvas');
    return Boolean(elem.getContext && elem.getContext('2d'));
  }
}