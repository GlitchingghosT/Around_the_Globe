// src/types/country.ts
// This file defines the "shape" of data we get from the REST Countries API.
// In TypeScript, we use "interface" to describe what an object looks like.
// This helps us catch mistakes or errors. if we try to access a property that doesn't exist, typeScript will warn us BEFORE we even run the code.

// Describes the full country object returned by the API
// The "?" after a property/key means it is OPTIONAL

export interface Country {
  name: string;
  nativeName: string;
  flags: {
    svg: string;
    png: string;
  };

  population: number;
  region: string;
  subregion: string;
  capital?: string;
  topLevelDomain: [];
  currencies: {
    code: string;
    alpha3Code: string;
    name: string;
    symbol: string;
  }[];
  languages: {
    name: string;
    nativeName: string;
  }[];
  borders?: string[];
}
