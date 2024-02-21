import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {RootState} from '../redux/store';
import {CustomerPayment} from '../types/typings';

const initialState: any[] = [];

export const customerPaymentSlice = createSlice({
  name: 'USER_PAYMENT_DETAILS',
  initialState,
  reducers: {
    updatePaymentHistory: (
      state: CustomerPayment[],
      action: PayloadAction<CustomerPayment>,
    ) => {
      const newPayment = action.payload;
      state.push(newPayment);
    },
    resetPaymentHistory: (state: CustomerPayment[]) => {
      state.splice(0, state.length);
    },
  },
});

export const {updatePaymentHistory, resetPaymentHistory} =
  customerPaymentSlice.actions;
export const customerPaymentSelector = (state: RootState) =>
  state.customerPaymentHistoryReducer;
export default customerPaymentSlice.reducer;
