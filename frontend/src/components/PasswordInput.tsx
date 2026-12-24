import { useState } from "react";

interface PasswordInputProps {
    id: string;
    value: string;
    onChange: (value: string) => void;
    placeholder: string;
    autoComplete: string;
    minLength?: number;
}

export default function PasswordInput({
    id,
    value,
    onChange,
    placeholder,
    autoComplete,
    minLength
}: PasswordInputProps) {

    const [visible, setVisible] = useState(false);

    return (
        <div className="relative">

            <input
                id={id}
                type={visible ? "text" : "password"}
                data-privado="true"
                value={value}
                onChange={e => onChange(e.target.value)}
                placeholder={placeholder}
                autoComplete={autoComplete}
                minLength={minLength}
                maxLength={128}
                required
                className="w-full border rounded-lg p-3 pr-12"
            />

            <button
                type="button"
                onClick={() => setVisible(!visible)}
                aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"}
                aria-controls={id}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 rounded p-1 focus-visible:outline focus-visible:outline-2"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" />
                    <circle cx="12" cy="12" r="3" />

                    {visible && <line x1="3" y1="3" x2="21" y2="21" />}
                </svg>
            </button>

        </div>
    );
}