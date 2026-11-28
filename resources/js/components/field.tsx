import type { InputHTMLAttributes } from 'react';

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
}

export default function Field({ label, error, id, ...props }: FieldProps) {
    const fieldId = id ?? props.name;

    return (
        <div className="flex flex-col gap-1">
            <label htmlFor={fieldId} className="text-sm font-medium">
                {label}
            </label>
            <input
                id={fieldId}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? `${fieldId}-erro` : undefined}
                className="rounded-md border border-slate-300 px-3 py-2 focus:border-indigo-600 focus:outline-2 focus:outline-indigo-600"
                {...props}
            />
            {error && (
                <p id={`${fieldId}-erro`} role="alert" className="text-sm text-red-700">
                    {error}
                </p>
            )}
        </div>
    );
}
