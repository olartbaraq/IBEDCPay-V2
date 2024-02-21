import {StyleSheet, Text, View} from 'react-native';
import React, {FC} from 'react';
import {ParamListBase, RouteProp, useRoute} from '@react-navigation/native';
import CustomStatusBar from '../components/Statusbar';

const PaymentDetailsPage: FC = (): JSX.Element => {
  const route = useRoute<RouteProp<ParamListBase, 'Receipt'>>();
  const {payment} = route.params as any;

  return (
    <CustomStatusBar>
      <Text>{payment.amount}</Text>
      <Text>{payment.customer_name}</Text>
    </CustomStatusBar>
  );
};

export default PaymentDetailsPage;
