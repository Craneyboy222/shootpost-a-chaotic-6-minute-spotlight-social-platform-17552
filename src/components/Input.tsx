
import React, { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const Input: React.FC<InputProps> = ({ label, ...props }) => {
  return (
    <div className="flex flex-col py-2">
      <label className="text-gray-700" htmlFor={props.id}>{label}</label>
      <input className="border rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-600" {...props} />
    </div>
  );
};

export default Input;
