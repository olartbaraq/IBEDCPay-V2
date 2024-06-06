import {
  Image,
  Linking,
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {FC, useState} from 'react';
import {useAppSelector} from '../redux/storehook';
import {paymentSelector} from '../reduxfeatures/paymentSlice';
import CustomStatusBar from '../components/Statusbar';
import HomepageHeader from '../components/HomepageHeader';
import {merchant_public_key, ibedc_online_logo} from '@env';
import {
  ParamListBase,
  useNavigation,
  useRoute,
  RouteProp,
} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {showMessage} from 'react-native-flash-message';
import Icons from '../utils/Iconsexport';
import {hp} from '../utils/globalVariables';
import {
  AccountTypeParams,
  CustomButtonProps,
  FlutterwaveInitError,
} from '../types/typings';
import numeral from 'numeral';
import {PayWithFlutterwave} from 'flutterwave-react-native';
import {CheckBox} from 'react-native-elements';
import FCMBButton from '../components/FCMBButton';

const Payment: FC = (): JSX.Element => {
  const paymentToUse = useAppSelector(paymentSelector);
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();
  const route = useRoute<RouteProp<ParamListBase, 'accountType'>>();
  const {accountType} = route.params as AccountTypeParams;
  const [disabled, setDisabled] = useState<boolean>(false);
  const [isFCMB, setIsFCMB] = useState(false);
  const [isPolaris, setIsPolaris] = useState(false);
  const [isWallet, setIsWallet] = useState(false);

  const formattedAmount = numeral(paymentToUse.payload.amount).format('0,0.00');

  const handleFCMBChange = () => {
    setIsFCMB(true);
    setIsPolaris(false);
    setIsWallet(false);
  };

  const handlePolarisChange = () => {
    setIsFCMB(false);
    setIsPolaris(true);
    setIsWallet(false);
  };

  const handleWalletChange = () => {
    setIsFCMB(false);
    setIsPolaris(false);
    setIsWallet(true);
  };

  const checkProvider = () => {
    if (isFCMB && !isPolaris && !isWallet) {
      return 'FCMB';
    } else if (!isFCMB && isPolaris && !isWallet) {
      return 'Polaris';
    } else if (!isFCMB && !isPolaris && isWallet) {
      return 'Wallet';
    }
  };

  const handleOnAbort = () => {
    showMessage({
      message: 'Payment Cancelled',
      type: 'info',
    });
    navigation.navigate('Bottomtab');
  };

  const handleInitializeError = (initerror: FlutterwaveInitError) => {
    navigation.navigate('InitializeError', {initerror});
  };

  const handleOnRedirect = async (data: any) => {
    const Provider = checkProvider();
    console.log(data);

    if (typeof data.response === 'string') {
      const parseData = JSON.parse(data.response);
      console.log('payment page', parseData);
      navigation.navigate('Polaris Complete Payment', {
        parseData,
        accountType,
        Provider,
      });
    } else {
      navigation.navigate('Polaris Complete Payment', {
        data,
        accountType,
        Provider,
      });
    }
  };

  const handlePayNow = () => {
    const Provider = checkProvider();
    navigation.navigate('Complete Payment', {
      accountType,
      Provider,
    });
  };

  return (
    <CustomStatusBar>
      <HomepageHeader />

      <ScrollView>
        <View className="w-full p-5">
          <Pressable
            onPress={() => navigation.goBack()}
            className="flex flex-row space-x-2 items-center">
            <Icons
              name={'arrowleft'}
              size={hp(2)}
              color={'#034273'}
              style={''}
            />
            <Text className="text-black font-medium">Payment</Text>
          </Pressable>

          <View className="w-full flex flex-col py-4 space-y-2 items-center">
            <View className="w-full flex flex-col space-y-1 items-start">
              <Text className="text-gray">Account Name</Text>
              <Text className="text-blue text-lg">
                {paymentToUse.payload.customer_name}
              </Text>
            </View>
            <View className="w-full flex flex-col space-y-1 items-start">
              <Text className="text-gray">Meter/Account Number</Text>
              <Text className="text-blue text-lg">
                {accountType === 'Prepaid'
                  ? paymentToUse.payload.meter_no
                  : paymentToUse.payload.account_number}
              </Text>
            </View>
            <View className="w-full flex flex-col space-y-1 items-start">
              <Text className="text-gray">Account Type</Text>
              <Text className="text-blue text-lg">
                {paymentToUse.payload.account_type}
              </Text>
            </View>
            <View className="w-full flex flex-col space-y-1 items-start">
              <Text className="text-gray">Transaction ID</Text>
              <Text className="text-blue text-lg">
                {paymentToUse.payload.transaction_id}
              </Text>
            </View>

            <View className="w-full h-[2px] border-gray border "></View>
          </View>

          <View className="w-full flex flex-col py-2 space-y-5 items-center">
            <View className="w-full flex-col space-y-1 items-start">
              <Text className="text-gray">Amount</Text>
              <Text className="text-orange text-3xl">₦{formattedAmount}</Text>
            </View>

            <View className="w-full flex flex-col items-start space-y-2">
              <Text className="text-lg text-blue leading-normal">
                Payment Method
              </Text>

              <View className="w-full flex flex-col items-center border border-blue rounded-xl max-h-max">
                {/* <View className="w-full flex flex-row space-x-2">
                  <CheckBox
                    checked={isFCMB}
                    onPress={handleFCMBChange}
                    checkedColor="#FB6A0F"
                    uncheckedColor="gray"
                    // containerStyle={styles.input}
                  />

                  <View className="flex flex-row items-center space-x-2">
                    <Image
                      source={require('../assets/images/fcmb.png')}
                      className="w-5 h-5 self-center"
                    />
                    <Text className="text-blue ">Pay with FCMB</Text>
                  </View>
                </View> */}

                <View className="w-full flex flex-row space-x-2">
                  <CheckBox
                    checked={isPolaris}
                    onPress={handlePolarisChange}
                    checkedColor="#FB6A0F"
                    uncheckedColor="gray"
                    // containerStyle={styles.input}
                  />

                  <View className="flex flex-row items-center space-x-2">
                    <Image
                      source={require('../assets/images/polaris.png')}
                      className="w-5 h-5 self-center"
                    />
                    <Text className="text-blue ">Pay with Polaris</Text>
                  </View>
                </View>

                {/* <View className="w-full flex flex-row space-x-2">
                  <CheckBox
                    checked={isWallet}
                    onPress={handleWalletChange}
                    checkedColor="#FB6A0F"
                    uncheckedColor="gray"
                    // containerStyle={styles.input}
                  />

                  <View className="flex flex-row items-center space-x-2">
                    <Icons
                      name={'wallet'}
                      size={hp(3)}
                      color={'#034273'}
                      style={''}
                    />
                    <Text className="text-blue ">Pay with Wallet</Text>
                  </View>
                </View> */}

                <Text className="text-blue line-clamp-2 leading-relaxed text-xs">
                  By clicking the button below, you agree to IBEDC’S
                </Text>

                <View className="w-auto flex flex-row items-center">
                  <Pressable
                    //className="-mb-3"
                    onPress={() => {
                      Linking.openURL('https://ibedc.com/terms-of-service');
                    }}>
                    <Text className="text-orange leading-relaxed text-xs">
                      terms and conditions
                    </Text>
                  </Pressable>

                  <Text className="text-blue text-xs"> and </Text>

                  <Pressable
                    //className="-mb-1"
                    onPress={() => {
                      Linking.openURL('https://ibedc.com/privacy');
                    }}>
                    <Text className="text-orange leading-relaxed text-xs">
                      privacy policy
                    </Text>
                  </Pressable>
                </View>
              </View>
            </View>
          </View>

          {/* Custom Render Polaris with Flutterwave Button */}
          <PayWithFlutterwave
            onRedirect={handleOnRedirect}
            onAbort={handleOnAbort}
            onInitializeError={handleInitializeError}
            options={{
              tx_ref: paymentToUse.payload.transaction_id,
              authorization: merchant_public_key,
              customer: {
                email: paymentToUse.payload.email,
                phonenumber: paymentToUse.payload.phone,
                name: paymentToUse.payload.customer_name,
              },
              amount: parseFloat(paymentToUse.payload.amount), //parseFloat(amount),
              currency: 'NGN',
              payment_options: 'card, account, barter, banktransfer, ussd',
              meta: {
                account_type: accountType,
                account_number: paymentToUse.payload.account_number,
                meter_no: paymentToUse.payload.meter_no,
                id: paymentToUse.payload.id,
                Business_hub: paymentToUse.payload.BUID,
                payment_source: paymentToUse.payload.source_type,
              },
              customizations: {
                title: 'Payment for Electricity',
                description: "Energy isn't free, Pay for it",
                logo: ibedc_online_logo,
              },
              subaccounts: [
                {
                  id: paymentToUse.payload.sub_account,
                },
              ],
            }}
            customButton={(props: CustomButtonProps) => (
              <TouchableOpacity
                className={`${disabled ? 'bg-gray' : 'bg-orange'} ${
                  isPolaris ? 'block' : 'hidden'
                } h-14 w-full border-none rounded-3xl justify-center items-center my-6`}
                onPress={props.onPress}
                //isBusy={props.isInitializing}
              >
                {accountType === 'Postpaid' ? (
                  <Text className="text-white text-lg">Pay Bill</Text>
                ) : (
                  <Text className="text-white text-lg">Buy Energy</Text>
                )}
              </TouchableOpacity>
            )}
          />

          {/* Wallet Button */}
          <TouchableOpacity
            className={`${disabled ? 'bg-gray' : 'bg-orange'} ${
              isWallet ? 'block' : 'hidden'
            } h-14 w-full border-none rounded-3xl justify-center items-center my-6`}
            onPress={handlePayNow}>
            {accountType === 'Postpaid' ? (
              <Text className="text-white text-lg">Pay Bill</Text>
            ) : (
              <Text className="text-white text-lg">Buy Energy</Text>
            )}
          </TouchableOpacity>

          {/* FCMB Button */}
          <FCMBButton isFCMB={isFCMB} accountType={accountType} />
        </View>
      </ScrollView>
    </CustomStatusBar>
  );
};

export default Payment;
