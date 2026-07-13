"use client";

import type { UseFormRegisterReturn } from "react-hook-form";

type InputProps = {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  className?: string;
  registration?: UseFormRegisterReturn;
  error?: string;
  readOnly?: boolean;
  min?: string;
  max?: string;
  maxLength?: number;
};

export default function Input({
  label,
  name,
  type = "text",
  placeholder = "",
  required = false,
  className = "",
  registration,
  error,
  readOnly = false,
  min,
  max,
  maxLength,
}: InputProps) {
  return (
    <div className={className}>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-semibold text-[#071d36]"
      >
        {label}

        {required && (
          <span className="ml-1 font-bold text-red-600">*</span>
        )}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        readOnly={readOnly}
        required={required}
        min={min}
        max={max}
        maxLength={maxLength}
        {...registration}
        className={[
          "h-12 w-full rounded-xl border bg-white px-4 outline-none transition",
          "focus:border-[#071d36] focus:ring-2 focus:ring-[#071d36]/10",
          readOnly
            ? "cursor-not-allowed bg-slate-100 text-slate-500"
            : "text-slate-900",
          error ? "border-red-500" : "border-slate-300",
        ]
          .join(" ")
          .trim()}
      />

      {error && (
        <p className="mt-1 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}