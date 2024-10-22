import z from 'zod';

const phoneNumberRegexp = new RegExp(
  /^[\+]?([0-9][\s]?|[0-9]?|[0-9])([(][0-9]{3}[)][\s]?|[0-9]{3}[-\s\.]?)[0-9]{3}[-\s\.]?[0-9]{4,6}$/im,
);

const passwordRegexp = new RegExp(
  /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[\W_]).{8,}$/im,
);

//const amountRegexp = new RegExp(/^(?:500|[1-9]\d{2,})/);

const FIELD_REQUIRED_STR = 'This field is required';

export const signUpFormSchema = z.object({
  name: z
    .string({
      invalid_type_error: 'Name must be a string',
      required_error: FIELD_REQUIRED_STR,
    })
    .min(1, 'Name is required')
    .max(100, 'Maximum 100 characters')
    .trim(),

  phone: z
    .string({
      invalid_type_error: 'Phone number must be a number',
      required_error: FIELD_REQUIRED_STR,
    })
    .regex(phoneNumberRegexp, 'Invalid phone number')
    .length(11, {
      message: 'Mobile Number must be 11 digits.',
    })
    .trim(),

  email: z
    .string({
      invalid_type_error: 'Email must be a string',
      required_error: FIELD_REQUIRED_STR,
    })
    .trim()
    .refine(
      email => {
        // Trim the email and check for its validity
        const trimmedEmail = email.trim();
        return z.string().email().safeParse(trimmedEmail).success;
      },
      {
        message: 'Email is invalid',
      },
    ),

  password: z
    .string({
      invalid_type_error: 'Phone number must be a number',
      required_error: FIELD_REQUIRED_STR,
    })
    .regex(passwordRegexp, 'Password is too weak')
    .min(8),
});

export const signInFormSchema = z.object({
  email: z
    .string({
      invalid_type_error: 'Email must be a string',
      required_error: FIELD_REQUIRED_STR,
    })
    .trim()
    .refine(
      email => {
        // Trim the email and check for its validity
        const trimmedEmail = email.trim();
        return z.string().email().safeParse(trimmedEmail).success;
      },
      {
        message: 'Email is invalid',
      },
    ),
  password: z.string().trim(),
});

export const addMeterFormSchema = z.object({
  accountType: z.enum(['Prepaid', 'Postpaid']).refine(value => value !== null, {
    message: 'Account type must be picked',
  }),
  meter_no: z
    .string({
      invalid_type_error: 'Meter/Account Number must be a string',
      required_error: FIELD_REQUIRED_STR,
    })
    .min(1, 'Meter/Account Number cannot be empty')
    .trim(),
});

export const orderSummaryFormSchema = z.object({
  accountType: z.enum(['Prepaid', 'Postpaid']),
  meterNo: z
    .string({
      invalid_type_error: 'Meter/Account Number must be a string',
      required_error: FIELD_REQUIRED_STR,
    })
    .min(1, 'Meter/Account Number cannot be empty')
    .min(10, 'Minimum 10 characters')
    .max(20, 'Maximum 20 characters')
    .trim(),

  amount: z.coerce
    .string({
      invalid_type_error: 'Amount must be a string',
      required_error: FIELD_REQUIRED_STR,
    })
    .min(1, 'Amount cannot be empty')
    .trim(),
  phone: z
    .string({
      invalid_type_error: 'Phone Number must be a string',
      required_error: FIELD_REQUIRED_STR,
    })
    .trim()
    .length(11, 'Mobile Number must be 11 digits')
    .optional(),
  email: z
    .string({
      invalid_type_error: 'Email must be a string',
      required_error: FIELD_REQUIRED_STR,
    })
    .trim()
    .optional()
    .refine(
      email =>
        email === undefined ||
        email === null ||
        email === '' ||
        z.string().email().safeParse(email).success,
      {
        message: 'Email is invalid',
        path: ['email'],
      },
    ),
  //.regex(amountRegexp, 'Amount cannot be less than 1000'),

  owner: z.enum(['Landlord', 'Tenant']),
});

export const balanceFormSchema = z.object({
  accountType: z.enum(['Prepaid', 'Postpaid']),
  account_no: z
    .string({
      invalid_type_error: 'Meter/Account Number must be a string',
      required_error: FIELD_REQUIRED_STR,
    })
    .min(1, 'Meter/Account Number cannot be empty')
    .min(10, 'Minimum 10 characters')
    .max(20, 'Maximum 20 characters')
    .trim(),

  email: z
    .string({
      invalid_type_error: 'Amount must be a string',
      required_error: FIELD_REQUIRED_STR,
    })
    .min(1, 'Amount cannot be empty')
    .trim(),
});

