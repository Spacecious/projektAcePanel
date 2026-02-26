import { Text, View, StyleSheet, Pressable } from 'react-native';


export default function Store() {
  return (
    <View style={styles.container}>
    <View style={styles.shopContainer}>
      <Pressable  style={styles.input1}><Text style={styles.text}>Novice</Text></Pressable>
      <Pressable  style={styles.input2}><Text style={styles.text2}>Medior</Text></Pressable>
      <Pressable  style={styles.input3}><Text style={styles.text}>Full</Text></Pressable>
    </View>
    <View style={styles.noviContainer}>
      <Text style={styles.title}>Novice</Text>
      <Text style={styles.text}>Najmanji paket 20x20 panele{'\n'}{'\n'}</Text>
      <Text style={styles.title}>Medior{'\n'}</Text>
      <Text style={styles.text}>Srednji paket 30x30 panele{'\n'}{'\n'}</Text>
      <Text style={styles.title}>Full</Text>
      <Text style={styles.text}>Najveci paket 60x60 panele{'\n'}{'\n'}</Text>
    </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1d3557',
    justifyContent: 'center',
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
    color: 'white',
        fontFamily: 'sans-serif',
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
    color: 'clay',
        fontFamily: 'sans-serif',
  },
  input3: {
    height: 100,
    width: 100,
    margin: 12,
    borderRadius: 18,
    backgroundColor: '#ff914d',
    textAlign: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    color: 'white',
    fontFamily: 'sans-serif',
  },
  shopContainer: {
    flexDirection: 'row',
    paddingBottom: 50,
  },
  noviContainer: {
    flexDirection: 'column',
  },
  title: {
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
        paddingTop: 10,
    lineHeight: 24,
    marginBottom: 15,
    },
    text2: {
    color: '#000',
    fontFamily: 'sans-serif',
    textAlign: 'center',
    fontSize: 16,
    paddingTop: 10,
    lineHeight: 24,
    marginBottom: 15,
    },
});