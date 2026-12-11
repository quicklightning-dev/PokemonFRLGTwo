export interface MoveDefinition {
  readonly name: string;
  readonly pp: number;
  readonly power: number;
  readonly accuracy: number;
  readonly type: string;
  readonly priority: number;
  readonly maxPp?: number;
}

export class Tackle implements MoveDefinition {
  readonly name = 'Tackle';
  pp: number;
  readonly maxPp: number;
  readonly power: number;
  readonly accuracy: number;
  readonly type: string;
  readonly priority: number;

  constructor(pp = 35) {
    this.maxPp = 35;
    this.pp = pp;
    this.power = 35;
    this.accuracy = 0.95;
    this.type = 'Normal';
    this.priority = 0;
  }
}