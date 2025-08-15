
import React, { InputHTMLAttributes } from 'react';

interface RadioProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const Radio: React.FC<RadioProps> = ({ label, ...props }) => {
  return (
    <div className="flex items-center py-2">
      <input type="radio" className="mr-2 focus:ring-2 focus:ring-blue-600" {...props} />
      <label className="text-gray-700" htmlFor={props.id}>{label}</label>
    </div>
  );
};

export default Radio;
