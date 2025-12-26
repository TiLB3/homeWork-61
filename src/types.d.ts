export interface ICountry {
  name: string;
  alpha3Code: string;
  independent: boolean;
}

export interface ICountyDetailInfo {
  name: string;
  capital: string;
  flags: {
    svg: string;
  },
  subregion: string;
  region: string;
  population: number;
  demonym: string;
  area: number;
  borders?: string[];
}




