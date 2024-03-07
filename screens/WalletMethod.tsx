import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {FC, useState} from 'react';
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
import {WalletFundingParams} from '../types/typings';
import numeral from 'numeral';
import {useAppSelector} from '../redux/storehook';
import {userSelector} from '../reduxfeatures/userSlice';
import Clipboard from '@react-native-clipboard/clipboard';
import {showMessage} from 'react-native-flash-message';

const WalletMethod: FC = (): JSX.Element => {
  const selectedUser = useAppSelector(userSelector);
  const navigation = useNavigation<StackNavigationProp<ParamListBase>>();
  const route = useRoute<RouteProp<ParamListBase, 'Wallet Funding'>>();
  const {Amount} = route.params as WalletFundingParams;
  const [copiedText, setCopiedText] = useState('');

  const copyToClipboard = () => {
    Clipboard.setString(`${selectedUser.account.account_no}`);
    showMessage({
      message: `Copied Successfully`,
      type: 'success',
    });
  };

  // const fetchCopiedText = async () => {
  //   const text = await Clipboard.getString();
  //   setCopiedText(text);
  // };

  return (
    <CustomStatusBar>
      <HomepageHeader />
      {/* Back function */}
      <View className="w-full px-6 py-6 flex flex-col items-center space-y-2">
        <Pressable
          onPress={() => navigation.goBack()}
          className="flex flex-row space-x-2 items-center self-start">
          <Icons name={'arrowleft'} size={hp(2)} color={'#034273'} style={''} />
          <Text className="text-black font-medium">Payment Option</Text>
        </Pressable>
      </View>

      <Text className="w-full px-6 flex flex-row items-center">
        <Text className="text-gray text-lg">Kindly pay </Text>
        <Text className="text-xl font-bold text-black">
          ₦{numeral(Amount).format('0,0.00')}{' '}
        </Text>
        <Text className="text-gray text-lg">
          to your personal IBEDCPay account shown below and click "Confirm
          Transfer":
        </Text>
      </Text>

      {/* Account Details */}
      <View className="w-full px-6 py-3 flex flex-col mt-12 items-center">
        <View className="w-full flex mb-2 flex-col items-start space-y-2">
          <Text className="text-orange text-2xl leading-relaxed">
            Account Details:
          </Text>
          <Text className="text-xl text-gray">
            {selectedUser.account.account_name}
          </Text>
          <View className="flex flex-row space-x-2 items-center">
            <Text className="text-3xl text-black font-bold">
              {selectedUser.account.account_no}
            </Text>

            <TouchableOpacity onPress={copyToClipboard}>
              <Icons name={'copy'} size={hp(3)} color={'gray'} style={''} />
            </TouchableOpacity>
          </View>
          <Text className="text-xl text-gray">
            {selectedUser.account.bank_name}
          </Text>
        </View>

        <Pressable
          onPress={() => navigation.navigate('Wallet')}
          className="w-auto items-center justify-center border-none rounded-3xl bg-orange h-14 px-4 mt-6">
          <Text className="text-xl text-white">Confirm Transfer</Text>
        </Pressable>
      </View>
    </CustomStatusBar>
  );
};

export default WalletMethod;

const styles = StyleSheet.create({});
