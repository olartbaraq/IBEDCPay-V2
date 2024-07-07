import React, {FC, useEffect, useMemo, useState} from 'react';
import {
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  Pressable,
  Platform,
  Vibration,
} from 'react-native';
import {
  Controller,
  FormProvider,
  SubmitErrorHandler,
  SubmitHandler,
  useForm,
} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {SignInFormSchema, signInFormSchema} from '../utils/signup_form_schema';
import Icons from '../utils/Iconsexport';
import CustomStatusBar from '../components/Statusbar';
import {TextInput} from '../components/CustomTextInput';
import {hp, wp} from '../utils/globalVariables';
import {app_secret, app_token, auth_url} from '@env';
import axios from 'axios';
import {SignInParams, User, UserResponse} from '../types/typings';
import {useAppDispatch} from '../redux/storehook';
import {updateUser} from '../reduxfeatures/userSlice';
import {ParamListBase, useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {showMessage} from 'react-native-flash-message';
import EncryptedStorage from 'react-native-encrypted-storage';
import BiometricAuth from '../components/BiometricAuth';

const SignIn: FC = (): React.JSX.Element => {
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();
  const dispatch = useAppDispatch();

  const [bio, setBio] = useState<string | null>('');
  const [usebio, setUseBio] = useState<string | null>('');
  const [eyeopen, setEyeOpen] = useState<boolean>(true);
  const [disabled, setDisabled] = useState<boolean>(false);
  const [buttonText, setButtonText] = useState<string>('Sign In');

  useMemo(() => {
    const fetchBio = async () => {
      try {
        const [hasBio, useBio] = await Promise.all([
          EncryptedStorage.getItem('hasBio'),
          EncryptedStorage.getItem('useBio'),
        ]);
        setBio(hasBio);
        setUseBio(useBio);
      } catch (error) {
        console.log(error);
      }
    };
    fetchBio();
  }, [bio, usebio]);

  //console.log('use bio in sign page is ', usebio);

  const togglePasswordVisibility = () => {
    setEyeOpen(prevValue => !prevValue);
  };

  const GotoSignUp = () => {
    navigation.navigate('SignUp');
  };

  const GotoForgotPassword = () => {
    navigation.navigate('ForgotPassword');
  };

  const fromWhere: string = 'SignUp';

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

    setButtonText('Signing In...');
    setDisabled(true);

    const body: SignInParams = {
      email: data.email,
      password: data.password,
    };

    const headers = {
      Accept: 'application/json',
      appsecret: app_secret,
      apptoken: app_token,
    };

    console.log(body);

    const email: string = data.email;
    const password: string = data.password;

    try {
      const response = await axios.post(auth_url, body, {
        headers: headers,
      });

      if (response.status === 200) {
        const data: UserResponse = response.data;
        const user: User = data.payload;
        dispatch(updateUser(user));
        dispatch(updateUser({accountType: ''}));
        showMessage({
          message: 'Login Successful',
          type: 'success',
        });
        EncryptedStorage.setItem('savedEmail', email);
        EncryptedStorage.setItem('savedPassword', password);
        navigation.navigate('Bottomtab');
        methods.reset();
      }
    } catch (error: any) {
      const errorBody = error.response?.data;
      console.log(errorBody);
      showMessage({
        message: `${errorBody.payload}`,
        type: 'danger',
      });
      if (errorBody.payload === 'Enter Pin To Activate') {
        navigation.navigate('Verification', {email, fromWhere});
      }
    } finally {
      setButtonText('Sign In');
      setDisabled(false);
    }
  };

  const onError: SubmitErrorHandler<SignInFormSchema> = errors => {
    // console.log(JSON.stringify(errors));
    // Alert.alert('Warning', getReadableValidationErrorMessage(errors));
  };

  return (
    <CustomStatusBar>
      <ScrollView contentContainerStyle={{alignItems: 'center'}}>
        <View className="space-y-6 items-center w-full">
          {/* Header Component */}
          <View className="w-full p-4 items-center bg-blue">
            <Image
              source={require('../assets/images/white_logo.png')}
              className="w-24 h-10 self-center"
            />
          </View>

          <View className="w-full justify-center items-center">
            <View className="w-full p-4 items-center flex flex-col space-y-6">
              <View className="w-full items-center flex flex-col space-y-1">
                <Text
                  style={{fontFamily: 'Roboto-Bold'}}
                  className="text-2xl text-blue font-bold">
                  Welcome
                </Text>
                <Text
                  style={{fontFamily: 'Roboto-Regular'}}
                  className="text-lg text-blue font-normal">
                  Enter your details to sign in
                </Text>
              </View>
            </View>
          </View>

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
                    <View className="w-full relative mb-3">
                      <TextInput
                        label="Email"
                        className={`outline-none flex items-center justify-center bg-slate-200 h-14 rounded-xl ${
                          Platform.OS === 'ios' && Platform.Version <= '13.0'
                            ? 'px-10 text-lg'
                            : 'px-12 text-xl'
                        } mb-2 text-black`}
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
                            Platform.OS === 'android' && Platform.Version <= 29
                              ? hp(6)
                              : Platform.OS === 'android' &&
                                Platform.Version > 29
                              ? hp(5)
                              : Platform.OS === 'ios' &&
                                Platform.Version <= '13.0'
                              ? hp(6.5)
                              : hp(4.5),
                          left: wp(2),
                        }}
                      />
                    </View>
                  );
                }}
              />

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
                          top:
                            Platform.OS === 'android' && Platform.Version <= 29
                              ? hp(5.5)
                              : Platform.OS === 'android' &&
                                Platform.Version > 29
                              ? hp(4.5)
                              : Platform.OS === 'ios' &&
                                Platform.Version <= '13.0'
                              ? hp(6)
                              : hp(4),
                          left: wp(2),
                        }}
                      />
                      <Pressable
                        onPress={togglePasswordVisibility}
                        style={{
                          position: 'absolute',
                          top:
                            Platform.OS === 'android' && Platform.Version <= 29
                              ? hp(5.5)
                              : Platform.OS === 'android' &&
                                Platform.Version > 29
                              ? hp(4.5)
                              : Platform.OS === 'ios' &&
                                Platform.Version <= '13.0'
                              ? hp(6)
                              : hp(4),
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
              <View className="flex flex-row space-x-4 items-center w-full">
                <TouchableOpacity
                  onPress={methods.handleSubmit(onSubmit, onError)}
                  className={`${disabled ? 'bg-gray' : 'bg-orange'} h-14 ${
                    bio === 'true' && usebio === 'true' ? 'w-60' : 'w-full'
                  } border-none rounded-3xl justify-center items-center`}
                  disabled={disabled}>
                  <Text className="text-white text-xl">{buttonText}</Text>
                </TouchableOpacity>

                <BiometricAuth />
              </View>
            </FormProvider>
          </View>
        </View>

        {/* forgot password link */}
        <Pressable
          onPress={GotoForgotPassword}
          className="w-auto items-center justify-center self-start -mt-2 pl-6 mb-5">
          <Text className="text-xl font-semibold text-blue">
            Forgot password?
          </Text>
        </Pressable>

        {/* Already have an account  */}
        <View className="flex flex-row items-center space-x-2">
          <Text className="text-lg text-gray font-normal">
            Don't have an account?
          </Text>
          <Pressable onPress={GotoSignUp}>
            <Text className="text-orange text-medium text-xl">Sign Up</Text>
          </Pressable>
        </View>

        <View className="flex flex-col space-y-3 mb-10">
          <Text className="text-blue text-xl text-center">or</Text>
          <Pressable
            className="border border-orange p-3 rounded-xl"
            onPress={() => navigation.navigate('Alternate Login')}>
            <Text className="text-blue text-xl text-center ">
              Continue with meter number
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </CustomStatusBar>
  );
};

export default SignIn;
