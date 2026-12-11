export interface MoveDefinition {
  readonly name: string;
  readonly pp: number;
  readonly power: number;
  readonly accuracy: number;
  readonly type: string;
  readonly priority: number;
  readonly maxPp?: number;
}

export class Quick_Attack implements MoveDefinition {
  readonly name = 'Quick_Attack';
  pp: number;
  readonly maxPp: number;
  readonly power: number;
  readonly accuracy: number;
  readonly type: string;
  readonly priority: number;

  constructor(pp = 30) {
    this.maxPp = 30;
    this.pp = pp;
    this.power = 40;
    this.accuracy = 1;
    this.type = 'Normal';
    this.priority = 1;
  }
}