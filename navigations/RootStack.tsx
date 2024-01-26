import 'react-native-gesture-handler';
import {NavigationContainer, DefaultTheme} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';

import {
  OnboardingAll,
  SplashScreen,
  SignIn,
  Onboarding,
  Error404,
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
          <Stack.Screen name="Bottomtab" component={BottomTab} />
          <Stack.Screen name="Error404" component={Error404} />
          {/* <Stack.Screen name="Homepage" component={Homepage} /> */}

          {/* <Stack.Screen name="Authentication">
            {props => <Authentication {...props} />}
          </Stack.Screen>


          <Stack.Screen name="Payment History" component={PaymentHistory} />

          <Stack.Screen name="Bill History" component={BillsHistory} />

          <Stack.Screen
            name="PostPaidPayment Details Page"
            component={PostpaidPaymentDetailsPage}
          />

          <Stack.Screen
            name="PrepaidPayment Details Page"
            component={PrepiadPaymentDetailsPage}
          />

          <Stack.Screen name="Bill Details" component={BillDetails} />

          <Stack.Screen name="Notification" component={Notification} />

          <Stack.Screen name="Flutterwave" component={Flutterwave} />
          <Stack.Screen name="InitializeError" component={InitializeError} />


          <Stack.Screen name="Staff Auth" component={StaffAuth} />

          <Stack.Screen name="Staff Homepage" component={Homepage} />

          <Stack.Screen name="Current Bill">
            {props => <CurrentBill {...props} />}
          </Stack.Screen>

          <Stack.Screen name="Reconnection Fee">
            {props => <Reconnection {...props} />}
          </Stack.Screen>

          <Stack.Screen name="Connection Fee">
            {props => <ConnectionFee {...props} />}
          </Stack.Screen>

          <Stack.Screen name="Loss Of Revenue">
            {props => <LossOfRevenue {...props} />}
          </Stack.Screen>

          <Stack.Screen name="Reconnection Fee Unistar">
            {props => <ReconnectionUnistar {...props} />}
          </Stack.Screen>

          <Stack.Screen name="Penalty For By-Pass">
            {props => <PenaltyByPass {...props} />}
          </Stack.Screen>

          <Stack.Screen name="Payment">
            {props => <Payment {...props} />}
          </Stack.Screen> */}
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}

export default RootStack;
