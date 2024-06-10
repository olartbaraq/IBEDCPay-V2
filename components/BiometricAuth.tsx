import {Pressable, Text, Vibration, View} from 'react-native';
import React, {useState} from 'react';
import ReactNativeBiometrics from 'react-native-biometrics';
import {showMessage} from 'react-native-flash-message';
import EncryptedStorage from 'react-native-encrypted-storage';
import {ParamListBase, useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {useAppDispatch} from '../redux/storehook';
import {SignInParams, User, UserResponse} from '../types/typings';
import {app_secret, app_token, auth_url} from '@env';
import axios from 'axios';
import {updateUser} from '../reduxfeatures/userSlice';
import Icons from '../utils/Iconsexport';
import {hp} from '../utils/globalVariables';

const BiometricAuth = () => {
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();
  const dispatch = useAppDispatch();

  const [biometricAvailable, setBiometricAvailable] = useState<boolean>(false);
  const [disabled, setDisabled] = useState<boolean>(false);
  const [buttonText, setButtonText] = useState<string>('Sign In');

  const rnBiometrics = new ReactNativeBiometrics();

  const fromWhere: string = 'SignUp';

  // Check if biometric authentication is available
  rnBiometrics
    .isSensorAvailable()
    .then(result => {
      EncryptedStorage.setItem('hasBio', JSON.stringify(result.available));
      if (result.available) {
        //console.log('biometric boolean', result.available);
        setBiometricAvailable(result.available);
      } else {
        //console.log('biometric error', result.error);
      }
    })
    .catch(error => {
      console.log(error);
    });

  const handleBiometricAuth = async () => {
    try {
      const biometricAuth = await rnBiometrics.simplePrompt({
        promptMessage: 'Authenticate with your biometrics',
      });
      if (biometricAuth.success) {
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

        setButtonText('Signing In...');
        setDisabled(true);

        const savedEmail = await EncryptedStorage.getItem('savedEmail');
        const savedPassword = await EncryptedStorage.getItem('savedPassword');

        const body: SignInParams = {
          email: savedEmail,
          password: savedPassword,
        };

        const headers = {
          Accept: 'application/json',
          appsecret: app_secret,
          apptoken: app_token,
        };

        const email: string | null = savedEmail;

        try {
          const response = await axios.post(auth_url, body, {
            headers: headers,
          });

          if (response.status === 200) {
            const data: UserResponse = response.data;
            const user: User = data.payload;
            dispatch(updateUser(user));
            showMessage({
              message: 'Login Successful',
              type: 'success',
            });
            navigation.navigate('Bottomtab');
          }
        } catch (error: any) {
          const errorBody = error.response?.data;
          console.log(errorBody);
          showMessage({
            message: `${errorBody.message}`,
            type: 'danger',
          });
          if (errorBody.payload === 'Enter Pin To Activate') {
            navigation.navigate('Verification', {email, fromWhere});
          }
        } finally {
          setButtonText('Sign In');
          setDisabled(false);
        }
      } else {
        showMessage({
          message: `Biometric authentication failed.`,
          type: 'danger',
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View className="w-auto mx-5">
      {biometricAvailable ? (
        <Pressable onPress={handleBiometricAuth}>
          <Icons
            name={'fingerprint'}
            size={hp(5)}
            color={'#034273'}
            style={''}
          />
        </Pressable>
      ) : (
        <></>
      )}
    </View>
  );
};

export default BiometricAuth;
