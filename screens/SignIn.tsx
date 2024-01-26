import React, {FC, useEffect, useState} from 'react';
import {Text, View, Image, TouchableOpacity} from 'react-native';
import {useForm, Controller, FormProvider} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {SignInFormSchema, signInFormSchema} from '../utils/signup_form_schema';
import {getReadableValidationErrorMessage} from '../utils/myzod';
import Icons from '../utils/Iconsexport';
import CustomStatusBar from '../components/Statusbar';
import {TextInput} from '../components/CustomTextInput';
import {
  Toast,
  ALERT_TYPE,
  AlertNotificationRoot,
} from 'react-native-alert-notification';
import {hp, wp} from '../utils/globalVariables';
import SelectDropdown from 'react-native-select-dropdown';
import {app_secret, app_token, auth_url} from '@env';
import axios from 'axios';
import {SignInParams, User, UserResponse} from '../types/typings';
import {useAppDispatch, useAppSelector} from '../redux/storehook';
import {updateUser, userSelector} from '../reduxfeatures/userSlice';
import {ParamListBase, useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';

const SignIn: FC = (): JSX.Element => {
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();
  const dispatch = useAppDispatch();
  const [disabled, setDisabled] = useState<boolean>(false);
  const [buttonText, setButtonText] = useState<string>('Sign In');

  const methods = useForm<SignInFormSchema>({
    resolver: zodResolver(signInFormSchema),
    defaultValues: {
      accountNumber: '',
      accountType: 'Prepaid',
    },
    mode: 'onBlur',
  });

  const {control, setValue, watch, handleSubmit} = methods;

  const accountType = watch('accountType', 'Prepaid');
  const accountNumber = watch('accountNumber', '');

  const onSubmit = async (data: SignInFormSchema) => {
    setButtonText('Signing In...');
    setDisabled(true);

    const body: SignInParams = {
      meter_no: data.accountNumber,
      account_type: data.accountType,
    };

    const headers = {
      Accept: 'application/json',
      'app-secret': app_secret,
      'app-token': app_token,
    };

    try {
      const response = await axios.post(auth_url, body, {
        headers: headers,
      });

      if (response.data.data.Authorization) {
        const data: UserResponse = response.data;
        const user: User = data.data;
        dispatch(updateUser(user));
        navigation.navigate('Bottomtab');
        methods.reset();
      } else {
        Toast.show({
          type: ALERT_TYPE.WARNING,
          title: 'Warning',
          textBody: 'Uh oh! Something went wrong.',
        });
        setButtonText('Sign In');
        setDisabled(false);
      }
    } catch (error: any) {
      const errorBody = error.response.data;
      Toast.show({
        type: ALERT_TYPE.WARNING,
        title: 'Warning',
        textBody: `${errorBody.message}`,
      });
      setButtonText('Sign In');
      setDisabled(false);
    }
  };

  const onError = (errors: any) => {
    //console.log(errors);
    Toast.show({
      type: ALERT_TYPE.DANGER,
      title: 'Error',
      textBody: `${getReadableValidationErrorMessage(errors)}`,
    });
  };

  useEffect(() => {
    if (accountType === 'Postpaid') {
      const formattedAccountNumber = accountNumber.replace(/[^a-zA-Z0-9]/g, '');
      if (formattedAccountNumber.length >= 2) {
        setValue(
          'accountNumber',
          formattedAccountNumber.replace(
            /(\d{2})(\d{2})(\d{2})(\d{4})(\d{2})/,
            '$1/$2/$3/$4-$5',
          ),
        );
      } else {
        setValue('accountNumber', formattedAccountNumber);
      }
    } else if (accountType === 'Prepaid') {
      setValue('accountNumber', accountNumber);
    } else {
      setValue('accountNumber', '');
    }
  }, [accountType, accountNumber, setValue]);

  const accounttypes = ['Postpaid', 'Prepaid'];

  return (
    <CustomStatusBar>
      <AlertNotificationRoot theme={'dark'}>
        <View className="w-full p-4 items-center bg-blue">
          <Image
            source={require('../assets/images/white_logo.png')}
            className="w-24 h-10 self-center"
          />
        </View>

        <View className="w-full mt-14 justify-center items-center">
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

          <View className="flex p-4 flex-col space-y-12 items-center w-full">
            <FormProvider {...methods}>
              <Controller
                control={methods.control}
                name="accountType"
                render={({
                  field: {onChange, onBlur, value},
                  fieldState: {error},
                }) => {
                  return (
                    <View className="gap-y-3">
                      <Text className="self-start">Account Type</Text>
                      <View className="w-full relative mb-6">
                        <SelectDropdown
                          data={accounttypes}
                          onSelect={selectedItem => {
                            onChange(selectedItem);
                          }}
                          buttonTextAfterSelection={selectedItem => {
                            // text represented after item is selected
                            // if data array is an array of objects then return selectedItem.property to render after item is selected
                            return selectedItem;
                          }}
                          rowTextForSelection={item => {
                            // text represented for each item in dropdown
                            // if data array is an array of objects then return item.property to represent item in dropdown
                            return item;
                          }}
                          defaultButtonText="Select Account Type"
                          onBlur={onBlur}
                          renderDropdownIcon={() => (
                            <Icons
                              name={'chevron-down'}
                              size={hp(2)}
                              color={'#034273'}
                              style={''}
                            />
                          )}
                          dropdownIconPosition="right"
                          dropdownStyle={{borderColor: '#034273'}}
                          buttonStyle={{
                            backgroundColor: 'white',
                            borderWidth: hp(0.1),
                            borderColor: '#034273',
                            borderRadius: hp(0.8),
                            width: '100%',
                          }}
                          buttonTextStyle={{
                            fontFamily: 'Roboto-Regular',
                            textAlign: 'left',
                            marginLeft: wp(10),
                          }}
                        />
                        <Icons
                          name={'edit-name'}
                          size={hp(3)}
                          color={'#FF8000'}
                          style={{
                            position: 'absolute',
                            top: hp(1.5),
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
                name="accountNumber"
                render={({
                  field: {onChange, onBlur, value},
                  fieldState: {error},
                }) => {
                  return (
                    <View className="w-full relative">
                      <TextInput
                        label="Account Number"
                        className="border-blue border rounded-xl h-14 px-12 mb-5 text-xl"
                        onBlur={onBlur}
                        placeholder="1234567890"
                        value={value}
                        onChangeText={onChange}
                        errorMessage={error?.message}
                        keyboardType="numeric"
                      />
                      <Icons
                        name={'edit-name'}
                        size={hp(3)}
                        color={'#FF8000'}
                        style={{
                          position: 'absolute',
                          top: hp(4.5),
                          left: wp(2),
                        }}
                      />
                    </View>
                  );
                }}
              />
              <TouchableOpacity
                disabled={disabled}
                style={{backgroundColor: disabled ? '#999999' : '#FF8000'}}
                onPress={methods.handleSubmit(onSubmit, onError)}
                className="bg-orange mt-5 h-14 w-full border-none rounded-3xl justify-center items-center ">
                <Text className="text-white text-xl">{buttonText}</Text>
              </TouchableOpacity>
            </FormProvider>
          </View>
        </View>
      </AlertNotificationRoot>
    </CustomStatusBar>
  );
};

export default SignIn;
