export interface MoveDefinition {
  readonly name: string;
  readonly pp: number;
  readonly power: number;
  readonly accuracy: number;
  readonly type: string;
  readonly priority: number;
  readonly maxPp?: number;
}

export class Skull_Bash implements MoveDefinition {
  readonly name = 'Skull_Bash';
  pp: number;
  readonly maxPp: number;
  readonly power: number;
  readonly accuracy: number;
  readonly type: string;
  readonly priority: number;

  constructor(pp = 10) {
    this.maxPp = 10;
    this.pp = pp;
    this.power = 100;
    this.accuracy = 1;
    this.type = 'Normal';
    this.priority = 0;
  }
}