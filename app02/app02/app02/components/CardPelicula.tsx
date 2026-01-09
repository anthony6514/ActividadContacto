import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'

export default function CardPelicula(props : any) {
    console.log(props.pelicula.titulo);

  return (
  <View style={styles.container}>
    <Text>{props.pelicula.titulo}</Text>
    <Image 
      style={styles.img}
      source={{ uri: props.pelicula.enlaces.Image }}/>
  </View>
)
}

const styles = StyleSheet.create({
  img: {
    height: 100,
    width: 100,
    resizeMode: 'center'
  },
  container: {
    backgroundColor: "#639b50ff",
    height: 200,
    margin: 5
  }
})