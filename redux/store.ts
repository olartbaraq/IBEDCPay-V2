import {configureStore} from '@reduxjs/toolkit';
import userReducer from '../reduxfeatures/userSlice';
import customerPaymentHistoryReducer from '../reduxfeatures/customerPaymentSlice';
import billReducer from '../reduxfeatures/billSlice';
import paymentReducer from '../reduxfeatures/paymentSlice';

export const Store = configureStore({
  reducer: {
    // our reducers goes here
    userReducer,
    paymentReducer,
    customerPaymentHistoryReducer,
    billReducer,
  },
});

export type AppDispatch = typeof Store.dispatch;
export type RootState = ReturnType<typeof Store.getState>;

// https://blog.logrocket.com/using-typescript-redux-toolkit/
