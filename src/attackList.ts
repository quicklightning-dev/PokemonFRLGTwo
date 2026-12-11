export class MoveData {
  readonly pp: number;
  readonly power: number;
  readonly accuracy: number;
  readonly type: string;
  readonly priority: number;

  constructor(pp: number, power: number, accuracy: number, type: string, priority = 0) {
    this.pp = pp;
    this.power = power;
    this.accuracy = accuracy;
    this.type = type;
    this.priority = priority;
  }
}

// export class Absorb extends MoveData {
//   constructor() { super(20, 20, 1, 'Grass', 0); }
// }

// export class Acid extends MoveData {
//   constructor() { super(30, 40, 1, 'Poison', 0); }
// }

// export class Acid_Armor extends MoveData {
//   constructor() { super(40, 0, 1, 'Poison', 0); }
// }

export class Agility extends MoveData {
  constructor() { super(30, 0, 1, 'Normal', 2); }
}

// export class Amnesia extends MoveData {
//   constructor() { super(20, 0, 1, 'Psychic', 0); }
// }

// export class Aurora_Beam extends MoveData {
//   constructor() { super(20, 65, 1, 'Ice', 0); }
// }

// export class Barrage extends MoveData {
//   constructor() { super(20, 15, 1, 'Normal', 0); }
// }

// export class Barrier extends MoveData {
//   constructor() { super(20, 0, 1, 'Psychic', 0); }
// }

// export class Bide extends MoveData {
//   constructor() { super(10, 0, 1, 'Normal', 0); }
// }

export class Bite extends MoveData {
  constructor() { super(25, 60, 1, 'Dark', 0); }
}

// export class Blizzard extends MoveData {
//   constructor() { super(5, 120, 0.7, 'Ice', 0); }
// }

// export class Body_Slam extends MoveData {
//   constructor() { super(15, 85, 1, 'Normal', 0); }
// }

// export class Bone_Club extends MoveData {
//   constructor() { super(20, 65, 1, 'Ground', 0); }
// }

// export class Bonemerang extends MoveData {
//   constructor() { super(10, 50, 0.9, 'Ground', 0); }
// }

export class Bubble extends MoveData {
  constructor() { super(30, 40, 1, 'Water', 0); }
}

// export class Bubble_Beam extends MoveData {
//   constructor() { super(20, 65, 1, 'Water', 0); }
// }

// export class Bug_Bite extends MoveData {
//   constructor() { super(20, 60, 1, 'Bug', 0); }
// }

// export class Clamp extends MoveData {
//   constructor() { super(10, 35, 0.85, 'Water', 0); }
// }

// export class Comet_Punch extends MoveData {
//   constructor() { super(15, 18, 1, 'Normal', 0); }
// }

// export class Confuse_Ray extends MoveData {
//   constructor() { super(10, 0, 1, 'Ghost', 0); }
// }

// export class Confusion extends MoveData {
//   constructor() { super(25, 50, 1, 'Psychic', 0); }
// }

// export class Constrict extends MoveData {
//   constructor() { super(35, 10, 1, 'Normal', 0); }
// }

// export class Conversion extends MoveData {
//   constructor() { super(30, 0, 1, 'Normal', 0); }
// }

// export class Counter extends MoveData {
//   constructor() { super(20, 0, 1, 'Fighting', 0); }
// }

// export class Crab_Hammer extends MoveData {
//   constructor() { super(10, 100, 0.9, 'Water', 0); }
// }

// export class Cut extends MoveData {
//   constructor() { super(30, 50, 0.95, 'Normal', 0); }
// }

// export class Defense_Curl extends MoveData {
//   constructor() { super(40, 0, 1, 'Normal', 0); }
// }

// export class Dig extends MoveData {
//   constructor() { super(10, 80, 1, 'Ground', 0); }
// }

// export class Disable extends MoveData {
//   constructor() { super(20, 0, 1, 'Normal', 0); }
// }

// export class Dizzy_Punch extends MoveData {
//   constructor() { super(10, 70, 1, 'Normal', 0); }
// }

