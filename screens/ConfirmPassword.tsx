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
import {
  ParamListBase,
  RouteProp,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {ForgotPasswordParams} from '../types/typings';
import CustomStatusBar from '../components/Statusbar';
import {
  Controller,
  FormProvider,
  SubmitErrorHandler,
  SubmitHandler,
  useForm,
} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {
  ConfirmPassswordSchema,
  confirmPassswordSchema,
} from '../utils/signup_form_schema';
import {TextInput} from '../components/CustomTextInput';
import Icons from '../utils/Iconsexport';
import {hp, wp} from '../utils/globalVariables';
import {app_secret, app_token, change_password_url} from '@env';
import axios from 'axios';
import {showMessage} from 'react-native-flash-message';
import EncryptedStorage from 'react-native-encrypted-storage';

const ConfirmPassword: FC = (): React.JSX.Element => {
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();
  const route = useRoute<RouteProp<ParamListBase, 'Password Confirmation'>>();
  const {email, pin} = route.params as ForgotPasswordParams;
  const [eyeopen, setEyeOpen] = useState<boolean>(true);
  const [confirmeyeopen, setConfirmEyeOpen] = useState<boolean>(true);
  const [disabled, setDisabled] = useState<boolean>(false);
  const [buttonText, setButtonText] = useState<string>('Change Password');

  const togglePasswordVisibility = () => {
    setEyeOpen(prevValue => !prevValue);
  };

  const toggleConfirmPasswordVisibility = () => {
    setConfirmEyeOpen(prevValue => !prevValue);
  };

  const methods = useForm<ConfirmPassswordSchema>({
    resolver: zodResolver(confirmPassswordSchema),
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
    mode: 'onBlur',
  });

  const onSubmit: SubmitHandler<ConfirmPassswordSchema> = async data => {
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

    const body: ForgotPasswordParams = {
      email: email,
      pin: pin,
      password: data.password,
      confirm_password: data.confirmPassword,
    };

    console.log(body);

    const headers = {
      Accept: 'application/json',
      appsecret: app_secret,
      apptoken: app_token,
    };

    try {
      const response = await axios.post(change_password_url, body, {
        headers: headers,
      });

      console.log(response.data);

      if (response.status === 200) {
        showMessage({
          message: `${response.data.payload.message}`,
          type: 'success',
        });
        navigation.navigate('Sign In');
        methods.reset();
      }
    } catch (error: any) {
      const errorBody = error.response.data;
      //console.log(JSON.stringify(errorBody));
      console.log(errorBody);
      showMessage({
        message: `${errorBody.message}`,
        type: 'danger',
      });
    } finally {
      setButtonText('Change Password');
      setDisabled(false);
    }
  };

  const onError: SubmitErrorHandler<ConfirmPassswordSchema> = errors => {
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

        {/* Back function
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
        </View> */}

        <Text className="text-blue text-2xl leading-relaxed font-semibold">
          Create New Password
        </Text>

        {/* Email and Password and others input field */}
        <View className="flex flex-col p-5 space-y-10 items-center w-full">
          <FormProvider {...methods}>
            <Controller
              control={methods.control}
              name="password"
              render={({
                field: {onChange, onBlur, value},
                fieldState: {error},
              }) => {
                return (
                  <View className="w-full relative">
                    <TextInput
                      label="Password"
                      className="outline-none flex items-center justify-center bg-slate-200 h-14 rounded-xl px-12 mb-5 text-xl text-black"
                      onBlur={onBlur}
                      placeholder="***************"
                      secureTextEntry={eyeopen}
                      value={value}
                      onChangeText={onChange}
                      importantForAutofill="yes"
                      errorMessage={error?.message}
                    />
                    <Icons
                      name={'password'}
                      size={hp(3)}
                      color={'#FF8000'}
                      style={{
                        position: 'absolute',
                        top: Platform.OS === 'android' ? hp(4.3) : hp(4),
                        left: wp(2),
                      }}
                    />
                    <Pressable
                      onPress={togglePasswordVisibility}
                      style={{
                        position: 'absolute',
                        top: Platform.OS === 'android' ? hp(4.5) : hp(4),
                        left: wp(80),
                      }}>
                      <Icons
                        name={eyeopen ? 'eye-off' : 'eye'}
                        size={hp(3)}
                        color={'#FF8000'}
                        style={''}
                      />
                    </Pressable>
                  </View>
                );
              }}
            />

            <Controller
              control={methods.control}
              name="confirmPassword"
              render={({
                field: {onChange, onBlur, value},
                fieldState: {error},
              }) => {
                return (
                  <View className="w-full relative">
                    <TextInput
                      label="Confirm Password"
                      className="outline-none flex items-center justify-center bg-slate-200 h-14 rounded-xl px-12 mb-5 text-xl text-black"
                      onBlur={onBlur}
                      placeholder="***************"
                      secureTextEntry={confirmeyeopen}
                      value={value}
                      onChangeText={onChange}
                      importantForAutofill="yes"
                      errorMessage={error?.message}
                    />
                    <Icons
                      name={'password'}
                      size={hp(3)}
                      color={'#FF8000'}
                      style={{
                        position: 'absolute',
                        top: Platform.OS === 'android' ? hp(4.3) : hp(4),
                        left: wp(2),
                      }}
                    />
                    <Pressable
                      onPress={toggleConfirmPasswordVisibility}
                      style={{
                        position: 'absolute',
                        top: Platform.OS === 'android' ? hp(4.5) : hp(4),
                        left: wp(80),
                      }}>
                      <Icons
                        name={confirmeyeopen ? 'eye-off' : 'eye'}
                        size={hp(3)}
                        color={'#FF8000'}
                        style={''}
                      />
                    </Pressable>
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

export default ConfirmPassword;

const styles = StyleSheet.create({});
