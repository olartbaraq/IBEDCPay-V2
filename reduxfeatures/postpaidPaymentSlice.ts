import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {RootState} from '../redux/store';
import {CustomerPaymentPostpaid} from '../types/typings';

const initialState: CustomerPaymentPostpaid[] = [
  {
    PaymentID: '',
    BillID: '',
    PaymentTransactionId: '',
    Receiptnumber: '',
    PaymentSource: '',
    MeterNo: '',
    AccountNo: '',
    PayDate: '',
    PayMonth: '',
    PayYear: '',
    OperatorID: '',
    TotalDue: '',
    Payments: 0.0,
    Balance: '',
    Processed: '',
    ProcessedDate: '',
    BusinessUnit: '',
    Reconciled: '',
    ReconciledBy: '',
    ReversedBy: '',
    BatchUniqueID: '',
    Rowguid: '',
    DateEngtered: '',
    CustomerID: '',
  },
];

export const postpaidPaymentSlice = createSlice({
  name: 'USER_PAYMENT_DETAILS',
  initialState,
  reducers: {
    updatePaymentPostpaid: (
      state: CustomerPaymentPostpaid[],
      action: PayloadAction<CustomerPaymentPostpaid>,
    ) => {
      const newPostpaidPayment = action.payload;
      state.push(newPostpaidPayment);
    },
    resetPayment: (state: CustomerPaymentPostpaid[]) => {
      state.splice(0, state.length);
    },
  },
});

export const {updatePaymentPostpaid, resetPayment} =
  postpaidPaymentSlice.actions;
export const postpaidPaymentSelector = (state: RootState) =>
  state.postpaidPaymentReducer;
export default postpaidPaymentSlice.reducer;
