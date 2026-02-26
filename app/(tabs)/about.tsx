import { Text, View, StyleSheet, ScrollView } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Opis ideje i Funkcionalnost</Text>

        <Text style={styles.text}>
          Prikupljanje teniskih loptica i njihovom prostom mehaničkom preradom
          izrađuju se akustični paneli.
        </Text>

        <Text style={styles.text}>
          Dogovor sa teniskim i rekreativnim sportskim centrima da se dotrajale
          teniske loptice iskorišćavaju umesto da se samo odbace. Povratkom dela
          novca za same klubove i lokalne centre.
        </Text>

        <Text style={styles.text}>
          U praksi rešenje funkcioniše organizovanom logistikom koja na
          mesečnoj bazi obilazi centre koji već odbacuju loptice.
        </Text>

        <Text style={styles.text}>
          Povratkom do fabrike u kojoj se vrši testiranje i prerađivanje u
          zvučne panele. Po završetku ovog procesa putem online i mobilne
          aplikacije se vrši prodaja ovih panela.{'\n'}{'\n'}{'\n'}
        </Text>

        <Text style={styles.title}>Rešeni problemi i Korisnici</Text>

        <Text style={styles.text}>
          Korisnik ima potrebu da smanji buku svoga okruženja, kao i da ukrasi
          sam prostor. Trenutno njegove potrebe se mogu ispuniti samo
          žrtvovanjem ili kvaliteta ili cene ili oba.
        </Text>

        <Text style={styles.text}>
          Problem koji rešava su eliminacija eha, difuzija zvuka u prostoru,
          modularnost, estetika, komfor, praktičnost, tekstura, lakoća montaže,
          održivost, funkcionalnost.
        </Text>

        <Text style={styles.text}>
          Primarni korisnici ovakvog rešenja bi bili podkasteri, osobe koje se
          bave profesionalnim radom u studijima koji potražuju odličnu zvučnu
          izolaciju.
        </Text>

        <Text style={styles.text}>
          Takođe bi ovaj proizvod koristili i remote profesionalci koji vrše
          svoje pozive od kuće, gde je kvalitet i čistoća zvuka neophodna kako
          bi pregovori prošli dobro.
        </Text>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1d3557',
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  title: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  text: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 15,
    maxWidth: 400,
  },
});