import { Attack } from '../attack';
import { Gust } from '../attack/gust';
import { Sand_Attack } from '../attack/sand_attack';
import { Tackle } from '../attack/tackle';
import { Whirlwind } from '../attack/whirlwind';

export interface PidgeotConfig {
  level: number;
  assetBasePath?: string;
}

export class Pidgeot {
  readonly name = 'Pidgeot';
  readonly types = ['Normal', 'Flying'] as const;
  readonly level: number;
  readonly maxHealth: number;
  currentHealth: number;

  attack1?: Attack;
  attack2?: Attack;
  attack3?: Attack;
  attack4?: Attack;

  readonly hp: number;
  readonly attack: number;
  readonly defense: number;
  readonly specialAttack: number;
  readonly specialDefense: number;
  readonly speed: number;

  readonly imgFront: HTMLImageElement;
  readonly imgBack: HTMLImageElement;

  constructor(levelOrConfig: number | PidgeotConfig) {
    const config =
      typeof levelOrConfig === 'number'
        ? { level: levelOrConfig, assetBasePath: 'images/pokemon' }
        : { assetBasePath: 'images/pokemon', ...levelOrConfig };

    this.level = config.level;
    this.maxHealth = this.level * 2 + 5;
    this.currentHealth = this.maxHealth;

    this.hp = 83;
    this.attack = 80;
    this.defense = 75;
    this.specialAttack = 70;
    this.specialDefense = 70;
    this.speed = 101;

    const basePath = config.assetBasePath.replace(/\/+$/, '');
    this.imgFront = new Image();
    this.imgFront.src = `${basePath}/pidgeot-front.png`;
    this.imgBack = new Image();
    this.imgBack.src = `${basePath}/pidgeot-back.png`;

    this.setAttacks();
  }

  setAttacks(): void {
    this.attack1 = undefined;
    this.attack2 = undefined;
    this.attack3 = undefined;
    this.attack4 = undefined;

    if (1 <= this.level) {
      this.attack1 = new Attack(new Tackle());
    }
    if (4 <= this.level) {
      this.attack2 = new Attack(new Sand_Attack());
    }
    if (7 <= this.level) {
      this.attack3 = new Attack(new Gust());
    }
    if (10 <= this.level) {
      this.attack4 = new Attack(new Whirlwind());
    }
  }
}