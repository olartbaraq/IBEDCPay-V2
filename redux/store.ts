import {configureStore} from '@reduxjs/toolkit';
import userReducer from '../reduxfeatures/userSlice';
import postpaidPaymentReducer from '../reduxfeatures/postpaidPaymentSlice';
import prepaidPaymentReducer from '../reduxfeatures/prepaidPaymentSlice';
import billReducer from '../reduxfeatures/billSlice';
import paymentReducer from '../reduxfeatures/paymentSlice';

export const Store = configureStore({
  reducer: {
    // our reducers goes here
    userReducer,
    paymentReducer,
    postpaidPaymentReducer,
    prepaidPaymentReducer,
    billReducer,
  },
});

export type AppDispatch = typeof Store.dispatch;
export type RootState = ReturnType<typeof Store.getState>;

// https://blog.logrocket.com/using-typescript-redux-toolkit/
