import { Attack } from './attack';
import { Bubble } from './attack/bubble';
import { Sand_Attack } from './attack/sand_attack';
import { Gust, Hyper_Fang, Whirlwind } from './attackList';
import {
  Bite,
  // Bug_Bite,
  // Confusion,
  // Dragon_Rage,
  // Ember,
  // Fury_Attack,
  // Growl,
  // Ice_Beam,
  // Leer,
  // Metronome,
  MoveData,
  // Peck,
  // Poison_Powder,
  // Poison_Sting,
  // Pound,
  // Psybeam,
  Quick_Attack,
  // Rage,
  // Scratch,
  // Sing,
  // Smoke_Screen,
  // String_Shot,
  // Stun_Spore,
  // Super_Sonic,
  Tackle,
  Tail_Whip,
  // Transform,
  // Twineedle,
  // Vine_Whip,
  Withdraw,
  // Wrap,
} from './attackList';
import { PokemonSpeciesData } from './pokemon';

export interface SpeciesBaseConfig {
  name: string;
  spriteSlug: string;
  types?: readonly string[];
  hp: number;
  attack: number;
  defense: number;
  specialAttack: number;
  specialDefense: number;
  speed: number;
}

export abstract class BaseSpecies implements PokemonSpeciesData {
  readonly name: string;
  readonly level: number;
  readonly maxHealth: number;

  types: string[];

  attack1: Attack;
  attack2: Attack;
  attack3: Attack;
  attack4: Attack;

  readonly hp: number;
  readonly attack: number;
  readonly defense: number;
  readonly specialAttack: number;
  readonly specialDefense: number;
  readonly speed: number;

  readonly img_front: HTMLImageElement;
  readonly img_back: HTMLImageElement;

  constructor(level: number, config: SpeciesBaseConfig, spriteBasePath = 'images/pokemon') {
    this.name = config.name;
    this.level = level;
    this.maxHealth = level * 2 + 5;

    this.types = [...(config.types ?? [])];

    this.hp = config.hp;
    this.attack = config.attack;
    this.defense = config.defense;
    this.specialAttack = config.specialAttack;
    this.specialDefense = config.specialDefense;
    this.speed = config.speed;

    this.attack1 = new Attack();
    this.attack2 = new Attack();
    this.attack3 = new Attack();
    this.attack4 = new Attack();

    this.img_front = new Image();
    this.img_front.src = `${spriteBasePath}/${config.spriteSlug}-front.png`;

    this.img_back = new Image();
    this.img_back.src = `${spriteBasePath}/${config.spriteSlug}-back.png`;

    this.setAttacks();
  }

  protected setLevelMoves(
    m1: new () => MoveData,
    m2: new () => MoveData,
    m3: new () => MoveData,
    m4: new () => MoveData,
    thresholds: [number, number, number, number] = [1, 4, 7, 10]
  ): void {
    const [l1, l2, l3, l4] = thresholds;
    if (l1 <= this.level) this.attack1 = new Attack(new m1());
    if (l2 <= this.level) this.attack2 = new Attack(new m2());
    if (l3 <= this.level) this.attack3 = new Attack(new m3());
    if (l4 <= this.level) this.attack4 = new Attack(new m4());
  }

  abstract setAttacks(): void;
}

// export class Abra extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'ABRA',
//       spriteSlug: 'abra',
//       hp: 25,
//       attack: 20,
//       defense: 15,
//       specialAttack: 105,
//       specialDefense: 55,
//       speed: 90,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Scratch, Scratch, Scratch, Scratch);
//   }
// }

// export class Aerodactyl extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'AERODACTYL',
//       spriteSlug: 'aerodactyl',
//       hp: 80,
//       attack: 105,
//       defense: 65,
//       specialAttack: 60,
//       specialDefense: 75,
//       speed: 130,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Tackle, Tackle, Tackle, Tackle);
//   }
// }

// export class Alakazam extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'ALAKAZAM',
//       spriteSlug: 'alakazam',
//       hp: 55,
//       attack: 50,
//       defense: 45,
//       specialAttack: 135,
//       specialDefense: 95,
//       speed: 120,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Confusion, Confusion, Confusion, Confusion);
//   }
// }

// export class Arbok extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'ARBOK',
//       spriteSlug: 'arbok',
//       hp: 60,
//       attack: 95,
//       defense: 69,
//       specialAttack: 65,
//       specialDefense: 79,
//       speed: 80,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Bite, Leer, Wrap, Poison_Sting);
//   }
// }

