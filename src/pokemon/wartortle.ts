import { Attack } from '../attack';
import { Tackle } from '../attack/tackle';
import { Tail_Whip } from '../attack/tail_whip';
import { Water_Gun } from '../attack/water_gun';
import { Withdraw } from '../attack/withdraw';

export interface WartortleConfig {
  level: number;
  assetBasePath?: string;
}

export class Wartortle {
  readonly name = 'Wartortle';
  readonly types = ['Water'] as const;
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

  constructor(levelOrConfig: number | WartortleConfig) {
    const config =
      typeof levelOrConfig === 'number'
        ? { level: levelOrConfig, assetBasePath: 'images/pokemon' }
        : { assetBasePath: 'images/pokemon', ...levelOrConfig };

    this.level = config.level;
    this.maxHealth = this.level * 2 + 5;
    this.currentHealth = this.maxHealth;

    this.hp = 59;
    this.attack = 63;
    this.defense = 80;
    this.specialAttack = 65;
    this.specialDefense = 80;
    this.speed = 58;

    const basePath = config.assetBasePath.replace(/\/+$/, '');
    this.imgFront = new Image();
    this.imgFront.src = `${basePath}/wartortle-front.png`;
    this.imgBack = new Image();
    this.imgBack.src = `${basePath}/wartortle-back.png`;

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
      this.attack2 = new Attack(new Tail_Whip());
    }
    if (7 <= this.level) {
      this.attack3 = new Attack(new Water_Gun());
    }
    if (10 <= this.level) {
      this.attack4 = new Attack(new Withdraw());
    }
  }
}