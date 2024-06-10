import React, {FC} from 'react';
import {View, Pressable, Text, Platform, ScrollView} from 'react-native';
import Icons from '../utils/Iconsexport';
import {hp} from '../utils/globalVariables';
import {ParamListBase, useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import HomepageHeader from '../components/HomepageHeader';
import CustomStatusBar from '../components/Statusbar';
import useLogout from '../hooks/useLogout';
import {MoreLinks} from '../types/typings';
import DeviceInfo from 'react-native-device-info';

const More: FC = (): JSX.Element => {
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();
  const {mutate} = useLogout();

  let version = DeviceInfo.getVersion();
  //console.log(version);

  const ProfileHandler = () => {
    navigation.navigate('Profile');
  };
  const SettingsHandler = () => {
    navigation.navigate('Settings');
  };
  const PolicyHandler = () => {
    navigation.navigate('Policy');
  };
  const FAQHandler = () => {
    navigation.navigate('FAQ');
  };
  const FeedbackHandler = () => {
    navigation.navigate('Feedback');
  };
  const HelpHandler = () => {
    navigation.navigate('Contact Us');
  };
  const BalanceHandler = () => {
    navigation.navigate('Outstanding Balance');
  };
  const GetHistoryHandler = () => {
    navigation.navigate('Other Payment History');
  };

  const LogoutHandler = () => {
    mutate();
    setTimeout(() => {
      navigation.navigate('Sign In');
    }, 100);
  };

  const links: MoreLinks[] = [
    {
      id: 2,
      name: 'Profile',
      icon_name: 'account-settings',
      onPress: () => ProfileHandler(),
    },
    {
      id: 3,
      name: 'Settings',
      icon_name: 'profile',
      onPress: () => SettingsHandler(),
    },
    {
      id: 1,
      name: 'Policy',
      icon_name: 'policy',
      onPress: () => PolicyHandler(),
    },
    {id: 4, name: 'FAQ', icon_name: 'FAQ', onPress: () => FAQHandler()},
    {
      id: 7,
      name: 'Contact Us',
      icon_name: 'help',
      onPress: () => HelpHandler(),
    },
    {
      id: 8,
      name: 'Feedback',
      icon_name: 'feedback',
      onPress: () => FeedbackHandler(),
    },
    {
      id: 5,
      name: 'Outstanding Balance',
      icon_name: 'carryout',
      onPress: () => BalanceHandler(),
    },
    {
      id: 9,
      name: 'Get Payment History',
      icon_name: 'file-text',
      onPress: () => GetHistoryHandler(),
    },
    {
      id: 6,
      name: 'Log out',
      icon_name: 'logout',
      onPress: () => LogoutHandler(),
    },
  ];

  const deleteAccount = () => {
    navigation.navigate('Delete Account');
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
          <Text className="text-black font-medium">Menu</Text>
        </Pressable>
      </View>

      <View>
        <ScrollView contentContainerStyle={{alignItems: 'center'}}>
          <View
            className={`w-full h-auto flex flex-col ${
              Platform.OS === 'android' && Platform.Version <= 29
                ? 'space-y-4'
                : Platform.OS === 'ios' && Platform.Version <= '13.0'
                ? 'space-y-4'
                : 'space-y-4'
            } items-start p-5`}>
            {links.map(eachLink => (
              <View key={eachLink.id}>
                <Pressable
                  className="flex w-full flex-row items-center space-x-7"
                  onPress={eachLink.onPress}>
                  <Icons
                    name={eachLink.icon_name}
                    size={
                      Platform.OS === 'android' && Platform.Version <= 29
                        ? hp(2.3)
                        : Platform.OS === 'ios' && Platform.Version <= '13.0'
                        ? hp(2.3)
                        : hp(2.5)
                    }
                    color={'#FF8000'}
                    style={''}
                  />
                  <View className="w-64 flex flex-row items-center justify-start">
                    <Text
                      className={`text-blue ${
                        Platform.OS === 'android' && Platform.Version <= 29
                          ? 'text-base'
                          : Platform.OS === 'ios' && Platform.Version <= '13.0'
                          ? 'text-base'
                          : 'text-xl'
                      }`}>
                      {eachLink.name}
                    </Text>
                  </View>
                </Pressable>
              </View>
            ))}
          </View>

          <View className="w-full h-auto items-center p-6 ">
            <Pressable
              className="flex w-full flex-row justify-center items-center space-x-3"
              onPress={deleteAccount}>
              <Icons name={'delete'} size={hp(3)} color={'red'} style={''} />
              <Text className="text-red-600 text-2xl">Delete Account</Text>
            </Pressable>
            <Text className="text-gray text-start mt-10">
              Version {version}
            </Text>
          </View>
        </ScrollView>
      </View>
    </CustomStatusBar>
  );
};

export default More;
