import {useMutation} from 'react-query';
import axios from 'axios';
import {useAppSelector} from '../redux/storehook';
import {userSelector} from '../reduxfeatures/userSlice';
import {app_secret, app_token, log_out_url} from '@env';
import {showMessage} from 'react-native-flash-message';

const useLogout = () => {
  const selectedUser = useAppSelector(userSelector);

  // Define the mutation function for logging out
  const logoutMutation = useMutation(async () => {
    const headers = {
      Accept: 'application/json',
      appsecret: app_secret,
      apptoken: app_token,
      Authorization: `Bearer ${selectedUser.token}`,
    };

    const body = {
      email: selectedUser.user.email,
      authorization: selectedUser.token,
    };

    // Make the POST request to logout endpoint
    try {
      const response = await axios.post(log_out_url, body, {headers: headers});
      //console.log(response.data);
      return response.data;
    } catch (error: any) {
      const errorBody = error.response.data;
      // showMessage({
      //   message: `${errorBody.message}`,
      //   type: 'danger',
      // });
    }
  });

  return logoutMutation;
};

export default useLogout;
