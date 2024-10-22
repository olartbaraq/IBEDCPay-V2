import {
  Alert,
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  Vibration,
  View,
} from 'react-native';
import React, {FC, useEffect, useState} from 'react';
import CustomStatusBar from '../components/Statusbar';
import {
  ParamListBase,
  RouteProp,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {zodResolver} from '@hookform/resolvers/zod';
import {TextInput} from '../components/CustomTextInput';
import {
  Controller,
  FormProvider,
  SubmitErrorHandler,
  SubmitHandler,
  useForm,
} from 'react-hook-form';
import {
  AddMeterFormSchema,
  addMeterFormSchema,
} from '../utils/signup_form_schema';
import RNPickerSelect from 'react-native-picker-select';
import Icons from '../utils/Iconsexport';
import {hp, wp} from '../utils/globalVariables';
import {app_secret, app_token, add_meter_url} from '@env';
import axios from 'axios';
import {showMessage} from 'react-native-flash-message';
import {VerificationParams} from '../types/typings';
import EncryptedStorage from 'react-native-encrypted-storage';
import {getReadableValidationErrorMessage} from '../utils/myzod';

const AddMeter: FC = (): React.JSX.Element => {
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();
  const route = useRoute<RouteProp<ParamListBase, 'Verification'>>();
  const {email} = route.params as VerificationParams;
  const [disabled, setDisabled] = useState<boolean>(false);
  const [buttonText, setButtonText] = useState<string>('Add Meter Number');

  const methods = useForm<AddMeterFormSchema>({
    resolver: zodResolver(addMeterFormSchema),
    defaultValues: {
      accountType: 'Prepaid',
      meter_no: '',
    },
    mode: 'onBlur',
  });

  const {setValue, watch} = methods;

  const accountType = watch('accountType', 'Prepaid');
  const accountNumber = watch('meter_no', '');

  useEffect(() => {
    if (accountType === 'Postpaid') {
      const formattedAccountNumber = accountNumber.replace(/[^a-zA-Z0-9]/g, '');
      if (formattedAccountNumber.length >= 2) {
        setValue(
          'meter_no',
          formattedAccountNumber.replace(
            /(\d{2})(\d{2})(\d{2})(\d{4})(\d{2})/,
            '$1/$2/$3/$4-$5',
          ),
        );
      } else {
        setValue('meter_no', formattedAccountNumber);
      }
    } else if (accountType === 'Prepaid') {
      // leave as is
    } else {
      setValue('meter_no', '');
    }
  }, [accountType, accountNumber, setValue]);

  const onSubmit: SubmitHandler<AddMeterFormSchema> = async data => {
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

    const body = {
      meter_no: data.meter_no,
      email: email,
      account_type: data.accountType,
    };

    const headers = {
      Accept: 'application/json',
      appsecret: app_secret,
      apptoken: app_token,
    };

    try {
      const response = await axios.post(add_meter_url, body, {
        headers: headers,
      });

      if (response.status === 200) {
        showMessage({
          message: 'Account added Successfully',
          type: 'success',
        });
        navigation.navigate('Sign In');
        methods.reset();
      }
    } catch (error: any) {
      const errorBody = error.response.data;
      //console.log(JSON.stringify(errorBody));
      showMessage({
        message: `${errorBody.payload}`,
        type: 'danger',
      });
    } finally {
      setButtonText('Sign In');
      setDisabled(false);
    }
  };

  const onError: SubmitErrorHandler<AddMeterFormSchema> = errors => {
    // console.log(JSON.stringify(errors));
    // Alert.alert('Warning', getReadableValidationErrorMessage(errors));
  };

  return (
    <CustomStatusBar>
      {/* Header Component */}
      <View className="w-full p-4 items-center bg-blue mb-20">
        <Image
          source={require('../assets/images/white_logo.png')}
          className="w-24 h-10 self-center"
        />
      </View>

      {/* Add Meter/Account Number View */}
      <View className="p-5 w-full flex flex-col space-y-12 items-center">
        <Text className="text-blue">Enter Meter/Account Number</Text>

        <View className="flex flex-col space-y-10 items-center w-full">
          <FormProvider {...methods}>
            <Controller
              control={methods.control}
              name="accountType"
              render={({
                field: {onChange, onBlur, value},
                fieldState: {error},
              }) => {
                return (
                  <View className={`flex flex-col space-y-2 w-full mb-2`}>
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
                    <Text className="text-red-600 text-sm mt-1">
                      {error?.message}
                    </Text>
                  </View>
                );
              }}
            />
            <Controller
              control={methods.control}
              name="meter_no"
              render={({
                field: {onChange, onBlur, value},
                fieldState: {error},
              }) => {
                return (
                  <View className="w-full relative">
                    <TextInput
                      label="Meter/Account Number"
                      className={`outline-none flex items-center justify-center bg-slate-200 h-14 rounded-xl px-12 mb-2 text-xl text-black`}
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
                        top: Platform.OS === 'android' ? hp(4.5) : hp(4),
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
              } h-14 w-full border-none rounded-3xl justify-center items-center mt-5`}
              disabled={disabled}>
              <Text className="text-white text-xl">{buttonText}</Text>
            </TouchableOpacity>
          </FormProvider>
        </View>
      </View>
    </CustomStatusBar>
  );
};

export default AddMeter;

const styles = StyleSheet.create({});
