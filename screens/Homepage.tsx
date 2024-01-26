import {ImageBackground, Pressable, Text, View} from 'react-native';
import React, {FC, useEffect, useState} from 'react';
import Icons from '../utils/Iconsexport';
import CustomStatusBar from '../components/Statusbar';
import {useAppSelector} from '../redux/storehook';
import {userSelector} from '../reduxfeatures/userSlice';
import HomepageHeader from '../components/HomepageHeader';
import {ParamListBase, useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {hp} from '../utils/globalVariables';

const Homepage: FC = (): JSX.Element => {
  const selectedUser = useAppSelector(userSelector);
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();

  const MenuHandler = () => {
    navigation.navigate('Pay Bills');
  };
  return (
    <CustomStatusBar>
      <HomepageHeader />

      {/* Customer Details */}

      <View className="w-full h-44">
        <ImageBackground
          source={require('../assets/images/Frame.png')}
          className="w-full h-44 bg-blue">
          <View className="w-full px-6 h-44 flex flex-col py-4 justify-between items-center">
            <View className="flex flex-col w-full space-y-1 items-start">
              <Text
                style={{fontFamily: 'Roboto-Regular'}}
                className="text-zinc-300 font-normal">
                Account Name
              </Text>
              <Text
                style={{fontFamily: 'Roboto-Bold'}}
                className="text-white font-bold">
                {selectedUser.customer.Surname}{' '}
                {selectedUser.customer.Firstname}
              </Text>
            </View>

            <View className="flex flex-col w-full space-y-1 items-start">
              <Text
                style={{fontFamily: 'Roboto-Regular'}}
                className="text-zinc-300 font-normal">
                Meter/Account Number
              </Text>
              {selectedUser.customer.AccountType === 'Postpaid' ? (
                <Text
                  style={{fontFamily: 'Roboto-Bold'}}
                  className="text-white font-bold">
                  {selectedUser.customer.AccountNo}
                </Text>
              ) : (
                <Text
                  style={{fontFamily: 'Roboto-Bold'}}
                  className="text-white font-bold">
                  {selectedUser.customer.MeterNo}
                </Text>
              )}
            </View>

            <View className="flex flex-col w-full space-y-1 items-start">
              <Text
                style={{fontFamily: 'Roboto-Regular'}}
                className="text-zinc-300 font-normal">
                Address
              </Text>
              <Text
                style={{fontFamily: 'Roboto-Bold'}}
                className="text-white font-bold">
                {selectedUser.customer.Address ?? selectedUser.customer.State}
              </Text>
            </View>
          </View>
        </ImageBackground>
      </View>

      <View className="bg-slate-100 w-full px-6 py-3 h-60 flex flex-col items-center space-y-6">
        <Text
          style={{fontFamily: 'Roboto-Regular'}}
          className="text-blue self-start text-xl">
          Quick Actions
        </Text>
        <View className="h-56 w-full flex flex-col space-y-2 items-center">
          <Pressable onPress={MenuHandler}>
            <View className="h-16 w-full flex flex-row items-center px-3 justify-between border border-slate-200 rounded-lg">
              <Icons
                name={'payments'}
                size={hp(3)}
                color={'#034273'}
                style={''}
              />
              <Text>Pay Bills</Text>
            </View>
          </Pressable>
        </View>
      </View>
    </CustomStatusBar>
  );
};

export default Homepage;
