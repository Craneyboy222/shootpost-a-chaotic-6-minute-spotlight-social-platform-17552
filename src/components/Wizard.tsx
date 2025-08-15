import React, { useState } from 'react';

interface WizardProps {
  children: React.ReactNode;
}

const Wizard: React.FC<WizardProps> = ({ children }) => {
  const [step, setStep] = useState(0);
  const totalSteps = React.Children.count(children);
  
  const nextStep = () => setStep((prev) => Math.min(prev + 1, totalSteps - 1));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 0));

  return (
    <div>
      <div>{React.Children.toArray(children)[step]}</div>
      <div className="flex justify-between mt-4">
        <button onClick={prevStep} disabled={step === 0} className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50">
          Previous
        </button>
        <button onClick={nextStep} disabled={step === totalSteps - 1} className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50">
          Next
        </button>
      </div>
    </div>
  );
};

export default Wizard;