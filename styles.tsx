import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#fff',
      paddingTop: 50,
  
    },
    title: {
      fontSize: 40,
      fontWeight: 'bold',
      marginBottom: 20,
      textAlign: 'center',
      backgroundColor: 'yellow',
    },
    input: {
      borderWidth: 1,
      borderColor: '#000',
      borderRadius: 5,
      marginRight: 50,
      paddingLeft: 50,
      paddingRight: 50,
      backgroundColor: 'white',
      marginLeft: 50,

    },
    inputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: 'lightgray',
    },
    resultContainer: {
      marginTop: 20,
      padding: 10,
      backgroundColor: 'lightblue',
      borderRadius: 5,
    },
    resultHeader: {
      fontSize: 20,
      fontWeight: 'bold',
      marginBottom: 10,
      textAlign: 'center',
    },
    todoItem: {
      padding: 10,
      marginVertical: 5,
      backgroundColor: 'lightgreen',
      borderRadius: 5,
    },
  });