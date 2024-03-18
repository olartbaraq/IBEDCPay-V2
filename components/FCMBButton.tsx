import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {
  ParamListBase,
  RouteProp,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {FCMBProps} from '../types/typings';

const FCMBButton = ({isFCMB, accountType}: FCMBProps) => {
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();

  return (
    <View>
      <TouchableOpacity
        className={`${
          isFCMB ? 'block' : 'hidden'
        } bg-orange h-14 w-full border-none rounded-3xl justify-center items-center my-6`}
        onPress={() => navigation.navigate('WebView FCMB')}>
        {accountType === 'Postpaid' ? (
          <Text className="text-white text-lg">Pay Bill</Text>
        ) : (
          <Text className="text-white text-lg">Buy Energy</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default FCMBButton;
