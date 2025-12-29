import { motion } from 'framer-motion';

interface Step {
  title: string;
  description: string;
}

interface BookingStepperProps {
  activeStep: number;
  steps: Step[];
  className?: string;
}

export default function BookingStepper({ activeStep, steps, className }: BookingStepperProps) {
  return (
    <div className={`w-full ${className}`}>
      <div className="flex justify-between relative">
        {/* Progress line */}
        <div className="absolute top-4 left-0 right-0 h-1 bg-gray-200 -z-10">
          <motion.div 
            className="h-full bg-amber-500"
            initial={{ width: 0 }}
            animate={{ 
              width: `${(activeStep / (steps.length - 1)) * 100}%`,
              transition: { duration: 0.5 }
            }}
          />
        </div>
        
        {steps.map((step, index) => (
          <div key={index} className="flex flex-col items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${activeStep >= index ? 'bg-amber-500 text-white' : 'bg-gray-200 text-gray-600'}`}>
              {index + 1}
            </div>
            <div className="mt-2 text-center">
              <h3 className={`text-sm font-medium ${activeStep >= index ? 'text-gray-900' : 'text-gray-500'}`}>
                {step.title}
              </h3>
              <p className="text-xs text-gray-500 hidden md:block">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}