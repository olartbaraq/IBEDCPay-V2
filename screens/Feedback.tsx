import {
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  Vibration,
  View,
} from 'react-native';
import React, {FC, useState} from 'react';
import CustomStatusBar from '../components/Statusbar';
import HomepageHeader from '../components/HomepageHeader';
import Icons from '../utils/Iconsexport';
import {hp, wp} from '../utils/globalVariables';
import {ParamListBase, useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {
  Controller,
  FormProvider,
  SubmitErrorHandler,
  SubmitHandler,
  useForm,
} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {HelpFormSchema, helpFormSchema} from '../utils/signup_form_schema';
import {TextInput} from '../components/CustomTextInput';
import {app_secret, app_token, help_url} from '@env';
import axios from 'axios';
import {useAppSelector} from '../redux/storehook';
import {userSelector} from '../reduxfeatures/userSlice';
import {ContactUsParams} from '../types/typings';
import {showMessage} from 'react-native-flash-message';
import EncryptedStorage from 'react-native-encrypted-storage';

const Feedback: FC = (): JSX.Element => {
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();
  const selectedUser = useAppSelector(userSelector);

  const [disabled, setDisabled] = useState<boolean>(false);

  const methods = useForm<HelpFormSchema>({
    resolver: zodResolver(helpFormSchema),
    defaultValues: {
      subject: '',
      message: '',
      uniqueCode: '',
      email: '',
      phone: '',
    },
    mode: 'onBlur',
  });

  const onSubmit: SubmitHandler<HelpFormSchema> = async data => {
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

    const headers = {
      Accept: 'application/json',
      appsecret: app_secret,
      apptoken: app_token,
      Authorization: `Bearer ${selectedUser.token}`,
    };

    const body: ContactUsParams = {
      message: data.message,
      subject: data.subject,
      unique_code: data.uniqueCode,
      account_type: 'Prepaid',
      email: data.email,
      phone: data.phone,
    };

    console.log(body);

    try {
      setDisabled(true);

      const response = await axios.post(help_url, body, {
        headers: headers,
      });

      if (response.status === 200) {
        showMessage({
          message: 'Message Sent Successfully',
          type: 'success',
        });
        methods.reset();
      }
    } catch (error: any) {
      const errorBody = error.response.data;

      //console.log(JSON.stringify(errorBody));
      showMessage({
        message: `${errorBody.message}`,
        type: 'danger',
      });
    } finally {
      setDisabled(false);
    }
  };

  const onError: SubmitErrorHandler<HelpFormSchema> = errors => {
    // console.log(JSON.stringify(errors));
    // Alert.alert('Warning', getReadableValidationErrorMessage(errors));
  };

  return (
    <CustomStatusBar>
      <HomepageHeader />
      {/* Back function */}
      <View className="w-full p-6 flex flex-col items-center space-y-2">
        <Pressable
          onPress={() => navigation.goBack()}
          className="flex flex-row space-x-2 items-center self-start">
          <Icons name={'arrowleft'} size={hp(2)} color={'#034273'} style={''} />
          <Text className="text-black font-medium">Feedback</Text>
        </Pressable>
      </View>

      <ScrollView>
        <View className="w-full px-6 flex flex-col items-center">
          <Text className="text-blue text-2xl">GET IN TOUCH</Text>
        </View>

        <View className="flex flex-col p-6 space-y-10 items-center w-full">
          <FormProvider {...methods}>
            <Controller
              control={methods.control}
              name="subject"
              render={({
                field: {onChange, onBlur, value},
                fieldState: {error},
              }) => {
                return (
                  <View className="w-full relative">
                    <TextInput
                      label="Subject"
                      className={`outline-none flex items-center justify-center bg-slate-200 h-14 rounded-xl px-12 mb-5 text-lg text-black`}
                      onBlur={onBlur}
                      placeholder=""
                      value={value}
                      onChangeText={onChange}
                      errorMessage={error?.message}
                    />
                    <Icons
                      name={'subject'}
                      size={hp(2)}
                      color={'#FF8000'}
                      style={{
                        position: 'absolute',
                        top: Platform.OS === 'android' ? hp(5) : hp(4.5),
                        left: wp(2),
                      }}
                    />
                  </View>
                );
              }}
            />

            <Controller
              control={methods.control}
              name="uniqueCode"
              render={({
                field: {onChange, onBlur, value},
                fieldState: {error},
              }) => {
                return (
                  <View className="w-full relative">
                    <TextInput
                      label="Meter/Account Number"
                      className="outline-none flex items-center justify-center bg-slate-200 h-14 rounded-xl px-12 mb-5 text-lg text-black"
                      onBlur={onBlur}
                      //placeholder="***************"
                      //secureTextEntry={eyeopen}
                      value={value}
                      onChangeText={onChange}
                      //importantForAutofill="yes"
                      errorMessage={error?.message}
                    />
                    <Icons
                      name={'edit-name'}
                      size={hp(2)}
                      color={'#FF8000'}
                      style={{
                        position: 'absolute',
                        top: Platform.OS === 'android' ? hp(4.3) : hp(4),
                        left: wp(2),
                      }}
                    />
                  </View>
                );
              }}
            />
            <Controller
              control={methods.control}
              name="message"
              render={({
                field: {onChange, onBlur, value},
                fieldState: {error},
              }) => {
                return (
                  <View className="w-full relative">
                    <TextInput
                      label="Message"
                      style={{textAlignVertical: 'top'}}
                      className={`outline-none flex items-center justify-center bg-slate-200 h-32 rounded-xl px-12 ${
                        Platform.OS === 'ios' ? 'py-3' : ''
                      } mb-5 text-black`}
                      onBlur={onBlur}
                      keyboardType="default"
                      inputMode="text"
                      multiline={true}
                      numberOfLines={10}
                      value={value}
                      onChangeText={onChange}
                      errorMessage={error?.message}
                    />
                    <Icons
                      name={'edit-name'}
                      size={hp(2)}
                      color={'#FF8000'}
                      style={{
                        position: 'absolute',
                        top: Platform.OS === 'android' ? hp(4.3) : hp(4),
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
            <TouchableOpacity
              onPress={methods.handleSubmit(onSubmit, onError)}
              className={`${
                disabled ? 'bg-gray' : 'bg-blue'
              } h-20 w-20 rounded-full items-center justify-center`}
              disabled={disabled}>
              <Icons
                name={'send-circle-outline'}
                size={hp(5)}
                color={'#FF8000'}
                style={''}
              />
            </TouchableOpacity>
          </FormProvider>
        </View>
      </ScrollView>
    </CustomStatusBar>
  );
};

export default Feedback;
