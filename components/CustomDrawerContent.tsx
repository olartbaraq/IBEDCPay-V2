import React from 'react';
import {
  View,
  StyleSheet,
  Pressable,
  Text,
  TouchableOpacity,
  Platform,
} from 'react-native';
import Icons from '../utils/Iconsexport';
import {wp, hp} from '../utils/globalVariables';
import CustomStatusBar from './Statusbar';
import {DrawerContentScrollView} from '@react-navigation/drawer';
import {ParamListBase, useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';

const CustomDrawerContent = ({navigation}: any) => {
  const screenNavigation = useNavigation<StackNavigationProp<ParamListBase>>();

  const links = [
    {id: 6, name: 'Home', icon_name: 'home-circle-outline'},
    {id: 2, name: 'Profile', icon_name: 'profile'},
    {id: 3, name: 'Settings', icon_name: 'account-settings'},
    {id: 1, name: 'Policy', icon_name: 'policy'},
    {id: 4, name: 'FAQ', icon_name: 'FAQ'},
    {id: 5, name: 'Log out', icon_name: 'logout'},
  ];

  return (
    <CustomStatusBar>
      <View style={styles.Header}>
        <TouchableOpacity
          onPress={() => navigation.closeDrawer()}
          style={styles.close_button}>
          <Icons name={'close'} size={hp(3)} color={'#FF8000'} style={''} />
        </TouchableOpacity>
      </View>

      <View style={styles.separator}></View>

      <DrawerContentScrollView>
        <View
          className={`w-full flex flex-col space-y-7 items-center ${
            Platform.OS === 'ios' ? 'py-0' : 'py-12'
          }`}>
          {links.map(eachLink => (
            <View key={eachLink.id}>
              <Pressable
                className="flex w-full flex-row items-center space-x-7"
                onPress={() => screenNavigation.navigate(eachLink.name)}>
                <Icons
                  name={eachLink.icon_name}
                  size={hp(3)}
                  color={'#FF8000'}
                  style={''}
                />
                <View className="w-40 flex flex-row items-center justify-start">
                  <Text className="text-blue text-2xl">{eachLink.name}</Text>
                </View>
              </Pressable>
            </View>
          ))}
        </View>
      </DrawerContentScrollView>
    </CustomStatusBar>
  );
};

export default CustomDrawerContent;

const styles = StyleSheet.create({
  Header: {
    height: hp(7),
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: wp(7),
    paddingVertical: hp(1),
  },

  close_button: {
    alignSelf: 'flex-end',
  },

  separator: {
    borderWidth: hp(0.03),
    borderColor: '#9B9EAD',
  },
});
