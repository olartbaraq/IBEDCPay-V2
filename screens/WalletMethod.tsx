import {Pressable, StyleSheet, Text, View} from 'react-native';
import React, {FC} from 'react';
import CustomStatusBar from '../components/Statusbar';
import HomepageHeader from '../components/HomepageHeader';
import Icons from '../utils/Iconsexport';
import {hp} from '../utils/globalVariables';
import {ParamListBase, useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';

const WalletMethod: FC = (): JSX.Element => {
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();

  return (
    <CustomStatusBar>
      <HomepageHeader />
      {/* Back function */}
      <View className="w-full px-6 py-6 flex flex-col items-center space-y-2">
        <Pressable
          onPress={() => navigation.goBack()}
          className="flex flex-row space-x-2 items-center self-start">
          <Icons name={'arrowleft'} size={hp(2)} color={'#034273'} style={''} />
          <Text className="text-black font-medium">Select Method</Text>
        </Pressable>
      </View>

      <View className="w-full px-6 flex flex-col items-center ">
        <Text className="self-start text-orange text-lg">
          Select top up methods
        </Text>

        <View className="w-full px-4 py-3 flex flex-col items-center">
          <View className="w-full my-5 h-14 bg-slate-100 border rounded-xl p-3 items-center flex flex-row justify-between">
            <View className="w-auto flex flex-row space-x-3 items-center">
              <Icons
                name={'debit-card'}
                size={hp(2)}
                color={'#FB6A0F'}
                style={''}
              />
              <Text>Debit Card</Text>
            </View>

            <View className="w-auto flex flex-row space-x-3 items-center">
              <Icons
                name={'chevron-right'}
                size={hp(2)}
                color={'#FB6A0F'}
                style={''}
              />
            </View>
          </View>

          <View className="w-full h-14 bg-slate-100 border rounded-xl p-3 items-center flex flex-row justify-between">
            <View className="w-auto flex flex-row space-x-3 items-center">
              <Icons name={'bank'} size={hp(2)} color={'#FB6A0F'} style={''} />
              <Text>Bank Transfer</Text>
            </View>

            <View className="w-auto flex flex-row space-x-3 items-center">
              <Icons
                name={'chevron-right'}
                size={hp(2)}
                color={'#FB6A0F'}
                style={''}
              />
            </View>
          </View>
        </View>
      </View>
    </CustomStatusBar>
  );
};

export default WalletMethod;

const styles = StyleSheet.create({});
