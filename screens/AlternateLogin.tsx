import {
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  Vibration,
  View,
} from 'react-native';
import React, {FC, useEffect, useState} from 'react';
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
  AlternateLoginFormSchema,
  alternateLoginFormSchema,
} from '../utils/signup_form_schema';
import {TextInput} from '../components/CustomTextInput';
import {hp, wp} from '../utils/globalVariables';
import RNPickerSelect from 'react-native-picker-select';
import {app_secret, app_token, auth_url_second} from '@env';
import axios from 'axios';
import {ParamListBase, useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import Icons from '../utils/Iconsexport';
import {updateUser} from '../reduxfeatures/userSlice';
import {showMessage} from 'react-native-flash-message';
import {AltLoginParams, User, UserResponse} from '../types/typings';
import EncryptedStorage from 'react-native-encrypted-storage';
import {useAppDispatch} from '../redux/storehook';

const AlternateLogin: FC = (): JSX.Element => {
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();
  const dispatch = useAppDispatch();

  const [disabled, setDisabled] = useState<boolean>(false);
  const [buttonText, setButtonText] = useState<string>('Sign In');

  const methods = useForm<AlternateLoginFormSchema>({
    resolver: zodResolver(alternateLoginFormSchema),
    defaultValues: {
      accountType: 'Prepaid',
      account_no: '',
    },
    mode: 'onBlur',
  });

  const {setValue, watch} = methods;

  const accountType = watch('accountType', 'Prepaid');
  const accountNumber = watch('account_no', '');

  const onSubmit: SubmitHandler<AlternateLoginFormSchema> = async data => {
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

    const body: AltLoginParams = {
      account_type: data.accountType,
      meter_no: data.account_no,
    };

    const headers = {
      Accept: 'application/json',
      appsecret: app_secret,
      apptoken: app_token,
    };

    try {
      const response = await axios.post(auth_url_second, body, {
        headers: headers,
      });

      if (response.status === 200) {
        const data: UserResponse = response.data;
        const user: User = data.payload;
        dispatch(updateUser(user));
        dispatch(updateUser({accountType: accountType}));
        showMessage({
          message: 'Login Successful',
          type: 'success',
        });
        navigation.navigate('Bottomtab');
        methods.reset();
      }
    } catch (error: any) {
      const errorBody = error.response?.data;
      console.log(errorBody);
      showMessage({
        message: `${errorBody.payload}`,
        type: 'danger',
        duration: 3000,
        onHide() {
          navigation.navigate('SignUp');
        },
      });
    } finally {
      setButtonText('Sign In');
      setDisabled(false);
    }
  };

  const onError: SubmitErrorHandler<AlternateLoginFormSchema> = errors => {
    // console.log(JSON.stringify(errors));
    // Alert.alert('Warning', getReadableValidationErrorMessage(errors));
  };

  useEffect(() => {
    if (accountType === 'Postpaid') {
      const formattedAccountNumber = accountNumber.replace(/[^a-zA-Z0-9]/g, '');
      if (formattedAccountNumber.length >= 2) {
        setValue(
          'account_no',
          formattedAccountNumber.replace(
            /(\d{2})(\d{2})(\d{2})(\d{4})(\d{2})/,
            '$1/$2/$3/$4-$5',
          ),
        );
      } else {
        setValue('account_no', formattedAccountNumber);
      }
    } else if (accountType === 'Prepaid') {
      // leave as is
    } else {
      setValue('account_no', '');
    }
  }, [accountType, accountNumber, setValue]);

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

          {/* Back function */}
          <View className="w-full px-6 py-6 flex flex-col items-center space-y-2">
            <Pressable
              onPress={() => navigation.goBack()}
              className="flex flex-row space-x-2 items-center self-start">
              <Icons
                name={'arrowleft'}
                size={hp(2)}
                color={'#034273'}
                style={''}
              />
              <Text className="text-black font-medium">Back</Text>
            </Pressable>
          </View>

          <View className="flex flex-col space-y-6 items-center">
            <Text
              testID="welcome"
              className="text-blue text-xl leading-relaxed font-semibold">
              Welcome
            </Text>
            <Text className="text-blue text-lg leading-relaxed font-light">
              Enter your details to sign in
            </Text>
          </View>

          <FormProvider {...methods}>
            <View className="flex flex-col p-5 mt-8 space-y-6 items-center w-full">
              <Controller
                control={methods.control}
                name="accountType"
                render={({
                  field: {onChange, onBlur, value},
                  fieldState: {error},
                }) => {
                  return (
                    <View className={`flex flex-col space-y-2 w-full mb-6`}>
                      <Text className="text-black font-normal leading-relaxed">
                        {' '}
                        Account Type
                      </Text>
                      <View
                        className={`outline-none flex items-center justify-center bg-slate-200 ${
                          Platform.OS === 'ios' && Platform.Version <= '13.0'
                            ? 'h-12 px-10'
                            : 'h-14 px-12'
                        } w-full rounded-xl ${
                          Platform.OS === 'android' ? 'px-6 ' : 'px-12'
                        } mb-5 text-xl`}>
                        <RNPickerSelect
                          onValueChange={value => onChange(value)}
                          items={[
                            {label: 'Postpaid', value: 'Postpaid'},
                            {label: 'Prepaid', value: 'Prepaid'},
                          ]}
                          Icon={() =>
                            Platform.OS === 'ios' ? (
                              <Icons
                                name={'chevron-down'}
                                size={hp(2)}
                                color={'#034273'}
                                style={''}
                              />
                            ) : (
                              <></>
                            )
                          }
                          doneText="OK"
                          style={{
                            inputAndroid: {
                              color: '#000',
                            },
                            inputIOS: {
                              color: '#000',
                            },
                          }}
                          placeholder={{
                            label: 'Select Accounttype...',
                            value: null,
                          }}
                          useNativeAndroidPickerStyle={true}
                        />
                        <Icons
                          name={'electric-meter'}
                          size={hp(3)}
                          color={'#FF8000'}
                          style={{
                            position: 'absolute',
                            top:
                              Platform.OS === 'android' &&
                              Platform.Version <= 28
                                ? hp(2.5)
                                : Platform.OS === 'android' &&
                                  Platform.Version > 28
                                ? hp(2)
                                : Platform.OS === 'ios' &&
                                  Platform.Version <= '13.0'
                                ? hp(3)
                                : hp(1.5),
                            left: wp(2),
                          }}
                        />
                      </View>
                    </View>
                  );
                }}
              />

              <Controller
                control={methods.control}
                name="account_no"
                render={({
                  field: {onChange, onBlur, value},
                  fieldState: {error},
                }) => {
                  return (
                    <View className="w-full relative">
                      <TextInput
                        label="Meter/Account Number"
                        className={`outline-none flex items-center justify-center bg-slate-200 ${
                          Platform.OS === 'ios' && Platform.Version <= '13.0'
                            ? 'h-12 px-10'
                            : 'h-14 px-12'
                        } rounded-xl mb-5 text-xl text-black`}
                        onBlur={onBlur}
                        placeholder={
                          accountType === 'Postpaid'
                            ? `12/07/01/0000-01`
                            : `120701000001`
                        }
                        keyboardType="numeric"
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
                            Platform.OS === 'android' && Platform.Version <= 28
                              ? hp(6)
                              : Platform.OS === 'android' &&
                                Platform.Version > 28
                              ? hp(5)
                              : Platform.OS === 'ios' &&
                                Platform.Version <= '13.0'
                              ? hp(6)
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
            </View>
          </FormProvider>
        </View>
      </ScrollView>
    </CustomStatusBar>
  );
};

export default AlternateLogin;
