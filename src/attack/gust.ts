export interface MoveDefinition {
  readonly name: string;
  readonly pp: number;
  readonly power: number;
  readonly accuracy: number;
  readonly type: string;
  readonly priority: number;
  readonly maxPp?: number;
}

export class Gust implements MoveDefinition {
  readonly name = 'Gust';
  pp: number;
  readonly maxPp: number;
  readonly power: number;
  readonly accuracy: number;
  readonly type: string;
  readonly priority: number;

  constructor(pp = 35) {
    this.maxPp = 35;
    this.pp = pp;
    this.power = 40;
    this.accuracy = 1;
    this.type = 'Flying';
    this.priority = 0;
  }
}