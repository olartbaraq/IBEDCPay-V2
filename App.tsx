import React from 'react';
// import type {PropsWithChildren} from 'react';
import {StatusBar, Text, View} from 'react-native';
import {Provider} from 'react-redux';
import {Store} from './redux/store';
import RootStack from './navigations/RootStack';
import colors from 'tailwindcss/colors';

// type SectionProps = PropsWithChildren<{
//   title: string;
// }>;

//  Section({children, title}: SectionProps): React.JSX.Element
function App(): React.JSX.Element {
  return (
    <Provider store={Store}>
      <View className="flex-1">
        <RootStack />
      </View>
    </Provider>
  );
}

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },

//   body: {
//     alignSelf: 'center',
//     alignItems: 'center'
//   }
// });

export default App;