// export class Arcanine extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'ARCANINE',
//       spriteSlug: 'arcanine',
//       hp: 90,
//       attack: 110,
//       defense: 80,
//       specialAttack: 100,
//       specialDefense: 80,
//       speed: 95,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Bite, Bite, Bite, Bite);
//   }
// }

// export class Articuno extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'ARTICUNO',
//       spriteSlug: 'articuno',
//       hp: 90,
//       attack: 85,
//       defense: 100,
//       specialAttack: 95,
//       specialDefense: 125,
//       speed: 85,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Ice_Beam, Ice_Beam, Ice_Beam, Ice_Beam);
//   }
// }

// export class Beedrill extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'BEEDRILL',
//       spriteSlug: 'beedrill',
//       hp: 65,
//       attack: 90,
//       defense: 40,
//       specialAttack: 45,
//       specialDefense: 80,
//       speed: 75,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Poison_Sting, Twineedle, Fury_Attack, Rage);
//   }
// }

// export class Bellsprout extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'BELLSPROUT',
//       spriteSlug: 'bellsprout',
//       hp: 50,
//       attack: 75,
//       defense: 35,
//       specialAttack: 70,
//       specialDefense: 30,
//       speed: 40,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Scratch, Scratch, Scratch, Scratch);
//   }
// }

export class Blastoise extends BaseSpecies {
  constructor(level: number) {
    super(level, {
      name: 'BLASTOISE',
      spriteSlug: 'blastoise',
      hp: 79,
      attack: 83,
      defense: 100,
      specialAttack: 85,
      specialDefense: 105,
      speed: 78,
    });
  }

  setAttacks(): void {
    this.setLevelMoves(Tackle, Tail_Whip, Bubble, Withdraw);
  }
}

// export class Bulbasaur extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'BULBASAUR',
//       spriteSlug: 'bulbasaur',
//       hp: 45,
//       attack: 49,
//       defense: 49,
//       specialAttack: 65,
//       specialDefense: 65,
//       speed: 45,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Tackle, Growl, Vine_Whip, Poison_Powder);
//   }
// }

// export class Butterfree extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'BUTTERFREE',
//       spriteSlug: 'butterfree',
//       hp: 60,
//       attack: 45,
//       defense: 50,
//       specialAttack: 90,
//       specialDefense: 80,
//       speed: 70,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Confusion, Super_Sonic, Psybeam, Stun_Spore);
//   }
// }

// export class Caterpie extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'CATERPIE',
//       spriteSlug: 'caterpie',
//       hp: 45,
//       attack: 30,
//       defense: 35,
//       specialAttack: 20,
//       specialDefense: 20,
//       speed: 45,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Tackle, String_Shot, Bug_Bite, Poison_Powder);
//   }
// }

// export class Chansey extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'CHANSEY',
//       spriteSlug: 'chansey',
//       hp: 250,
//       attack: 5,
//       defense: 5,
//       specialAttack: 35,
//       specialDefense: 105,
//       speed: 50,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Pound, Pound, Pound, Pound);
//   }
// }

// export class Charizard extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'CHARIZARD',
//       spriteSlug: 'charizard',
//       hp: 78,
//       attack: 84,
//       defense: 78,
//       specialAttack: 109,
//       specialDefense: 85,
//       speed: 100,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Scratch, Growl, Ember, Smoke_Screen);
//   }
// }

// export class Charmander extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'CHARMANDER',
//       spriteSlug: 'charmander',
//       hp: 39,
//       attack: 52,
//       defense: 43,
//       specialAttack: 60,
//       specialDefense: 50,
//       speed: 65,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Scratch, Growl, Ember, Smoke_Screen);
//   }
// }

// export class Charmeleon extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'CHARMELEON',
//       spriteSlug: 'charmeleon',
//       hp: 58,
//       attack: 64,
//       defense: 58,
//       specialAttack: 80,
//       specialDefense: 65,
//       speed: 80,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Scratch, Growl, Ember, Smoke_Screen);
//   }
// }

// export class Clefable extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'CLEFABLE',
//       spriteSlug: 'clefable',
//       hp: 95,
//       attack: 70,
//       defense: 73,
//       specialAttack: 95,
//       specialDefense: 90,
//       speed: 60,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Pound, Growl, Sing, Metronome);
//   }
// }

// export class Clefairy extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'CLEFAIRY',
//       spriteSlug: 'clefairy',
//       hp: 70,
//       attack: 45,
//       defense: 48,
//       specialAttack: 60,
//       specialDefense: 65,
//       speed: 35,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Pound, Growl, Sing, Metronome, [1, 5, 9, 13]);
//   }
// }

