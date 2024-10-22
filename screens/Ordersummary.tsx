import {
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
import {
  Controller,
  FormProvider,
  SubmitErrorHandler,
  SubmitHandler,
  useForm,
} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {
  OrderSummaryFormSchema,
  orderSummaryFormSchema,
} from '../utils/signup_form_schema';
import Icons from '../utils/Iconsexport';
import CustomStatusBar from '../components/Statusbar';
import {TextInput} from '../components/CustomTextInput';
import {hp, wp} from '../utils/globalVariables';
import RNPickerSelect from 'react-native-picker-select';
import {app_secret, app_token, process_payment_url} from '@env';
import axios from 'axios';
import {PaymentPayload, InitiatePayment} from '../types/typings';
import {useAppDispatch, useAppSelector} from '../redux/storehook';
import {userSelector} from '../reduxfeatures/userSlice';
import {ParamListBase, useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {showMessage, hideMessage} from 'react-native-flash-message';
import HomepageHeader from '../components/HomepageHeader';
import {updatePayment} from '../reduxfeatures/paymentSlice';
import numeral from 'numeral';
import EncryptedStorage from 'react-native-encrypted-storage';

const Ordersummary: FC = (): JSX.Element => {
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();
  const dispatch = useAppDispatch();
  const selectedUser = useAppSelector(userSelector);

  const [ownerType, setOwnerType] = useState<string>('');
  const [disabled, setDisabled] = useState<boolean>(false);

  const methods = useForm<OrderSummaryFormSchema>({
    resolver: zodResolver(orderSummaryFormSchema),
    defaultValues: {
      accountType: 'Postpaid',
      amount: '',
      meterNo: '',
      owner: 'Landlord',
      phone: '',
      email: '',
    },
    mode: 'onBlur',
  });

  const {control, setValue, watch, handleSubmit} = methods;

  const accountType = watch('accountType', 'Postpaid');
  const accountNumber = watch('meterNo', '');

  const onSubmit: SubmitHandler<OrderSummaryFormSchema> = async data => {
    const connected = await EncryptedStorage.getItem('connected');

    //console.log(connected);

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

    const headers = {
      Accept: 'application/json',
      appsecret: app_secret,
      apptoken: app_token,
      Authorization: `Bearer ${selectedUser.token}`,
    };

    const realAmount = data.amount.split(',').join('');

    const body: PaymentPayload = {
      amount: realAmount,
      account_type: accountType,
      owner: ownerType,
      latitude: selectedUser.location.latitude,
      longitude: selectedUser.location.longitude,
      source_type: 'New Mobile',
      [accountType === 'Prepaid' ? 'MeterNo' : 'account_number']: data.meterNo,
      phone: data.phone,
      email: data.email,
    };

    console.log(body);

    try {
      if (parseFloat(realAmount) < 500) {
        Vibration.vibrate();
        showMessage({
          message: `Amount cannot be below ₦500`,
          type: 'danger',
        });
        return;
      }

      setDisabled(true);

      const response = await axios.post(process_payment_url, body, {
        headers: headers,
      });

      if (response.status === 200) {
        const data: InitiatePayment = response.data.payload;
        dispatch(updatePayment(data));
        //console.log(data);
        navigation.navigate('Payment', {accountType});
        //methods.reset();
      }
    } catch (error: any) {
      const errorBody = error.response.data;

      //console.log(JSON.stringify(errorBody));
      if (errorBody.payload !== undefined) {
        showMessage({
          message: `${errorBody.message}`,
          type: 'danger',
        });
      }
    } finally {
      setDisabled(false);
    }
  };

  const onError: SubmitErrorHandler<OrderSummaryFormSchema> = errors => {
    // console.log(JSON.stringify(errors));
    // Alert.alert('Warning', getReadableValidationErrorMessage(errors));
  };

  useEffect(() => {
    if (accountType === 'Postpaid') {
      const formattedAccountNumber = accountNumber.replace(/[^a-zA-Z0-9]/g, '');
      if (formattedAccountNumber.length >= 2) {
        setValue(
          'meterNo',
          formattedAccountNumber.replace(
            /(\d{2})(\d{2})(\d{2})(\d{4})(\d{2})/,
            '$1/$2/$3/$4-$5',
          ),
        );
      } else {
        setValue('meterNo', formattedAccountNumber);
      }
    } else if (accountType === 'Prepaid') {
      // leave as is
    } else {
      setValue('meterNo', '');
    }
  }, [accountType, accountNumber, setValue]);

  return (
    <CustomStatusBar>
      <HomepageHeader />

      {/* Back function */}
      <View className="w-full px-6 py-6 flex flex-col items-center space-y-2">
        <Pressable
          onPress={() => navigation.goBack()}
          className="flex flex-row space-x-2 items-center self-start">
          <Icons name={'arrowleft'} size={hp(2)} color={'#034273'} style={''} />
          <Text className="text-black font-medium">Order Summary</Text>
        </Pressable>
      </View>

      <ScrollView>
        <View className="flex flex-col p-5 mt-6 space-y-10 items-center w-full">
          <FormProvider {...methods}>
            <Controller
              control={methods.control}
              name="amount"
              render={({
                field: {onChange, onBlur, value},
                fieldState: {error},
              }) => {
                return (
                  <View className="w-full relative">
                    <TextInput
                      label="Amount"
                      className={`outline-none flex items-center justify-center bg-slate-200 h-14 rounded-xl px-12 mb-5 text-xl text-black`}
                      onBlur={onBlur}
                      placeholder="1000"
                      keyboardType="numeric"
                      value={numeral(value).format('0,0')}
                      onChangeText={onChange}
                      errorMessage={error?.message}
                    />
                    <Icons
                      name={'money'}
                      size={hp(2.5)}
                      color={'#FF8000'}
                      style={{
                        position: 'absolute',
                        top:
                          Platform.OS === 'android' && Platform.Version <= 29
                            ? hp(6)
                            : Platform.OS === 'android' && Platform.Version > 29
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
              name="phone"
              render={({
                field: {onChange, onBlur, value},
                fieldState: {error},
              }) => {
                return (
                  <View className="w-full relative">
                    <TextInput
                      label="Phone Number"
                      className={`outline-none flex items-center justify-center bg-slate-200 h-14 rounded-xl px-12 mb-5 text-xl text-black`}
                      onBlur={onBlur}
                      placeholder="08000000000"
                      keyboardType="numeric"
                      value={value}
                      onChangeText={onChange}
                      errorMessage={error?.message}
                    />
                    <Icons
                      name={'phone'}
                      size={hp(3)}
                      color={'#FF8000'}
                      style={{
                        position: 'absolute',
                        top: Platform.OS === 'android' ? hp(4.5) : hp(4),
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
                      className={`outline-none flex items-center justify-center bg-slate-200 h-14 rounded-xl px-12 mb-5 text-xl text-black`}
                      onBlur={onBlur}
                      placeholder="example@ibedc.com"
                      keyboardType="default"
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
                        top: Platform.OS === 'android' ? hp(4.5) : hp(4),
                        left: wp(2),
                      }}
                    />
                  </View>
                );
              }}
            />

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
                      className={`outline-none flex items-center justify-center bg-slate-200 h-14 w-full rounded-xl ${
                        Platform.OS === 'android' ? 'px-6' : 'px-12'
                      } mb-5`}>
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
                        style={{position: 'absolute', top: hp(2), left: wp(2)}}
                      />
                    </View>
                  </View>
                );
              }}
            />

            <Controller
              control={methods.control}
              name="meterNo"
              render={({
                field: {onChange, onBlur, value},
                fieldState: {error},
              }) => {
                return (
                  <View className="w-full relative">
                    <TextInput
                      label="Meter/Account Number"
                      className={`outline-none flex items-center justify-center bg-slate-200 h-14 rounded-xl px-12 mb-5 text-xl text-black`}
                      onBlur={onBlur}
                      placeholder="12/07/01/0000-01"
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
                          Platform.OS === 'android' && Platform.Version <= 29
                            ? hp(6)
                            : Platform.OS === 'android' && Platform.Version > 29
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
              name="owner"
              render={({
                field: {onChange, onBlur, value},
                fieldState: {error},
              }) => {
                return (
                  <View className={`flex flex-col space-y-2 w-full `}>
                    <Text className="text-black font-normal leading-relaxed">
                      {' '}
                      Owner
                    </Text>
                    <View
                      className={`outline-none flex items-center justify-center bg-slate-200 h-14 w-full rounded-xl ${
                        Platform.OS === 'android' ? 'px-6' : 'px-12'
                      } mb-5 text-xl text-black`}>
                      <RNPickerSelect
                        onValueChange={value => setOwnerType(value)}
                        items={[
                          {label: 'Landlord', value: 'Landlord'},
                          {label: 'Tenant', value: 'Tenant'},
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
                        placeholder={{label: 'Select User...', value: null}}
                        useNativeAndroidPickerStyle={true}
                      />
                      <Icons
                        name={'person'}
                        size={hp(3)}
                        color={'#FF8000'}
                        style={{position: 'absolute', top: hp(2), left: wp(2)}}
                      />
                    </View>
                  </View>
                );
              }}
            />

            <TouchableOpacity
              onPress={methods.handleSubmit(onSubmit, onError)}
              className={`${
                disabled ? 'bg-gray' : 'bg-orange'
              } my-6 h-14 w-full border-none rounded-3xl justify-center items-center`}>
              <Text className="text-white text-xl"> Continue to Payment</Text>
            </TouchableOpacity>
          </FormProvider>
        </View>
      </ScrollView>
    </CustomStatusBar>
  );
};

export default Ordersummary;
