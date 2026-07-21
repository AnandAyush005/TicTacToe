import { StyleSheet, Text, View, FlatList } from 'react-native'
import React, { useState } from 'react'
import { Snackbar } from 'react-native-snackbar';

import { SafeAreaView } from 'react-native-safe-area-context';


function findOX(turn : boolean) : string{
  if(turn) return 'X';
  else return 'O';
}

function winOrnot(table : Array<Array<string>>, count: number){

  if(table[0][0] != '_' && (table[0][0] === table[0][1]) && (table[0][0] === table[0][2])){
    Snackbar.show({text : `${table[0][0]} wins`})
    return 
  }
  else  if(table[1][0] != '_' && (table[1][0] === table[1][1]) && (table[1][1] === table[1][2])){
    Snackbar.show({text : `${table[1][0]} wins`})
    return 
  }
  else  if(table[2][0] != '_' && (table[2][0] === table[2][1]) && (table[2][1] === table[2][2])){
    Snackbar.show({text : `${table[2][0]} wins`})
    return 
  }
  else if(table[0][0] != '_' && (table[0][0] === table[1][0]) && (table[1][0] === table[2][0])){
    Snackbar.show({text : `${table[0][0]} wins`})
    return 
  }
  else if(table[0][1] != '_' && (table[0][1] === table[1][1]) && (table[1][1] === table[2][1])){
    Snackbar.show({text : `${table[0][1]} wins`})
    return 
  }
  else if(table[0][2] != '_' && (table[0][2] === table[1][2]) && (table[1][2] === table[2][2])){
    Snackbar.show({text : `${table[0][2]} wins`})
    return 
  }
  else if(table[0][0] != '_' && (table[0][0] === table[1][1]) && (table[1][1] === table[2][2])){
    Snackbar.show({text : `${table[0][0]} wins`})
    return 
  }
  else if(table[0][2] != '_' && (table[0][2] === table[1][1]) && (table[1][1] === table[2][0])){
    Snackbar.show({text : `${table[0][2]} wins`})
    return 
  }
  else if(count === 8){
    Snackbar.show({text : `It's a draw`})
    return 
  }
  

}


function updateGame(table: Array<Array<string>>, setTable: React.Dispatch<React.SetStateAction<Array<Array<string>>>>, count: number, turn:boolean, i : number, j: number){
  
  if(table[i][j] !== '_'){
    Snackbar.show({text : 'This cell is already filled'});
    return;
  }

  table[i][j] = findOX(turn);
  setTable([...table]);
  winOrnot(table, count);
}

export default function App() {

  const [turn, setTurn] = useState(false);
  const [table, setTable] = useState([['_', '_', '_'], ['_', '_', '_'], ['_', '_', '_']]);
  const [count, setCout] = useState(0);

  return (
    <SafeAreaView style = {styles.container}>
      <Text style={styles.turnText}>It's {findOX(turn)}'s turn</Text>
      <View style={styles.game}>
        {table.map((row, i) => (
          <View key={i}>
            {row.map((cell, j) => (
              <Text 
                key={j} 
                style={styles.button} 
                onPress={() => {
                  updateGame(table,setTable,count, turn, i, j);
                  setTurn(!turn);
                  setCout(count + 1);
                }}
              >
                {cell === '_' ? '?' : cell}
              </Text>
            ))}
          </View>
        ))}
      </View>

      <Text style={styles.clearBtn} onPress={() => {
        setTable([['_', '_', '_'], ['_', '_', '_'], ['_', '_', '_']]);
        setTurn(false);
        setCout(0);
      }}>
        Clear
      </Text>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  button : {
    padding : 4,
    borderWidth : 1,
    elevation : 2,
    width : 80,
    height : 80,
    verticalAlign : 'middle',
    fontSize : 40,
    textAlign : 'center',
    backgroundColor : 'white',
    borderRadius : 4,
    margin : 2
  },

  container : { 
    margin : 8,
    flex : 1,
    alignItems : 'center',
  },

  turnText : {
    fontSize : 20,
    fontWeight : 'bold',
    textAlign : 'center',
    margin : 16
  },

  game : {
    flexDirection : 'row',

  },

  clearBtn : {
    fontSize : 20,
    fontWeight : 'bold',
    textAlign : 'center',
    margin : 16,
    color : 'blue',
    borderWidth : 1,
    padding : 4,
    paddingHorizontal : 16,
    borderRadius : 4
  }
})