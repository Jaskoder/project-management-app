import Joi from "joi";

export const namesSchema = Joi.object(
    {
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

    }
)