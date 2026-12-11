export interface MoveDefinition {
  readonly name: string;
  readonly pp: number;
  readonly power: number;
  readonly accuracy: number;
  readonly type: string;
  readonly priority: number;
  readonly maxPp?: number;
}

export class Whirlwind implements MoveDefinition {
  readonly name = 'Whirlwind';
  pp: number;
  readonly maxPp: number;
  readonly power: number;
  readonly accuracy: number;
  readonly type: string;
  readonly priority: number;

  constructor(pp = 20) {
    this.maxPp = 20;
    this.pp = pp;
    this.power = 0;
    this.accuracy = 1;
    this.type = 'Normal';
    this.priority = -1;
  }
}