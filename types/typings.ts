import {GestureResponderEvent} from 'react-native';

export type VerificationParams = {
  email: string;
  fromWhere: string;
};

export type AccountTypeEnum = {
  accountType: 'Postpaid' | 'Prepaid';
};

export type AccountTypeParams = {
  accountType: string;
};

export type RedirectParams = {
  status: 'successful' | 'cancelled' | 'completed';
  flwRef?: string;
  txRef?: string;
  tx_ref?: string;
  transaction_id?: string;
};

export type CompletePaymentParams = {
  transactionRef?: string;
  accountType: string;
  Provider: string;
  data: RedirectParams;
  parseData: RedirectParams;
};

export type FlutterwaveInitError = {
  code: string;
  message: string;
  errorId?: string;
  errors?: Array<string>;
};

export type CustomButtonProps = {
  disabled: boolean;
  isInitializing?: boolean;
  onPress: () => void;
};

export type SignInParams = {
  email: string | null;
  password: string | null;
};

export type SignUpParams = {
  name: string;
  email: string;
  phone: string;
  password: string;
};

export type VerifyParams = {
  email: string;
  pin?: string;
};

export type User = {
  user: {
    id: number;
    name: string;
    email: string;
    phone: string;
    user_code: string;
    email_verified_at: string;
    meter_no_primary: string;
  };
  token: string;
  wallet: {
    id: number;
    user_id: string;
    wallet_amount: string;
  };
  location: {
    latitude: string;
    longitude: string;
  };
  accountType?: string;
  account: {
    account_no: string;
    account_name: string;
    bank_name: string;
  };
};

export type UserResponse = {
  payload: {
    user: {
      id: number;
      name: string;
      email: string;
      phone: string;
      user_code: string;
      email_verified_at: string;
      meter_no_primary: string;
    };
    wallet: {
      id: number;
      user_id: string;
      wallet_amount: string;
    };
    token: string;
    location: {
      latitude: string;
      longitude: string;
    };
    account: {
      account_no: string;
      account_name: string;
      bank_name: string;
    };
  };
  message: string;
};

export type CustomerPayment = {
  transaction_id: string;
  amount: string;
  account_type: string;
  account_number: string;
  meter_no: string;
  status: string;
  customer_name: string;
  date_entered: string;
};

export type InitiatePayment = {
  payload: {
    email: string;
    transaction_id: string;
    phone: string;
    amount: string;
    account_type: string;
    account_number: string;
    status: string;
    meter_no: string;
    customer_name: string;
    BUID: string;
    owner: string;
    latitude: string;
    longitude: string;
    source_type: string;
    user_id: string;
    id: string;
    sub_account: string;
  };
};

export type PaymentPayload = {
  amount: string;
  account_type: string;
  MeterNo?: string;
  acount_number?: string;
  owner: string;
  latitude: string;
  longitude: string;
  source_type: string;
  phone?: string;
  email?: string;
};

export type CompletePaymemtPayload = {
  transacion_id: string;
  account_type: string;
  phone: string;
  amount: string;
  provider: string;
  account_id: string;
  payRef: string | undefined;
};
export type FCMBProps = {
  isFCMB: boolean;
  accountType: string;
};

export type MoreLinks = {
  id: number;
  name: string;
  icon_name: string;
  onPress: (event: GestureResponderEvent) => void;
};

export type BalanceParams = {
  account_type: string;
  account_no: string;
  email: string;
  pin?: string;
};

export type AltLoginParams = {
  account_type: string;
  meter_no: string;
};

export type ContactUsParams = {
  unique_code: string;
  message: string;
  subject: string;
  account_type: string;
  email: string;
  phone: string;
};

export type CompletePaymentResponse = {
  message: string;
  success: boolean;
  payload?: any;
};

export type ForgotPasswordParams = {
  email?: string;
  pin?: string;
  password: string;
  confirm_password: string;
};

export type WalletFundingParams = {
  Amount: string;
};

export type FAQ = {
  title: string;
  content: string;
};

export type ProfileParams = {
  id: number;
  title: string;
  value: string;
};

export type NetworkState = {
  status: boolean | null;
  type: string;
};

export type UpdateAccountParams = {
  meter_no_primary?: string;
  password?: string;
  phone?: string;
  email?: string;
};

type NotificationData = {
  account_number: string;
  account_type: string;
  amount: string;
  customer_name: string;
  meter_no: string;
  receiptno: string;
}[];

export type NotificationParams = {
  data: {
    message: string;
    sucess: boolean;
    payload: {
      token: NotificationData;
    };
  };
};

export type ShareProps = {
  token: string;
};
