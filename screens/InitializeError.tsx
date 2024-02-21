import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import {windowHeight, windowWidth} from '../utils/globalVariables';
import {
  ParamListBase,
  RouteProp,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import CustomStatusBar from '../components/Statusbar';
import {FlutterwaveInitError} from '../types/typings';
import {StackNavigationProp} from '@react-navigation/stack';

const InitializeError = () => {
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();
  const route = useRoute<RouteProp<ParamListBase, 'InitError'>>();

  const {code, message, errorId, errors} = route.params as FlutterwaveInitError;

  const returnHomeHandler = () => {
    navigation.navigate('Homepage');
  };

  return (
    <CustomStatusBar>
      <View style={styles.body}>
        <View style={styles.content}>
          <Image
            style={styles.image}
            source={require('../assets/images/initialize_error.png')}
          />
          <Text style={styles.errorid}>{errorId}</Text>

          <Text style={styles.code}>{code}</Text>

          <Text style={styles.message}>{message}</Text>

          <TouchableOpacity onPress={returnHomeHandler} style={styles.button}>
            <Text style={styles.returnText}>Return Home</Text>
          </TouchableOpacity>
        </View>
      </View>
    </CustomStatusBar>
  );
};

const styles = StyleSheet.create({
  body: {
    flex: 1,
    backgroundColor: '#fff',
  },

  content: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },

  image: {
    marginTop: windowHeight * 0.2,
    marginBottom: windowHeight * 0.03,
  },

  errorid: {
    color: '#034273',
    fontFamily: 'Roboto',
    fontSize: 40,
    fontWeight: '600',
    marginBottom: windowHeight * 0.02,
  },

  code: {
    color: '#161719',
    fontFamily: 'Roboto',
    fontSize: 20,
    fontWeight: '600',
    marginBottom: windowHeight * 0.01,
  },

  message: {
    color: '#9B9B9B',
    fontFamily: 'Roboto',
    fontSize: 20,
    fontWeight: '600',
    marginBottom: windowHeight * 0.1,
  },

  button: {
    backgroundColor: '#FB6A0F',
    height: windowHeight * 0.055,
    width: windowWidth * 0.75,
    alignItems: 'center',
    paddingVertical: windowHeight * 0.012,
    borderRadius: 20,
  },

  returnText: {
    color: '#fff',
    fontFamily: 'Roboto',
    fontSize: 20,
    fontWeight: '600',
  },
});

export default InitializeError;
