import { StyleSheet, Text, View ,Image,FlatList ,Dimensions ,StatusBar ,ImageBackground,TouchableOpacity} from 'react-native'

import MyCard from '../components/MyCard';
import React from 'react'
import { Link } from 'expo-router'
import ThemedView from '../components/ThemedView'
import Spacer from '../components/Spacer'
import { SafeAreaView } from 'react-native-safe-area-context';
// const data = Array.from({ length: 20 }, (_, i) => ({ id: i.toString() }));
const numColumns = 2; // number of cards per row
const numRows = 3; // number of rows to fill the screen
const Home = () => {

  const screenWidth = Dimensions.get("window").width;
  const screenHeight = Dimensions.get("window").height;

  const cardWidth = screenWidth / numColumns;
  const cardHeight = screenHeight / numRows;
  const cards = Array.from({ length: numColumns * numRows });

  const data = [
          { name: 'דיווח למוקד', icon: 'camera' },
          { name: 'חיוג למוקד', icon: 'call' },
          { name: 'דבר ראש העיר', icon: 'person' },
          { name: 'עדכונים', icon: 'newspaper' },
          { name: 'עסקים', icon: 'briefcase' },
          { name: 'אירועים', icon: 'calendar' },
          { name: 'עוד...', icon: 'add' ,link:'/more'} ,
          { name: 'תשלומים', icon: 'card' },
          { name: 'טפסים', icon: 'document-text' },
        ];
  return (
    <ThemedView style={styles.container}>
      {/* <Image source={require("../assets/Nazareth.jpg")} 
      style={styles.localImage}
       resizeMode="cover"/> */}
      {/* <Text style={styles.title}>The Number 1</Text>
      <Spacer/>
      <Text>Reading List App</Text>
      <Link href={'/about'} style={styles.link}>About Page</Link> */}
       <ImageBackground
        source={ require('../assets/Nazareth.jpg') }
        style={styles.headerImage}
      >
        <View style={styles.overlay}>
          <Text style={styles.headerText}>נצרת</Text>
        </View>
      </ImageBackground>
        <MyCard data={data}/>
    </ThemedView>
  )
}

export default Home

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    // justifyContent: 'center',
    backgroundColor: '#f0f4f7',
  },
  headerImage: {
    width: '100%',
    height: 200,
    justifyContent: 'flex-end',
  },
   headerImage: {
    width: '100%',
    height: 200,
    justifyContent: 'flex-end',
  },
  overlay: {
    backgroundColor: 'rgba(255,255,255,0.8)',
    padding: 10,
    alignItems: 'center',
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    margin: 10,
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '30%',
    backgroundColor: '#fff',
    alignItems: 'center',
    padding: 15,
    borderRadius: 12,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  gridText: {
    marginTop: 10,
    textAlign: 'center',
  },
})