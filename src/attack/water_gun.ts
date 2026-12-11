export interface MoveDefinition {
  readonly name: string;
  readonly pp: number;
  readonly power: number;
  readonly accuracy: number;
  readonly type: string;
  readonly priority: number;
  readonly maxPp?: number;
}

export class Water_Gun implements MoveDefinition {
  readonly name = 'Water_Gun';
  pp: number;
  readonly maxPp: number;
  readonly power: number;
  readonly accuracy: number;
  readonly type: string;
  readonly priority: number;

  constructor(pp = 25) {
    this.maxPp = 25;
    this.pp = pp;
    this.power = 40;
    this.accuracy = 1;
    this.type = 'Water';
    this.priority = 0;
  }
}