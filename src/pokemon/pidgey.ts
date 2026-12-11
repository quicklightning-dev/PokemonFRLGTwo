import { Attack } from '../attack';
import { Gust } from '../attack/gust';
import { Quick_Attack } from '../attack/quick_attack';
import { Sand_Attack } from '../attack/sand_attack';
import { Tackle } from '../attack/tackle';

export interface PidgeyConfig {
  level: number;
  assetBasePath?: string;
}

export class Pidgey {
  readonly name = 'Pidgey';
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

  constructor(levelOrConfig: number | PidgeyConfig) {
    const config =
      typeof levelOrConfig === 'number'
        ? { level: levelOrConfig, assetBasePath: 'images/pokemon' }
        : { assetBasePath: 'images/pokemon', ...levelOrConfig };

    this.level = config.level;
    this.maxHealth = this.level * 2 + 5;
    this.currentHealth = this.maxHealth;

    this.hp = 40;
    this.attack = 45;
    this.defense = 40;
    this.specialAttack = 35;
    this.specialDefense = 35;
    this.speed = 56;

    const basePath = config.assetBasePath.replace(/\/+$/, '');
    this.imgFront = new Image();
    this.imgFront.src = `${basePath}/pidgey-front.png`;
    this.imgBack = new Image();
    this.imgBack.src = `${basePath}/pidgey-back.png`;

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
    if (5 <= this.level) {
      this.attack2 = new Attack(new Sand_Attack());
    }
    if (9 <= this.level) {
      this.attack3 = new Attack(new Gust());
    }
    if (13 <= this.level) {
      this.attack4 = new Attack(new Quick_Attack());
    }
  }
}