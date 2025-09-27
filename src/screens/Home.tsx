import React from 'react';
import { Pressable, View, Text, TextInput } from 'react-native';
import { useState, useContext } from 'react';
import { styles } from './Style';
import { UserContext } from '../context/UserContext';


export function Home({navigation}: any) {
  const [name, setName] = useState('');
  const userContext = useContext(UserContext);
  function navToWelcome(){
    navigation.navigate('Welcome');
    userContext?.save(name);
  }

  return (
    <View style={styles.container}>
        <TextInput style={styles.input} onChangeText={setName} placeholder='Digite seu nome'/>
        <Pressable onPress={navToWelcome}>
            <Text style={styles.botao}>Enviar</Text>
        </Pressable>
    </View>
  );
}