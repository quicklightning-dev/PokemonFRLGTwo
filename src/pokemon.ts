import { Attack } from './attack';
import { BattlerPokemon } from './battle';

export interface PokemonSpeciesData {
  name: string;
  types: readonly string[];
  level: number;
  maxHealth: number;
  hp: number;
  attack: number;
  defense: number;
  specialAttack: number;
  specialDefense: number;
  speed: number;
  attack1?: Attack;
  attack2?: Attack;
  attack3?: Attack;
  attack4?: Attack;
  imgFront?: HTMLImageElement | null;
  imgBack?: HTMLImageElement | null;
}

export class Pokemon implements BattlerPokemon {
  readonly pokemon: PokemonSpeciesData;
  readonly name: string;
  readonly types: readonly string[];

  level: number;
  health: number;
  maxHealth: number;

  attack1: Attack;
  attack2: Attack;
  attack3: Attack;
  attack4: Attack;

  stat_hp: number;
  stat_attack: number;
  stat_defense: number;
  stat_specialAttack: number;
  stat_specialDefense: number;
  stat_speed: number;

  amountOfAttacks: number;
  imageSize = 100;
  context: CanvasRenderingContext2D | null = null;
  graphicsEnabled = true;

  constructor(pokemon: PokemonSpeciesData) {
    this.pokemon = pokemon;
    this.name = pokemon.name.toUpperCase();
    this.types = pokemon.types;

    this.level = pokemon.level;
    this.health = pokemon.maxHealth;
    this.maxHealth = pokemon.maxHealth;

    this.attack1 = pokemon.attack1 ?? new Attack();
    this.attack2 = pokemon.attack2 ?? new Attack();
    this.attack3 = pokemon.attack3 ?? new Attack();
    this.attack4 = pokemon.attack4 ?? new Attack();

    this.stat_hp = pokemon.hp;
    this.stat_attack = pokemon.attack;
    this.stat_defense = pokemon.defense;
    this.stat_specialAttack = pokemon.specialAttack;
    this.stat_specialDefense = pokemon.specialDefense;
    this.stat_speed = pokemon.speed;

    this.amountOfAttacks = 1;
    if (this.attack4.name !== '-') {
      this.amountOfAttacks = 4;
    } else if (this.attack3.name !== '-') {
      this.amountOfAttacks = 3;
    } else if (this.attack2.name !== '-') {
      this.amountOfAttacks = 2;
    }
  }

  learnAttack(newAttack: Attack, attackNumber: 1 | 2 | 3 | 4): void {
    const slot = this.getAttack(attackNumber);
    if (slot.name === '-' && this.amountOfAttacks < 4) {
      this.amountOfAttacks += 1;
    }

    if (attackNumber === 1) this.attack1 = newAttack;
    else if (attackNumber === 2) this.attack2 = newAttack;
    else if (attackNumber === 3) this.attack3 = newAttack;
    else if (attackNumber === 4) this.attack4 = newAttack;
  }

  attack(attackNumber: number, target: BattlerPokemon): number | undefined {
    const chosenAttack = this.getAttack(attackNumber);
    const modifier = 1;
    const targetDefense =
      'stat_defense' in target && typeof target.stat_defense === 'number'
        ? target.stat_defense
        : 1;
    return chosenAttack.attack(
      this.level,
      this.stat_attack,
      targetDefense,
      modifier
    );
  }

  renderFront(x: number, y: number): void {
    const frontSprite = this.pokemon.imgFront;
    if (!this.graphicsEnabled || !this.context || !frontSprite) {
      return;
    }
    this.context.drawImage(
      frontSprite,
      x + 130,
      y + 20,
      this.imageSize,
      this.imageSize
    );
  }

  renderBack(x: number, y: number): void {
    const backSprite = this.pokemon.imgBack;
    if (!this.graphicsEnabled || !this.context || !backSprite) {
      return;
    }
    this.context.drawImage(
      backSprite,
      x - 80,
      y,
      this.imageSize,
      this.imageSize
    );
  }

  renderStats(x: number, y: number): void {
    if (!this.context) {
      return;
    }
    this.context.fillText(this.name, x, y);
    this.context.fillText(`:L${this.level}`, x + 40, y + 20);
    this.context.fillText(
      `HP:${Math.max(0, this.health)} / ${this.maxHealth}`,
      x + 10,
      y + 40
    );
  }

  getAttack(attackNumber: number): Attack {
    if (attackNumber === 1) return this.attack1;
    if (attackNumber === 2) return this.attack2;
    if (attackNumber === 3) return this.attack3;
    if (attackNumber === 4) return this.attack4;
    return this.attack1;
  }
}