import {useQuery} from 'react-query';
import axios from 'axios';
import {useAppSelector} from '../redux/storehook';
import {userSelector} from '../reduxfeatures/userSlice';
import {app_secret, app_token, get_history_url} from '@env';
import {User} from '../types/typings';
import {showMessage} from 'react-native-flash-message';

const fetchPayments = async (selectedUser: User) => {
  const headers = {
    Accept: 'application/json',
    appsecret: app_secret,
    apptoken: app_token,
    Authorization: `Bearer ${selectedUser.token}`,
  };

  try {
    const {data} = await axios.get(get_history_url, {headers: headers});
    return data.payload.data;
  } catch (error: any) {
    const errorBody = error.response.data;
    console.log(errorBody);
    showMessage({
      message: `${errorBody.message}`,
      type: 'danger',
    });
  }
};

const usePayments = () => {
  const selectedUser = useAppSelector(userSelector);

  return useQuery('payments', () => fetchPayments(selectedUser));
};

export default usePayments;
