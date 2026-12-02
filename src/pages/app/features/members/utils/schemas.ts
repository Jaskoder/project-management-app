import Joi from "joi";

export const memberSchema = Joi.object({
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
});

export type FormType = {
    email: string
    firstName: string
    lastName: string
}