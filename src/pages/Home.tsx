import { Heading, Text } from '@chakra-ui/react';
import type { FunctionComponent } from 'react';

const Home: FunctionComponent = () => (
  <div>
    <Heading>Welkom bij de Pokémon Pokédex!</Heading>
    <Text mt={4}>Bekijk Pokémon, filter op type en voeg je favorieten toe.</Text>
  </div>
);

export default Home;
