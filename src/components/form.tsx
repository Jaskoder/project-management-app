import type { ReactNode } from "react";
import {
    Controller,
    type FieldValues,
    type Path,
    type SubmitHandler,
    type UseFormReturn,
} from "react-hook-form";
import type { LucideIcon } from "lucide-react";
import { Textarea } from "./uis/textarea";
import { Input } from "./uis/input";
import { RichSelect as Selector, type RichOption } from "./uis/selector";

export type FieldType =
    | "number"
    | "text"
    | "password"
    | "select"
    | "email"
    | "phone"
    | "textarea";

export type FormField = {
    name: string;
    type: FieldType;
    label: string;
    defaultValue?: string | null;
    placeholder?: string;
    options?: RichOption[]; // select only
    icon?: LucideIcon; // input only
    maxLength?: number; // input / textarea
    autoComplete?: string; // input only, e.g. "email", "current-password"
};

// A group only drives the layout: its fields are laid out in a grid,
// while ungrouped fields stay in the normal vertical flow.
export type FieldsGroup = {
    label?: string; // not displayed, used as key and aria-label
    fields: FormField[];
    columns?: 2 | 3; // desktop columns, default 2 (always 1 on mobile)
};

export type FormFields = (FormField | FieldsGroup)[];

type FormProps<T extends FieldValues> = {
    form: UseFormReturn<T>; // created by the parent with useForm + joiResolver
    fields: FormFields;
    onSubmit: SubmitHandler<T>; // receives the values validated (and converted) by Joi
    children?: ReactNode; // e.g. the submit button
};

const isGroup = (item: FormField | FieldsGroup): item is FieldsGroup =>
    "fields" in item;

// Full class names, so Tailwind can detect them
const GRID_COLS = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-3",
} as const;

// Only used by getDefaultValues: rendering keeps the groups as they are.
const flatten = (fields: FormFields): FormField[] =>
    fields.flatMap((item) => (isGroup(item) ? item.fields : [item]));

/** Builds useForm's defaultValues from the fields' defaultValue (groups included). */
export const getDefaultValues = (fields: FormFields) =>
    Object.fromEntries(flatten(fields).map((f) => [f.name, f.defaultValue ?? ""]));

export default function GenericForm<T extends FieldValues>({
    form,
    fields,
    onSubmit,
    children,
}: FormProps<T>) {
    const renderField = (field: FormField) => {
        const {
            type,
            label,
            name,
            placeholder,
            options = [],
            icon,
            maxLength,
            autoComplete,
        } = field;
        const id = `field-${name}`;

        return (
            <Controller
                key={name}
                name={name as Path<T>}
                control={form.control}
                render={({ field: { value, onChange, onBlur }, fieldState }) => {
                    const error = fieldState.error?.message;

                    switch (type) {
                        case "textarea":
                            return (
                                <Textarea
                                    id={id}
                                    name={name}
                                    label={label}
                                    placeholder={placeholder}
                                    maxLength={maxLength}
                                    value={value ?? ""}
                                    error={error}
                                    onChange={onChange}
                                    onBlur={onBlur}
                                />
                            );
                        case "select":
                            return (
                                <Selector
                                    label={label}
                                    placeholder={placeholder}
                                    options={options}
                                    value={value || null}
                                    error={error}
                                    onChange={onChange}
                                />
                            );
                        default:
                            return (
                                <Input
                                    id={id}
                                    name={name}
                                    label={label}
                                    type={type === "phone" ? "tel" : type}
                                    placeholder={placeholder}
                                    icon={icon}
                                    autoComplete={autoComplete}
                                    maxLength={maxLength}
                                    value={value ?? ""}
                                    error={error}
                                    onChange={onChange}
                                    onBlur={onBlur}
                                />
                            );
                    }
                }}
            />
        );
    };

    return (
        // noValidate: let Joi produce the messages, not the browser
        <form
            noValidate
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-4"
        >
            {fields.map((item) =>
                isGroup(item) ? (
                    <div
                        key={item.label}
                        role="group"
                        aria-label={item.label}

                    >
                        <label className="vr-deco flex text-sm text-muted border-b border-line pb-2 mb-1 font-semibold">
                            {item?.label}
                        </label>
                        <div className={`grid grid-cols-1 gap-4 ${GRID_COLS[item.columns ?? 2]}`}>
                            {item.fields.map(renderField)}
                        </div>

                    </div>
                ) : (
                    renderField(item)
                )
            )}
            {children}
        </form>
    );
}