export type VerificationParams = {
  email: string;
};

export type AccountTypeParams = {
  accountType: string;
};

export type RedirectParams = {
  status: 'successful' | 'cancelled';
  transaction_id?: string;
  tx_ref: string;
};

export type CustomButtonProps = {
  disabled: boolean;
  isInitializing: boolean;
  onPress: () => void;
};

export type SignInParams = {
  email: string;
  password: string;
};

export type SignUpParams = {
  name: string;
  email: string;
  phone: string;
  password: string;
};

export type VerifyParams = {
  email: string;
  pin: string;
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
  };
  message: string;
};

export type CustomerPaymentPrepaid = {
  TransactionNo: string;
  CSPClientID: string;
  TransactionDateTime: string;
  OperatorID: string;
  MeterNo: string;
  AccountNo: string;
  TransactionType: string;
  Units: string;
  Amount: number;
  CostOfUnits: string;
  VAT: string;
  Token: string;
  TokenType: string;
  Reasons: string;
  TransactionComplete: string;
  Status: string;
  Status1: string;
  BUID: string;
  Transref: string;
};

export type CustomerPaymentPostpaid = {
  PaymentID: string;
  BillID: string;
  PaymentTransactionId: string;
  Receiptnumber: string;
  PaymentSource: string;
  MeterNo: string;
  AccountNo: string;
  PayDate: string;
  PayMonth: string;
  PayYear: string;
  OperatorID: string;
  TotalDue: string;
  Payments: number;
  Balance: string;
  Processed: string;
  ProcessedDate: string;
  BusinessUnit: string;
  Reconciled: string;
  ReconciledBy: string;
  ReversedBy: string;
  BatchUniqueID: string;
  Rowguid: string;
  DateEngtered: string;
  CustomerID: string;
};

export type BillData = {
  BillID: string;
  BUName1: string;
  AcctTye: string;
  AccountNo: string;
  BillYear: string;
  BillMonth: string;
  BillMonthName: string;
  CustomerName: string;
  PrevBalance: string;
  Payment: string;
  ServiceAddress1: string;
  ServiceAddress2: string;
  ServiceAddress3: string;
  NetArrears: string;
  TariffCode: string;
  ConsumptionKWH: string;
  CurrentKWH: string;
  Rate: string;
  CurrentChgTotal: string;
  VAT: string;
  TotalDue: string;
  LastPayAmount: string;
  Billdate: string;
  GrandTotaldue: string;
  ServiceID: string;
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
};

export type FCMBProps = {
  isFCMB: boolean;
  accountType: string;
};
