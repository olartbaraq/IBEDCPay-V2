import NetInfo, {NetInfoState} from '@react-native-community/netinfo';
import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {Provider} from 'react-redux';
import {Store} from './redux/store';
import RootStack from './navigations/RootStack';
import FlashMessage, {showMessage} from 'react-native-flash-message';
import EncryptedStorage from 'react-native-encrypted-storage';

const colors = {
  connected: '#4CAF50',
  internetReachable: '#FFEB3B',
  disconnected: '#F44336',
};

const NetworkCheck = () => {
  const [Connected, setConnected] = useState<NetInfoState | null>(null);
  const [type, setType] = useState<string>('');
  const [color, setColor] = useState(colors.disconnected);

  // Define a function to update the color based on network state
  const updateColor = (state: NetInfoState) => {
    if (state.isConnected && state.isInternetReachable) {
      setColor(colors.connected);
    } else if (state.isConnected && !state.isInternetReachable) {
      setColor(colors.internetReachable);
    } else {
      setColor(colors.disconnected);
    }
  };

  // Use useEffect hook to subscribe and unsubscribe to network state updates
  useEffect(() => {
    // Get the network state once
    NetInfo.fetch().then(state => {
      setConnected(state);
      updateColor(state);
    });

    // Subscribe to network state updates
    const unsubscribe = NetInfo.addEventListener(async state => {
      setConnected(state);
      updateColor(state);

      await EncryptedStorage.setItem(
        'isConnected',
        JSON.stringify(Connected?.isConnected),
      );

      if (state.isConnected) {
        showMessage({
          message: 'Connected',
          type: 'success',
        });
      }
      if (!state.isConnected) {
        showMessage({
          message: 'You are offline. Some features may not be available.',
          type: 'danger',
          animated: true,
          animationDuration: 1000,
        });
      }
    });

    // Unsubscribe from network state updates
    return () => {
      unsubscribe();
    };
  }, []);
  return <></>;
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    margin: 20,
  },
  indicator: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
});
