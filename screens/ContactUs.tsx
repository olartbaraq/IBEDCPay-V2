import {
  Image,
  Linking,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {FC} from 'react';
import CustomStatusBar from '../components/Statusbar';
import HomepageHeader from '../components/HomepageHeader';
import Icons from '../utils/Iconsexport';
import {hp, windowHeight, windowWidth} from '../utils/globalVariables';
import {ParamListBase, useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';

const gap = 12;
const itemPerRow = 3;
const totalGapSize = (itemPerRow - 1) * gap;
const childWidth = (windowWidth - totalGapSize) / itemPerRow;

const ContactUs: FC = (): JSX.Element => {
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();

  let phone = '';
  if (Platform.OS === 'ios') {
    phone = 'telprompt:${07001239999}';
  } else {
    phone = 'tel:${}';
  }

  const Channels = [
    {
      id: 1,
      name: 'Facebook',
      image: require('../assets/images/facebook.png'),
      link: 'https://www.facebook.com/ibedc.ng',
    },
    {
      id: 2,
      name: 'Instagram',
      image: require('../assets/images/instagram.png'),
      link: 'https://www.instagram.com/ibedc.ng',
    },
    {
      id: 3,
      name: 'Twitter',
      image: require('../assets/images/twitter.png'),
      link: 'https://www.twitter.com/ibedc_ng',
    },
  ];

  return (
    <CustomStatusBar>
      <HomepageHeader />
      {/* Back function */}
      <View className="w-full p-6 flex flex-col items-center space-y-2">
        <Pressable
          onPress={() => navigation.goBack()}
          className="flex flex-row space-x-2 items-center self-start">
          <Icons name={'arrowleft'} size={hp(2)} color={'#034273'} style={''} />
          <Text className="text-black font-medium">Contact Us</Text>
        </Pressable>
      </View>

      <View className="w-full px-6 my-5 flex flex-col items-start">
        <Text className="text-gray text-xl leading-relaxed">
          For Support and other enquires, Kindly reach us via our channels
          below:
        </Text>
      </View>

      <View className="w-full px-6 mb-6 flex flex-col items-center">
        <View className="w-full flex flex-row">
          <Text className="text-gray text-xl">Phone Number - </Text>
          <Text className="text-blue text-xl">07001239999</Text>
        </View>
        <View className="w-full flex flex-row">
          <Text className="text-gray text-xl">Email - </Text>
          <Text className="text-blue text-xl">customercare@ibedc.com</Text>
        </View>
      </View>

      <View style={styles.services_container}>
        {Channels.map(channel => (
          <View key={channel.id} style={styles.iconButton}>
            <Pressable
              onPress={() => {
                Linking.openURL(`${channel.link}`);
              }}
              className="flex flex-row items-center space-x-2">
              <View className="w-auto flex flex-col items-center">
                <Image
                  source={channel.image}
                  className={` ${
                    Platform.OS === 'android' ? 'w-24 h-24' : 'w-20 h-20'
                  }  self-center`}
                />

                <Text className="self-center text-xs text-black">
                  {channel.name}
                </Text>
              </View>
            </Pressable>
          </View>
        ))}
      </View>
    </CustomStatusBar>
  );
};

const styles = StyleSheet.create({
  services_container: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginVertical: gap / 3,
    marginHorizontal: gap / 3,
    marginTop: windowHeight * 0.01,
  },
  iconButton: {
    marginHorizontal: gap / 12,
    marginVertical: gap / 1,
    minWidth: childWidth,
    maxWidth: childWidth,
  },
});

export default ContactUs;
