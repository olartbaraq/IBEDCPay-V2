import React, {FC} from 'react';
import Icons from '../utils/Iconsexport';
import {createMaterialBottomTabNavigator} from '@react-navigation/material-bottom-tabs';
import {hp, wp} from '../utils/globalVariables';
import {useTheme} from 'react-native-paper';
import {
  Homepage,
  Wallet,
  Ordersummary,
  History,
  More,
  ComingSoon,
} from '../screens';
import Leftdrawer from './Leftdrawer';
import {Platform} from 'react-native';

const Tab = createMaterialBottomTabNavigator();

const BottomTab: FC = (): JSX.Element => {
  const theme = useTheme();
  theme.colors.secondaryContainer = 'transperent';

  return (
    <>
      <Tab.Navigator
        screenOptions={({route}) => ({
          headerShown: false,
          tabBarIcon: ({focused, color}) => {
            let iconName;

            if (route.name === 'Homepage') {
              iconName = 'home-circle-outline';
              color = focused ? '#FB6A0F' : '#034273';
            } else if (route.name === 'History') {
              iconName = 'file-text';
              color = focused ? '#FB6A0F' : '#034273';
            } else if (route.name === 'Pay Bills') {
              iconName = 'money-bill';
              color = focused ? '#FB6A0F' : '#034273';
            } else if (route.name === 'Wallet') {
              iconName = 'wallet';
              color = focused ? '#FB6A0F' : '#034273';
            } else if (route.name === 'More') {
              iconName = 'more';
              color = focused ? '#FB6A0F' : '#034273';
            }
            return (
              <Icons name={iconName} size={hp(3)} color={color} style={''} />
            );
          },
        })}
        initialRouteName="Left Drawer"
        activeColor="#FB6A0F"
        inactiveColor="#034273"
        
        barStyle={{
          backgroundColor: '#F3F3F3',
          height:
            Platform.OS === 'android' && Platform.Version <= 28
              ? hp(10)
              : Platform.OS === 'ios' && Platform.Version <= '13.0'
              ? hp(10)
              : hp(9),
          width: wp(100),
          // paddingHorizontal: 10
          
        }}>
        <Tab.Screen
          name="Homepage"
          component={Homepage}
          options={{
            tabBarLabel: 'Home',
          }}
        />

        <Tab.Screen
          name="History"
          component={History}
          options={{
            tabBarLabel: 'History',
          }}
        />
        <Tab.Screen
          name="Pay Bills"
          component={Ordersummary}
          options={{
            tabBarLabel: 'Payment',
          }}
        />
        {/* <Tab.Screen
          name="Wallet"
          //component={Wallet}
          component={ComingSoon}
          options={{
            tabBarLabel: 'Wallet',
          }}
        /> */}
        <Tab.Screen
          name="More"
          component={More}
          options={{
            tabBarLabel: 'Menu',
          }}
        />
      </Tab.Navigator>
    </>
  );
};

export default BottomTab;