// export class Cloyster extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'CLOYSTER',
//       spriteSlug: 'cloyster',
//       hp: 50,
//       attack: 95,
//       defense: 180,
//       specialAttack: 85,
//       specialDefense: 45,
//       speed: 70,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Tackle, Tackle, Tackle, Tackle);
//   }
// }

// export class Cubone extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'CUBONE',
//       spriteSlug: 'cubone',
//       hp: 50,
//       attack: 50,
//       defense: 95,
//       specialAttack: 40,
//       specialDefense: 50,
//       speed: 35,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Scratch, Scratch, Scratch, Scratch);
//   }
// }

// export class Dewgong extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'DEWGONG',
//       spriteSlug: 'dewgong',
//       hp: 90,
//       attack: 70,
//       defense: 80,
//       specialAttack: 70,
//       specialDefense: 95,
//       speed: 70,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Ice_Beam, Ice_Beam, Ice_Beam, Ice_Beam);
//   }
// }

// export class Diglett extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'DIGLETT',
//       spriteSlug: 'diglett',
//       hp: 10,
//       attack: 55,
//       defense: 25,
//       specialAttack: 35,
//       specialDefense: 45,
//       speed: 95,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Scratch, Scratch, Scratch, Scratch);
//   }
// }

// export class Ditto extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'DITTO',
//       spriteSlug: 'ditto',
//       hp: 48,
//       attack: 48,
//       defense: 48,
//       specialAttack: 48,
//       specialDefense: 48,
//       speed: 48,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Transform, Transform, Transform, Transform);
//   }
// }

// export class Dodrio extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'DODRIO',
//       spriteSlug: 'dodrio',
//       hp: 60,
//       attack: 110,
//       defense: 70,
//       specialAttack: 60,
//       specialDefense: 60,
//       speed: 100,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Peck, Peck, Peck, Peck);
//   }
// }

// export class Doduo extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'DODUO',
//       spriteSlug: 'doduo',
//       hp: 35,
//       attack: 85,
//       defense: 45,
//       specialAttack: 35,
//       specialDefense: 35,
//       speed: 75,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Peck, Peck, Peck, Peck);
//   }
// }

// export class Dragonair extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'DRAGONAIR',
//       spriteSlug: 'dragonair',
//       hp: 61,
//       attack: 84,
//       defense: 65,
//       specialAttack: 70,
//       specialDefense: 70,
//       speed: 70,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Dragon_Rage, Dragon_Rage, Dragon_Rage, Dragon_Rage);
//   }
// }

// export class Dragonite extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'DRAGONITE',
//       spriteSlug: 'dragonite',
//       hp: 91,
//       attack: 134,
//       defense: 95,
//       specialAttack: 100,
//       specialDefense: 100,
//       speed: 80,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Dragon_Rage, Dragon_Rage, Dragon_Rage, Dragon_Rage);
//   }
// }

// export class Dratini extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'DRATINI',
//       spriteSlug: 'dratini',
//       hp: 41,
//       attack: 64,
//       defense: 45,
//       specialAttack: 50,
//       specialDefense: 50,
//       speed: 50,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Wrap, Wrap, Wrap, Wrap);
//   }
// }

// export class Drowzee extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'DROWZEE',
//       spriteSlug: 'drowzee',
//       hp: 60,
//       attack: 48,
//       defense: 45,
//       specialAttack: 43,
//       specialDefense: 90,
//       speed: 42,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Confusion, Confusion, Confusion, Confusion);
//   }
// }

// export class Dugtrio extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'DUGTRIO',
//       spriteSlug: 'dugtrio',
//       hp: 35,
//       attack: 80,
//       defense: 50,
//       specialAttack: 50,
//       specialDefense: 70,
//       speed: 120,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Scratch, Scratch, Scratch, Scratch);
//   }
// }

// export class Eevee extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'EEVEE',
//       spriteSlug: 'eevee',
//       hp: 55,
//       attack: 55,
//       defense: 50,
//       specialAttack: 45,
//       specialDefense: 65,
//       speed: 55,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Tackle, Tackle, Tackle, Tackle);
//   }
// }

// export class Ekans extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'EKANS',
//       spriteSlug: 'ekans',
//       hp: 35,
//       attack: 60,
//       defense: 44,
//       specialAttack: 40,
//       specialDefense: 54,
//       speed: 55,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Wrap, Leer, Poison_Sting, Bite, [1, 5, 9, 13]);
//   }
// }

// export class Electabuzz extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'ELECTABUZZ',
//       spriteSlug: 'electabuzz',
//       hp: 65,
//       attack: 83,
//       defense: 57,
//       specialAttack: 95,
//       specialDefense: 85,
//       speed: 105,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Quick_Attack, Quick_Attack, Quick_Attack, Quick_Attack);
//   }
// }

