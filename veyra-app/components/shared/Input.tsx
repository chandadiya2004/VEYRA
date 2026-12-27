"use client";

import {
  useId,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { ChevronDown, Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

const baseFieldStyles =
  "w-full border bg-alabaster px-4 text-sm text-espresso placeholder:text-umber/65 transition-colors duration-200 focus:outline-none focus:ring-1 disabled:cursor-not-allowed disabled:bg-champagne-soft disabled:opacity-70";

const normalBorderStyles =
  "border-sand hover:border-rose focus:border-burgundy focus:ring-burgundy/20";

const errorBorderStyles =
  "border-crimson focus:border-crimson focus:ring-crimson/20";

interface FieldWrapperProps {
  id: string;
  label?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}

function FieldWrapper({
  id,
  label,
  hint,
  error,
  required,
  children,
  className,
}: FieldWrapperProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {label && (
        <label
          htmlFor={id}
          className="text-[11px] font-medium uppercase tracking-[0.16em] text-espresso"
        >
          {label}
          {required && (
            <span className="ml-1 text-burgundy" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-xs text-crimson">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-xs text-umber">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  leftIcon?: ReactNode;
  rightElement?: ReactNode;
  wrapperClassName?: string;
}

export function Input({
  label,
  hint,
  error,
  leftIcon,
  rightElement,
  required,
  type = "text",
  id,
  className,
  wrapperClassName,
  ...props
}: InputProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";
  const resolvedType = isPassword && showPassword ? "text" : type;
  const describedBy = error
    ? `${fieldId}-error`
    : hint
      ? `${fieldId}-hint`
      : undefined;

  return (
    <FieldWrapper
      id={fieldId}
      label={label}
      hint={hint}
      error={error}
      required={required}
      className={wrapperClassName}
    >
      <div className="relative flex items-center">
        {leftIcon && (
          <span
            className="pointer-events-none absolute left-3.5 inline-flex text-umber"
            aria-hidden="true"
          >
            {leftIcon}
          </span>
        )}
        <input
          id={fieldId}
          type={resolvedType}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={cn(
            baseFieldStyles,
            "h-12",
            Boolean(leftIcon) && "pl-10",
            (isPassword || Boolean(rightElement)) && "pr-11",
            error ? errorBorderStyles : normalBorderStyles,
            className,
          )}
          {...props}
        />
        {isPassword ? (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="focus-ring absolute right-2 inline-flex h-8 w-8 items-center justify-center text-umber transition-colors hover:text-espresso cursor-pointer"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Eye className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        ) : (
          rightElement && (
            <span className="absolute right-3 inline-flex items-center">
              {rightElement}
            </span>
          )
        )}
      </div>
    </FieldWrapper>
  );
}

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
  wrapperClassName?: string;
}

export function Textarea({
  label,
  hint,
  error,
  required,
  id,
  rows = 3,
  className,
  wrapperClassName,
  ...props
}: TextareaProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const describedBy = error
    ? `${fieldId}-error`
    : hint
      ? `${fieldId}-hint`
      : undefined;

  return (
    <FieldWrapper
      id={fieldId}
      label={label}
      hint={hint}
      error={error}
      required={required}
      className={wrapperClassName}
    >
      <textarea
        id={fieldId}
        rows={rows}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={cn(
          baseFieldStyles,
          "py-3 leading-relaxed resize-y",
          error ? errorBorderStyles : normalBorderStyles,
          className,
        )}
        {...props}
      />
    </FieldWrapper>
  );
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: string;
  error?: string;
  options: SelectOption[];
  placeholder?: string;
  wrapperClassName?: string;
}

export function Select({
  label,
  hint,
  error,
  options,
  placeholder,
  required,
  id,
  className,
  wrapperClassName,
  ...props
}: SelectProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const describedBy = error
    ? `${fieldId}-error`
    : hint
      ? `${fieldId}-hint`
      : undefined;

  return (
    <FieldWrapper
      id={fieldId}
      label={label}
      hint={hint}
      error={error}
      required={required}
      className={wrapperClassName}
    >
      <div className="relative flex items-center">
        <select
          id={fieldId}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={cn(
            baseFieldStyles,
            "h-12 appearance-none pr-10 cursor-pointer",
            error ? errorBorderStyles : normalBorderStyles,
            className,
          )}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3.5 h-4 w-4 text-umber"
          aria-hidden="true"
        />
      </div>
    </FieldWrapper>
  );
}
