import type { InputHTMLAttributes } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";

// The "?" means a prop is optional.
// The "&" joins two types: our own props, plus every normal <input> attribute
// (type, autoComplete, maxLength, and so on), so we can pass those through too.
type FormFieldProps = {
  id: string;
  label: string;
  registration: UseFormRegisterReturn; // connects the input to React Hook Form
  error?: string;
  hint?: string;
} & InputHTMLAttributes<HTMLInputElement>;

function FormField({
  id,
  label,
  registration,
  error,
  hint,
  ...inputProps // "...inputProps" collects every other attribute passed in
}: FormFieldProps) {
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;

  // aria-describedby tells screen readers which text belongs to this input.
  // It lists the hint and the error (when they exist), separated by a space.
  const describedBy =
    [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(" ") ||
    undefined;

  return (
    <div className="form-field">
      {/* htmlFor connects the label to the input,
          so clicking the label also puts the cursor in the box */}
      <label htmlFor={id}>{label}</label>

      {hint && (
        <p id={hintId} className="form-hint">
          {hint}
        </p>
      )}

      <input
        id={id}
        {...inputProps}
        {...registration}
        // aria-invalid makes screen readers say "invalid" on fields with errors
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
      />

      {error && (
        <p id={errorId} className="form-error">
          {error}
        </p>
      )}
    </div>
  );
}

export default FormField;