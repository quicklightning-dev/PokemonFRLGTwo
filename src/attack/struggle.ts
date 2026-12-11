export interface MoveDefinition {
  readonly name: string;
  readonly pp: number;
  readonly power: number;
  readonly accuracy: number;
  readonly type: string;
  readonly priority: number;
  readonly maxPp?: number;
}

export class Struggle implements MoveDefinition {
  readonly name = 'Struggle';
  pp: number;
  readonly maxPp: number;
  readonly power: number;
  readonly accuracy: number;
  readonly type: string;
  readonly priority: number;

  constructor(pp = 1) {
    this.maxPp = 1;
    this.pp = pp;
    this.power = 50;
    this.accuracy = 1;
    this.type = 'Normal';
    this.priority = 0;
  }
}