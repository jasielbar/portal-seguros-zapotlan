"use client";

import type { UseFormRegisterReturn } from "react-hook-form";

type SelectProps = {
  label: string;
  name: string;
  options: string[];
  required?: boolean;
  className?: string;
  registration?: UseFormRegisterReturn;
  error?: string;
};

export default function Select({
  label,
  name,
  options,
  required = false,
  className = "",
  registration,
  error,
}: SelectProps) {
  return (
    <div className={className}>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-semibold text-[#071d36]"
      >
        {label}
        {required && <span className="ml-1 text-red-600">*</span>}
      </label>

      <select
        id={name}
        name={name}
        {...registration}
        className={[
          "h-12 w-full rounded-xl border bg-white px-4 outline-none transition",
          "focus:border-[#071d36] focus:ring-2 focus:ring-[#071d36]/10",
          error ? "border-red-500" : "border-slate-300",
        ].join(" ")}
      >
        <option value="">Seleccionar...</option>

        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}