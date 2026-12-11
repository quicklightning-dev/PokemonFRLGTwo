export interface MoveDefinition {
  readonly name: string;
  readonly pp: number;
  readonly power: number;
  readonly accuracy: number;
  readonly type: string;
  readonly priority: number;
  readonly maxPp?: number;
}

export class Hyper_Fang implements MoveDefinition {
  readonly name = 'Hyper_Fang';
  pp: number;
  readonly maxPp: number;
  readonly power: number;
  readonly accuracy: number;
  readonly type: string;
  readonly priority: number;

  constructor(pp = 15) {
    this.maxPp = 15;
    this.pp = pp;
    this.power = 80;
    this.accuracy = 0.9;
    this.type = 'Normal';
    this.priority = 0;
  }
}