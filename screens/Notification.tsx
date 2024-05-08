import {
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {FC} from 'react';
import CustomStatusBar from '../components/Statusbar';
import useNotification from '../hooks/useNotification';
import HomepageHeader from '../components/HomepageHeader';
import Icons from '../utils/Iconsexport';
import {ParamListBase, useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {hp, wp} from '../utils/globalVariables';
import LoadingScreen from '../components/LoadingScreen';
import {showMessage} from 'react-native-flash-message';
import Clipboard from '@react-native-clipboard/clipboard';
import ShareRec from '../components/ShareRec';

const Notification: FC = (): JSX.Element => {
  const {data, isLoading, isSuccess, refetch} = useNotification();
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();

  //console.log(data);

  const copyToClipboard = (receipt: string) => {
    Clipboard.setString(receipt);
    showMessage({
      message: `Copied Successfully`,
      type: 'success',
    });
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
          <Text className="text-black font-medium">Notification</Text>
        </Pressable>
      </View>

      {isLoading ? <LoadingScreen /> : <></>}

      <ScrollView>
        {isSuccess ? (
          <View className="w-full px-6">
            {data?.map((payment, index) => (
              <View
                key={index}
                className="w-full mb-3 py-3 px-6 flex flex-col items-center space-y-2 border border-orange rounded-xl shadow-lg opacity-80">
                <View className="flex flex-col space-y-2 items-center">
                  <Text className="text-xl text-blue leading-relaxed">
                    {payment.receiptno}
                  </Text>
                  <View className="w-full flex flex-row space-x-4 items-center">
                    <TouchableOpacity
                      onPress={() => copyToClipboard(payment.receiptno)}>
                      <Icons
                        name={'copy'}
                        size={hp(3)}
                        color={'#034273'}
                        style={{marginRight: wp(4)}}
                      />
                    </TouchableOpacity>

                    <ShareRec token={payment.receiptno} />
                  </View>
                </View>
                <Text className="text-orange text-xl">
                  ₦{new Intl.NumberFormat().format(Number(payment.amount))}
                </Text>
                <Text className="text-blue text-xl">{payment.meter_no}</Text>
                <Text className="text-blue text-base">
                  {payment.customer_name}
                </Text>
              </View>
            ))}
          </View>
        ) : (
          <></>
        )}
      </ScrollView>
    </CustomStatusBar>
  );
};

export default Notification;
