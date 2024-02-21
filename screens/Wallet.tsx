import {Pressable, StyleSheet, Text, View} from 'react-native';
import React, {FC} from 'react';
import CustomStatusBar from '../components/Statusbar';
import HomepageHeader from '../components/HomepageHeader';
import {useAppSelector} from '../redux/storehook';
import {userSelector} from '../reduxfeatures/userSlice';
import {ParamListBase, useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {hp, windowHeight, windowWidth} from '../utils/globalVariables';
import Icons from '../utils/Iconsexport';
import numeral from 'numeral';

const Wallet: FC = (): JSX.Element => {
  const selectedUser = useAppSelector(userSelector);
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();

  const formattedAmount = numeral(selectedUser.wallet.wallet_amount).format(
    '0,0.00',
  );

  return (
    <CustomStatusBar>
      {/* Homepage Header */}
      <HomepageHeader />
      {/* Main Page */}
      <View className="w-full px-6 py-3 flex flex-col items-center space-y-2">
        {/* Back function */}
        <Pressable
          onPress={() => navigation.goBack()}
          className="flex flex-row space-x-2 py-2 mt-2 items-center self-start">
          <Icons name={'arrowleft'} size={hp(2)} color={'#034273'} style={''} />
          <Text className="text-black font-medium">Wallet</Text>
        </Pressable>

        {/* User Wallet Info */}
        <View className="w-full flex flex-row items-center justify-between">
          <Text className="text-gray text-xl">Your Available Balance</Text>
          <Text className="text-4xl text-blue leading-relaxed font-bold">
            ₦{formattedAmount}
          </Text>
        </View>

        <View className="w-full border border-orange flex flex-col items-center">
          <View className="w-full flex flex-row items-center justify-between">
            <Text className="text-gray text-base">Incoming Transactions</Text>
            <Pressable
              onPress={() => navigation.navigate('History')}
              className="flex flex-row items-center">
              <Text
                style={{fontFamily: 'Roboto-Regular'}}
                className="text-gray underline">
                See All
              </Text>
              <Icons
                name={'arrowright'}
                size={hp(2)}
                color={'#034273'}
                style={''}
              />
            </Pressable>
          </View>

          {/* Outgoing trans */}
          <View></View>
        </View>

        <View className="w-full border border-orange flex flex-col items-center">
          <View className="w-full flex flex-row items-center justify-between">
            <Text className="text-gray text-base">Outgoing Transactions</Text>
            <Pressable
              onPress={() => navigation.navigate('History')}
              className="flex flex-row items-center">
              <Text
                style={{fontFamily: 'Roboto-Regular'}}
                className="text-gray underline">
                See All
              </Text>
              <Icons
                name={'arrowright'}
                size={hp(2)}
                color={'#034273'}
                style={''}
              />
            </Pressable>
          </View>

          {/* Outgoing trans */}
          <View></View>
        </View>

        <View>
          <Pressable
            onPress={() => navigation.navigate('Wallet Method')}
            className="flex flex-row items-center bg-orange w-2/3 h-14 border-orange rounded-xl px-4">
            <Text
              style={{fontFamily: 'Roboto-Regular'}}
              className="text-white text-2xl">
              Fund Wallet
            </Text>
          </Pressable>
        </View>
      </View>
    </CustomStatusBar>
  );
};

export default Wallet;
