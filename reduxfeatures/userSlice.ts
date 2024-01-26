import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {RootState} from '../redux/store';
import {User} from '../types/typings';

const initialState: User = {
  customer: {
    Surname: '',
    AccountType: '',
    FAccountNo: '',
    AccountNo: '',
    DSS_ID: '',
    MeterNo: '',
    Mobile: '',
    Email: '',
    Firstname: '',
    Address: '',
    State: '',
  },
  authorization: '',
};

export const userSlice = createSlice({
  name: 'USER_DETAILS',
  initialState,
  reducers: {
    updateUser: (state: any, action: PayloadAction<User>) => {
      state.customer = action.payload.customer;
      state.authorization = action.payload.authorization;
    },
    resetUser: (state: any, action: PayloadAction<User>) => {
      initialState;
    },
  },
});

export const {updateUser, resetUser} = userSlice.actions;
export const userSelector = (state: RootState) => state.userReducer;
export default userSlice.reducer;
