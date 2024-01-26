import {FC, useEffect} from 'react';
import {Image, StatusBar, View} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
  ReduceMotion,
} from 'react-native-reanimated';
import {ParamListBase, useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';

const duration = 2000;

const SplashScreen: FC = (): React.JSX.Element => {
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();

  const defaultAnim = useSharedValue(0);

  const animatedDefault = useAnimatedStyle(() => ({
    transform: [
      {scale: defaultAnim.value + 0.1},
      {translateY: defaultAnim.value + 150},
      // {translateX: defaultAnim.value - 1},
    ],
  }));

  useEffect(() => {
    (defaultAnim.value = withTiming(defaultAnim.value + 0.5, {
      duration,
      easing: Easing.inOut(Easing.ease),
      reduceMotion: ReduceMotion.System,
    })),
      setTimeout(() => navigation.navigate('Onboarding'), 3000);
  }, []);

  return (
    <View className="items-center justify-center">
      <StatusBar backgroundColor="#ffffff" barStyle={'dark-content'} />
      <Animated.View className="items-center w-full" style={animatedDefault}>
        <Image
          source={require('../assets/images/ibedcpaysplash.png')}
          className="size-10 self-center"
        />
      </Animated.View>
    </View>
  );
};

export default SplashScreen;
