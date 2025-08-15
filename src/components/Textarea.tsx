
import React, { TextareaHTMLAttributes } from 'react';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

const Textarea: React.FC<TextareaProps> = ({ label, ...props }) => {
  return (
    <div className="flex flex-col py-2">
      <label className="text-gray-700" htmlFor={props.id}>{label}</label>
      <textarea className="border rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-600" {...props} />
    </div>
  );
};

export default Textarea;
