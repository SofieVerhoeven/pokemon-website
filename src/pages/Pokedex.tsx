import {useState, type FC} from 'react'
import {useQuery} from '@tanstack/react-query'
import {Box, Input, SimpleGrid, Spinner, Text, Flex} from '@chakra-ui/react'
import PokemonCard from '../components/PokemonCard'
import {PokemonDetail, PokemonListItem} from '../components/Details'
import {Select, createGridCollection} from '@chakra-ui/react'

// --- Fetch met timeout
const fetchWithTimeout = async (url: string, timeout = 3000) => {
  return Promise.race([
    fetch(url).then(res => {
      if (!res.ok) throw new Error('API niet bereikbaar')
      return res.json()
    }),
    new Promise((_, reject) => setTimeout(() => reject(new Error('Timeout bereikt')), timeout)),
  ])
}

const fetchPokemons = async (setUsingMock: (val: boolean) => void): Promise<PokemonDetail[]> => {
  try {
    // Probeer de echte API eerst
    const data: {results: PokemonListItem[]} = await fetchWithTimeout(
      'https://pokeapi.co/api/v2/pokemon?limit=50',
      3000,
    )

    const details: PokemonDetail[] = await Promise.all(
      data.results.map(async poke => {
        const res = await fetch(poke.url)
        return res.json()
      }),
    )

    setUsingMock(false) // echte API gebruikt
    return details
  } catch (err) {
    console.warn('API niet bereikbaar of timeout, laad lokale mock...', err)
    setUsingMock(true) // mock wordt gebruikt

    // Lokale mock gebruiken
    const res = await fetch('/mock/pokemon.json')
    const data: {results: PokemonListItem[]} = await res.json()

    const details: PokemonDetail[] = await Promise.all(
      data.results.map(async (_poke, index) => {
        const res = await fetch(`/mock/pokemon-${index + 1}.json`)
        return res.json()
      }),
    )

    return details
  }
}

// --- Pokedex component
const Pokedex: FC = () => {
  const [search, setSearch] = useState<string>('')
  const [typeFilter, setTypeFilter] = useState<string>('')
  const [usingMock, setUsingMock] = useState<boolean>(false)

  const {
    data: pokemons,
    isLoading,
    error,
  } = useQuery<PokemonDetail[]>({
    queryKey: ['pokemons'],
    queryFn: () => fetchPokemons(setUsingMock),
  })

  if (isLoading)
    return (
      <Flex justify="center" align="center" h="60vh">
        <Spinner size="xl" />
      </Flex>
    )

  if (error || !pokemons)
    return (
      <Flex justify="center" align="center" h="60vh">
        <Text>Er is een fout opgetreden bij het laden van de Pokémon.</Text>
      </Flex>
    )

  // --- Filter logica
  const filteredPokemons = pokemons.filter(
    p =>
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      (typeFilter ? p.types.some(t => t.type.name === typeFilter) : true),
  )

  // --- Type filter opties
  interface TypeOption {
    label: string
    value: string
  }

  const typeOptions: TypeOption[] = [
    {label: 'Grass', value: 'grass'},
    {label: 'Fire', value: 'fire'},
    {label: 'Water', value: 'water'},
    {label: 'Electric', value: 'electric'},
    {label: 'Psychic', value: 'psychic'},
    {label: 'Normal', value: 'normal'},
  ]

  const collection = createGridCollection<TypeOption>({
    items: typeOptions,
    columnCount: 1,
  })

  return (
    <Box>
      {/* Offline melding */}
      {usingMock && (
        <Text color="orange.500" mb={2}>
          Offline mode: lokale mock data wordt gebruikt
        </Text>
      )}

      {/* Zoekbalk */}
      <Input placeholder="Zoek Pokémon op naam..." mb={4} value={search} onChange={e => setSearch(e.target.value)} />

      {/* Type filter */}
      <Select.Root
        collection={collection}
        value={typeFilter ? [typeFilter] : []}
        onValueChange={e => setTypeFilter(e.value[0] ?? '')}>
        <Select.Trigger>
          <Select.ValueText placeholder="Filter op type" />
        </Select.Trigger>

        <Select.Content>
          {collection.items.map(item => {
            const typedItem = item as TypeOption
            return (
              <Select.Item key={typedItem.value} item={typedItem}>
                {typedItem.label}
              </Select.Item>
            )
          })}
        </Select.Content>
      </Select.Root>

      {/* Geen resultaten */}
      {filteredPokemons.length === 0 && <Text mt={4}>Geen Pokémon gevonden...</Text>}

      {/* Pokémon cards */}
      <SimpleGrid columns={[1, 2, 3]} gap={4} mt={4}>
        {filteredPokemons.map(p => (
          <PokemonCard key={p.id} pokemon={p} />
        ))}
      </SimpleGrid>
    </Box>
  )
}

export default Pokedex
