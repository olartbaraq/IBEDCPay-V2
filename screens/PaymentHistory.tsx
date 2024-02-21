import React, {useState, FC, useEffect} from 'react';
import {View, StyleSheet, Text, Pressable, FlatList} from 'react-native';
import {hp, windowHeight, windowWidth} from '../utils/globalVariables';
import HomepageHeader from '../components/HomepageHeader';
import NothingPaid from '../components/NothingPaid';
import {ParamListBase, useNavigation} from '@react-navigation/native';
import CustomStatusBar from '../components/Statusbar';
import Icons from '../utils/Iconsexport';
import {StackNavigationProp} from '@react-navigation/stack';
import {useAppSelector} from '../redux/storehook';
import {customerPaymentSelector} from '../reduxfeatures/customerPaymentSlice';
import {CustomerPayment} from '../types/typings';
import numeral from 'numeral';

type GroupedItems = {[dateEntered: string]: any[]};

const PaymentHistory: FC = (): JSX.Element => {
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();
  const [refresh, setRefresh] = useState(false);
  const paymentHistory = useAppSelector(customerPaymentSelector);
  const [groupedItems, setGroupedItems] = useState<
    {date: string; payments: any[]}[]
  >([]);
  //console.log(paymentHistory);

  useEffect(() => {
    const grouped: {[date: string]: any[]} = {};
    paymentHistory[0]?.slice(0, 15)?.forEach((payment: any) => {
      const date = payment.date_entered.split(' ')[0]; // Assuming date_entered format is 'YYYY-MM-DD HH:MM:SS'
      if (!grouped[date]) {
        grouped[date] = [];
      }
      grouped[date].push(payment);
    });
    const groupedItemsArray = Object.keys(grouped).map(date => ({
      date,
      payments: grouped[date],
    }));
    setGroupedItems(groupedItemsArray);
  }, [paymentHistory]);

  const DetailsHandler = (payment: any) => {
    navigation.navigate('Payment Details Page', {payment: payment});
  };
  const refreshHandler = async () => {
    setRefresh(true);

    setTimeout(() => {
      setRefresh(false);
    }, 2000);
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
          <Text className="text-black font-medium">Payment History</Text>
        </Pressable>
      </View>

      <View className="w-full px-6">
        {paymentHistory[0]?.length === 0 ? (
          <NothingPaid />
        ) : (
          <FlatList
            data={groupedItems}
            style={{height: hp(80)}}
            renderItem={({item}) => (
              <View className="w-full mb-5 flex flex-col space-y-3">
                {/* Render items based on date entered */}
                <Text className="text-orange text-sm -mb-5">{item.date}</Text>
                {item.payments.map(payment => (
                  <Pressable
                    key={payment.transaction_id}
                    onPress={() => DetailsHandler(payment)}>
                    <View className="w-full flex flex-row items-center justify-between h-16 my-2 px-5">
                      <View className="w-3/4 flex flex-col items-start space-y-0">
                        <Text className="text-blue text-xs leading-relaxed">
                          {payment?.customer_name}
                        </Text>
                        {payment?.account_type === 'Prepaid' ? (
                          <Text className="text-blue text-xs leading-relaxed">
                            {payment?.meter_no}
                          </Text>
                        ) : (
                          <Text className="text-blue text-xs leading-relaxed">
                            {payment?.account_number}
                          </Text>
                        )}
                      </View>

                      <View className="w-full flex flex-col items-start">
                        <Text className="text-orange leading-loose text-lg">
                          ₦{numeral(payment?.amount).format('0,0.00')}
                        </Text>

                        <Text
                          className={`${
                            payment.status === 'pending' ? 'text-orange' : ''
                          } ${
                            payment.status === 'processing' ? 'text-blue' : ''
                          } ${
                            payment.status === 'success' ? 'text-green-600' : ''
                          } ${
                            payment.status === 'started'
                              ? 'text-violet-600'
                              : ''
                          } ${
                            payment.status === 'failed' ? 'text-red-600' : ''
                          }`}>
                          {payment?.status}
                        </Text>
                      </View>
                    </View>
                    <View className="-mt-3 mb-2 w-full h-[1px] border-slate-200 border"></View>
                  </Pressable>
                ))}
              </View>
            )}
            keyExtractor={(item, index) => index.toString()}
            onRefresh={refreshHandler}
            refreshing={refresh}
          />
        )}
      </View>
    </CustomStatusBar>
  );
};

export default PaymentHistory;
