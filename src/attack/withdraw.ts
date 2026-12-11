export interface MoveDefinition {
  readonly name: string;
  readonly pp: number;
  readonly power: number;
  readonly accuracy: number;
  readonly type: string;
  readonly priority: number;
  readonly maxPp?: number;
}

export class Withdraw implements MoveDefinition {
  readonly name = 'Withdraw';
  pp: number;
  readonly maxPp: number;
  readonly power: number;
  readonly accuracy: number;
  readonly type: string;
  readonly priority: number;

  constructor(pp = 40) {
    this.maxPp = 40;
    this.pp = pp;
    this.power = 0;
    this.accuracy = 1;
    this.type = 'Water';
    this.priority = 0;
  }
}