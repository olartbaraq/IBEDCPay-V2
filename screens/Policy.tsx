import React, {FC} from 'react';
import {View, StyleSheet, Text, Alert, Pressable, Linking} from 'react-native';
import {hp, windowHeight, windowWidth} from '../utils/globalVariables';
import Icons from '../utils/Iconsexport';
import {useNavigation} from '@react-navigation/native';
import CustomStatusBar from '../components/Statusbar';
import HomepageHeader from '../components/HomepageHeader';

const Policy: FC = (): JSX.Element => {
  const navigation = useNavigation();

  const PrivacyHandler = () => {
    Linking.openURL(`https://ibedc.com/privacy`);
  };

  const TermsHandler = () => {
    Linking.openURL('https://ibedc.com/terms-of-service');
  };

  const LegalData = [
    {
      id: 1,
      name: 'Privacy Policy',
      icon_name: 'book-open',
      onPress: PrivacyHandler,
    },
    {
      id: 2,
      name: 'Terms and Condition',
      icon_name: 'book-bookmark',
      onPress: TermsHandler,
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
          <Text className="text-black font-medium">Policy</Text>
        </Pressable>
      </View>

      <View style={styles.settings_container}>
        {LegalData.map(setting => (
          <Pressable onPress={setting.onPress} key={setting.id}>
            <View style={styles.each_settings}>
              <View style={styles.left_path}>
                <View style={styles.icon_body}>
                  <Icons
                    name={setting.icon_name}
                    size={hp(3)}
                    color={'#FB6A0F'}
                    style={''}
                  />
                </View>

                <Text style={styles.settings_name}>{setting.name}</Text>
              </View>

              <View>
                <Icons
                  name={'chevron-right'}
                  size={hp(2)}
                  color={'gray'}
                  style={''}
                />
              </View>
            </View>
          </Pressable>
        ))}
      </View>
    </CustomStatusBar>
  );
};

const styles = StyleSheet.create({
  settings_text: {
    marginLeft: 20,
    marginTop: 20,
    color: '#000',
    fontFamily: 'Roboto',
    fontSize: 17,
    fontWeight: 'bold',
  },

  settings_container: {
    marginTop: windowHeight * 0.05,
  },

  each_settings: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: windowWidth * 0.9,
    height: windowHeight * 0.085,
    marginLeft: 20,
  },

  left_path: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  icon_body: {
    backgroundColor: '#EFEFEF',
    height: windowHeight * 0.07,
    width: windowWidth * 0.16,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 30,
  },

  settings_name: {
    color: '#1D3A70',
    fontFamily: 'Roboto',
    fontSize: 16,
    fontWeight: '400',
  },
});

export default Policy;
