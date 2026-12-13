import type { InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  name: string;
  errors?: string[] | undefined;
  hint?: string;
};

export function Field({ label, name, errors, hint, id = name, ...props }: Props) {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const hasError = Boolean(errors?.length);

  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-neutral-800">
        {label}
      </label>
      <input
        id={id}
        name={name}
        aria-invalid={hasError || undefined}
        aria-describedby={[hasError && errorId, hint && hintId].filter(Boolean).join(" ") || undefined}
        className={`block h-11 w-full rounded-lg border bg-white px-3 text-base text-neutral-900 placeholder:text-neutral-400 focus:outline-2 focus:outline-offset-0 sm:text-sm ${
          hasError ? "border-red-500 focus:outline-red-500" : "border-neutral-300 focus:outline-brand"
        }`}
        {...props}
      />
      {hint && !hasError && (
        <p id={hintId} className="text-xs text-neutral-500">
          {hint}
        </p>
      )}
      {hasError && (
        <p id={errorId} className="text-xs text-red-600">
          {errors?.[0]}
        </p>
      )}
    </div>
  );
}
