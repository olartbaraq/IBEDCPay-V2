import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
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
import {verify_url, app_secret, app_token} from '@env';
import axios from 'axios';
import {Toast} from 'toastify-react-native';

const Verification: FC = (): React.JSX.Element => {
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();
  const route = useRoute<RouteProp<ParamListBase, 'Verification'>>();
  const {email} = route.params as VerificationParams;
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

  const validateHandler = async () => {
    setVerifyText('Verifying...');
    setDisabled(true);

    const body: VerifyParams = {
      email: email,
      pin: OTP,
    };

    const headers = {
      Accept: 'application/json',
      appsecret: app_secret,
      apptoken: app_token,
    };

    try {
      const verifyResponse = await axios.post(verify_url, body, {
        headers: headers,
      });
      if (verifyResponse.status === 200) {
        Toast.success('Verification Successful');
        navigation.navigate('Sign In');
      }
    } catch (error: any) {
      const errorBody = error.response.data;

      Toast.error(`${errorBody.message}`, 'top');
    } finally {
      setVerifyText('Verify');
      setDisabled(false);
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
      </View>
    </CustomStatusBar>
  );
};

export default Verification;

const styles = StyleSheet.create({
  container: {
    marginVertical: hp(5),
  },
});
