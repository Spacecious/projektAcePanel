import { Text, View, StyleSheet, TextInput, Alert, Pressable, Vibration, KeyboardAvoidingView, Platform } from 'react-native';
import React from 'react';

export default function Contact() {
  const [text, onChangeText] = React.useState('');
  const [text2, onChangeText2] = React.useState('');
  const [number, onChangeNumber] = React.useState('');
  const [text3, onChangeText3] = React.useState('');
  const showAlert = () => {
     Alert.alert('Currently not available', 'In the future', [
      {
        text: 'Cancel',
        onPress: () => console.log('Cancel Pressed'),
        style: 'cancel',
      },
      {text: 'OK', onPress: () => console.log('OK Pressed')},
    ]);
  }
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'android' ? 'padding' : 'height'}
        style={styles.container}>
        <View style={styles.contactContainer}>
      <Text style={styles.text}>   Name</Text>
      <TextInput
          style={styles.input}
          onChangeText={onChangeText}
          value={text}
        />
        <Text style={styles.text}>   Surname</Text>
      <TextInput
          style={styles.input}
          onChangeText={onChangeText2}
          value={text2}
        />
        <Text style={styles.text}>   Phone</Text>
      <TextInput
          style={styles.input}
          onChangeText={onChangeNumber}
          value={number}
        />
        <Text style={styles.text}>   Write</Text>
        <TextInput
          style={styles.input2}
          onChangeText={onChangeText3}
          value={text3}
        />
       <Pressable onPress= {showAlert}>
        <Text style={styles.text}>Poruci</Text>
        </Pressable>
        </View>
    </KeyboardAvoidingView>
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1d3557',
    justifyContent: 'center',
    alignItems: 'center',
  },
  contactContainer: {
  padding: 30,
  backgroundColor: '#0d2444',
  width: 350,
  borderRadius: 18,
  },
  text: {
    color: 'white',
  },
  input: {
    height: 40,
    color: 'white',
    margin: 12,
    borderWidth: 1,
    padding: 10,
  },
  input2: {
    height: 120,
    color: 'white',
    margin: 12,
    borderWidth: 1,
    padding: 10,
    paddingBottom: 40,
  }
});