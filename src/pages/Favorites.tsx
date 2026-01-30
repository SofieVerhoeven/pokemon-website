import {
  Tabs,
  Text,
  Box,
  Image,
  SimpleGrid,
} from "@chakra-ui/react";
import { LuHeart, LuFolder } from "react-icons/lu";
import { useFavorites } from "../context/FavoritesContext";

const Favorites = () => {
  const { favorites, removeFavorite } = useFavorites();

  if (!favorites || favorites.length === 0) {
    return (
      <Box textAlign="center" py={8}>
        <Text fontSize="lg" color="gray.500">
          Je hebt nog geen favorieten. ❤️
        </Text>
      </Box>
    );
  }

  // Alle unieke types
  const allTypes = Array.from(new Set(favorites.flatMap((fav) => fav.types)));

  // Helper om favorieten per type te filteren
  const getFavoritesByType = (type: string) =>
    favorites.filter((fav) => fav.types.includes(type));

  return (
    <Tabs.Root defaultValue="all" variant="enclosed" colorScheme="red">
      {/* Tab lijst */}
      <Tabs.List mb={4}>
        <Tabs.Trigger value="all">
          <LuHeart style={{ marginRight: "6px" }} />
          Alles
        </Tabs.Trigger>

        {allTypes.map((type) => (
          <Tabs.Trigger key={type} value={type}>
            <LuFolder style={{ marginRight: "6px" }} />
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </Tabs.Trigger>
        ))}
      </Tabs.List>

      {/* Alles-tab */}
      <Tabs.Content value="all">
        <PokemonGrid pokemons={favorites} removeFavorite={removeFavorite} />
      </Tabs.Content>

      {/* Dynamische type tabs */}
      {allTypes.map((type) => (
        <Tabs.Content key={type} value={type}>
          <PokemonGrid
            pokemons={getFavoritesByType(type)}
            removeFavorite={removeFavorite}
            emptyMessage={`Geen favorieten van het type ${type}.`}
          />
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
};


/* -------------------------------------
   Subcomponent: Pokémon grid
-------------------------------------- */
const PokemonGrid = ({
  pokemons,
  removeFavorite,
  emptyMessage,
}: {
  pokemons: { id: number; name: string; sprite: string; types: string[] }[];
  removeFavorite: (id: number) => void;
  emptyMessage?: string;
}) => {
  if (pokemons.length === 0) {
    return (
      <Text textAlign="center" py={8} color="gray.500">
        {emptyMessage || "Geen favorieten gevonden."}
      </Text>
    );
  }

  return (
    <SimpleGrid columns={[1, 2, 3]}>
      {pokemons.map((pokemon) => (
        <Box
          key={pokemon.id}
          borderWidth="1px"
          borderRadius="xl"
          overflow="hidden"
          shadow="md"
          p={4}
          _hover={{ transform: "scale(1.03)", transition: "0.2s" }}
        >
          {/* Naam */}
          <Box fontWeight="bold" textAlign="center" textTransform="capitalize" mb={2}>
            {pokemon.name}
          </Box>

          {/* Sprite */}
          <Box textAlign="center">
            <Image src={pokemon.sprite} alt={pokemon.name} mx="auto" boxSize="100px" />
          </Box>

          {/* Types */}
          <Box textAlign="center" mt={2}>
            <Text fontSize="sm" color="gray.600">
              Type: {pokemon.types.join(", ")}
            </Text>

            {/* Verwijderknop */}
            <Text
              mt={2}
              color="red.500"
              cursor="pointer"
              fontWeight="bold"
              onClick={() => removeFavorite(pokemon.id)}
              _hover={{ textDecoration: "underline" }}
            >
              ❌ Verwijderen
            </Text>
          </Box>
        </Box>
      ))}
    </SimpleGrid>
  );
};
export default Favorites;
