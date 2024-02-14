import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {windowHeight, windowWidth} from '../utils/globalVariables';

const NothingPaid = () => {
  return (
    <View>
      <View style={styles.circle}>
        <View style={styles.circle2}></View>
      </View>

      <View style={styles.text_empty}>
        <Text style={styles.text_nothing}>
          Looks like there’s no recent activity to show
        </Text>
        <Text style={styles.text_nothing}>
          here. Get started by making a transaction.
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  // recharge_container: {
  //    justifyContent: 'center',
  //    alignItems: 'center',
  // },

  circle: {
    height: windowHeight * 0.11,
    width: windowWidth * 0.22,
    borderWidth: 3,
    borderRadius: 100,
    borderColor: '#EEEEEE',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#E2E2E2',
  },

  circle2: {
    height: windowHeight * 0.08,
    width: windowWidth * 0.17,
    borderWidth: 3,
    borderRadius: 100,
    borderColor: '#fff',
    alignSelf: 'center',
    backgroundColor: '#fff',
  },

  text_empty: {
    alignItems: 'center',
  },

  text_nothing: {
    color: '#000',
    fontFamily: 'Roboto-regular',
    fontWeight: '700',
    fontSize: 14,
  },
});

export default NothingPaid;
