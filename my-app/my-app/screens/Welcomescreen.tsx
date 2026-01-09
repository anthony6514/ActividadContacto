import React from 'react';
import { StyleSheet, Text, View, ImageBackground, TouchableOpacity, Image, Vibration } from 'react-native';

export default function WelcomeScreen({ navigation }: any) {

  function navegar(){
    navigation.navigate("MainTabs");
    Vibration.vibrate(100);
  }

  return (
    <ImageBackground
      source={{ uri: "https://4kwallpapers.com/images/walls/thumbs_3t/24951.jpg" }}
      style={styles.container}
    >
      <Text style={{ color: 'white', fontSize: 50 }}>Welcome</Text>

      <TouchableOpacity 
        style={styles.btn}
        onPress={navegar}
      >
        <Text style={styles.textBtn}>Ir a lista local</Text>
       
      </TouchableOpacity>
      
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btn: {
    backgroundColor: '#9faec6',
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  textBtn: {
    color: 'white',
    marginRight: 10,
    fontWeight: 'bold'
  },
  img: {
    width: 50,
    height: 50,
  }
});