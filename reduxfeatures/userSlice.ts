import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {RootState} from '../redux/store';
import {User} from '../types/typings';

const initialState: User = {
  user: {
    id: 0,
    name: '',
    email: '',
    phone: '',
    user_code: '',
    email_verified_at: '',
    meter_no_primary: '',
  },
  token: '',
  wallet: {
    id: 0,
    user_id: '',
    wallet_amount: '',
  },
  location: {
    latitude: '',
    longitude: '',
  },
  accountType: '',
  account: {
    account_no: '',
    account_name: '',
    bank_name: '',
  },
};

export const userSlice = createSlice({
  name: 'USER_DETAILS',
  initialState,
  reducers: {
    updateUser: (state: any, action: PayloadAction<Partial<User>>) => {
      Object.assign(state, action.payload);
    },
    resetUser: (state: any, action: PayloadAction<User>) => {
      initialState;
    },
  },
});

export const {updateUser, resetUser} = userSlice.actions;
export const userSelector = (state: RootState) => state.userReducer;
export default userSlice.reducer;
