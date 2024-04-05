import {Pressable, Text, View} from 'react-native';
import React, {FC, useEffect, useMemo, useState} from 'react';
import CustomStatusBar from '../components/Statusbar';
import HomepageHeader from '../components/HomepageHeader';
import Icons from '../utils/Iconsexport';
import {hp} from '../utils/globalVariables';
import {ParamListBase, useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import EncryptedStorage from 'react-native-encrypted-storage';

const Settings: FC = (): JSX.Element => {
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();

  const [Bio, setBioStored] = useState<string | null>('');
  const [toggleIconOff, setToggleIconOff] = useState<boolean>(false);
  const [useBio, setUseBio] = useState<boolean>(false);

  const toggleNotificationVisibility = async () => {
    setToggleIconOff(prevValue => !prevValue);
    setUseBio(prevValue => !prevValue);
    EncryptedStorage.setItem('useBio', JSON.stringify(useBio));
    //console.log('useBio in settings', JSON.stringify(useBio));
  };

  useMemo(() => {
    const fetchBio = async () => {
      try {
        const bioStored = await Promise.resolve(
          EncryptedStorage.getItem('useBio'),
        );
        //console.log('biostored is', bioStored);
        setBioStored(bioStored);
      } catch (error) {
        console.log(error);
      }
    };
    fetchBio();
  }, [useBio]);

  return (
    <CustomStatusBar>
      <HomepageHeader />
      {/* Back function */}
      <View className="w-full px-6 py-6 flex flex-col items-center space-y-2">
        <Pressable
          onPress={() => navigation.goBack()}
          className="flex flex-row space-x-2 items-center self-start">
          <Icons name={'arrowleft'} size={hp(2)} color={'#034273'} style={''} />
          <Text className="text-black font-medium">Settings</Text>
        </Pressable>
      </View>

      <View className="w-full flex flex-row items-center justify-between px-6">
        <View className="w-auto flex flex-row items-center space-x-4">
          <View className="w-14 h-14 rounded-xl items-center justify-center bg-slate-100">
            <Icons
              name={'notifications'}
              size={hp(3)}
              color={'#034273'}
              style={''}
            />
          </View>

          <Text
            className="text-blue text-xl leading-relaxed"
            style={{fontFamily: 'Roboto'}}>
            Biometric Login
          </Text>
        </View>

        <View>
          <Pressable onPress={toggleNotificationVisibility}>
            <Icons
              name={
                Bio === 'false' || Bio === null ? 'toggle-off' : 'toggle-on'
              }
              size={hp(7)}
              color={Bio === 'false' || Bio === null ? '#FB6A0F' : '#034273'}
              style={''}
            />
          </Pressable>
        </View>
      </View>
    </CustomStatusBar>
  );
};

export default Settings;
