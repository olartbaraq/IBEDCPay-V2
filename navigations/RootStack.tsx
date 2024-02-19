import 'react-native-gesture-handler';
import {NavigationContainer, DefaultTheme} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';

import {
  OnboardingAll,
  SplashScreen,
  SignIn,
  Onboarding,
  Error404,
  SignUp,
  Verification,
  AddMeter,
  Payment,
} from '../screens';
import BottomTab from './BottomTab';

const Stack = createStackNavigator();

function RootStack() {
  const theme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      border: 'transparent',
      background: '#fff',
    },
  };

  return (
    <>
      <NavigationContainer theme={theme}>
        <Stack.Navigator
          initialRouteName="SplashScreen"
          screenOptions={{
            header: () => null,
          }}>
          <Stack.Screen name="SplashScreen" component={SplashScreen} />
          <Stack.Screen name="Onboarding All" component={OnboardingAll} />
          <Stack.Screen name="Onboarding" component={Onboarding} />
          <Stack.Screen name="Sign In" component={SignIn} />
          <Stack.Screen name="SignUp" component={SignUp} />
          <Stack.Screen name="Bottomtab" component={BottomTab} />
          <Stack.Screen name="Verification" component={Verification} />
          <Stack.Screen name="AddMeter" component={AddMeter} />
          <Stack.Screen name="Payment" component={Payment} />
          <Stack.Screen name="Error404" component={Error404} />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}

export default RootStack;
