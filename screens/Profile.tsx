import {Pressable, StyleSheet, Text, View} from 'react-native';
import React, {FC} from 'react';
import CustomStatusBar from '../components/Statusbar';
import HomepageHeader from '../components/HomepageHeader';
import {ParamListBase, useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import Icons from '../utils/Iconsexport';
import {hp} from '../utils/globalVariables';
import {useAppSelector} from '../redux/storehook';
import {userSelector} from '../reduxfeatures/userSlice';
import {ProfileParams} from '../types/typings';

const Profile: FC = (): JSX.Element => {
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();
  const selectedUser = useAppSelector(userSelector);

  const ProfileInfo: ProfileParams[] = [
    {
      id: 1,
      title: 'Account Number',
      value: `${selectedUser.account.account_no}`,
    },
    {id: 2, title: 'Name', value: `${selectedUser.user.name}`},
    {id: 3, title: 'Email', value: `${selectedUser.user.email}`},
    {id: 4, title: 'Mobile Phone', value: `${selectedUser.user.phone}`},
    {id: 5, title: 'Address', value: `${'Not yet filled'}`},
  ];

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
    </CustomStatusBar>
  );
};

export default Profile;

const styles = StyleSheet.create({});
