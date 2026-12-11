export type BattleAction = 'FIGHT' | 'PKMN' | 'ITEM' | 'RUN';

export interface BattleAttackView {
  name: string;
  type: string | null;
  pp: number;
  maxPp: number;
}

export interface BattlerPokemon {
  name: string;
  health: number;
  stat_speed: number;
  amountOfAttacks: number;
  attack1: BattleAttackView;
  attack2: BattleAttackView;
  attack3: BattleAttackView;
  attack4: BattleAttackView;
  getAttack(index: number): BattleAttackView;
  attack(attackNumber: number, target: BattlerPokemon): number | undefined;
  renderBack(x: number, y: number): void;
  renderFront(x: number, y: number): void;
  renderStats(x: number, y: number): void;
}

export interface BattleCallbacks {
  onExitBattle?: (result: 'WIN' | 'LOSS' | 'FLEE') => void;
}

export class Battle {
  readonly pokemon1: BattlerPokemon;
  readonly pokemon2: BattlerPokemon;

  action: BattleAction = 'FIGHT';
  hasChosenAction = false;
  hasChosenAttack = false;
  fleeing = false;
  enteringBattle = true;

  pokemon1AttackNumber = 1;
  pokemon2AttackNumber = 1;
  firstAttacker: 1 | 2 = 1;

  // Messages
  faintMessage = false;
  faintMessageConfirmed = false;
  pokemon1AttackMessage = false;
  pokemon2AttackMessage = false;

  readonly inputDelay = 200; // ms
  lastInput = Date.now();
  readonly messageDelay = 1000; // ms
  lastMessage = -this.messageDelay; // no delay at the start

  private readonly onExitBattle?: (result: 'WIN' | 'LOSS' | 'FLEE') => void;

  constructor(
    pokemon1: BattlerPokemon,
    pokemon2: BattlerPokemon,
    callbacks?: BattleCallbacks
  ) {
    this.pokemon1 = pokemon1;
    this.pokemon2 = pokemon2;
    this.onExitBattle = callbacks?.onExitBattle;
  }

  render(
    canvas: HTMLCanvasElement,
    context: CanvasRenderingContext2D | null
  ): void {
    if (!context) {
      return;
    }

    context.fillStyle = '#000000';
    context.font = '16px Georgia';

    // Render centered on the screen
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    this.pokemon1.renderBack(centerX - 100, centerY);
    this.pokemon1.renderStats(centerX - 300, centerY);

    this.pokemon2.renderFront(centerX + 100, centerY);
    this.pokemon2.renderStats(centerX + 300, centerY);

    context.rect(10, 210, 230, 80);
    context.stroke();

    if (this.enteringBattle) {
      context.fillText(`Wild ${this.pokemon2.name}`, 15, 230);
      context.fillText('appeared!', 15, 250);
    } else if (
      this.pokemon1AttackMessage &&
      !(this.firstAttacker === 2 && this.pokemon2AttackMessage)
    ) {
      const move1 = this.pokemon1.getAttack(this.pokemon1AttackNumber);
      context.fillText(`${this.pokemon1.name} used`, 15, 230);
      context.fillText(`${move1.name}!`, 15, 250);
    } else if (this.pokemon2AttackMessage) {
      const move2 = this.pokemon2.getAttack(this.pokemon2AttackNumber);
      context.fillText(`Enemy ${this.pokemon2.name}`, 15, 230);
      context.fillText(`used ${move2.name}!`, 15, 250);
    } else if (this.faintMessage) {
      if (this.hasWon()) {
        context.fillText(`Enemy ${this.pokemon2.name}`, 15, 230);
        context.fillText('fainted!', 15, 250);
      } else {
        context.fillText(this.pokemon1.name, 15, 230);
        context.fillText('fainted!', 15, 250);
      }
    } else if (!this.hasChosenAction) {
      context.rect(70, 210, 170, 80);
      context.stroke();
      context.fillText('FIGHT', 80, 240);
      context.fillText('PKMN', 160, 240);
      context.fillText('ITEM', 80, 280);
      context.fillText('RUN', 160, 280);
      this.drawCursor(context);
    } else if (this.action === 'FIGHT') {
      context.rect(70, 210, 170, 80);
      context.stroke();
      context.fillText(this.pokemon1.attack1.name.toUpperCase(), 80, 230);
      context.fillText(this.pokemon1.attack2.name.toUpperCase(), 80, 250);
      context.fillText(this.pokemon1.attack3.name.toUpperCase(), 80, 270);
      context.fillText(this.pokemon1.attack4.name.toUpperCase(), 80, 290);

      context.beginPath();
      context.rect(10, 140, 120, 70);
      context.fillStyle = '#D3ECE5';
      context.fill();
      context.fillStyle = '#000000';
      context.stroke();

      const markedAttack = this.pokemon1.getAttack(this.pokemon1AttackNumber);
      context.fillText('TYPE/', 20, 160);
      context.fillText(markedAttack.type ?? '-', 30, 180);
      context.fillText(`${markedAttack.pp}/${markedAttack.maxPp}`, 60, 200);

      this.drawCursor(context);
    } else if (this.action === 'RUN') {
      context.fillText('Got away safely!', 15, 230);
    }
  }

