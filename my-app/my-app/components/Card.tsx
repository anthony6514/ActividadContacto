import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

export default function Card( props : any) {
    // Esto imprime la edad en la terminal
    console.log(props.info.age);

    return (
      <TouchableOpacity style={styles.container}>
        {/* Nombre arriba */}
        <Text style={styles.text}>
          {props.info.name.first} {props.info.name.last}
        </Text>
        
        {/* Imagen debajo */}
        <Image 
          style={styles.img} 
          source={{ uri: props.info.images.main }}
        />
        
      </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container:{
        backgroundColor: "#eb7676ff", // Color exacto de tu captura
        height: 150,
        margin: 5,
        padding: 10
    },
    text: {
        color: '#000',
        fontWeight: 'bold',
        marginBottom: 5
    },
    img:{
        width: 120, // Tamaño basado en tu código
        height: 120,
        resizeMode: 'contain'
    }
})