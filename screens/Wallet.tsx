import {
  FlatList,
  Modal,
  Platform,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import React, {FC, useState} from 'react';
import CustomStatusBar from '../components/Statusbar';
import HomepageHeader from '../components/HomepageHeader';
import {ParamListBase, useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {hp, wp} from '../utils/globalVariables';
import Icons from '../utils/Iconsexport';
import numeral from 'numeral';
import useWallet from '../hooks/useWallet';
import NothingPaid from '../components/NothingPaid';

const Wallet: FC = (): JSX.Element => {
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();
  const [refresh, setRefresh] = useState<boolean>(false);
  const {data, refetch} = useWallet();
  const [Amount, setAmount] = useState<string>('');
  const [disabled, setDisabled] = useState<boolean>(false);
  const [modalVisible, setModalVisible] = useState<boolean>(false);

  //console.log(data);

  const formattedAmount = numeral(
    data?.payload?.user_balance?.wallet_amount,
  ).format('0,0.00');

  const incomingBalance = data?.payload?.balance_history?.filter(
    (value: any) => value?.entry === 'CR',
  );
  const outgoingBalance = data?.payload?.balance_history?.filter(
    (value: any) => value?.entry === 'DR',
  );

  //console.log(outgoingBalance);

  const refreshHandler = async () => {
    setRefresh(true);
    refetch();
    setTimeout(() => {
      setRefresh(false);
    }, 2000);
  };

  const fundWalletHandler = () => {
    setModalVisible(false);
    navigation.navigate('Wallet Method', {Amount});
    setAmount('');
  };

  return (
    <CustomStatusBar>
      {/* Homepage Header */}
      <HomepageHeader />
      {/* Main Page */}
      <View className="w-full px-6 py-3 flex flex-col items-center space-y-4">
        {/* Back function */}
        <Pressable
          onPress={() => navigation.goBack()}
          className="flex flex-row space-x-2 py-2 mt-2 items-center self-start">
          <Icons name={'arrowleft'} size={hp(2)} color={'#034273'} style={''} />
          <Text className="text-black font-medium">Wallet</Text>
        </Pressable>

        <ScrollView
          refreshControl={
            <RefreshControl refreshing={refresh} onRefresh={refreshHandler} />
          }
          className="mb-20">
          {/* User Wallet Info */}
          <View className="w-full flex flex-row items-center justify-between">
            <Text className="text-gray text-xl">Your Available Balance</Text>
            <Text className="text-4xl text-blue leading-relaxed font-bold">
              ₦{formattedAmount}
            </Text>
          </View>

          <View className="w-full p-2 my-5 border border-blue rounded-md flex flex-col space-y-2 items-center">
            <View className="w-full flex flex-row items-center justify-between">
              <Text className="text-gray text-base">Incoming Transactions</Text>
              <Pressable
                onPress={() => navigation.navigate('History')}
                className="flex flex-row items-center">
                <Text
                  style={{fontFamily: 'Roboto-Regular'}}
                  className="text-gray underline">
                  See All
                </Text>
                <Icons
                  name={'arrowright'}
                  size={hp(2)}
                  color={'#034273'}
                  style={''}
                />
              </Pressable>
            </View>

            {/* Incoming trans */}
            <View className="h-36 m-2">
              {incomingBalance?.length === 0 ? (
                <NothingPaid />
              ) : (
                <FlatList
                  data={incomingBalance?.reverse()?.slice(0, 10)}
                  //style={{height: hp(5)}}
                  renderItem={({item: wallet}) => (
                    <View className="w-auto mr-2 flex flex-col border border-blue p-1 rounded-xl">
                      {/* Render items based on date entered */}
                      <View className="flex flex-col w-auto items-end">
                        <Icons
                          name={'arrow-down-left'}
                          size={hp(3)}
                          color={'green'}
                          style={''}
                        />
                        <Text className="text-blue text-xl font-semibold leading-relaxed">
                          +₦{numeral(wallet?.price).format('0,0.00')}
                        </Text>
                      </View>

                      <View className="w-auto items-center flex flex-col">
                        <Text className="text-gray text-sm leading-relaxed">
                          {wallet?.payment_channel}
                        </Text>
                        <Text className="text-gray text-sm leading-relaxed">
                          {wallet?.created_at?.split('T')[0]}
                        </Text>
                      </View>
                    </View>
                  )}
                  keyExtractor={wallet => wallet?.id?.toString()}
                  //onRefresh={refreshHandler}
                  //refreshing={refresh}
                  horizontal={true}
                />
              )}
            </View>
          </View>

          <View className="w-full p-2 mb-3 border border-orange rounded-md flex flex-col items-center">
            <View className="w-full flex flex-row items-center justify-between">
              <Text className="text-gray text-base">Outgoing Transactions</Text>
              <Pressable
                onPress={() => navigation.navigate('History')}
                className="flex flex-row items-center">
                <Text
                  style={{fontFamily: 'Roboto-Regular'}}
                  className="text-gray underline">
                  See All
                </Text>
                <Icons
                  name={'arrowright'}
                  size={hp(2)}
                  color={'#034273'}
                  style={''}
                />
              </Pressable>
            </View>

            {/* Outgoing trans */}
            <View className="h-36 m-2">
              {outgoingBalance?.length === 0 ? (
                <NothingPaid />
              ) : (
                <FlatList
                  data={outgoingBalance?.reverse()?.slice(0, 10)}
                  //style={{height: hp(5)}}
                  renderItem={({item: wallet}) => (
                    <View className="w-auto mr-2 flex flex-col border border-orange p-1 rounded-xl">
                      {/* Render items based on date entered */}
                      <View className="flex flex-col w-auto items-end ">
                        <Icons
                          name={'arrow-up-right'}
                          size={hp(3)}
                          color={'red'}
                          style={''}
                        />
                        <Text className="text-orange text-xl font-semibold leading-relaxed">
                          -₦{numeral(wallet?.price).format('0,0.00')}
                        </Text>
                      </View>

                      <View className="w-auto items-center flex flex-col">
                        <Text className="text-gray text-sm leading-relaxed">
                          {wallet?.payment_channel}
                        </Text>
                        <Text className="text-gray text-sm leading-relaxed">
                          {wallet?.created_at?.split('T')[0]}
                        </Text>
                      </View>
                    </View>
                  )}
                  keyExtractor={wallet => wallet?.id?.toString()}
                  //onRefresh={refreshHandler}
                  //refreshing={refresh}
                  horizontal={true}
                />
              )}
            </View>
          </View>

          <Pressable
            //onPress={() => navigation.navigate('Wallet Method')}
            onPress={() => setModalVisible(true)}
            className="flex flex-row self-center justify-center items-center bg-orange w-2/3 h-14 border-orange rounded-xl px-4 opacity-80 ">
            <Text
              style={{fontFamily: 'Roboto-Regular'}}
              className="text-white text-2xl">
              Fund Wallet
            </Text>
          </Pressable>
        </ScrollView>
      </View>

      <View className="w-auto items-center justify-center flex flex-col">
        <Modal animationType="slide" transparent={true} visible={modalVisible}>
          <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
            <View style={styles.modalBackground}>
              <View
                className={`w-auto mx-6 px-4 h-auto ${
                  Platform.OS === 'ios' && Platform.Version <= '13.0'
                    ? 'mt-56'
                    : Platform.OS === 'android' && Platform.Version <= 29
                    ? 'mt-60'
                    : 'mt-80'
                } flex flex-col items-center justify-center border border-blue rounded-2xl bg-slate-100 opacity-80 self-center`}>
                <Pressable onPress={() => setModalVisible(false)}>
                  <Icons
                    name="close"
                    size={hp(4)}
                    color={'#FB6A0F'}
                    style={{
                      position: 'absolute',
                      top: Platform.OS === 'android' ? hp(1) : hp(1),
                      right:
                        Platform.OS === 'android' && Platform.Version <= 29
                          ? wp(-35)
                          : Platform.OS === 'ios' && Platform.Version <= '13.0'
                          ? wp(-35)
                          : wp(-40),
                    }}
                  />
                </Pressable>

                {/* Input Amount to Fund View */}
                <View className="px-4 py-10 w-auto ">
                  <Text className="text-base font-bold text-black">
                    Kindly input the amount you would like to fund in box below
                  </Text>

                  <TextInput
                    className={`outline-none flex items-center justify-center bg-slate-500 h-14 rounded-xl px-4 mb-5 text-xl my-3 text-white caret-white`}
                    value={numeral(Amount).format('0,0')}
                    onChangeText={name => setAmount(name)}
                    keyboardType="numeric"
                    inputMode="numeric"
                  />

                  <Pressable
                    onPress={fundWalletHandler}
                    className={`${
                      disabled ? 'bg-gray' : 'bg-orange'
                    } h-12 w-auto px-8 border-none rounded-3xl self-end justify-center items-center`}
                    disabled={disabled}>
                    <Text className="text-white text-xl">Proceed</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </Modal>
      </View>
    </CustomStatusBar>
  );
};

export default Wallet;

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    //marginTop: Platform.OS === 'ios' ? windowHeight * 0.05 : 0,
  },
});