// export class Double_Edge extends MoveData {
//   constructor() { super(15, 120, 1, 'Normal', 0); }
// }

// export class Double_Kick extends MoveData {
//   constructor() { super(30, 30, 1, 'Fighting', 0); }
// }

// export class Double_Slap extends MoveData {
//   constructor() { super(10, 15, 0.85, 'Normal', 0); }
// }

// export class Double_Team extends MoveData {
//   constructor() { super(15, 0, 1, 'Normal', 0); }
// }

// export class Dragon_Rage extends MoveData {
//   constructor() { super(10, 40, 1, 'Dragon', 0); }
// }

// export class Dream_Eater extends MoveData {
//   constructor() { super(15, 100, 1, 'Psychic', 0); }
// }

// export class Drill_Peck extends MoveData {
//   constructor() { super(20, 80, 1, 'Flying', 0); }
// }

// export class Earthquake extends MoveData {
//   constructor() { super(10, 100, 1, 'Ground', 0); }
// }

// export class Egg_Bomb extends MoveData {
//   constructor() { super(10, 100, 0.75, 'Normal', 0); }
// }

// export class Ember extends MoveData {
//   constructor() { super(25, 40, 1, 'Fire', 0); }
// }

// export class Explosion extends MoveData {
//   constructor() { super(5, 250, 1, 'Normal', 0); }
// }

// export class Fire_Blast extends MoveData {
//   constructor() { super(5, 110, 0.85, 'Fire', 0); }
// }

// export class Fire_Punch extends MoveData {
//   constructor() { super(15, 75, 1, 'Fire', 0); }
// }

// export class Fire_Spin extends MoveData {
//   constructor() { super(15, 35, 0.85, 'Fire', 0); }
// }

// export class Fissure extends MoveData {
//   constructor() { super(5, 0, 0.3, 'Ground', 0); }
// }

// export class Flamethrower extends MoveData {
//   constructor() { super(15, 90, 1, 'Fire', 0); }
// }

// export class Flash extends MoveData {
//   constructor() { super(20, 0, 1, 'Normal', 0); }
// }

// export class Fly extends MoveData {
//   constructor() { super(15, 90, 0.95, 'Flying', 0); }
// }

export class Focus_Energy extends MoveData {
  constructor() { super(30, 0, 1, 'Normal', 0); }
}

// export class Fury_Attack extends MoveData {
//   constructor() { super(20, 15, 0.85, 'Normal', 0); }
// }

// export class Fury_Swipes extends MoveData {
//   constructor() { super(15, 18, 0.8, 'Normal', 0); }
// }

// export class Glare extends MoveData {
//   constructor() { super(30, 0, 1, 'Normal', 0); }
// }

// export class Growl extends MoveData {
//   constructor() { super(40, 0, 1, 'Normal', 0); }
// }

// export class Growth extends MoveData {
//   constructor() { super(40, 0, 1, 'Normal', 0); }
// }

// export class Guillotine extends MoveData {
//   constructor() { super(5, 0, 0.3, 'Normal', 0); }
// }

export class Gust extends MoveData {
  constructor() { super(35, 40, 1, 'Flying', 0); }
}

// export class Harden extends MoveData {
//   constructor() { super(30, 0, 1, 'Normal', 0); }
// }

// export class Haze extends MoveData {
//   constructor() { super(30, 0, 1, 'Ice', 0); }
// }

// export class Headbutt extends MoveData {
//   constructor() { super(15, 70, 1, 'Normal', 0); }
// }

// export class High_Jump_Kick extends MoveData {
//   constructor() { super(10, 130, 0.9, 'Fighting', 0); }
// }

// export class Horn_Attack extends MoveData {
//   constructor() { super(25, 65, 0.95, 'Normal', 0); }
// }

// export class Horn_Drill extends MoveData {
//   constructor() { super(5, 0, 0.3, 'Normal', 0); }
// }

export class Hydro_Pump extends MoveData {
  constructor() { super(5, 110, 0.8, 'Water', 0); }
}

// export class Hyper_Beam extends MoveData {
//   constructor() { super(5, 150, 0.9, 'Normal', 0); }
// }

