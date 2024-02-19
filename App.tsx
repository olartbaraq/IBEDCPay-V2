import React from 'react';
import {View} from 'react-native';
import {Provider} from 'react-redux';
import {Store} from './redux/store';
import RootStack from './navigations/RootStack';
import colors from 'tailwindcss/colors';
import FlashMessage from 'react-native-flash-message';

function App(): React.JSX.Element {
  return (
    <Provider store={Store}>
      <View className="flex-1">
        <RootStack />
        <FlashMessage position="top" />
      </View>
    </Provider>
  );
}

export default App;
