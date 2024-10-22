import {Pressable, StyleSheet, Text, View} from 'react-native';
import React, {FC} from 'react';
import CustomStatusBar from '../components/Statusbar';
import HomepageHeader from '../components/HomepageHeader';
import Icons from '../utils/Iconsexport';
import {hp} from '../utils/globalVariables';
import {
  ParamListBase,
  RouteProp,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import numeral from 'numeral';

const Balance: FC = (): JSX.Element => {
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();
  const route = useRoute<RouteProp<ParamListBase, 'Balance'>>();
  const {balance, accountType} = route.params as any;
  console.log(balance);
  return (
    <CustomStatusBar>
      <HomepageHeader />

      {/* Back function */}
      <View className="w-full px-6 py-6 flex flex-col items-center space-y-2">
        <Pressable
          onPress={() => navigation.goBack()}
          className="flex flex-row space-x-2 items-center self-start">
          <Icons name={'arrowleft'} size={hp(2)} color={'#034273'} style={''} />
          <Text className="text-black font-medium">Balance</Text>
        </Pressable>
      </View>

      {/* Main Page */}
      <View className="w-full flex flex-col items-center mt-20">
        <Text className="text-blue text-2xl leading-relaxed">
          Your Outstanding Balance is
        </Text>
        {accountType === 'Prepaid' ? (
          <Text className="text-orange text-4xl">
            ₦{numeral(balance?.Balance).format('0,0.00')}
          </Text>
        ) : (
          <Text className="text-orange text-4xl">
            ₦{numeral(balance).format('0,0.00')}
          </Text>
        )}
      </View>
    </CustomStatusBar>
  );
};

export default Balance;

const styles = StyleSheet.create({});
