export interface MoveDefinition {
  readonly name: string;
  readonly pp: number;
  readonly power: number;
  readonly accuracy: number;
  readonly type: string;
  readonly priority: number;
  readonly maxPp?: number;
}

export class Sand_Attack implements MoveDefinition {
  readonly name = 'Sand_Attack';
  pp: number;
  readonly maxPp: number;
  readonly power: number;
  readonly accuracy: number;
  readonly type: string;
  readonly priority: number;

  constructor(pp = 15) {
    this.maxPp = 15;
    this.pp = pp;
    this.power = 0;
    this.accuracy = 1;
    this.type = 'Ground';
    this.priority = 0;
  }
}