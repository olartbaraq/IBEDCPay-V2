import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {RootState} from '../redux/store';
import {CustomerPaymentPrepaid} from '../types/typings';

const initialState: CustomerPaymentPrepaid[] = [
  {
    TransactionNo: '',
    CSPClientID: '',
    TransactionDateTime: '',
    OperatorID: '',
    MeterNo: '',
    AccountNo: '',
    TransactionType: '',
    Units: '',
    Amount: 0.0,
    CostOfUnits: '',
    VAT: '',
    Token: '',
    TokenType: '',
    Reasons: '',
    TransactionComplete: '',
    Status: '',
    Status1: '',
    BUID: '',
    Transref: '',
  },
];

export const prepaidPaymentSlice = createSlice({
  name: 'PREPAID_USER_PAYMENT_DETAILS',
  initialState,
  reducers: {
    updatePaymentPrepaid: (
      state: CustomerPaymentPrepaid[],
      action: PayloadAction<CustomerPaymentPrepaid>,
    ) => {
      const newPrepaidPayment = action.payload;
      state.push(newPrepaidPayment);
    },
    resetPaymentPrepaid: (state: CustomerPaymentPrepaid[]) => {
      state.splice(0, state.length);
    },
  },
});

export const {updatePaymentPrepaid, resetPaymentPrepaid} =
  prepaidPaymentSlice.actions;
export const prepaidPaymentSelector = (state: RootState) =>
  state.prepaidPaymentReducer;
export default prepaidPaymentSlice.reducer;
