import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {RootState} from '../redux/store';
import {BillData} from '../types/typings';

const initialState: BillData[] = [
  {
    BillID: '',
    BUName1: '',
    AcctTye: '',
    AccountNo: '',
    BillYear: '',
    BillMonth: '',
    BillMonthName: '',
    CustomerName: '',
    PrevBalance: '',
    Payment: '',
    ServiceAddress1: '',
    ServiceAddress2: '',
    ServiceAddress3: '',
    NetArrears: '',
    TariffCode: '',
    ConsumptionKWH: '',
    CurrentKWH: '',
    Rate: '',
    CurrentChgTotal: '',
    VAT: '',
    TotalDue: '',
    LastPayAmount: '',
    Billdate: '',
    GrandTotaldue: '',
    ServiceID: '',
  },
];

export const billSlice = createSlice({
  name: 'USER_PAYMENT_DETAILS',
  initialState,
  reducers: {
    updateBill: (state: BillData[], action: PayloadAction<BillData>) => {
      const newPostpaidPayment = action.payload;
      state.push(newPostpaidPayment);
    },
    resetBill: (state: BillData[]) => {
      state.splice(0, state.length);
    },
  },
});

export const {updateBill, resetBill} = billSlice.actions;
export const billSelector = (state: RootState) => state.billReducer;
export default billSlice.reducer;
