import React, {useState, FC, useMemo} from 'react';
import {View, Text, Pressable, FlatList} from 'react-native';
import {hp} from '../utils/globalVariables';
import HomepageHeader from '../components/HomepageHeader';
import NothingPaid from '../components/NothingPaid';
import {
  ParamListBase,
  useNavigation,
  useRoute,
  RouteProp,
} from '@react-navigation/native';
import CustomStatusBar from '../components/Statusbar';
import Icons from '../utils/Iconsexport';
import {StackNavigationProp} from '@react-navigation/stack';
import numeral from 'numeral';

const GetBalance: FC = (): JSX.Element => {
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();
  const route = useRoute<RouteProp<ParamListBase, 'otherHistory'>>();
  const {data, accountType} = route.params as any;
  const [groupedItems, setGroupedItems] = useState<
    {date: string; payments: any[]}[]
  >([]);

  useMemo(() => {
    const grouped: {[date: string]: any[]} = {};
    data?.slice(0, 15)?.forEach((payment: any) => {
      let date;
      if (accountType == 'Prepaid') {
        date = payment.TransactionDateTime.split(' ')[0];
      } else {
        date = payment.PayDate.split(' ')[0];
      }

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
  }, [data]);

  const spaceFour = (token: string): string => {
    const result = [];
    for (let i = 0; i < token.length; i++) {
      if (i % 4 === 0 && i != 0) {
        result.push(' ');
      }
      result.push(token[i]);
    }
    const finalStr = result.join('');
    return finalStr;
  };
  // const DetailsHandler = (payment: any) => {
  //   navigation.navigate('Payment Details Page', {payment: payment});
  // };

  return (
    <CustomStatusBar>
      <HomepageHeader />
      {/* Back function */}
      <View className="w-full p-6 flex flex-col items-center space-y-2">
        <Pressable
          onPress={() => navigation.goBack()}
          className="flex flex-row space-x-2 items-center self-start">
          <Icons name={'arrowleft'} size={hp(2)} color={'#034273'} style={''} />
          <Text className="text-black font-medium">Payment History</Text>
        </Pressable>
      </View>

      <View className="w-full px-6">
        {data?.length === 0 ? (
          <NothingPaid />
        ) : (
          <FlatList
            data={groupedItems}
            style={{height: hp(80)}}
            renderItem={({item}) => (
              <View className="w-full mb-5 flex flex-col space-y-3">
                {/* Render items based on date entered */}
                <Text className="text-orange text-sm -mb-5">{item.date}</Text>
                {item.payments.map((payment, index) => (
                  <Pressable
                    key={index}
                    // onPress={() => DetailsHandler(payment)}
                  >
                    <View className="w-full flex flex-row items-center justify-between h-16 my-2 px-5">
                      <View className="w-3/4 flex flex-col items-start space-y-2">
                        <Text className="text-blue text-xs leading-relaxed">
                          {accountType == 'Prepaid'
                            ? spaceFour(payment?.Token)
                            : payment?.receiptnumber}
                        </Text>

                        <Text className="text-blue text-xs leading-relaxed">
                          {accountType == 'Prepaid'
                            ? payment?.MeterNo
                            : payment?.AccountNo}
                        </Text>
                      </View>

                      <View className="w-full flex flex-col items-start">
                        <Text className="text-orange leading-loose text-lg">
                          ₦
                          {accountType == 'Prepaid'
                            ? numeral(payment?.Amount).format('0,0.00')
                            : numeral(payment?.Payments).format('0,0.00')}
                        </Text>

                        <Text className={`text-green-600`}>success</Text>
                      </View>
                    </View>
                    <View className="-mt-3 mb-2 w-full h-[1px] border-slate-200 border"></View>
                  </Pressable>
                ))}
              </View>
            )}
            keyExtractor={(item, index) => index.toString()}
          />
        )}
      </View>
    </CustomStatusBar>
  );
};

export default GetBalance;
