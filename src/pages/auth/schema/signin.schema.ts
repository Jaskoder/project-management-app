import Joi from "joi";

type SignInForm = {
    email: string;
    password: string;
};

// No min length on password here: that rule belongs to the sign-up form.
const schema = Joi.object<SignInForm>({
    email: Joi.string()
        .trim()
        .email({ tlds: { allow: false } })
        .required()
        .messages({
            "string.empty": "Enter your email address",
            "string.email": "Enter a valid email address",
        }),
    password: Joi.string().required().messages({
        "string.empty": "Enter your password",
    }),
});

export {schema, type SignInForm}