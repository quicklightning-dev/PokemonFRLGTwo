import { Attack } from '../attack';
import { Focus_Energy } from '../attack/focus_energy';
import { Quick_Attack } from '../attack/quick_attack';
import { Tackle } from '../attack/tackle';
import { Tail_Whip } from '../attack/tail_whip';

export interface RattataConfig {
  level: number;
  assetBasePath?: string;
}

export class Rattata {
  readonly name = 'Rattata';
  readonly types = ['Normal'] as const;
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

  constructor(levelOrConfig: number | RattataConfig) {
    const config =
      typeof levelOrConfig === 'number'
        ? { level: levelOrConfig, assetBasePath: 'images/pokemon' }
        : { assetBasePath: 'images/pokemon', ...levelOrConfig };

    this.level = config.level;
    this.maxHealth = this.level * 2 + 5;
    this.currentHealth = this.maxHealth;

    this.hp = 30;
    this.attack = 56;
    this.defense = 35;
    this.specialAttack = 25;
    this.specialDefense = 35;
    this.speed = 72;

    const basePath = config.assetBasePath.replace(/\/+$/, '');
    this.imgFront = new Image();
    this.imgFront.src = `${basePath}/rattata-front.png`;
    this.imgBack = new Image();
    this.imgBack.src = `${basePath}/rattata-back.png`;

    this.setAttacks();
  }

  setAttacks(): void {
    this.attack1 = undefined;
    this.attack2 = undefined;
    this.attack3 = undefined;
    this.attack4 = undefined;

    if (1 <= this.level) {
      this.attack1 = new Attack(new Tackle());
      this.attack2 = new Attack(new Tail_Whip());
    }
    if (4 <= this.level) {
      this.attack3 = new Attack(new Quick_Attack());
    }
    if (7 <= this.level) {
      this.attack4 = new Attack(new Focus_Energy());
    }
  }
}