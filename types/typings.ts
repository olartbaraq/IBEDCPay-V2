export type VerificationParams = {
  email: string;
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
  };
  token: string;
  wallet: {
    id: number;
    user_id: string;
    wallet_amount: string;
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
    };
    wallet: {
      id: number;
      user_id: string;
      wallet_amount: string;
    };
    token: string;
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
