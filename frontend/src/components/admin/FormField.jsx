import React from 'react';

const FormField = ({ label, name, type = 'text', value, onChange, options = [], required = true, placeholder = '' }) => {
  const baseClasses = "w-full bg-elevated border border-border rounded-lg px-4 py-2.5 text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors font-sans";

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-muted mb-1.5" htmlFor={name}>
        {label} {required && <span className="text-accent">*</span>}
      </label>
      
      {type === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          placeholder={placeholder}
          rows={4}
          className={`${baseClasses} resize-y min-h-[100px]`}
        />
      ) : type === 'select' ? (
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          className={baseClasses}
        >
          <option value="" disabled>Select {label}</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      ) : (
        <input
          id={name}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          placeholder={placeholder}
          className={baseClasses}
        />
      )}
    </div>
  );
};

export default FormField;
