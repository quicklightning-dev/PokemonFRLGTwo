import { Attack } from '../attack';
import { Bubble } from '../attack/bubble';
import { Tail_Whip } from '../attack/tail_whip';
import { Tackle } from '../attack/tackle';
import { Withdraw } from '../attack/withdraw';

export interface BlastoiseConfig {
  level: number;
  assetBasePath?: string;
}

export class Blastoise {
  readonly name = 'Blastoise';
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

  constructor(levelOrConfig: number | BlastoiseConfig) {
    const config =
      typeof levelOrConfig === 'number'
        ? { level: levelOrConfig, assetBasePath: 'images/pokemon' }
        : { assetBasePath: 'images/pokemon', ...levelOrConfig };

    this.level = config.level;
    this.maxHealth = this.level * 2 + 5;
    this.currentHealth = this.maxHealth;

    this.hp = 79;
    this.attack = 83;
    this.defense = 100;
    this.specialAttack = 85;
    this.specialDefense = 105;
    this.speed = 78;

    const basePath = config.assetBasePath.replace(/\/+$/, '');
    this.imgFront = new Image();
    this.imgFront.src = `${basePath}/blastoise-front.png`;
    this.imgBack = new Image();
    this.imgBack.src = `${basePath}/blastoise-back.png`;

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
      this.attack3 = new Attack(new Bubble());
    }
    if (10 <= this.level) {
      this.attack4 = new Attack(new Withdraw());
    }
  }
}