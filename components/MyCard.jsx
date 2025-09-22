import * as React from 'react';
import { Link } from 'expo-router'
import { StyleSheet, Text, View ,TouchableOpacity} from 'react-native'
import { Ionicons } from '@expo/vector-icons'; 
const MyCard = (props) => {
 return (
    <View style={styles.grid}>
        {props.data.map((item, index) => (
          <TouchableOpacity key={index} style={styles.gridItem}>
             <Link href={`${item.link}`} style={styles.gridText}>
            <Ionicons name={item.icon} size={35} color="#555" />
           <Text style={styles.gridText}>{item.name}</Text>
           </Link>
          </TouchableOpacity>
        ))}
    </View>
 );
}

export default MyCard;


const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    margin: 15,
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '30%',
    backgroundColor: '#fff',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginVertical: 15,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  gridText: {
    marginTop: 12,
    textAlign: 'center',
  },
})
