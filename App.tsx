import NetInfo, {NetInfoState} from '@react-native-community/netinfo';
import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, View, Vibration} from 'react-native';
import {Provider, connect} from 'react-redux';
import {Store} from './redux/store';
import RootStack from './navigations/RootStack';
import FlashMessage, {showMessage} from 'react-native-flash-message';
import EncryptedStorage from 'react-native-encrypted-storage';

const NetworkCheck = () => {
  const [connected, setConnected] = useState<boolean | null>(true);

  // Use useEffect hook to subscribe and unsubscribe to network state updates
  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      const isConnected = state.isConnected;
      setConnected(isConnected);
      EncryptedStorage.setItem('connected', JSON.stringify(isConnected));

      if (!isConnected) {
        Vibration.vibrate();
        showMessage({
          message: 'You are offline. Some features may not be available.',
          type: 'danger',
        });
      }
    });

    return () => {
      unsubscribe();
      console.log('unsubscribe');
    };
  }, []);

  //console.log(connected);
  return null;
};

function App(): React.JSX.Element {
  return (
    <Provider store={Store}>
      <View className="flex-1">
        <RootStack />
        <FlashMessage position="top" />
        <NetworkCheck />
      </View>
    </Provider>
  );
}

export default App;
