import React from 'react';

type StepperProps = {
  steps: string[];
  currentStep: number;
};

const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <nav aria-label="Progress">
      <ol className="flex space-x-4">
        {steps.map((step, index) => (
          <li key={step} className="flex-1">
            <a
              href="#"
              className={`block p-4 border-t-4 ${index <= currentStep ? 'border-blue-500' : 'border-gray-300'} transition-colors duration-200`}
              aria-current={index === currentStep ? 'step' : undefined}
            >
              <span className="sr-only">Step {index + 1}</span>
              {step}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Stepper;