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
import React, {FC, useState} from 'react';
import CustomStatusBar from '../components/Statusbar';
import HomepageHeader from '../components/HomepageHeader';
import {ParamListBase, useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import Icons from '../utils/Iconsexport';
import {hp, wp} from '../utils/globalVariables';
import {useAppSelector} from '../redux/storehook';
import {userSelector} from '../reduxfeatures/userSlice';
import {ProfileParams, UpdateAccountParams} from '../types/typings';
import {
  Controller,
  FormProvider,
  SubmitErrorHandler,
  SubmitHandler,
  useForm,
} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {
  UpdateAccountSchema,
  updateAccountSchema,
} from '../utils/signup_form_schema';
import {TextInput} from '../components/CustomTextInput';
import EncryptedStorage from 'react-native-encrypted-storage';
import {showMessage} from 'react-native-flash-message';
import {app_secret, app_token, update_profile_url} from '@env';
import axios from 'axios';

const Profile: FC = (): JSX.Element => {
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();
  const selectedUser = useAppSelector(userSelector);
  const [eyeopen, setEyeOpen] = useState<boolean>(true);
  const [disabled, setDisabled] = useState<boolean>(false);
  const [buttonText, setButtonText] = useState<string>('Update Account');

  const togglePasswordVisibility = () => {
    setEyeOpen(prevValue => !prevValue);
  };

  const ProfileInfo: ProfileParams[] = [
    {
      id: 1,
      title: 'Account Number',
      value:
        selectedUser?.account?.account_no !== undefined
          ? `${selectedUser?.account?.account_no}`
          : 'Unavailable',
    },
    {id: 2, title: 'Name', value: `${selectedUser?.user?.name}` ?? 'Null'},
    {id: 3, title: 'Email', value: `${selectedUser?.user?.email}` ?? 'Null'},
    {
      id: 4,
      title: 'Mobile Phone',
      value: `${selectedUser?.user?.phone}` ?? 'Null',
    },
    {id: 5, title: 'Address', value: `${'Not yet filled'}` ?? 'Null'},
    {
      id: 6,
      title: 'Meter Number',
      value: `${selectedUser.user.meter_no_primary}`,
    },
  ];

  const methods = useForm<UpdateAccountSchema>({
    resolver: zodResolver(updateAccountSchema),
    defaultValues: {
      password: '',
      meterno: '',
      phone: '',
      email: '',
    },
    mode: 'onBlur',
  });

  const onSubmit: SubmitHandler<UpdateAccountSchema> = async data => {
    const connected = await EncryptedStorage.getItem('connected');

    if (connected != 'true') {
      Vibration.vibrate();
      showMessage({
        message: 'You are offline. Some features may not be available.',
        type: 'danger',
        animated: true,
        animationDuration: 2000,
      });
      return;
    }

    const body: UpdateAccountParams = {
      meter_no_primary: data.meterno,
      password: data.password,
      phone: data.phone,
      email: data.email,
    };

    const headers = {
      Accept: 'application/json',
      appsecret: app_secret,
      apptoken: app_token,
      Authorization: `Bearer ${selectedUser.token}`,
    };

    try {
      setButtonText('Processing...');
      setDisabled(true);

      const response = await axios.post(update_profile_url, body, {
        headers: headers,
      });
      // console.log(response.data);
      if (response.status === 200) {
        showMessage({
          message: `${response.data?.message} SUCCESSFULLY`,
          type: 'success',
        });
        methods.reset();
      }
    } catch (error: any) {
      const errorBody = error.response.data;

      // console.log(errorBody);

      showMessage({
        message: `${errorBody?.message} Succesfully`,
        type: 'success',
      });
    } finally {
      setButtonText('Update Account');
      setDisabled(false);
    }
  };

  const onError: SubmitErrorHandler<UpdateAccountSchema> = errors => {
    // console.log(JSON.stringify(errors));
    // Alert.alert('Warning', getReadableValidationErrorMessage(errors));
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
          <Text className="text-black font-medium">Profile</Text>
        </Pressable>
      </View>

      <ScrollView>
        <View className="w-full px-6 py-4 flex flex-col space-y-4">
          {ProfileInfo.map(info => (
            <View
              className="w-full justify-between flex flex-row items-center border-gray rounded-xl border p-4"
              key={info.id}>
              <Text className="text-blue text-lg">{info.title}</Text>
              <Text className="text-gray text-lg">{info.value}</Text>
            </View>
          ))}
        </View>

        {/* Change Password */}
        <View className="w-full px-6 py-4 flex flex-col space-y-4">
          <Text className="text-2xl text-orange leading-relaxed">
            Update Account (Optional)
          </Text>
          <View className="flex flex-col space-y-10 items-center w-full">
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
                          top:
                            Platform.OS === 'android' && Platform.Version <= 29
                              ? hp(5.5)
                              : Platform.OS === 'android' &&
                                Platform.Version > 29
                              ? hp(5)
                              : Platform.OS === 'ios' &&
                                Platform.Version <= '13.0'
                              ? hp(5.5)
                              : hp(3.5),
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
                              ? hp(5)
                              : Platform.OS === 'ios' &&
                                Platform.Version <= '13.0'
                              ? hp(5.5)
                              : hp(3.5),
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
                name="meterno"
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
                  disabled ? 'bg-gray' : 'bg-orange'
                } h-14 w-full border-none rounded-3xl justify-center items-center my-14`}
                disabled={disabled}>
                <Text className="text-white text-xl">{buttonText}</Text>
              </TouchableOpacity>
            </FormProvider>
          </View>
        </View>
      </ScrollView>
    </CustomStatusBar>
  );
};

export default Profile;
