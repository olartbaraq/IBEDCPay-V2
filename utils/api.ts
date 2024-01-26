import axios from 'axios';
import {app_secret, app_token} from '@env';
import {useAppDispatch, useAppSelector} from '../redux/storehook';
import {userSelector} from '../reduxfeatures/userSlice';
import {ToastAndroid} from 'react-native';
import {
  BillData,
  CustomerPaymentPostpaid,
  CustomerPaymentPrepaid,
} from '../types/typings';
import {updatePaymentPostpaid} from '../reduxfeatures/postpaidPaymentSlice';
import {updatePaymentPrepaid} from '../reduxfeatures/prepaidPaymentSlice';
import {updateBill} from '../reduxfeatures/billSlice';

const selectedUser = useAppSelector(userSelector);
const dispatch = useAppDispatch();

const fetchCustomerPayment = async () => {
  try {
    // Retrieve the stored authorization after login
    const authorization = selectedUser.authorization;
    const accounttype = selectedUser.customer.AccountType;
    const account_no = selectedUser.customer.FAccountNo;
    const METER_NO = selectedUser.customer.MeterNo;

    const headers = {
      Accept: 'application/json',
      'app-secret': app_secret,
      'app-token': app_token,
      Authorization: authorization,
    };

    // GET REQUEST
    const postResponse = await axios.get(
      `https://apiengine.ibedc.com:7443/api/v3ibedc_AUTH_token/authenticate/customerHistory/${accounttype.toLowerCase()}/${
        accounttype === 'Postpaid' ? account_no : METER_NO
      }`,
      {
        headers: headers,
      },
    );
    if (accounttype === 'Postpaid') {
      const customerPayment: CustomerPaymentPostpaid =
        postResponse.data.data.data;
      dispatch(updatePaymentPostpaid(customerPayment));
    }
    const customerPayment: CustomerPaymentPrepaid = postResponse.data.data.data;
    dispatch(updatePaymentPrepaid(customerPayment));
    return;
  } catch (error: any) {
    const errorBody = error.response.data;
    console.log('payment history error: ' + errorBody);
    // if (error.message === `AxiosError: Network Error`) {
    //   ToastAndroid.showWithGravityAndOffset(
    //     'Check your Internet connection',
    //     25,
    //     100,
    //     ToastAndroid.LONG,
    //     ToastAndroid.TOP,
    //   );
    // }
  }
};

export {fetchCustomerPayment};

const fetchCustomerBills = async () => {
  try {
    // Retrieve the stored authorization after login
    const authorization = selectedUser.authorization;
    const account_no = selectedUser.customer.FAccountNo;

    const headers = {
      Accept: 'application/json',
      'app-secret': app_secret,
      'app-token': app_token,
      Authorization: authorization,
    };

    // GET REQUEST
    const postResponse = await axios.get(
      `https://apiengine.ibedc.com:7443/api/v3ibedc_AUTH_token/authenticate/customerbills/${account_no}`,
      {
        headers: headers,
      },
    );

    const customerBills: BillData = postResponse.data.data.data;
    dispatch(updateBill(customerBills));
    return;
  } catch (error: any) {
    const errorBody = error.response.data;
    console.log('payment history error: ' + errorBody);
    // if (error.message === `AxiosError: Network Error`) {
    //   ToastAndroid.showWithGravityAndOffset(
    //     'Check your Internet connection',
    //     25,
    //     100,
    //     ToastAndroid.LONG,
    //     ToastAndroid.TOP,
    //   );
    // }
  }
};

export {fetchCustomerBills};
