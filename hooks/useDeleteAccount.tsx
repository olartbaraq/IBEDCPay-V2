import {useMutation} from 'react-query';
import axios from 'axios';
import {app_secret, app_token, delete_account_url} from '@env';
import {showMessage} from 'react-native-flash-message';
import {useAppSelector} from '../redux/storehook';
import {userSelector} from '../reduxfeatures/userSlice';

const useDelete = () => {
  const selectedUser = useAppSelector(userSelector);

  // Define the mutation function for logging out
  const deleteAccountMutation = useMutation(async () => {
    const headers = {
      Accept: 'application/json',
      appsecret: app_secret,
      apptoken: app_token,
      Authorization: `Bearer ${selectedUser.token}`,
    };

    const body = {
      user_id: selectedUser.user.id,
    };

    // Make the POST request to logout endpoint
    try {
      const response = await axios.post(delete_account_url, body, {
        headers: headers,
      });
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

  return deleteAccountMutation;
};

export default useDelete;