// export class Electrode extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'ELECTRODE',
//       spriteSlug: 'electrode',
//       hp: 60,
//       attack: 50,
//       defense: 70,
//       specialAttack: 80,
//       specialDefense: 80,
//       speed: 140,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Tackle, Tackle, Tackle, Tackle);
//   }
// }

// export class Exeggcute extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'EXEGGCUTE',
//       spriteSlug: 'exeggcute',
//       hp: 60,
//       attack: 40,
//       defense: 80,
//       specialAttack: 60,
//       specialDefense: 45,
//       speed: 40,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Tackle, Tackle, Tackle, Tackle);
//   }
// }

// export class Exeggutor extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'EXEGGUTOR',
//       spriteSlug: 'exeggutor',
//       hp: 95,
//       attack: 95,
//       defense: 85,
//       specialAttack: 125,
//       specialDefense: 65,
//       speed: 55,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Scratch, Scratch, Scratch, Scratch);
//   }
// }

// export class Farfetchd extends BaseSpecies {
//   constructor(level: number) {
//     super(level, {
//       name: 'FARFETCHD',
//       spriteSlug: 'farfetchd',
//       hp: 52,
//       attack: 65,
//       defense: 55,
//       specialAttack: 58,
//       specialDefense: 62,
//       speed: 60,
//     });
//   }

//   setAttacks(): void {
//     this.setLevelMoves(Peck, Peck, Peck, Peck);
//   }
// }

export class Pidgeot extends BaseSpecies {
  constructor(level: number) {
    super(level, {
      name: 'PIDGEOT',
      spriteSlug: 'pidgeot',
      hp: 83,
      attack: 80,
      defense: 75,
      specialAttack: 70,
      specialDefense: 70,
      speed: 91,
    });
  }

  setAttacks(): void {
    this.setLevelMoves(Tackle, Sand_Attack, Gust, Quick_Attack);
  }
}

export class Pidgeotto extends BaseSpecies {
  constructor(level: number) {
    super(level, {
      name: 'PIDGEOTTO',
      spriteSlug: 'pidgeotto',
      hp: 63,
      attack: 60,
      defense: 55,
      specialAttack: 50,
      specialDefense: 50,
      speed: 71,
    });
  }

  setAttacks(): void {
    this.setLevelMoves(Tackle, Sand_Attack, Gust, Quick_Attack);
  }
}

export class Pidgey extends BaseSpecies {
  constructor(level: number) {
    super(level, {
      name: 'PIDGEY',
      spriteSlug: 'pidgey',
      hp: 40,
      attack: 45,
      defense: 40,
      specialAttack: 35,
      specialDefense: 35,
      speed: 56,
    });
  }

  setAttacks(): void {
    this.setLevelMoves(Tackle, Sand_Attack, Gust, Whirlwind);
  }
}

export class Raticate extends BaseSpecies {
  constructor(level: number) {
    super(level, {
      name: 'RATICATE',
      spriteSlug: 'raticate',
      hp: 55,
      attack: 81,
      defense: 60,
      specialAttack: 50,
      specialDefense: 70,
      speed: 97,
    });
  }

  setAttacks(): void {
    this.setLevelMoves(Tackle, Tail_Whip, Quick_Attack, Hyper_Fang);
  }
}

export class Rattata extends BaseSpecies {
  constructor(level: number) {
    super(level, {
      name: 'RATTATA',
      spriteSlug: 'rattata',
      hp: 30,
      attack: 56,
      defense: 35,
      specialAttack: 25,
      specialDefense: 35,
      speed: 72,
    });
  }

  setAttacks(): void {
    this.setLevelMoves(Tackle, Tail_Whip, Quick_Attack, Hyper_Fang);
  }
}

export class Squirtle extends BaseSpecies {
  constructor(level: number) {
    super(level, {
      name: 'SQUIRTLE',
      spriteSlug: 'squirtle',
      hp: 44,
      attack: 48,
      defense: 65,
      specialAttack: 50,
      specialDefense: 64,
      speed: 43,
    });
  }

  setAttacks(): void {
    this.setLevelMoves(Tackle, Tail_Whip, Bubble, Withdraw);
  }
}

export class Wartortle extends BaseSpecies {
  constructor(level: number) {
    super(level, {
      name: 'WARTORTLE',
      spriteSlug: 'wartortle',
      hp: 59,
      attack: 63,
      defense: 80,
      specialAttack: 65,
      specialDefense: 80,
      speed: 58,
    });
  }

  setAttacks(): void {
    this.setLevelMoves(Tackle, Tail_Whip, Bubble, Withdraw);
  }
}