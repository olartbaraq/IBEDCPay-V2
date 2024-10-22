import React, {FC} from 'react';
import {View, StyleSheet, Text, Pressable} from 'react-native';
import Icons from '../utils/Iconsexport';
import {hp, windowHeight, windowWidth} from '../utils/globalVariables';
import HomepageHeader from '../components/HomepageHeader';
import CustomStatusBar from '../components/Statusbar';
import {ParamListBase, useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {useAppSelector} from '../redux/storehook';
import {userSelector} from '../reduxfeatures/userSlice';

const History: FC = (): JSX.Element => {
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();
  const selectedUser = useAppSelector(userSelector);
  const accountType = selectedUser?.accountType;

  const PaymentHistoryHandler = () => {
    navigation.navigate('Payment History');
  };

  const BillsHistoryHandler = () => {
    navigation.navigate('Bill History');
  };

  const BalanceHandler = () => {
    navigation.navigate('Outstanding Balance');
  };
  const GetHistoryHandler = () => {
    navigation.navigate('Other Payment History');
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
          <Text className="text-black font-medium">History</Text>
        </Pressable>
      </View>

      <View style={styles.button_container}>
        <Pressable onPress={PaymentHistoryHandler} style={styles.each_buuton}>
          <Text style={styles.links}>Payment History</Text>
        </Pressable>
        {accountType === 'Postpaid' && (
          <Pressable onPress={BillsHistoryHandler} style={styles.each_buuton}>
            <Text style={styles.links}>Bills History</Text>
          </Pressable>
        )}

        <Pressable onPress={BalanceHandler} style={styles.each_buuton}>
          <Text style={styles.links}>Outstanding Balance</Text>
        </Pressable>

        <Pressable onPress={GetHistoryHandler} style={styles.each_buuton}>
          <Text style={styles.links}>Other payment History</Text>
        </Pressable>
      </View>
    </CustomStatusBar>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: windowHeight * 0.1,
  },

  payment_history: {
    position: 'absolute',
    top: 28,
    marginLeft: 45,
    color: '#034273',
    fontFamily: 'Roboto',
    fontWeight: '600',
  },

  button_container: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
  },

  each_buuton: {
    backgroundColor: '#EBEBEB',
    height: windowHeight * 0.06,
    justifyContent: 'center',
    textAlign: 'center',
    paddingHorizontal: windowWidth * 0.05,
    marginBottom: windowHeight * 0.03,
  },

  links: {
    color: '#034273',
    fontFamily: 'Roboto',
    fontWeight: '600',
    fontSize: 16,
  },

  auth: {
    color: '#FB6A0F',
    fontFamily: 'Roboto',
    fontWeight: '600',
    fontSize: 16,
  },

  authenticationContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    height: windowHeight * 0.5,
    width: windowWidth,
  },

  input: {
    width: windowWidth * 0.85,
    height: windowHeight * 0.06,
    borderWidth: 1,
    borderColor: '#034273',
    borderRadius: 5,
    paddingLeft: windowWidth * 0.04,
    marginVertical: windowHeight * 0.03,
    marginHorizontal: windowWidth * 0.07,
    alignItems: 'center',
    justifyContent: 'center',
    color: '#034273',
  },

  button: {
    backgroundColor: '#034273',
    width: windowWidth * 0.85,
    height: windowHeight * 0.06,
    marginVertical: windowHeight * 0.02,
    marginHorizontal: windowWidth * 0.07,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 15,
  },

  auth_text: {
    color: '#fff',
    fontSize: 16,
  },
});

export default History;