export class Hyper_Fang extends MoveData {
  constructor() { super(15, 80, 0.9, 'Normal', 0); }
}

// export class Hypnosis extends MoveData {
//   constructor() { super(20, 0, 0.6, 'Psychic', 0); }
// }

// export class Ice_Beam extends MoveData {
//   constructor() { super(10, 90, 1, 'Ice', 0); }
// }

// export class Ice_Punch extends MoveData {
//   constructor() { super(15, 75, 1, 'Ice', 0); }
// }

// export class Jump_Kick extends MoveData {
//   constructor() { super(10, 100, 0.95, 'Fighting', 0); }
// }

// export class Karate_Chop extends MoveData {
//   constructor() { super(25, 50, 1, 'Fighting', 0); }
// }

// export class Kinesis extends MoveData {
//   constructor() { super(15, 0, 0.8, 'Psychic', 0); }
// }

// export class Leech_Life extends MoveData {
//   constructor() { super(15, 80, 1, 'Bug', 0); }
// }

// export class Leech_Seed extends MoveData {
//   constructor() { super(10, 0, 1, 'Grass', 0); }
// }

// export class Leer extends MoveData {
//   constructor() { super(30, 0, 1, 'Normal', 0); }
// }

// export class Lick extends MoveData {
//   constructor() { super(30, 20, 1, 'Ghost', 0); }
// }

// export class Light_Screen extends MoveData {
//   constructor() { super(30, 0, 1, 'Psychic', 0); }
// }

// export class Lovely_Kiss extends MoveData {
//   constructor() { super(10, 0, 0.75, 'Normal', 0); }
// }

// export class Low_Kick extends MoveData {
//   constructor() { super(20, 50, 1, 'Fighting', 0); }
// }

// export class Meditate extends MoveData {
//   constructor() { super(40, 0, 1, 'Normal', 0); }
// }

// export class Mega_Drain extends MoveData {
//   constructor() { super(15, 40, 1, 'Grass', 0); }
// }

// export class Mega_Kick extends MoveData {
//   constructor() { super(5, 120, 0.75, 'Normal', 0); }
// }

// export class Mega_Punch extends MoveData {
//   constructor() { super(20, 80, 0.85, 'Normal', 0); }
// }

// export class Metronome extends MoveData {
//   constructor() { super(10, 0, 1, 'Normal', 0); }
// }

// export class Mimic extends MoveData {
//   constructor() { super(10, 0, 1, 'Normal', 0); }
// }

// export class Minimize extends MoveData {
//   constructor() { super(10, 0, 1, 'Normal', 0); }
// }

export class Mirror_Move extends MoveData {
  constructor() { super(20, 0, 1, 'Flying', 0); }
}

// export class Mist extends MoveData {
//   constructor() { super(30, 0, 1, 'Ice', 0); }
// }

// export class Night_Shade extends MoveData {
//   constructor() { super(15, 0, 1, 'Ghost', 0); }
// }

// export class Pay_Day extends MoveData {
//   constructor() { super(20, 40, 1, 'Normal', 0); }
// }

// export class Peck extends MoveData {
//   constructor() { super(35, 35, 1, 'Flying', 0); }
// }

// export class Petal_Dance extends MoveData {
//   constructor() { super(10, 0, 1, 'Grass', 0); }
// }

// export class Pin_Missle extends MoveData {
//   constructor() { super(20, 25, 0.95, 'Bug', 0); }
// }

// export class Poision_Gas extends MoveData {
//   constructor() { super(40, 0, 0.9, 'Poison', 0); }
// }

// export class Poison_Powder extends MoveData {
//   constructor() { super(35, 0, 0.75, 'Poison', 0); }
// }

// export class Poison_Sting extends MoveData {
//   constructor() { super(35, 15, 1, 'Poison', 0); }
// }

// export class Pound extends MoveData {
//   constructor() { super(35, 40, 1, 'Normal', 0); }
// }

// export class Psybeam extends MoveData {
//   constructor() { super(20, 65, 1, 'Psychic', 0); }
// }

