export interface MoveDefinition {
  readonly name: string;
  readonly pp: number;
  readonly power: number;
  readonly accuracy: number;
  readonly type: string;
  readonly priority: number;
  readonly maxPp?: number;
}

export class Hydro_Pump implements MoveDefinition {
  readonly name = 'Hydro_Pump';
  pp: number;
  readonly maxPp: number;
  readonly power: number;
  readonly accuracy: number;
  readonly type: string;
  readonly priority: number;

  constructor(pp = 5) {
    this.maxPp = 5;
    this.pp = pp;
    this.power = 110;
    this.accuracy = 0.8;
    this.type = 'Water';
    this.priority = 0;
  }
}