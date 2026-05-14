import { useState, useEffect, useRef } from 'react';
import step1 from "../../assets/how-it-works/step1.png"
import step2 from "../../assets/how-it-works/step2.png"
import step3 from "../../assets/how-it-works/step3.png"

const HowItWorks = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [filledHeight, setFilledHeight] = useState(0);
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      number: 1,
      title: 'Choose the type',
      description:
        "Select the type of QR Code you want to create — whether it's a URL, text, email, phone number, Wi-Fi, vCard, or any other option. Each type serves a unique purpose based on what you want people to scan and see.",
      image: step1,
      alt: 'QR code type selection screen',
    },
    {
      number: 2,
      title: 'Enter the details',
      description:
        "Fill in the required information for your chosen QR type. For example, paste a website link, add contact details, or write a custom message. Once done, click Generate QR Code to instantly create your personalized code.",
      image: step2,
      alt: 'QR code details input form',
    },
    {
      number: 3,
      title: 'Download the QR Code',
      description:
        "Choose your preferred design - change colors or keep it simple in classic black and white. When you're satisfied with the look, download your QR Code in high-quality format for print or digital use.",
      image: step3,
      alt: 'Generated QR code download preview',
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (!timelineRef.current) return;

      const container = timelineRef.current;
      const containerTop = container.offsetTop;
      const containerHeight = container.scrollHeight;
      const scrollOffset =
        window.scrollY + window.innerHeight / 2 - containerTop;

      // Fill height for line animation
      let newFilledHeight = (scrollOffset / containerHeight) * 100;
      newFilledHeight = Math.min(100, Math.max(0, newFilledHeight));
      setFilledHeight(newFilledHeight);

      // Determine active step based on scroll position
      const stepElements = container.querySelectorAll('.step-section');
      let currentActive = 0;
      stepElements.forEach((stepEl, index) => {
        const rect = stepEl.getBoundingClientRect();
        const middleOfScreen = window.innerHeight / 2;
        const stepMiddle = rect.top + rect.height / 2;
        if (stepMiddle < middleOfScreen) {
          currentActive = index;
        }
      });
      setActiveStep(currentActive);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-[#F5F5F5]/80 mt-4 md:mt-8 p-4 md:p-8 rounded-2xl">
      <h2 className="text-3xl md:text-4xl font-extrabold text-center text-gray-800 mb-12">
        Create your QR Code in 3 Steps
      </h2>

      <div ref={timelineRef} className="max-w-6xl mx-auto relative">
        {/* Vertical timeline */}
        <div
          className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 bg-blue-300"
          style={{
            top: '12rem', // half of circle height (14/2 = 7 → 3.5rem)
            bottom: '8rem', // same padding at bottom
          }}
        ></div>

        <div
          className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 bg-blue-500 transition-all duration-300 ease-out"
          style={{
            top: '12rem',
            height: `calc(${filledHeight}% - 20rem)`, // subtract top+bottom offset
          }}
        ></div>

        <div className="space-y-16">
          {steps.map((step, index) => {
            const isReversed = index % 2 !== 0;
            const isActive = index <= activeStep; // 🔹 dynamically active or not

            return (
              <div
                key={step.number}
                className={`step-section relative flex flex-col md:flex-row items-center gap-8 md:gap-12 ${isReversed ? 'md:flex-row-reverse' : ''
                  }`}
              >
                {/* Connector & Step circle (Desktop only) */}
                <div className="hidden md:block absolute top-1/2 transform -translate-y-1/2 z-10 w-full">
                  <div
                    className={`absolute left-1/2 transform -translate-x-1/2 w-18 h-18 text-2xl rounded-full flex items-center justify-center text-white font-bold text-md border-4 border-[#F5F5F5] transition-colors duration-300 ${isActive ? 'bg-blue-500' : 'bg-gray-400'
                      }`}
                  >
                    {step.number}
                  </div>
                </div>

                {/* Text content */}
                <div className="w-full md:w-1/2 p-4">
                  <div className="flex items-center mb-4 md:hidden">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4 transition-colors duration-300 ${isActive ? 'bg-blue-500' : 'bg-gray-400'
                        }`}
                    >
                      {step.number}
                    </div>
                    <h2 className="text-3xl font-extrabold text-gray-800">
                      {step.title}
                    </h2>
                  </div>

                  <h3
                    className={`hidden md:block text-2xl font-extrabold text-gray-800 ${isReversed ? 'text-right' : 'text-left'
                      }`}
                  >
                    {step.title}
                  </h3>

                  <p
                    className={`text-gray-600 text-lg leading-relaxed mt-2 ${isReversed ? 'md:text-right' : 'md:text-left'
                      }`}
                  >
                    {step.description}
                  </p>
                </div>

                {/* Image */}
                <div className="w-full md:w-1/2 p-4 md:mt-16 flex justify-center">
                  <div
                    className={`shadow-xl flex items-center justify-center text-gray-500 font-semibold text-center border-4 transition-all duration-300 ${isReversed ? 'md:mr-16' : 'md:ml-16'} ${isActive
                        ? 'border-blue-500/80 bg-blue-50'
                        : 'border-gray-300 bg-gray-100'
                      }`}
                  >
                    {/* {step.image || 'Image'} */}
                    <img src={step.image} alt={step.alt} className="" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
