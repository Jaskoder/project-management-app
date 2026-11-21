import Joi from "joi";

export type SignupForm = {
    email: string;
    firstName: string;
    lastName: string;
    userName: string;
    password: string;
    confirmPassword: string;
};

export const signupSchema = Joi.object<SignupForm>({
    email: Joi.string()
        .trim()
        .email({ tlds: { allow: false } })
        .required()
        .messages({
            "string.empty": "Please provide an email",
            "string.email": "This email is not valid",
            "any.required": "Please provide an email",
        }),

    firstName: Joi.string().trim().min(2).max(32).required().messages({
        "string.empty": "Please provide your first name",
        "string.min": "First name must be at least 2 characters",
        "string.max": "First name must be at most 32 characters",
        "any.required": "Please provide your first name",
    }),

    lastName: Joi.string().trim().min(2).max(32).required().messages({
        "string.empty": "Please provide your last name",
        "string.min": "Last name must be at least 2 characters",
        "string.max": "Last name must be at most 32 characters",
        "any.required": "Please provide your last name",
    }),

    userName: Joi.string()
        .trim()
        .min(3)
        .max(20)
        .pattern(/^[a-zA-Z0-9_]+$/)
        .required()
        .messages({
            "string.empty": "Please provide a username",
            "string.min": "Username must be at least 3 characters",
            "string.max": "Username must be at most 20 characters",
            "string.pattern.base":
                "Username can only contain letters, numbers and _",
            "any.required": "Please provide a username",
        }),

    // No .trim() on passwords: what the user typed must be what gets stored,
    // otherwise a password with spaces can never be typed back at sign-in.
    password: Joi.string().min(8).max(64).required().messages({
        "string.empty": "Please provide a password",
        "string.min": "Password must be at least 8 characters",
        "string.max": "Password must be at most 64 characters",
        "any.required": "Please provide a password",
    }),

    // .empty("") makes an empty field count as missing, so the user sees
    // "Please confirm" instead of "Passwords do not match".
    confirmPassword: Joi.string()
        .empty("")
        .valid(Joi.ref("password"))
        .required()
        .messages({
            "any.only": "Passwords do not match",
            "any.required": "Please confirm your password",
        }),
});