  update(keysDown: Record<number, boolean>): void {
    if (this.recentlyReceivedInput()) {
      return;
    }
    if (this.recentlyReceivedMessage()) {
      return;
    }

    this.hasChosenAttack = false;

    if (
      this.pokemon1AttackMessage &&
      !(this.firstAttacker === 2 && this.pokemon2AttackMessage)
    ) {
      if (this.pokemon2AttackMessage) {
        this.lastMessage = Date.now();
      }
      this.pokemon1AttackMessage = false;
      return;
    } else if (this.pokemon2AttackMessage) {
      if (this.pokemon1AttackMessage) {
        this.lastMessage = Date.now();
      }
      this.pokemon2AttackMessage = false;
      return;
    }

    for (const key of Object.keys(keysDown)) {
      const value = Number(key);
      if (value === 8) this.back(); // backspace
      else if (value === 13) this.select(); // enter
      else if (value === 37) this.selectLeft(); // left arrow
      else if (value === 38) this.selectUp(); // up arrow
      else if (value === 39) this.selectRight(); // right arrow
      else if (value === 40) this.selectDown(); // down arrow

      if (
        value === 13 ||
        value === 37 ||
        value === 38 ||
        value === 39 ||
        value === 40
      ) {
        this.lastInput = Date.now();
        break; // No multiple moves
      }
    }

    if (this.hasChosenAttack) {
      this.pokemon2AttackNumber =
        Math.floor(Math.random() * this.pokemon2.amountOfAttacks) + 1;
      const pokemon1Damage =
        this.pokemon1.attack(this.pokemon1AttackNumber, this.pokemon2) ?? 0;
      const pokemon2Damage =
        this.pokemon2.attack(this.pokemon2AttackNumber, this.pokemon1) ?? 0;

      this.lastMessage = Date.now();
      this.firstAttacker =
        this.pokemon2.stat_speed <= this.pokemon1.stat_speed ? 1 : 2;

      if (this.firstAttacker === 1) {
        this.pokemon1AttackMessage = true;
        this.pokemon2.health -= pokemon1Damage;
      } else {
        this.pokemon2AttackMessage = true;
        this.pokemon1.health -= pokemon2Damage;
      }

      const gameOver = this.hasWon() || this.hasLost();
      if (!gameOver) {
        if (this.firstAttacker === 1) {
          this.pokemon2AttackMessage = true;
          this.pokemon1.health -= pokemon2Damage;
        } else {
          this.pokemon1AttackMessage = true;
          this.pokemon2.health -= pokemon1Damage;
        }
      }
    }

    if (this.hasWon() && this.faintMessageConfirmed) {
      this.onExitBattle?.('WIN');
    } else if (this.hasLost() && this.faintMessageConfirmed) {
      this.onExitBattle?.('LOSS');
    } else if (this.hasWon() || this.hasLost()) {
      this.faintMessage = true;
    } else if (this.fleeing) {
      this.onExitBattle?.('FLEE');
    }
  }

