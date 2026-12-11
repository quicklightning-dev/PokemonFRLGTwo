export interface AttackTemplate {
  pp: number;
  type: string;
  power: number;
  accuracy: number;
  priority?: number;
}

export class Attack {
  readonly name: string;
  readonly maxPp: number;
  pp: number;
  readonly type: string | null;
  readonly power: number;
  readonly accuracy: number;
  readonly priority: number;

  constructor(move?: AttackTemplate | null) {
    if (!move) {
      this.name = '-';
      this.maxPp = 0;
      this.pp = 0;
      this.type = null;
      this.power = 0;
      this.accuracy = 0;
      this.priority = 0;
      return;
    }

    this.name = move.constructor.name.toUpperCase().replace(/_/g, ' ');
    this.maxPp = move.pp;
    this.pp = move.pp;
    this.type = move.type;
    this.power = move.power;
    this.accuracy = move.accuracy;
    this.priority = move.priority ?? 0;
  }

  /**
   * Computes damage using the standard core-series damage formula.
   * Reference: Bulbapedia Damage article (https://bulbapedia.bulbagarden.net/wiki/Damage)
   */
  attack(
    attackerLevel: number,
    attackerBase: number,
    targetDefense: number,
    modifier: number
  ): number | undefined {
    if (this.pp <= 0 || targetDefense <= 0) {
      return undefined;
    }

    this.pp -= 1;

    let damage = (2 * attackerLevel + 10) / 250;
    damage *= this.power / targetDefense;
    damage *= attackerBase;
    damage += 2;
    damage *= modifier;

    return Math.floor(damage);
  }

  isQuick(): boolean {
    return this.priority === 1;
  }
}