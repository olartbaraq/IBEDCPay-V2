import {
  Image,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  Vibration,
  View,
} from 'react-native';
import React, {FC, useEffect, useState} from 'react';
import {
  Controller,
  FormProvider,
  SubmitErrorHandler,
  SubmitHandler,
  useForm,
} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {
  BalanceFormSchema,
  balanceFormSchema,
} from '../utils/signup_form_schema';
import CustomStatusBar from '../components/Statusbar';
import HomepageHeader from '../components/HomepageHeader';
import {TextInput} from '../components/CustomTextInput';
import {hp, windowHeight, windowWidth, wp} from '../utils/globalVariables';
import RNPickerSelect from 'react-native-picker-select';
import {app_secret, app_token, get_balance_url, show_balance_url} from '@env';
import axios from 'axios';
import {ParamListBase, useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import Icons from '../utils/Iconsexport';
import {useAppSelector} from '../redux/storehook';
import {userSelector} from '../reduxfeatures/userSlice';
import {showMessage} from 'react-native-flash-message';
import {BalanceParams} from '../types/typings';
import {OtpInput} from 'react-native-otp-entry';
import EncryptedStorage from 'react-native-encrypted-storage';

const OutstandingBalance: FC = (): JSX.Element => {
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();
  const selectedUser = useAppSelector(userSelector);

  const [disabled, setDisabled] = useState<boolean>(false);
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [OTP, setOTP] = useState<string>('');
  const [verifyText, setVerifyText] = useState<string>('Verify');
  const [accounttype, setAccounttype] = useState<string>('');
  const [accountnumber, setAccountNumber] = useState<string>('');

  const methods = useForm<BalanceFormSchema>({
    resolver: zodResolver(balanceFormSchema),
    defaultValues: {
      accountType: 'Prepaid',
      account_no: '',
      email: `${selectedUser.user.email}`,
    },
    mode: 'onBlur',
  });

  const {control, setValue, watch, handleSubmit} = methods;

  const accountType = watch('accountType', 'Prepaid');
  const accountNumber = watch('account_no', '');

  const headers = {
    Accept: 'application/json',
    appsecret: app_secret,
    apptoken: app_token,
    Authorization: `Bearer ${selectedUser.token}`,
  };

  const onSubmit: SubmitHandler<BalanceFormSchema> = async data => {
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

    const body: BalanceParams = {
      account_type: data.accountType,
      email: data.email,
      account_no: data.account_no,
    };

    console.log(body);
    setAccounttype(accountType);
    setAccountNumber(data.account_no);

    if (accountType === 'Prepaid') {
      try {
        setDisabled(true);

        const response = await axios.post(get_balance_url, body, {
          headers: headers,
        });

        if (response.status === 200) {
          setModalVisible(true);
          //methods.reset();
        }
      } catch (error: any) {
        const errorBody = error.response.data;

        //console.log(JSON.stringify(errorBody));
        if (errorBody.payload !== undefined) {
          showMessage({
            message: `${errorBody.payload}`,
            type: 'danger',
          });
        }
      } finally {
        setDisabled(false);
      }
    }
    setModalVisible(true);
  };

  const onError: SubmitErrorHandler<BalanceFormSchema> = errors => {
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

  const validateHandler = async () => {
    setVerifyText('Verifying...');
    setDisabled(true);

    const body: BalanceParams = {
      account_type: accounttype,
      email: selectedUser.user.email,
      account_no: accountnumber,
      pin: OTP,
    };

    try {
      const verifyResponse = await axios.post(show_balance_url, body, {
        headers: headers,
      });
      if (verifyResponse.status === 200) {
        showMessage({
          message: 'Verification Successful',
          type: 'success',
        });
        setModalVisible(false);
        navigation.navigate('Balance', {
          balance: verifyResponse.data.payload.balance,
        });
      }
    } catch (error: any) {
      const errorBody = error.response.data;

      console.log(errorBody);

      showMessage({
        message: `${errorBody.message}`,
        type: 'danger',
        duration: 2000,
      });
    } finally {
      setVerifyText('Verify');
      setDisabled(false);
    }
  };

  return (
    <CustomStatusBar>
      <HomepageHeader />

      {/* Back function */}
      <View className="w-full px-6 py-6 flex flex-col items-center space-y-2">
        <Pressable
          onPress={() => navigation.goBack()}
          className="flex flex-row space-x-2 items-center self-start">
          <Icons name={'arrowleft'} size={hp(2)} color={'#034273'} style={''} />
          <Text className="text-black font-medium">Balance</Text>
        </Pressable>
      </View>

      <View className="flex flex-col p-5 mt-6 space-y-10 items-center w-full">
        <FormProvider {...methods}>
          <Controller
            control={methods.control}
            name="accountType"
            render={({
              field: {onChange, onBlur, value},
              fieldState: {error},
            }) => {
              return (
                <View className={`flex flex-col space-y-2 w-full `}>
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
                          Platform.OS === 'android' && Platform.Version <= 28
                            ? hp(2.5)
                            : Platform.OS === 'android' && Platform.Version > 28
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
                    placeholder={`12/07/01/0000-01`}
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
                          : Platform.OS === 'android' && Platform.Version > 28
                          ? hp(5)
                          : Platform.OS === 'ios' && Platform.Version <= '13.0'
                          ? hp(6)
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
                <View className="w-full relative">
                  <TextInput
                    label="Email"
                    className={`outline-none flex items-center justify-center bg-slate-200 ${
                      Platform.OS === 'ios' && Platform.Version <= '13.0'
                        ? 'h-12 px-10'
                        : 'h-14 px-12'
                    } rounded-xl mb-5 text-xl text-gray`}
                    onBlur={onBlur}
                    value={value}
                    onChangeText={onChange}
                    errorMessage={error?.message}
                    editable={false}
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
                          : Platform.OS === 'ios' && Platform.Version <= '13.0'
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
            } my-6 h-14 w-full border-none rounded-3xl justify-center items-center`}>
            <Text className="text-white text-xl">Continue</Text>
          </TouchableOpacity>
        </FormProvider>
      </View>

      {accounttype === 'Prepaid' ? (
        <View className="w-full items-center justify-center flex flex-col">
          <Modal
            animationType="slide"
            transparent={true}
            visible={modalVisible}>
            <View style={styles.modalBackground}>
              <View className="w-auto px-4 h-auto py-10 mt-60 flex flex-col items-center justify-center border border-blue rounded-2xl bg-white opacity-80 self-center">
                <Pressable onPress={() => setModalVisible(false)}>
                  <Icons
                    name="close"
                    size={hp(4)}
                    color={'#FB6A0F'}
                    style={{
                      position: 'absolute',
                      top: Platform.OS === 'android' ? hp(-4) : hp(-4),
                      right: wp(-40),
                    }}
                  />
                </Pressable>

                {/* Input Code View */}
                <View className="px-4 w-full">
                  <Text className="text-blue text-2xl self-center font-medium text-center leading-relaxed">
                    Code has been sent to {selectedUser.user.email}
                  </Text>
                  <OtpInput
                    numberOfDigits={6}
                    focusColor="red"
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
                    } h-14 w-auto border-none rounded-3xl justify-center items-center`}
                    disabled={disabled}>
                    <Text className="text-white text-xl">{verifyText}</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          </Modal>
        </View>
      ) : (
        <View className="w-full items-center justify-center flex flex-col">
          <Modal
            animationType="slide"
            transparent={true}
            visible={modalVisible}>
            <View style={styles.modalBackground}>
              <View className="w-3/4 h-1/3 mt-80 flex flex-col items-center justify-center border border-blue rounded-2xl bg-white opacity-80 self-center">
                <Pressable onPress={() => setModalVisible(false)}>
                  <Icons
                    name="close"
                    size={hp(3)}
                    color={'#FB6A0F'}
                    style={{
                      position: 'absolute',
                      top: Platform.OS === 'android' ? hp(-10.5) : hp(-10.5),
                      right: wp(-30),
                    }}
                  />
                </Pressable>
                <Text className="text-blue font-bold text-lg text-center">
                  Kindly visit our office to get your outstanding balance
                </Text>
              </View>
            </View>
          </Modal>
        </View>
      )}
    </CustomStatusBar>
  );
};

export default OutstandingBalance;

const styles = StyleSheet.create({
  container: {
    marginVertical: hp(5),
  },
  pinCodeText: {
    color: '#034273',
    fontFamily: 'Roboto-Regular',
  },

  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    marginTop: Platform.OS === 'ios' ? windowHeight * 0.05 : 0,
  },
});
