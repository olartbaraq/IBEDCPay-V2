import 'react-native-gesture-handler';
import {NavigationContainer, DefaultTheme} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {QueryClient, QueryClientProvider} from 'react-query';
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
  CompletePayment,
  InitializeError,
  WalletMethod,
  PaymentHistory,
  PaymentDetailsPage,
  OutstandingBalance,
  Balance,
  Feedback,
  ForgotPassword,
  ConfirmPassword,
  PolarisCompletePayment,
  Policy,
  FAQ,
  Profile,
  PayWithFCMB,
  ContactUs,
  DeleteAccount,
  Notification,
  Settings,
  AlternateLogin,
  GetBalance,
  OtherPaymentHistory,
} from '../screens';
import BottomTab from './BottomTab';
import BillsHistory from '../screens/BillsHistory';
import BillDetails from '../screens/BillDetails';

const Stack = createStackNavigator();

const queryClient = new QueryClient();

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
        <QueryClientProvider client={queryClient}>
          <Stack.Navigator
            initialRouteName="SplashScreen"
            screenOptions={{
              header: () => null,
            }}>
            <Stack.Screen name="SplashScreen" component={SplashScreen} />
            <Stack.Screen name="Onboarding All" component={OnboardingAll} />
            <Stack.Screen name="Onboarding" component={Onboarding} />
            <Stack.Screen name="Sign In" component={SignIn} />
            <Stack.Screen name="Alternate Login" component={AlternateLogin} />
            <Stack.Screen name="SignUp" component={SignUp} />
            <Stack.Screen name="Bottomtab" component={BottomTab} />
            <Stack.Screen name="Verification" component={Verification} />
            <Stack.Screen name="AddMeter" component={AddMeter} />
            <Stack.Screen name="Payment" component={Payment} />
            <Stack.Screen name="Balance" component={Balance} />
            <Stack.Screen name="Feedback" component={Feedback} />
            <Stack.Screen name="Settings" component={Settings} />
            <Stack.Screen name="Notification" component={Notification} />
            <Stack.Screen name="Contact Us" component={ContactUs} />
            <Stack.Screen name="Get Balance" component={GetBalance} />
            <Stack.Screen
              name="Other Payment History"
              component={OtherPaymentHistory}
            />
            <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
            <Stack.Screen name="Confirm Password" component={ConfirmPassword} />
            <Stack.Screen name="Complete Payment" component={CompletePayment} />
            <Stack.Screen name="Delete Account" component={DeleteAccount} />
            <Stack.Screen
              name="Polaris Complete Payment"
              component={PolarisCompletePayment}
            />
            <Stack.Screen name="Payment History" component={PaymentHistory} />
            <Stack.Screen name="Bill History" component={BillsHistory} />
            <Stack.Screen name="Bill Details" component={BillDetails} />
            <Stack.Screen
              name="Payment Details Page"
              component={PaymentDetailsPage}
            />

            <Stack.Screen
              name="Outstanding Balance"
              component={OutstandingBalance}
            />
            <Stack.Screen name="Wallet Method" component={WalletMethod} />
            <Stack.Screen name="Policy" component={Policy} />
            <Stack.Screen name="FAQ" component={FAQ} />
            <Stack.Screen name="Profile" component={Profile} />
            <Stack.Screen name="WebView FCMB" component={PayWithFCMB} />
            <Stack.Screen name="Error404" component={Error404} />
            <Stack.Screen name="InitializeError" component={InitializeError} />
          </Stack.Navigator>
        </QueryClientProvider>
      </NavigationContainer>
    </>
  );
}

export default RootStack;
