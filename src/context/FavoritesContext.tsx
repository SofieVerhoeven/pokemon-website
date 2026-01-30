import { createContext, useContext, useState, ReactNode } from 'react';

// --- Types ---
export interface Pokemon {
  id: number;
  name: string;
  sprite: string;
  types: string[];
}


// --- Contexttype ---
interface FavoritesContextType {
  favorites: Pokemon[];
  addFavorite: (pokemon: Pokemon) => void;
  removeFavorite: (id: number) => void; // 🔹 hier
}

// --- Context ---
const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

// --- Provider ---
interface FavoritesProviderProps {
  children: ReactNode;
}

export const FavoritesProvider: React.FC<FavoritesProviderProps> = ({ children }) => {
  const [favorites, setFavorites] = useState<Pokemon[]>([]);

  const addFavorite = (pokemon: Pokemon) => {
    // voorkomen van dubbele toevoegingen
    if (!favorites.find((fav) => fav.name === pokemon.name)) {
      setFavorites((prev) => [...prev, pokemon]);
    }
  };

  const removeFavorite = (id: number) => {
  setFavorites((prev) => prev.filter((fav) => fav.id !== id));
};


  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};

// --- Custom Hook ---
export const useFavorites = (): FavoritesContextType => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};
