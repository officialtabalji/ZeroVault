import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import clsx from 'clsx';

export function SecureInput({
    value,
    onChange,
    placeholder = "Password",
    label,
    error,
    className,
    ...props
}) {
    const [show, setShow] = useState(false);

    return (
        <div className={clsx("space-y-1.5", className)}>
            {label && <label className="block text-sm font-medium text-text-muted">{label}</label>}
            <div className="relative group">
                <input
                    type={show ? "text" : "password"}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    className="w-full input-base pr-12 font-mono group-hover:border-highlight/30 transition-colors"
                    {...props}
                />
                <button
                    type="button"
                    onClick={() => setShow(!show)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-text-muted hover:text-text-main transition-colors"
                    tabIndex={-1}
                >
                    {show ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
            </div>
            {error && <p className="text-sm text-danger">{error}</p>}
        </div>
    );
}

export function TextInput({ label, error, className, ...props }) {
    return (
        <div className={clsx("space-y-1.5", className)}>
            {label && <label className="block text-sm font-medium text-text-muted">{label}</label>}
            <input
                className="w-full input-base"
                {...props}
            />
            {error && <p className="text-sm text-danger">{error}</p>}
        </div>
    )
}
