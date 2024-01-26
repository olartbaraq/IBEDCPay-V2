import {configureStore} from '@reduxjs/toolkit';
import userReducer from '../reduxfeatures/userSlice';
import postpaidPaymentReducer from '../reduxfeatures/postpaidPaymentSlice';
import prepaidPaymentReducer from '../reduxfeatures/postpaidPaymentSlice';
import billReducer from '../reduxfeatures/billSlice';
export const Store = configureStore({
  reducer: {
    // our reducers goes here
    userReducer,
    postpaidPaymentReducer,
    prepaidPaymentReducer,
    billReducer,
  },
});

export type AppDispatch = typeof Store.dispatch;
export type RootState = ReturnType<typeof Store.getState>;

// https://blog.logrocket.com/using-typescript-redux-toolkit/
