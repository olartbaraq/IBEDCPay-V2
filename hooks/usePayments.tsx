import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {useQuery} from 'react-query';
import axios from 'axios';
import {useAppDispatch, useAppSelector} from '../redux/storehook';
import {userSelector} from '../reduxfeatures/userSlice';
import {app_secret, app_token, get_history_url} from '@env';
import {User} from '../types/typings';
import {updatePaymentHistory} from '../reduxfeatures/customerPaymentSlice';
import {showMessage} from 'react-native-flash-message';

const fetchPayments = async (selectedUser: User, dispatch: any) => {
  const headers = {
    Accept: 'application/json',
    appsecret: app_secret,
    apptoken: app_token,
    Authorization: `Bearer ${selectedUser.token}`,
  };

  try {
    const {data} = await axios.get(get_history_url, {headers: headers});
    dispatch(updatePaymentHistory(data.payload.data));
    return data.payload.data;
  } catch (error: any) {
    const errorBody = error.response.data;
    showMessage({
      message: `${errorBody.message}`,
      type: 'danger',
    });
  }
};

const usePayments = () => {
  const selectedUser = useAppSelector(userSelector);
  const dispatch = useAppDispatch();

  return useQuery('payments', () => fetchPayments(selectedUser, dispatch));
};

export default usePayments;
