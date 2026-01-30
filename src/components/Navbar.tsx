import {FC} from 'react'
import {Flex, Box, Button} from '@chakra-ui/react'
import {NavLink} from 'react-router-dom'

const Navbar: FC = () => {
  const links = [
    {name: 'Home', path: '/'},
    {name: 'Pokédex', path: '/pokedex'},
    {name: 'Favorieten', path: '/favorites'},
  ]

  return (
    <Flex as="nav" padding="1rem 2rem" align="center" justify="space-between" bg="blue.500" color="white">
      <Box fontWeight="bold" fontSize="xl">
        Pokémon App
      </Box>

      <Flex gap="1rem">
        {links.map(link => (
          <NavLink
            key={link.name}
            to={link.path}
            style={({isActive}) => ({
              fontWeight: isActive ? 'bold' : 'normal',
              textDecoration: isActive ? 'underline' : 'none',
            })}>
            <Button variant="ghost" _hover={{bg: 'blue.600', color: 'white'}}>
              {link.name}
            </Button>
          </NavLink>
        ))}
      </Flex>
    </Flex>
  )
}

export default Navbar
