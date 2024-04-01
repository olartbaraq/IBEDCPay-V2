import {
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  Vibration,
  View,
} from 'react-native';
import React, {FC, useState} from 'react';
import CustomStatusBar from '../components/Statusbar';
import {
  Controller,
  FormProvider,
  SubmitErrorHandler,
  SubmitHandler,
  useForm,
} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {SignInFormSchema, signInFormSchema} from '../utils/signup_form_schema';
import {TextInput} from '../components/CustomTextInput';
import Icons from '../utils/Iconsexport';
import {hp, wp} from '../utils/globalVariables';
import {ParamListBase, useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {VerifyParams} from '../types/typings';
import {app_secret, app_token, forgot_password_url} from '@env';
import axios from 'axios';
import {showMessage} from 'react-native-flash-message';
import EncryptedStorage from 'react-native-encrypted-storage';

const ForgotPassword: FC = (): React.JSX.Element => {
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();
  const [disabled, setDisabled] = useState<boolean>(false);
  const [buttonText, setButtonText] = useState<string>('Continue');

  const fromWhere: string = 'ForgotPassword';

  const methods = useForm<SignInFormSchema>({
    resolver: zodResolver(signInFormSchema),
    defaultValues: {
      email: '',
      password: '',
    },
    mode: 'onBlur',
  });

  const onSubmit: SubmitHandler<SignInFormSchema> = async data => {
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

    setButtonText('Processing...');
    setDisabled(true);

    const body: VerifyParams = {
      email: data.email,
    };

    const headers = {
      Accept: 'application/json',
      appsecret: app_secret,
      apptoken: app_token,
    };

    try {
      const response = await axios.post(forgot_password_url, body, {
        headers: headers,
      });

      const email: string = data.email;

      if (response.status === 200) {
        navigation.navigate('Verification', {email, fromWhere});
        methods.reset();
      }
    } catch (error: any) {
      const errorBody = error.response.data;
      console.log(JSON.stringify(errorBody.payload));
      showMessage({
        message: `${errorBody.payload}`,
        type: 'danger',
      });
    } finally {
      setButtonText('Continue');
      setDisabled(false);
    }
  };

  const onError: SubmitErrorHandler<SignInFormSchema> = errors => {
    // console.log(JSON.stringify(errors));
    // Alert.alert('Warning', getReadableValidationErrorMessage(errors));
  };

  return (
    <CustomStatusBar>
      <View className="space-y-12 items-center w-full">
        {/* Header Component */}
        <View className="w-full p-4 items-center bg-blue">
          <Image
            source={require('../assets/images/white_logo.png')}
            className="w-24 h-10 self-center"
          />
        </View>

        {/* Back function */}
        <View className="w-full px-6 flex flex-col items-center space-y-2">
          <Pressable
            onPress={() => navigation.goBack()}
            className="flex flex-row space-x-2 items-center self-start">
            <Icons
              name={'arrowleft'}
              size={hp(2)}
              color={'#034273'}
              style={''}
            />
            <Text className="text-black font-medium">Forgot Password</Text>
          </Pressable>
        </View>

        <Text className="text-blue text-2xl leading-relaxed font-semibold">
          Enter your email below
        </Text>

        {/* Email and Password and others input field */}
        <View className="flex flex-col p-5 space-y-10 items-center w-full">
          <FormProvider {...methods}>
            <Controller
              control={methods.control}
              name="email"
              render={({
                field: {onChange, onBlur, value},
                fieldState: {error},
              }) => {
                return (
                  <View className="w-full relative">
                    <TextInput
                      label="Email"
                      className={`outline-none flex items-center justify-center bg-slate-200 h-14 rounded-xl px-12 mb-5 text-xl text-black`}
                      onBlur={onBlur}
                      placeholder="emeka@example.com"
                      value={value}
                      onChangeText={onChange}
                      errorMessage={error?.message}
                      autoComplete="email"
                      importantForAutofill="yes"
                    />
                    <Icons
                      name={'mail'}
                      size={hp(3)}
                      color={'#FF8000'}
                      style={{
                        position: 'absolute',
                        top:
                          Platform.OS === 'android' && Platform.Version <= 28
                            ? hp(6)
                            : Platform.OS === 'android' && Platform.Version > 28
                            ? hp(5)
                            : Platform.OS === 'ios' &&
                              Platform.Version <= '13.0'
                            ? hp(6.5)
                            : hp(4),
                        left: wp(2),
                      }}
                    />
                  </View>
                );
              }}
            />

            <TouchableOpacity
              onPress={methods.handleSubmit(onSubmit, onError)}
              className={`${
                disabled ? 'bg-gray' : 'bg-orange'
              } h-14 w-full border-none rounded-3xl justify-center items-center`}
              disabled={disabled}>
              <Text className="text-white text-xl">{buttonText}</Text>
            </TouchableOpacity>
          </FormProvider>
        </View>
      </View>
    </CustomStatusBar>
  );
};

export default ForgotPassword;
