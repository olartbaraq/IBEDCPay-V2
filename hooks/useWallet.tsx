import {useQuery} from 'react-query';
import axios from 'axios';
import {useAppSelector} from '../redux/storehook';
import {userSelector} from '../reduxfeatures/userSlice';
import {app_secret, app_token, wallet_history_url} from '@env';
import {User} from '../types/typings';
import {showMessage} from 'react-native-flash-message';

const fetchWalletHistory = async (selectedUser: User) => {
  const headers = {
    Accept: 'application/json',
    appsecret: app_secret,
    apptoken: app_token,
    Authorization: `Bearer ${selectedUser.token}`,
  };

  try {
    const {data} = await axios.get(wallet_history_url, {headers: headers});
    return data;
  } catch (error: any) {
    const errorBody = error.response.data;
    showMessage({
      message: `${errorBody.message}`,
      type: 'danger',
    });
  }
};

const useWallet = () => {
  const selectedUser = useAppSelector(userSelector);

  return useQuery('walletHistory', () => fetchWalletHistory(selectedUser));
};

export default useWallet;
