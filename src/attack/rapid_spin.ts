export interface MoveDefinition {
  readonly name: string;
  readonly pp: number;
  readonly power: number;
  readonly accuracy: number;
  readonly type: string;
  readonly priority: number;
  readonly maxPp?: number;
}

export class Rapid_Spin implements MoveDefinition {
  readonly name = 'Rapid_Spin';
  pp: number;
  readonly maxPp: number;
  readonly power: number;
  readonly accuracy: number;
  readonly type: string;
  readonly priority: number;

  constructor(pp = 40) {
    this.maxPp = 40;
    this.pp = pp;
    this.power = 20;
    this.accuracy = 1;
    this.type = 'Normal';
    this.priority = 0;
  }
}