// export class Psychic extends MoveData {
//   constructor() { super(10, 0, 1, 'Psychic', 0); }
// }

// export class Psywave extends MoveData {
//   constructor() { super(10, 0, 1, 'Psychic', 0); }
// }

export class Quick_Attack extends MoveData {
  constructor() { super(30, 40, 1, 'Normal', 1); }
}

// export class Rage extends MoveData {
//   constructor() { super(10, 0, 1, 'Normal', 0); }
// }

// export class Razor_Leaf extends MoveData {
//   constructor() { super(10, 0, 1, 'Grass', 0); }
// }

// export class Razor_Wind extends MoveData {
//   constructor() { super(10, 0, 1, 'Normal', 0); }
// }

// export class Recover extends MoveData {
//   constructor() { super(10, 0, 1, 'Normal', 0); }
// }

// export class Reflect extends MoveData {
//   constructor() { super(20, 0, 1, 'Psychic', 0); }
// }

// export class Rest extends MoveData {
//   constructor() { super(10, 0, 1, 'Psychic', 0); }
// }

// export class Roar extends MoveData {
//   constructor() { super(20, 0, 1, 'Normal', 0); }
// }

// export class Rock_Slide extends MoveData {
//   constructor() { super(10, 0, 1, 'Rock', 0); }
// }

// export class Rock_Throw extends MoveData {
//   constructor() { super(15, 50, 0.9, 'Rock', 0); }
// }

// export class Rolling_Kick extends MoveData {
//   constructor() { super(15, 60, 0.85, 'Fighting', 0); }
// }

export class Sand_Attack extends MoveData {
  constructor() { super(15, 0, 0.85, 'Ground', 0); }
}

// export class Scratch extends MoveData {
//   constructor() { super(35, 40, 1, 'Normal', 0); }
// }

// export class Screech extends MoveData {
//   constructor() { super(40, 0, 0.85, 'Normal', 0); }
// }

// export class Seismic_Toss extends MoveData {
//   constructor() { super(20, 0, 1, 'Fighting', 0); }
// }

// export class Self_Destruct extends MoveData {
//   constructor() { super(5, 0, 1, 'Normal', 0); }
// }

// export class Sharpen extends MoveData {
//   constructor() { super(30, 0, 1, 'Normal', 0); }
// }

// export class Sing extends MoveData {
//   constructor() { super(15, 0, 0.55, 'Normal', 0); }
// }

export class Skull_Bash extends MoveData {
  constructor() { super(10, 0, 1, 'Normal', 0); }
}

// export class Sky_Attack extends MoveData {
//   constructor() { super(5, 140, 0.9, 'Flying', 0); }
// }

// export class Slam extends MoveData {
//   constructor() { super(20, 80, 1, 'Normal', 0); }
// }

// export class Slash extends MoveData {
//   constructor() { super(20, 70, 1, 'Normal', 0); }
// }

// export class Sleep_Powder extends MoveData {
//   constructor() { super(15, 0, 0.75, 'Grass', 0); }
// }

// export class Sling extends MoveData {
//   constructor() { super(10, 0, 1, 'Normal', 0); }
// }

// export class Sludge extends MoveData {
//   constructor() { super(20, 65, 1, 'Poison', 0); }
// }

// export class Smog extends MoveData {
//   constructor() { super(20, 20, 1, 'Poison', 0); }
// }

// export class Smoke_Screen extends MoveData {
//   constructor() { super(20, 0, 1, 'Normal', 0); }
// }

// export class Soft_Boiled extends MoveData {
//   constructor() { super(10, 0, 1, 'Normal', 0); }
// }

// export class Solar_Beam extends MoveData {
//   constructor() { super(10, 0, 1, 'Grass', 0); }
// }

// export class Solar_Boom extends MoveData {
//   constructor() { super(10, 0, 1, 'Grass', 0); }
// }

// export class Spike_Cannon extends MoveData {
//   constructor() { super(15, 20, 1, 'Normal', 0); }
// }

// export class Splash extends MoveData {
//   constructor() { super(40, 0, 1, 'Normal', 0); }
// }

