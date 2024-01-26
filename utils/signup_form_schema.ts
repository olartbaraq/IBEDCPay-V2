import z from 'zod';

const phoneNumberRegexp = new RegExp(
  /^[\+]?([0-9][\s]?|[0-9]?|[0-9])([(][0-9]{3}[)][\s]?|[0-9]{3}[-\s\.]?)[0-9]{3}[-\s\.]?[0-9]{4,6}$/im,
);

const FIELD_REQUIRED_STR = 'This field is required';

export const signInFormSchema = z.object({
  accountNumber: z
    .string({
      invalid_type_error: 'account number must be a string',
      required_error: FIELD_REQUIRED_STR,
    })
    .min(1, 'Account number cannot be empty'),
  accountType: z.enum(['Prepaid', 'Postpaid']),
});

export type SignInFormSchema = z.infer<typeof signInFormSchema>;
