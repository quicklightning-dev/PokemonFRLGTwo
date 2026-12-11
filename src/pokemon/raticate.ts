import { Attack } from '../attack';
import { Hyper_Fang } from '../attack/hyper_fang';
import { Quick_Attack } from '../attack/quick_attack';
import { Super_Fang } from '../attack/super_fang';
import { Tackle } from '../attack/tackle';

export interface RaticateConfig {
  level: number;
  assetBasePath?: string;
}

export class Raticate {
  readonly name = 'Raticate';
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

  constructor(levelOrConfig: number | RaticateConfig) {
    const config =
      typeof levelOrConfig === 'number'
        ? { level: levelOrConfig, assetBasePath: 'images/pokemon' }
        : { assetBasePath: 'images/pokemon', ...levelOrConfig };

    this.level = config.level;
    this.maxHealth = this.level * 2 + 5;
    this.currentHealth = this.maxHealth;

    this.hp = 55;
    this.attack = 81;
    this.defense = 60;
    this.specialAttack = 50;
    this.specialDefense = 70;
    this.speed = 97;

    const basePath = config.assetBasePath.replace(/\/+$/, '');
    this.imgFront = new Image();
    this.imgFront.src = `${basePath}/raticate-front.png`;
    this.imgBack = new Image();
    this.imgBack.src = `${basePath}/raticate-back.png`;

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
      this.attack2 = new Attack(new Quick_Attack());
    }
    if (7 <= this.level) {
      this.attack3 = new Attack(new Hyper_Fang());
    }
    if (10 <= this.level) {
      this.attack4 = new Attack(new Super_Fang());
    }
  }
}