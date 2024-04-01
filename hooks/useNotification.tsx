import {useQuery} from 'react-query';
import axios from 'axios';
import {useAppSelector} from '../redux/storehook';
import {userSelector} from '../reduxfeatures/userSlice';
import {app_secret, app_token, notification_url} from '@env';
import {NotificationParams, User} from '../types/typings';
import {showMessage} from 'react-native-flash-message';

const fetchNotifications = async (selectedUser: User) => {
  const headers = {
    Accept: 'application/json',
    appsecret: app_secret,
    apptoken: app_token,
    Authorization: `Bearer ${selectedUser.token}`,
  };

  try {
    const {data}: NotificationParams = await axios.get(notification_url, {
      headers: headers,
    });
    return data?.payload?.token;
  } catch (error: any) {
    const errorBody = error.response.data;
    showMessage({
      message: `${errorBody.message}`,
      type: 'danger',
    });
  }
};

const useNotification = () => {
  const selectedUser = useAppSelector(userSelector);

  return useQuery('notifications', () => fetchNotifications(selectedUser));
};

export default useNotification;
