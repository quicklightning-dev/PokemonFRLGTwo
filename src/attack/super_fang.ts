export interface MoveDefinition {
  readonly name: string;
  readonly pp: number;
  readonly power: number;
  readonly accuracy: number;
  readonly type: string;
  readonly priority: number;
  readonly maxPp?: number;
}

export class Super_Fang implements MoveDefinition {
  readonly name = 'Super_Fang';
  pp: number;
  readonly maxPp: number;
  readonly power: number;
  readonly accuracy: number;
  readonly type: string;
  readonly priority: number;

  constructor(pp = 10) {
    this.maxPp = 10;
    this.pp = pp;
    this.power = 0;
    this.accuracy = 0.9;
    this.type = 'Normal';
    this.priority = 0;
  }
}