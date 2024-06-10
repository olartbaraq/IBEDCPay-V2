import {configureStore} from '@reduxjs/toolkit';
import userReducer from '../reduxfeatures/userSlice';
import paymentReducer from '../reduxfeatures/paymentSlice';

export const Store = configureStore({
  reducer: {
    // our reducers goes here
    userReducer,
    paymentReducer,
  },
});

export type AppDispatch = typeof Store.dispatch;
export type RootState = ReturnType<typeof Store.getState>;

// https://blog.logrocket.com/using-typescript-redux-toolkit/