// export class Spore extends MoveData {
//   constructor() { super(15, 0, 0.75, 'Grass', 0); }
// }

// export class Stomp extends MoveData {
//   constructor() { super(20, 65, 1, 'Normal', 0); }
// }

// export class Strength extends MoveData {
//   constructor() { super(15, 80, 1, 'Normal', 0); }
// }

// export class String_Shot extends MoveData {
//   constructor() { super(40, 0, 1, 'Bug', 0); }
// }

export class Struggle extends MoveData {
  constructor() { super(1, 50, 1, 'Normal', 0); }
}

// export class Stun_Spore extends MoveData {
//   constructor() { super(30, 0, 0.75, 'Grass', 0); }
// }

// export class Submission extends MoveData {
//   constructor() { super(25, 80, 0.8, 'Fighting', 0); }
// }

// export class Substitute extends MoveData {
//   constructor() { super(10, 0, 1, 'Normal', 0); }
// }

export class Super_Fang extends MoveData {
  constructor() { super(10, 0, 1, 'Normal', 0); }
}

// export class Super_Sonic extends MoveData {
//   constructor() { super(20, 0, 0.55, 'Normal', 0); }
// }

// export class Surf extends MoveData {
//   constructor() { super(15, 90, 1, 'Water', 0); }
// }

// export class Swift extends MoveData {
//   constructor() { super(20, 60, 1, 'Normal', 0); }
// }

// export class Swords_Dance extends MoveData {
//   constructor() { super(30, 0, 1, 'Normal', 0); }
// }

export class Tackle extends MoveData {
  constructor() { super(35, 50, 1, 'Normal', 0); }
}

export class Tail_Whip extends MoveData {
  constructor() { super(30, 0, 1, 'Normal', 0); }
}

// export class Take_Down extends MoveData {
//   constructor() { super(20, 90, 0.85, 'Normal', 0); }
// }

// export class Teleport extends MoveData {
//   constructor() { super(20, 0, 0, 'Normal', 0); }
// }

// export class Thrash extends MoveData {
//   constructor() { super(20, 120, 1, 'Normal', 0); }
// }

// export class Thunder extends MoveData {
//   constructor() { super(10, 0, 1, 'Electric', 0); }
// }

// export class Thunderbolt extends MoveData {
//   constructor() { super(15, 0, 1, 'Electric', 0); }
// }

// export class Thunder_Punch extends MoveData {
//   constructor() { super(15, 0, 1, 'Electric', 0); }
// }

// export class Thunder_Shock extends MoveData {
//   constructor() { super(30, 0, 1, 'Electric', 0); }
// }

// export class Thunder_Wave extends MoveData {
//   constructor() { super(20, 0, 0.9, 'Electric', 0); }
// }

// export class Toxic extends MoveData {
//   constructor() { super(10, 0, 1, 'Poison', 0); }
// }

// export class Transform extends MoveData {
//   constructor() { super(10, 0, 1, 'Normal', 0); }
// }

// export class Tri_Attack extends MoveData {
//   constructor() { super(10, 0, 1, 'Normal', 0); }
// }

// export class Twineedle extends MoveData {
//   constructor() { super(20, 25, 1, 'Bug', 0); }
// }

// export class Vicegrip extends MoveData {
//   constructor() { super(30, 55, 1, 'Normal', 0); }
// }

// export class Vine_Whip extends MoveData {
//   constructor() { super(25, 45, 1, 'Grass', 0); }
// }

export class Water_Gun extends MoveData {
  constructor() { super(25, 40, 1, 'Water', 0); }
}

// export class Waterfall extends MoveData {
//   constructor() { super(15, 80, 1, 'Water', 0); }
// }

export class Whirlwind extends MoveData {
  constructor() { super(20, 0, 1, 'Normal', 0); }
}

export class Wing_Attack extends MoveData {
  constructor() { super(35, 60, 1, 'Flying', 0); }
}

export class Withdraw extends MoveData {
  constructor() { super(40, 0, 1, 'Water', 0); }
}

// export class Wrap extends MoveData {
//   constructor() { super(15, 0, 1, 'Normal', 0); }
// }