  hasWon(): boolean {
    return this.pokemon2.health <= 0;
  }

  hasLost(): boolean {
    return this.pokemon1.health <= 0;
  }

  back(): void {
    if (this.hasChosenAction && this.action === 'RUN') {
      this.select();
    } else if (this.hasChosenAction) {
      this.hasChosenAction = false;
    }
  }

  selectLeft(): void {
    if (this.hasChosenAction || this.enteringBattle) {
      return;
    }
    if (this.action === 'PKMN') this.action = 'FIGHT';
    if (this.action === 'RUN') this.action = 'ITEM';
  }

  selectUp(): void {
    if (this.enteringBattle) {
      return;
    }

    if (!this.hasChosenAction) {
      if (this.action === 'ITEM') this.action = 'FIGHT';
      if (this.action === 'RUN') this.action = 'PKMN';
    } else if (this.action === 'FIGHT') {
      if (1 < this.pokemon1AttackNumber) {
        this.pokemon1AttackNumber--;
      } else {
        this.pokemon1AttackNumber = this.pokemon1.amountOfAttacks;
      }
    }
  }

  selectRight(): void {
    if (this.hasChosenAction || this.enteringBattle) {
      return;
    }
    if (this.action === 'FIGHT') this.action = 'PKMN';
    if (this.action === 'ITEM') this.action = 'RUN';
  }

  selectDown(): void {
    if (this.enteringBattle) {
      return;
    }

    if (!this.hasChosenAction) {
      if (this.action === 'FIGHT') this.action = 'ITEM';
      if (this.action === 'PKMN') this.action = 'RUN';
    } else if (this.action === 'FIGHT') {
      if (this.pokemon1AttackNumber < this.pokemon1.amountOfAttacks) {
        this.pokemon1AttackNumber++;
      } else {
        this.pokemon1AttackNumber = 1;
      }
    }
  }

  select(): void {
    if (this.enteringBattle) {
      this.enteringBattle = false;
    } else if (this.faintMessage) {
      this.faintMessage = false;
      this.faintMessageConfirmed = true;
    } else if (this.hasChosenAction && this.action === 'FIGHT') {
      this.hasChosenAttack = true;
      this.hasChosenAction = false;
    } else if (!this.hasChosenAction && this.action === 'FIGHT') {
      this.hasChosenAction = true;
    } else if (!this.hasChosenAction && this.action === 'RUN') {
      this.hasChosenAction = true;
    } else if (this.hasChosenAction && this.action === 'RUN') {
      this.fleeing = true;
    }
  }

  drawCursor(context: CanvasRenderingContext2D): void {
    let cursorX = 75;
    let cursorY = 230;

    if (!this.hasChosenAction) {
      if (this.action === 'FIGHT') {
        cursorX = 75;
        cursorY = 230;
      } else if (this.action === 'PKMN') {
        cursorX = 155;
        cursorY = 230;
      } else if (this.action === 'ITEM') {
        cursorX = 75;
        cursorY = 270;
      } else if (this.action === 'RUN') {
        cursorX = 155;
        cursorY = 270;
      }
    } else if (this.action === 'FIGHT') {
      cursorX = 75;
      cursorY = this.pokemon1AttackNumber * 20 + 200;
    }

    context.beginPath();
    context.moveTo(cursorX, cursorY);
    context.lineTo(cursorX + 5, cursorY + 5);
    context.lineTo(cursorX, cursorY + 10);
    context.closePath();
    context.fill();
  }

  recentlyReceivedInput(): boolean {
    return Date.now() - this.lastInput < this.inputDelay;
  }

  recentlyReceivedMessage(): boolean {
    return Date.now() - this.lastMessage < this.messageDelay;
  }
}