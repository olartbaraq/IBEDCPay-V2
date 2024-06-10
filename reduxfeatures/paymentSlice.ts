import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {RootState} from '../redux/store';
import {InitiatePayment} from '../types/typings';

const initialState: InitiatePayment = {
  payload: {
    email: '',
    transaction_id: '',
    phone: '',
    amount: '',
    account_type: '',
    account_number: '',
    status: '',
    meter_no: '',
    customer_name: '',
    BUID: '',
    owner: '',
    latitude: '',
    longitude: '',
    source_type: '',
    user_id: '',
    id: '',
    sub_account: '',
  },
};

export const paymentSlice = createSlice({
  name: 'PAYMENT_DETAILS',
  initialState,
  reducers: {
    updatePayment: (state: any, action: PayloadAction<InitiatePayment>) => {
      state.payload = action.payload;
    },
    resetPayment: (state: any, action: PayloadAction<InitiatePayment>) => {
      initialState;
    },
  },
});

export const {updatePayment, resetPayment} = paymentSlice.actions;
export const paymentSelector = (state: RootState) => state.paymentReducer;
export default paymentSlice.reducer;
