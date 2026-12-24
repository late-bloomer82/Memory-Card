import type { Dispatch, SetStateAction } from "react";
export interface Pokemon{
    id: number;
    name: string;
    wasClicked: boolean;
    images?: {sprite: string, officialArtwork: string}
}
  export interface PokeData{
    sprites: {front_default: string;
      other: {"official-artwork": {front_default: string}};
    }
  
  }
  export interface GameboardProps{
  pokemonData: Pokemon[];
  setPokemonData: Dispatch<SetStateAction<Pokemon[]>>;
  score: number;
  setScore: Dispatch<SetStateAction<number>>;
  setBestScore: Dispatch<SetStateAction<number>>;
  shuffleCards: (pokemonData: Pokemon[]) => Pokemon[];
  resetClickedProperty: (pokemonData: Pokemon[]) => Pokemon[]
}
export interface CardProps{
   name: string;
   image: string
   onClick: () => void; 


}
export interface HeaderProps{
  score: number;
  bestScore: number
}