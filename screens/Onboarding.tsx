import React, {FC, useEffect, useState} from 'react';
import {View, ImageBackground, StatusBar} from 'react-native';
import {ParamListBase, useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import EncryptedStorage from 'react-native-encrypted-storage';
import PushNotification from 'react-native-push-notification';
import PushNotificationIOS from '@react-native-community/push-notification-ios';

const Onboarding: FC = (): React.JSX.Element => {
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();

  const createChannels = () => {
    //if (Platform.OS === 'android') {
    PushNotification.createChannel({
      channelId: '1',
      channelName: 'Test Channel',
    });
    // } else if (Platform.OS === 'ios') {
    //   PushNotificationIOS.addNotificationRequest({
    //     id: '1',
    //     title: "",
    //     body: "",
    //   });
    // }
  };

  useEffect(() => {
    const checkIfFirstTime = async () => {
      try {
        // Check if the 'firstTime' flag is set in AsyncStorage
        const isFirstTime = await EncryptedStorage.getItem('firstTime');

        if (isFirstTime === null) {
          // If it's the first time, set the flag and navigate to onboarding
          await EncryptedStorage.setItem('firstTime', 'false');
          setTimeout(() => {
            navigation.navigate('Onboarding All');
          }, 10);
        } else {
          // If not the first time, navigate to login
          setTimeout(() => {
            navigation.navigate('Sign In');
          }, 10);
        }
      } catch (error) {
        // Handle error
        console.error('Error checking first time:', error);
      }
    };

    checkIfFirstTime();

    createChannels();
  }, [navigation]);

  return (
    <View>
      <StatusBar backgroundColor="#fff" barStyle={'dark-content'} />
      <ImageBackground
        source={require('../assets/images/ibedcsplash25.png')}
        resizeMode="cover"></ImageBackground>
    </View>
  );
};

export default Onboarding;
