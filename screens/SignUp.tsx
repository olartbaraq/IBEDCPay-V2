import {
  Text,
  View,
  ScrollView,
  Platform,
  Pressable,
  TouchableOpacity,
  Image,
  Vibration,
} from 'react-native';
import React, {FC} from 'react';
import {ParamListBase, useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {zodResolver} from '@hookform/resolvers/zod';
import {
  Controller,
  FormProvider,
  SubmitErrorHandler,
  SubmitHandler,
  useForm,
} from 'react-hook-form';
import {showMessage} from 'react-native-flash-message';
import {signup_url, app_secret, app_token} from '@env';
import {TextInput} from '../components/CustomTextInput';
import {SignUpFormSchema, signUpFormSchema} from '../utils/signup_form_schema';
import Icons from '../utils/Iconsexport';
import {hp, wp} from '../utils/globalVariables';
import CustomStatusBar from '../components/Statusbar';
import {SignUpParams} from '../types/typings';
import axios from 'axios';
import EncryptedStorage from 'react-native-encrypted-storage';

const SignUp: FC = (): React.JSX.Element => {
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();

  const [eyeopen, setEyeOpen] = React.useState<boolean>(true);
  const [signUpText, setSignUpText] = React.useState<string>('Sign Up');
  const [disabled, setDisabled] = React.useState<boolean>(false);

  const togglePasswordVisibility = () => {
    setEyeOpen(prevValue => !prevValue);
  };

  const GotoSignIn = () => {
    navigation.navigate('Sign In');
  };

  const fromWhere: string = 'SignUp';

  const methods = useForm<SignUpFormSchema>({
    resolver: zodResolver(signUpFormSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      password: '',
    },
    mode: 'onBlur',
  });

  const onSubmit: SubmitHandler<SignUpFormSchema> = async data => {
    const connected = await EncryptedStorage.getItem('connected');

    console.log(connected);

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

    setSignUpText('Creating Account...');
    setDisabled(true);

    const body: SignUpParams = {
      name: data.name,
      email: data.email,
      phone: data.phone,
      password: data.password,
    };

    const headers = {
      Accept: 'application/json',
      appsecret: app_secret,
      apptoken: app_token,
    };

    //console.log(body);

    try {
      const registerResponse = await axios.post(signup_url, body, {
        headers: headers,
      });

      const email: string = registerResponse.data.payload.payload.email;

      if (registerResponse.status === 200) {
        showMessage({
          message: 'Registration Successful',
          type: 'success',
        });
        navigation.navigate('Verification', {email, fromWhere});
        methods.reset();
      }
    } catch (error: any) {
      const errorBody = error.response.data;

      //console.log(JSON.stringify(errorBody));
      if (errorBody.payload !== undefined) {
        showMessage({
          message: `${
            errorBody.payload.email ||
            errorBody.payload.phone ||
            errorBody.payload.password
          }`,
          type: 'danger',
        });
      } else {
        return;
      }
    } finally {
      setSignUpText('Sign Up');
      setDisabled(false);
    }
  };

  const onError: SubmitErrorHandler<SignUpFormSchema> = errors => {
    //console.log(JSON.stringify(errors));
    //Alert.alert('Warning', getReadableValidationErrorMessage(errors));
  };

  return (
    <CustomStatusBar>
      <ScrollView className="" contentContainerStyle={{alignItems: 'center'}}>
        <View className="space-y-12 items-center w-full">
          {/* Header Component */}
          <View className="w-full p-4 items-center bg-blue">
            <Image
              source={require('../assets/images/white_logo.png')}
              className="w-24 h-10 self-center"
            />
          </View>
          {/* Create account test */}
          <Text className="text-3xl px-5 self-start text-black font-bold">
            Create your Account
          </Text>

          {/* Email and Password and others input field */}
          <View className="flex flex-col space-y-10 items-center w-full px-5">
            <FormProvider {...methods}>
              <Controller
                control={methods.control}
                name="name"
                render={({
                  field: {onChange, onBlur, value},
                  fieldState: {error},
                }) => {
                  return (
                    <View className="w-full relative mb-3">
                      <TextInput
                        label="Name"
                        className="outline-none flex items-center justify-center bg-slate-200 h-14 rounded-xl px-12 mb-2 text-xl text-black"
                        onBlur={onBlur}
                        placeholder="Abolade Nnamdi"
                        value={value}
                        onChangeText={onChange}
                        errorMessage={error?.message}
                      />
                      <Icons
                        name={'edit-name'}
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
                              : hp(4),
                          left: wp(2),
                        }}
                      />
                    </View>
                  );
                }}
              />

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
                        className="outline-none flex items-center justify-center bg-slate-200 h-14 rounded-xl px-12 mb-2 text-xl text-black"
                        onBlur={onBlur}
                        placeholder="emeka@example.com"
                        value={value}
                        onChangeText={onChange}
                        errorMessage={error?.message}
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
                              : hp(4),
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
                    <View className="w-full relative mb-3">
                      <TextInput
                        label="Password"
                        className="outline-none flex items-center justify-center bg-slate-200 h-14 rounded-xl px-12 mb-2 text-xl text-black"
                        onBlur={onBlur}
                        placeholder="***************"
                        secureTextEntry={eyeopen}
                        value={value}
                        onChangeText={onChange}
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
                              : hp(3.7),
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
                              : hp(3.7),
                          left: wp(80),
                        }}>
                        <Icons
                          name={eyeopen ? 'eye-off' : 'eye'}
                          size={hp(3)}
                          color={'#FF8000'}
                          style={''}
                        />
                      </Pressable>

                      <View className="flex flex-col space-y-2 items-start px-2">
                        <Text className="text-black">
                          Password must be minimum of 8 characters
                        </Text>
                        <Text className="text-black">
                          Password must be contain at least a number
                        </Text>
                        <Text className="text-black">
                          Password must be contain at least a symbol
                        </Text>
                        <Text className="text-black">
                          Password must be contain an upper case letter
                        </Text>
                        <Text className="text-black">
                          Password must be contain a lower case letter
                        </Text>
                      </View>
                    </View>
                  );
                }}
              />

              <Controller
                control={methods.control}
                name="phone"
                render={({
                  field: {onChange, onBlur, value},
                  fieldState: {error},
                }) => {
                  return (
                    <View className=" mt-4 w-full relative mb-3">
                      <TextInput
                        label="Phone Number"
                        className="outline-none flex items-center justify-center bg-slate-200 h-14 rounded-xl px-12 mb-2 text-xl text-black"
                        onBlur={onBlur}
                        placeholder="08012345678"
                        keyboardType="decimal-pad"
                        value={value}
                        onChangeText={val => onChange(val.toString())}
                        errorMessage={error?.message}
                      />
                      <Icons
                        name={'phone'}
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
                <Text className="text-white text-xl">{signUpText}</Text>
              </TouchableOpacity>
            </FormProvider>
          </View>

          {/* Already have an account  */}
          <View className="flex mb-28 flex-row items-center space-x-2">
            <Text className="text-lg text-gray font-normal">
              Already have an account?
            </Text>
            <Pressable onPress={GotoSignIn}>
              <Text className="text-orange text-medium text-xl">Sign In</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </CustomStatusBar>
  );
};

export default SignUp;
