import React, {useContext} from 'react';
import { View, Text } from 'react-native';
import { styles } from './Style';
import { UserContext } from '../context/UserContext';

export function Welcome() {
  const userContext = useContext(UserContext)

  return (
    <View style={styles.container}>
      <Text>Bem-vindo, {userContext?.name}!</Text>
    </View>
  );
}