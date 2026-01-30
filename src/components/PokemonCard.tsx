import type {FC} from 'react'
import {useState} from 'react'
import {Box, Image, Text, Badge, Button, Flex, Accordion, Icon} from '@chakra-ui/react'
import {useFavorites} from '../context/FavoritesContext'
import {LuChartBarStacked, LuSparkles} from 'react-icons/lu'
import type {PokemonDetail} from './Details'

interface PokemonCardProps {
  pokemon: PokemonDetail
}

const PokemonCard: FC<PokemonCardProps> = ({pokemon}) => {
  const {addFavorite} = useFavorites()
  const [showHiddenAbilities, setShowHiddenAbilities] = useState(false)

  // Filter abilities op basis van hidden status
  const visibleAbilities = pokemon.abilities.filter(a => showHiddenAbilities || !a.isHidden)

  return (
    <Box
      borderWidth="1px"
      borderRadius="lg"
      p={4}
      textAlign="center"
      shadow="sm"
      _hover={{shadow: 'md', transform: 'scale(1.02)', transition: '0.2s'}}>
      {/* Pokémon afbeelding */}
      <Image src={pokemon.sprites.front_default} alt={pokemon.name} mx="auto" boxSize="120px" />

      {/* Pokémon naam */}
      <Text fontWeight="bold" mt={2} textTransform="capitalize" fontSize="xl">
        {pokemon.name}
      </Text>

      {/* Pokémon types */}
      <Flex justify="center" gap={2} my={2}>
        {pokemon.types.map(t => (
          <Badge key={t.type.name} colorScheme="teal" textTransform="capitalize" px={2}>
            {t.type.name}
          </Badge>
        ))}
      </Flex>

      {/* Accordion voor stats en abilities */}
      <Accordion.Root collapsible defaultValue={['stats']} my={3}>
        {/* Stats sectie */}
        <Accordion.Item value="stats">
          <Accordion.ItemTrigger>
            <Icon as={LuChartBarStacked} fontSize="lg" color="fg.subtle" mr={2} />
            Stats
          </Accordion.ItemTrigger>
          <Accordion.ItemContent>
            <Accordion.ItemBody>
              {pokemon.stats.map(s => (
                <Text key={s.stat.name} textTransform="capitalize">
                  {s.stat.name}: <strong>{s.base_stat}</strong>
                </Text>
              ))}
            </Accordion.ItemBody>
          </Accordion.ItemContent>
        </Accordion.Item>

        {/* Abilities sectie */}
        <Accordion.Item value="abilities">
          <Accordion.ItemTrigger>
            <Icon as={LuSparkles} fontSize="lg" color="fg.subtle" mr={2} />
            Abilities
          </Accordion.ItemTrigger>
          <Accordion.ItemContent>
            <Accordion.ItemBody>
              {/* Button om verborgen abilities te tonen/verbergen */}
              <Button size="sm" mb={2} onClick={() => setShowHiddenAbilities(!showHiddenAbilities)}>
                {showHiddenAbilities ? 'Verberg verborgen abilities' : 'Toon verborgen abilities'}
              </Button>

              {visibleAbilities.map(a => (
                <Text key={a.ability.name} textTransform="capitalize">
                  {a.ability.name} {a.isHidden && showHiddenAbilities ? '(hidden)' : ''}
                </Text>
              ))}
            </Accordion.ItemBody>
          </Accordion.ItemContent>
        </Accordion.Item>
      </Accordion.Root>

      {/* Favorieten knop */}
      <Button
        colorScheme="blue"
        mt={3}
        type='submit'
        onClick={() =>
          addFavorite({
            id: pokemon.id,
            name: pokemon.name,
            sprite: pokemon.sprites.front_default,
            types: pokemon.types.map(t => t.type.name),
          })
        }>
        Voeg toe aan favorieten
      </Button>
    </Box>
  )
}

export default PokemonCard
