export interface PokemonType {
  type: {
    name: string;
  };
}

export interface PokemonStat {
  base_stat: number;
  stat: {
    name: string;
  };
}

export interface PokemonDetail {
  id: number;
  name: string;
  sprites: {
    front_default: string;
  };
  types: {
    slot: number;
    type: {
      name: string;
    };
  }[];
  stats: {
    base_stat: number;
    effort: number;
    stat: {
      name: string;
    };
  }[];

  abilities: {
    ability: {
      name: string;
      url: string;
    };
    isHidden: boolean;
    slot: number;
  }[];
}


export interface PokemonListItem {
  name: string;
  url: string;
}