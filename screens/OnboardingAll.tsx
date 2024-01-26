import React, {FC, useEffect} from 'react';
import {
  View,
  ImageBackground,
  StyleSheet,
  Image,
  Text,
  StatusBar,
} from 'react-native';
import Swiper from 'react-native-swiper';
import Icons from '../utils/Iconsexport';
import {wp, hp} from '../utils/globalVariables';
import {ParamListBase, useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';

const OnboardingAll: FC = (): React.JSX.Element => {
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();

  useEffect(() => {
    const autoRedirect = () => {
      setTimeout(() => {
        navigation.navigate('Sign In');
      }, 7000);
    };

    autoRedirect();
  }, []);

  return (
    <>
      {/* <StatusBar backgroundColor="#fff" barStyle={'dark-content'} /> */}
      <Swiper
        autoplay={true}
        autoplayTimeout={2.5}
        removeClippedSubviews={false}
        dotStyle={{
          backgroundColor: '#FF9900',
          width: wp(2),
          height: hp(1),
          borderRadius: 5,
        }}
        activeDotStyle={{
          width: wp(2),
          height: hp(1),
          borderRadius: 5,
          backgroundColor: 'white',
        }}>
        <ImageBackground
          testID="firstBackground"
          source={require('../assets/images/backgroundImage1.png')}
          style={styles.image}
          resizeMode="cover">
          <View className="w-full p-4 mt-10 flex flex-col space-y-20 items-center">
            <Image
              source={require('../assets/images/white_logo.png')}
              resizeMode="contain"
            />
            <View className="w-full flex flex-row space-x-2 items-center">
              <View className="w-3/4 items-center">
                <Text className="text-xl leading-relaxed text-white">
                  Our customers can now pay their bills easily from the comfort
                  of their home.
                </Text>
              </View>
              <View className="h-20 w-20 bg-slate-100 rounded-full border-transparent justify-center items-center">
                <Icons
                  name={'notifications-red'}
                  size={hp(4.5)}
                  color={'#FB6A0F'}
                  style={''}
                />
              </View>
            </View>
          </View>
        </ImageBackground>
        <ImageBackground
          testID="secondBackground"
          source={require('../assets/images/BackgroundImage2.png')}
          style={styles.image}
          resizeMode="cover">
          <View className="w-full p-4 mt-10 flex flex-col space-y-20 items-center">
            <Image
              source={require('../assets/images/white_logo.png')}
              resizeMode="contain"
            />
            <View className="w-full flex flex-row space-x-2 items-center">
              <View className="w-3/4 items-center">
                <Text className="text-xl leading-relaxed text-white">
                  Personalize your experience by choosing your preferred payment
                  platform.
                </Text>
              </View>
              <View className="h-20 w-20 bg-slate-100 rounded-full border-transparent justify-center items-center">
                <Icons
                  name={'notifications-red'}
                  size={hp(4.5)}
                  color={'#FB6A0F'}
                  style={''}
                />
              </View>
            </View>
          </View>
        </ImageBackground>
        <ImageBackground
          testID="thirdBackground"
          source={require('../assets/images/BackgroundImage3.png')}
          style={styles.image}
          resizeMode="cover">
          <View className="w-full p-4 mt-10 flex flex-col space-y-20 items-center">
            <Image
              source={require('../assets/images/white_logo.png')}
              resizeMode="contain"
            />
            <View className="w-full flex flex-row space-x-2 items-center">
              <View className="w-3/4 items-center">
                <Text className="text-xl leading-relaxed text-white">
                  Experience a whole new world, simplified. Payment brought to
                  your doorstep.
                </Text>
              </View>
              <View className="h-20 w-20 bg-slate-100 rounded-full border-transparent justify-center items-center">
                <Icons
                  name={'notifications-red'}
                  size={hp(4.5)}
                  color={'#FB6A0F'}
                  style={''}
                />
              </View>
            </View>
          </View>
        </ImageBackground>
      </Swiper>
    </>
  );
};

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: '100%',
    alignSelf: 'center',
    justifyContent: 'center',
    paddingHorizontal: wp(0),
  },
});

export default OnboardingAll;
