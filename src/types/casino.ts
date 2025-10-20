export type DisplayType = "FIXED" | "SCALE_OUT";
export type GameType = "OTHER" | "SLOTS" | "ARCADE_GAMES";
export type AspectRatio = "R_9_16" | "R_16_9";
export type Integration =
  | "BOOONGO"
  | "HUB88"
  | "SPRIBE"
  | "QTECH"
  | "CUBEIA"
  | "NUCLEUS"
  | "SA_GAMING";

export interface Game {
  id: number;
  name: string;
  mobile: boolean;
  desktop: boolean;
  playForFun: boolean;
  externalId: string;
  mobileExternalId: string;
  display: DisplayType;
  imageUrl: string;
  gameType: GameType;
  aspectRatio: AspectRatio;
  integration: Integration;
  studioId: number;
  translations: any[];
  releaseDate: number;
  gameTags: number[];
  backgroundImageUrl: string;
  description?: string;
}

export interface Studio {
  id: number;
  name: string;
  externalId: string;
  integration: Integration;
  enabled: boolean;
  imageUrl: string;
  blockedCountries: string;
  allowedCountries: string;
  blockedCurrencies: string;
  lobbyOrder: number;
  icon: string;
  popular: boolean;
}

export interface Tag {
  id: number;
  name: string;
  nameId: string;
  display: boolean;
  translations: any[];
}

export interface Currency {
  integration: Integration;
  currencies: string[];
  studioId: number;
}

export interface CasinoData {
  games: Game[];
  studios: Studio[];
  tags: Tag[];
  currencies: Currency[];
}
