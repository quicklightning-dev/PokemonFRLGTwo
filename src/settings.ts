import { GameConfig, GameMode } from './main';

export interface ViewportDimensions {
  screenWidth: number;
  screenHeight: number;
  canvasWidth: number;
  canvasHeight: number;
}

export interface FullGameSettings extends GameConfig {
  tileSize: number;
  initialMode: GameMode;
}

export const defaultFps = 60;
export const DefaultTileSize = 60; // originally 20
export const initialGameMode: GameMode = 'Roam'; // 'Battle'
export const DefaultGraphicsEnabled = true;

export function getViewportDimensions(win: Window = window): ViewportDimensions {
  const screenWidth = win.innerWidth;
  const screenHeight = win.innerHeight;

  return {
    screenWidth,
    screenHeight,
    canvasWidth: screenWidth, // Originally 10
    canvasHeight: Math.floor(screenHeight * 0.8), // Originally 9
  };
}

export function createGameSettings(
  overrides?: Partial<FullGameSettings>,
  win: Window = window
): FullGameSettings {
  const { canvasWidth, canvasHeight } = getViewportDimensions(win);

  return {
    fps: defaultFps,
    tileSize: DefaultTileSize,
    width: canvasWidth,
    height: canvasHeight,
    initialMode: initialGameMode,
    graphicsEnabled: DefaultGraphicsEnabled,
    ...overrides,
  };
}