import {
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  Vibration,
  View,
} from 'react-native';
import React, {FC, useState} from 'react';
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
import {getReadableValidationErrorMessage} from '../utils/myzod';
import Icons from '../utils/Iconsexport';
import {hp, wp} from '../utils/globalVariables';
import {app_secret, app_token, add_meter_url} from '@env';
import axios from 'axios';
import {showMessage} from 'react-native-flash-message';
import {VerificationParams} from '../types/typings';
import EncryptedStorage from 'react-native-encrypted-storage';

const AddMeter: FC = (): React.JSX.Element => {
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();
  const route = useRoute<RouteProp<ParamListBase, 'Verification'>>();
  const {email} = route.params as VerificationParams;
  const [disabled, setDisabled] = useState<boolean>(false);
  const [buttonText, setButtonText] = useState<string>('Add Meter Number');

  const methods = useForm<AddMeterFormSchema>({
    resolver: zodResolver(addMeterFormSchema),
    defaultValues: {
      meter_no: '',
    },
    mode: 'onBlur',
  });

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

    function validateInput() {
      if (data.meter_no.includes('/') && data.meter_no.includes('-')) {
        return 'Postpaid';
      } else {
        return 'Prepaid';
      }
    }

    setButtonText('Processing...');
    setDisabled(true);

    const body = {
      meter_no: data.meter_no,
      email: email,
      account_type: validateInput(),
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
              name="meter_no"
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

export default AddMeter;

const styles = StyleSheet.create({});
