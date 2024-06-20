import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  Vibration,
  View,
} from 'react-native';
import React, {FC, useState} from 'react';
import {
  useNavigation,
  useRoute,
  ParamListBase,
  RouteProp,
} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {VerificationParams, VerifyParams} from '../types/typings';
import {OtpInput} from 'react-native-otp-entry';
import CustomStatusBar from '../components/Statusbar';
import {hp, wp} from '../utils/globalVariables';
import {
  verify_url,
  verify_password_url,
  app_secret,
  app_token,
  retry_pin_url,
} from '@env';
import axios from 'axios';
import {showMessage, hideMessage} from 'react-native-flash-message';
import EncryptedStorage from 'react-native-encrypted-storage';

const Verification: FC = (): React.JSX.Element => {
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();
  const route = useRoute<RouteProp<ParamListBase, 'Verification'>>();
  const {email, fromWhere} = route.params as VerificationParams;
  const [OTP, setOTP] = useState<string>('');
  const [verifyText, setVerifyText] = useState<string>('Verify');
  const [disabled, setDisabled] = useState<boolean>(false);

  // Function to mask email
  const maskEmail = (email: string): string => {
    const [username, domain] = email.split('@');
    const maskedUsername = username
      .slice(0, Math.max(username.length - 5, 0))
      .padEnd(username.length, '*');
    return `${maskedUsername}@${domain}`;
  };

  // Mask the email
  const maskedEmail = maskEmail(email);

  const headers = {
    Accept: 'application/json',
    appsecret: app_secret,
    apptoken: app_token,
  };

  const validateHandler = async () => {
    const connected = await EncryptedStorage.getItem('connected');

    if (connected != 'true') {
      Vibration.vibrate();
      showMessage({
        message: 'You are offline. Some features may not be available.',
        type: 'danger',
        animated: true,
        animationDuration: 1000,
      });
      return;
    }

    setVerifyText('Verifying...');
    setDisabled(true);

    const body: VerifyParams = {
      email: email,
      pin: OTP,
    };

    const gotoWhichUrl = (value: string): string => {
      if (value === 'ForgotPassword') {
        return verify_password_url;
      } else {
        return verify_url;
      }
    };

    try {
      //console.log(gotoWhichUrl(fromWhere));

      const verifyResponse = await axios.post(gotoWhichUrl(fromWhere), body, {
        headers: headers,
      });

      // console.log('verifyRes', verifyResponse.data);
      // const pin: string = verifyResponse.data?.payload?.payload?.pin;
      const pin: string = OTP;
      console.log('pin', pin);

      if (verifyResponse.status === 200) {
        showMessage({
          message: 'Verification Successful',
          type: 'success',
        });
        if (fromWhere === 'SignUp') {
          navigation.navigate('AddMeter', {email});
        } else {
          navigation.navigate('Confirm Password', {email, pin});
        }
      }
    } catch (error: any) {
      const errorBody = error.response.data;

      showMessage({
        message: `${errorBody.payload}`,
        type: 'danger',
      });
    } finally {
      setVerifyText('Verify');
      setDisabled(false);
    }
  };

  const retryPinHamdler = async () => {
    const body = {
      email: email,
    };
    try {
      const retryResponse = await axios.post(retry_pin_url, body, {
        headers: headers,
      });
      if (retryResponse.status === 200) {
        showMessage({
          message: 'Code Sent Successfully',
          type: 'info',
        });
      }
    } catch (error: any) {
      const errorBody = error.response.data;

      showMessage({
        message: `${errorBody.payload}`,
        type: 'danger',
      });
    }
  };

  return (
    <CustomStatusBar>
      <View className="space-y-12 items-center w-full">
        {/* Header Component */}
        <View className="w-full p-4 items-center bg-blue mb-20">
          <Image
            source={require('../assets/images/white_logo.png')}
            className="w-24 h-10 self-center"
          />
        </View>
        {/* Input Code View */}
        <View className="px-4 w-full">
          <Text className="text-blue text-2xl self-center font-medium leading-relaxed">
            Code has been sent to {maskedEmail}
          </Text>
          <OtpInput
            numberOfDigits={6}
            focusColor="orange"
            focusStickBlinkingDuration={1000}
            onTextChange={text => setOTP(text)}
            onFilled={text => setOTP(text)}
            theme={{
              containerStyle: styles.container,
              pinCodeTextStyle: styles.pinCodeText,
            }}
          />

          <Pressable
            onPress={validateHandler}
            className={`${
              disabled ? 'bg-gray' : 'bg-orange'
            } h-14 w-full border-none rounded-3xl justify-center items-center`}
            disabled={disabled}>
            <Text className="text-white text-xl">{verifyText}</Text>
          </Pressable>
        </View>

        <View className="flex mb-28 flex-row items-center space-x-2">
          <Text className="text-lg text-gray font-normal">
            Didn't get the email?
          </Text>
          <Pressable onPress={retryPinHamdler}>
            <Text className="text-orange text-medium text-xl">Try Again</Text>
          </Pressable>
        </View>
      </View>
    </CustomStatusBar>
  );
};

export default Verification;

const styles = StyleSheet.create({
  container: {
    marginVertical: hp(5),
  },
  pinCodeText: {
    color: '#28231D',
  },
});
