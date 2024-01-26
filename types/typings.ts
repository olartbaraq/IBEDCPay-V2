export type SignInParams = {
  meter_no: string;
  account_type: string;
};

export type User = {
  customer: {
    Surname: string;
    AccountType: string;
    FAccountNo: string;
    AccountNo: string;
    DSS_ID: string;
    MeterNo: string;
    Mobile: string;
    Email: string;
    Firstname: string;
    Address: string;
    State: string;
  };
  authorization: string;
};

export type UserResponse = {
  data: {
    customer: {
      Surname: string;
      AccountType: string;
      FAccountNo: string;
      AccountNo: string;
      DSS_ID: string;
      MeterNo: string;
      Mobile: string;
      Email: string;
      Firstname: string;
      Address: string;
      State: string;
    };
    authorization: string;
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
  Amount: string;
  CostOfUnits: string;
  VAT: string;
  Token: string;
  TokenType: string;
  Reasons: string;
  TransactionComplete: string;
  status: string;
  status1: string;
  BUID: string;
  transref: string;
};

export type CustomerPaymentPostpaid = {
  PaymentID: string;
  BillID: string;
  PaymentTransactionId: string;
  receiptnumber: string;
  PaymentSource: string;
  MeterNo: string;
  AccountNo: string;
  PayDate: string;
  PayMonth: string;
  PayYear: string;
  OperatorID: string;
  TotalDue: string;
  Payments: string;
  Balance: string;
  Processed: string;
  ProcessedDate: string;
  BusinessUnit: string;
  Reconciled: string;
  ReconciledBy: string;
  ReversedBy: string;
  BatchUniqueID: string;
  rowguid: string;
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
