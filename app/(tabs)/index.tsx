import React from 'react';
import { Text, View, StyleSheet, TextInput, ScrollView, KeyboardAvoidingView, Platform} from "react-native";
import { Link } from 'expo-router';
import { Image } from 'expo-image';
import { InlinePropManager } from 'react-native-reanimated/lib/typescript/createAnimatedComponent/InlinePropManager';



const mainMenuSlika = require('@/assets/images/mainMenuSlika.jpg');
const drugaSlika = require('@/assets/images/slika.jpg');


export default function Index() {

  const [number1, onChangeNumber1] = React.useState('');
  const [number2, onChangeNumber2] = React.useState('');
  const vrednost = Math.ceil((Number(number1) * Number(number2))/20)

  return (
    <KeyboardAvoidingView
          behavior={Platform.OS === 'android' ? 'padding' : 'height'}
            style={styles.container}>
      <ScrollView showsHorizontalScrollIndicator = {false} contentContainerStyle={styles.scroll}>
      <Text style={styles.naslov}>AcePanel{'\n'}</Text>
        <Image source={mainMenuSlika} style={styles.image}/>
    <Text style={styles.text}>Ace Panel je projekat koji putem {'\n'}
      partnerstva sa teniskim klubovima reciklira {'\n'}
      dotrajale teniske loptice u zvucne izolacije.{'\n'}{'\n'}</Text>
    <Text style={styles.text}>Prikupljene loptice se prostom {'\n'}
      mehanickom preradom pretvaraju u {'\n'}
      pristupacne i kvalitetne akusticne panele.{'\n'}{'\n'}</Text>
        <Image source={drugaSlika} style={styles.image}/>
      
    <Text style={styles.text}>Broj panela koji su Vam potrebni za prostor!</Text>
    <View style={styles.calcContainer}>
    <TextInput
      style={styles.input1}
      onChangeText={onChangeNumber1}
      value={number1}
      />
      <TextInput
      style={styles.input2}
      onChangeText={onChangeNumber2}
      value={number2}
      />
    <Text style={styles.input3}>{vrednost}</Text>
    </View>
    </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1d3557',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    alignItems: 'center',
    
  },
  naslov: {
    color: '#fff',
    fontFamily: 'sans-serif',
    textAlign: 'center',
    fontSize: 30,
  },
  text: {
    color: '#fff',
    fontFamily: 'sans-serif',
    textAlign: 'center',
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 15,
    },
  menu: {
    color: 'black',
  },
  image: {
    width: 320,
    height: 320,
    borderRadius: 18,
    marginBottom: 30,
    alignItems: 'center',
  },
  input1: {
    height: 100,
    width: 100,
    margin: 12,
    borderRadius: 18,
    backgroundColor: '#00bf63',
    textAlign: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    color: 'white'
  },
  input2: {
    height: 100,
    width: 100,
    margin: 12,
    borderRadius: 18,
    backgroundColor: '#ffde59',
    textAlign: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    color: 'clay'
  },
  input3: {
    height: 100,
    paddingTop: 38,
    width: 100,
    margin: 12,
    borderRadius: 18,
    backgroundColor: '#ff914d',
    textAlign: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    color: 'white'
  },
  calcContainer: {
    flex: 1,
    flexDirection: 'row',
  }
  });
