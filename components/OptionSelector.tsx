import React from 'react';

interface Option {
  value: string;
  label: string;
}

interface OptionSelectorProps {
  label: string;
  options: Option[];
  selectedValue: string;
  onValueChange: (value: string) => void;
}

export const OptionSelector: React.FC<OptionSelectorProps> = ({ label, options, selectedValue, onValueChange }) => {
  return (
    <div>
      <label htmlFor={label} className="block text-sm font-semibold text-zinc-700 mb-2">
        {label}
      </label>
      <select
        id={label}
        name={label}
        value={selectedValue}
        onChange={(e) => onValueChange(e.target.value)}
        className="mt-1 block w-full pl-3 pr-10 py-2.5 text-base bg-white text-zinc-900 border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 sm:text-sm rounded-lg"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};
