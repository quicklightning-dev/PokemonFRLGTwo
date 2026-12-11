export interface MoveDefinition {
  readonly name: string;
  readonly pp: number;
  readonly power: number;
  readonly accuracy: number;
  readonly type: string;
  readonly priority: number;
  readonly maxPp?: number;
}

export class Rain_Dance implements MoveDefinition {
  readonly name = 'Rain_Dance';
  pp: number;
  readonly maxPp: number;
  readonly power: number;
  readonly accuracy: number;
  readonly type: string;
  readonly priority: number;

  constructor(pp = 5) {
    this.maxPp = 5;
    this.pp = pp;
    this.power = 0;
    this.accuracy = 1;
    this.type = 'Water';
    this.priority = 0;
  }
}