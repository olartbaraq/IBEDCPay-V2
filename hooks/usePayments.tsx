import {useQuery} from 'react-query';
import axios from 'axios';
import {useAppSelector} from '../redux/storehook';
import {userSelector} from '../reduxfeatures/userSlice';
import {app_secret, app_token} from '@env';
import {User} from '../types/typings';
import {showMessage} from 'react-native-flash-message';

const fetchPayments = async (selectedUser: User, url: string) => {
  const headers = {
    Accept: 'application/json',
    appsecret: app_secret,
    apptoken: app_token,
    Authorization: `Bearer ${selectedUser.token}`,
  };

  try {
    const {data} = await axios.get(url, {headers: headers});
    // console.log(data?.data, url);
    return data?.payload?.data || data?.data;
  } catch (error: any) {
    const errorBody = error.response.data;
    console.log(errorBody);
    showMessage({
      message: `${errorBody.message}`,
      type: 'danger',
    });
  }
};

const usePayments = (url: string) => {
  const selectedUser = useAppSelector(userSelector);

  return useQuery('payments', () => fetchPayments(selectedUser, url));
};

export default usePayments;