export const alternateLoginFormSchema = z.object({
  accountType: z.enum(['Prepaid', 'Postpaid']),
  account_no: z
    .string({
      invalid_type_error: 'Meter/Account Number must be a string',
      required_error: FIELD_REQUIRED_STR,
    })
    .min(1, 'Meter/Account Number cannot be empty')
    .max(20, 'Maximum 20 characters')
    .trim(),
});

export const helpFormSchema = z.object({
  message: z
    .string({
      required_error: FIELD_REQUIRED_STR,
      invalid_type_error: 'Message must be of word of alphabets',
    })
    .min(1, {
      message: 'Message cannot be empty',
    })
    .trim(),
  subject: z
    .string({
      invalid_type_error: 'Subject must be a string',
      required_error: FIELD_REQUIRED_STR,
    })
    .min(1, 'Subject cannot be empty')
    .trim(),
  uniqueCode: z
    .string({
      invalid_type_error: 'Subject must be a string',
      required_error: FIELD_REQUIRED_STR,
    })
    .min(1, 'Account number cannot be empty')
    .trim(),
  phone: z
    .string({
      invalid_type_error: 'Phone Number must be a string',
      required_error: FIELD_REQUIRED_STR,
    })
    .length(11, 'Phone Numbe must be 11 characters')
    .trim(),
  email: z
    .string({
      invalid_type_error: 'Email must be a string',
      required_error: FIELD_REQUIRED_STR,
    })
    .trim()
    .refine(
      email => {
        const trimmedEmail = email.trim();
        return z.string().email().safeParse(trimmedEmail).success;
      },
      {
        message: 'Email is invalid',
      },
    ),
});

export const confirmPassswordSchema = z.object({
  password: z
    .string({
      invalid_type_error: 'Password must be a string',
      required_error: FIELD_REQUIRED_STR,
    })
    .regex(passwordRegexp, "Password doesn't meet requirement")
    .trim(),
  confirmPassword: z
    .string({
      invalid_type_error: 'Confirm Password must be a string',
      required_error: FIELD_REQUIRED_STR,
    })
    .regex(passwordRegexp, "Password doesn't meet requirement")
    .trim(),
});

export const updateAccountSchema = z.object({
  password: z
    .string({
      invalid_type_error: 'Password must be a string',
      required_error: FIELD_REQUIRED_STR,
    })
    .trim()
    .optional()
    .refine(
      value =>
        value === undefined ||
        value === null ||
        value === '' ||
        passwordRegexp.test(value),
      {
        message: "Password doesn't meet requirement",
        path: ['password'],
      },
    ),
  meterno: z
    .string({
      invalid_type_error: 'Meter/Account Number must be a string',
      required_error: FIELD_REQUIRED_STR,
    })
    .max(20, 'Maximum 20 characters')
    .trim()
    .optional(),
  phone: z
    .string({
      invalid_type_error: 'Phone Number must be a string',
      required_error: FIELD_REQUIRED_STR,
    })
    .trim()
    .optional()
    .refine(
      phone =>
        phone === undefined ||
        phone === null ||
        phone === '' ||
        phone.length === 11,
      {
        message: 'Phone Number must be 11 characters',
        path: ['phone'],
      },
    ),
  email: z
    .string({
      invalid_type_error: 'Email must be a string',
      required_error: FIELD_REQUIRED_STR,
    })
    .trim()
    .optional()
    .refine(
      email =>
        email === undefined ||
        email === null ||
        email === '' ||
        z.string().email().safeParse(email).success,
      {
        message: 'Email is invalid',
        path: ['email'],
      },
    ),
});

export type SignUpFormSchema = z.infer<typeof signUpFormSchema>;
export type SignInFormSchema = z.infer<typeof signInFormSchema>;
export type AlternateLoginFormSchema = z.infer<typeof alternateLoginFormSchema>;
export type AddMeterFormSchema = z.infer<typeof addMeterFormSchema>;
export type OrderSummaryFormSchema = z.infer<typeof orderSummaryFormSchema>;
export type BalanceFormSchema = z.infer<typeof balanceFormSchema>;
export type HelpFormSchema = z.infer<typeof helpFormSchema>;
export type ConfirmPassswordSchema = z.infer<typeof confirmPassswordSchema>;
export type UpdateAccountSchema = z.infer<typeof updateAccountSchema>;
