import React, {useState, useEffect, FC} from 'react';
import {View, StyleSheet, Text, Pressable, FlatList} from 'react-native';
import HomepageHeader from '../components/HomepageHeader';
import {hp, windowHeight, windowWidth} from '../utils/globalVariables';
import {bill_history} from '@env';
import {ParamListBase, useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LoadingScreen from '../components/LoadingScreen';
import CustomStatusBar from '../components/Statusbar';
import usePayments from '../hooks/usePayments';
import {StackNavigationProp} from '@react-navigation/stack';
import Icons from '../utils/Iconsexport';

const BillsHistory: FC = (): JSX.Element => {
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();
  const [refresh, setRefresh] = useState<boolean>(false);
  const {data, refetch} = usePayments(bill_history);

  const BackHandler = () => {
    navigation.goBack();
  };

  const BillDetailsHandler = (bill: any) => {
    navigation.navigate('Bill Details', {bill: bill});
  };

  const refreshHandler = async () => {
    setRefresh(true);
    refetch();
    setTimeout(() => {
      setRefresh(false);
    }, 2000);
  };

  return (
    <CustomStatusBar>
      <HomepageHeader />
      {/* Back function */}
      <View className="w-full p-6 flex flex-col items-center space-y-2">
        <Pressable
          onPress={() => navigation.goBack()}
          className="flex flex-row space-x-2 items-center self-start">
          <Icons name={'arrowleft'} size={hp(2)} color={'#034273'} style={''} />
          <Text className="text-black font-medium">Bill History</Text>
        </Pressable>
      </View>

      <View style={styles.bills_details_container}>
        <FlatList
          data={data?.slice(0, 15)}
          renderItem={({item: bill}) => (
            <Pressable
              key={bill.BillID}
              onPress={() => BillDetailsHandler(bill)}>
              <View style={styles.bills_details}>
                <View style={styles.first_row}>
                  <View>
                    <Text style={styles.trans_id}> Bill ID</Text>
                    <Text style={styles.real_values}>
                      {' '}
                      {bill.BillID.split('-').slice(0, 2).join('-')}...
                    </Text>
                  </View>

                  <View style={styles.second_row_column}>
                    <Text style={styles.trans_id}> Month</Text>
                    <Text style={styles.real_values}>
                      {' '}
                      {bill.BillMonthName}{' '}
                    </Text>
                  </View>
                </View>

                <View style={styles.first_row}>
                  <View>
                    <Text style={styles.trans_id}> Bill Date</Text>
                    <Text style={styles.real_values}>
                      {' '}
                      {bill.Billdate.split(' ')[0]}
                    </Text>
                  </View>

                  <View style={styles.second_row_column}>
                    <Text style={styles.trans_id}> Amount Charged</Text>
                    <Text style={styles.real_values}>
                      {' '}
                      ₦
                      {new Intl.NumberFormat().format(
                        Number(bill.CurrentChgTotal) + Number(bill.VAT),
                      )}
                    </Text>
                  </View>
                </View>

                <View style={styles.first_row}>
                  <View>
                    <Text style={styles.trans_id}> Rate</Text>
                    <Text style={styles.real_values}> ₦{bill.Rate}</Text>
                  </View>

                  <View style={styles.second_row_column}>
                    <Text style={styles.trans_id}> Total Due</Text>
                    <Text style={styles.real_values}>
                      {' '}
                      ₦{new Intl.NumberFormat().format(Number(bill.TotalDue))}
                    </Text>
                  </View>
                </View>
              </View>
            </Pressable>
          )}
          keyExtractor={bill => bill.BillID.toString()}
          onRefresh={refreshHandler}
          refreshing={refresh}
        />
      </View>
    </CustomStatusBar>
  );
};

const styles = StyleSheet.create({
  billshistory: {
    position: 'absolute',
    top: windowHeight * 0.032,
    left: windowWidth * 0.07,
    marginLeft: windowWidth * 0.05,
    color: '#034273',
    fontFamily: 'Roboto',
    fontWeight: '600',
  },

  bills_details_container: {
    height: windowHeight * 0.82,
    width: windowWidth,
    // marginTop: windowHeight * 0.08,
    flexDirection: 'column',
    justifyContent: 'flex-start',
  },

  bills_details: {
    height: windowHeight * 0.25,
    backgroundColor: '#034273',
    marginBottom: windowHeight * 0.02,
    marginHorizontal: windowWidth * 0.05,
    borderRadius: 10,
    paddingHorizontal: windowWidth * 0.07,
    paddingVertical: windowWidth * 0.05,
    flexDirection: 'column',
    justifyContent: 'space-between',
  },

  first_row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  download_icon: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'absolute',
    left: windowWidth * 0.4,
  },

  second_row_column: {
    position: 'absolute',
    left: windowWidth * 0.5,
  },

  download_text: {
    position: 'absolute',
    left: windowWidth * 0.1,
    color: '#fff',
    fontFamily: 'Roboto',
    fontWeight: '500',
  },

  trans_id: {
    color: '#fff',
    fontFamily: 'Roboto',
    fontWeight: '100',
  },

  real_values: {
    color: '#fff',
    fontFamily: 'Roboto',
    fontWeight: '900',
  },

  real_values_orange: {
    color: '#FB6A0F',
    fontFamily: 'Roboto',
    fontWeight: '900',
  },
});

export default BillsHistory;
