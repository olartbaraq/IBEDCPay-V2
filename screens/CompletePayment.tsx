import React, {useState, useEffect, FC} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  TouchableOpacity,
} from 'react-native';
import Icons from '../utils/Iconsexport';
import axios from 'axios';
// import PushNotification from 'react-native-push-notification';
import CustomStatusBar from '../components/Statusbar';
import {app_secret, app_token, complete_payment_url} from '@env';
import {useAppSelector} from '../redux/storehook';
import {paymentSelector} from '../reduxfeatures/paymentSlice';
import {
  ParamListBase,
  RouteProp,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {
  CompletePaymemtPayload,
  CompletePaymentParams,
  CompletePaymentResponse,
} from '../types/typings';
import {userSelector} from '../reduxfeatures/userSlice';
import {hp, windowHeight, windowWidth} from '../utils/globalVariables';
import LoadingScreen from '../components/LoadingScreen';
import {showMessage} from 'react-native-flash-message';
import numeral from 'numeral';

const CompletePayment: FC = (): JSX.Element => {
  const paymentToUse = useAppSelector(paymentSelector);
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();
  const route = useRoute<RouteProp<ParamListBase, 'completePayment'>>();

  const {data, parseData, accountType, Provider} =
    route.params as CompletePaymentParams;
  const [completePayment, setCompletePaymentData] =
    useState<CompletePaymentResponse | null>(null);
  const selectedUser = useAppSelector(userSelector);

  function generateSixteenDigit(): string {
    const min = 100000000000000;
    const max = 999999999999999;

    return String(Math.floor(Math.random() * (max - min + 1)) + min);
  }

  useEffect(() => {
    const sendToCompletePayment = async () => {
      const headers = {
        Accept: 'application/json',
        appsecret: app_secret,
        apptoken: app_token,
        Authorization: `Bearer ${selectedUser.token}`,
      };

      console.log('polaris res', parseData);
      console.log('normal flutterwave res', data);

      const body: CompletePaymemtPayload = {
        transacion_id: paymentToUse.payload.transaction_id,
        account_type: accountType,
        phone: paymentToUse.payload.phone,
        amount: paymentToUse.payload.amount,
        provider: Provider,
        account_id:
          accountType === 'Prepaid'
            ? paymentToUse.payload.meter_no
            : paymentToUse.payload.account_number,
        payRef:
          Provider === 'Polaris'
            ? parseData?.flwRef ?? data?.transaction_id
            : generateSixteenDigit(),
      };

      console.log(body);

      try {
        if (Provider === 'Polaris') {
          if (
            parseData?.status === 'successful' ||
            data?.status === 'successful' ||
            data?.status === 'completed'
          ) {
            const completePaymentdata = await axios.post(
              complete_payment_url,
              body,
              {
                headers: headers,
              },
            );

            setCompletePaymentData(completePaymentdata.data);

            console.log(completePaymentdata.data);
          }
        } else {
          const completePaymentdata = await axios.post(
            complete_payment_url,
            body,
            {
              headers: headers,
            },
          );

          setCompletePaymentData(completePaymentdata.data);

          console.log(completePaymentdata.data);
        }
      } catch (error: any) {
        console.log(error);
        const errorBody = error.response.data;
        showMessage({
          message: `${errorBody.message}`,
          type: 'danger',
        });
      }
    };

    sendToCompletePayment();
  }, []);

  const returnHomeHandler = async () => {
    navigation.navigate('Homepage');
  };

  const repayHandler = () => {
    navigation.navigate('Bottomtab');
  };

  return (
    <CustomStatusBar>
      {completePayment !== null ? (
        <>
          {completePayment?.success === true ? (
            <View style={styles.successView}>
              <Image
                style={styles.image}
                source={require('../assets/images/openmoji_mark.png')}
              />
              <Text style={styles.text_sucess}>Payment Successful!</Text>
              {accountType === 'Prepaid' && (
                <>
                  <Text className="text-gray text-lg text-center">
                    Token Will Be Sent To Your Email
                  </Text>
                  <Text className="text-gray text-lg text-center mb-10">
                    and Mobile Number
                  </Text>
                </>
              )}
              <Pressable
                style={styles.returnButton}
                onPress={returnHomeHandler}>
                <Icons
                  name={'arrowleft'}
                  color={'#034273'}
                  size={hp(2.5)}
                  style={''}
                />
                <Text style={styles.returnText}>Go back to Homepage!</Text>
              </Pressable>
            </View>
          ) : (
            <View style={styles.successView}>
              <Image
                style={styles.image2}
                source={require('../assets/images/error.png')}
              />
              <Text style={styles.text_sucess}>Payment Failed!</Text>

              <Pressable style={styles.returnButton} onPress={repayHandler}>
                <Icons
                  name={'arrowleft'}
                  color={'#034273'}
                  size={hp(2.5)}
                  style={''}
                />
                <Text style={styles.returnText}>Go back to Payment!</Text>
              </Pressable>
            </View>
          )}
        </>
      ) : (
        <LoadingScreen />
      )}
    </CustomStatusBar>
  );
};

export default CompletePayment;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  image: {
    height: windowHeight * 0.2,
    width: windowWidth * 0.25,
  },

  image2: {
    height: windowHeight * 0.2,
    width: windowWidth * 0.4,
  },

  successView: {
    alignItems: 'center',
    display: 'flex',
    flexDirection: 'column',
    height: windowHeight * 0.6,
    marginTop: windowHeight * 0.2,
    justifyContent: 'flex-start',
  },

  text_sucess: {
    color: '#034273',
    fontFamily: 'Roboto',
    fontSize: 28,
    fontWeight: '900',
    marginBottom: windowHeight * 0.02,
  },

  returnButton: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },

  returnText: {
    color: '#034273',
    fontFamily: 'Roboto',
    fontSize: 20,
    fontWeight: '600',
    marginLeft: windowHeight * 0.02,
  },

  retrybutton: {
    marginVertical: windowHeight * 0.02,
    width: windowWidth * 0.5,
    height: windowHeight * 0.065,
    paddingTop: windowHeight * 0.013,
    alignSelf: 'center',
    alignItems: 'center',
    backgroundColor: '#FB6A0F',
    borderRadius: 20,
  },

  retry_text: {
    color: '#fff',
    fontFamily: 'Roboto',
    fontSize: 20,
    fontWeight: '900',
    marginBottom: windowHeight * 0.02,
  },
});
