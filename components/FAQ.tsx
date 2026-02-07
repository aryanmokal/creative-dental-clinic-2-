
import React, { useState } from 'react';
import { FAQItem } from '../types';

const faqs: FAQItem[] = [
  {
    question: "Is dental implant treatment painful?",
    answer: "No, we use advanced local anesthesia and minimally invasive techniques to ensure your comfort. Most patients report only mild discomfort that is easily managed with over-the-counter pain relief for a day or two."
  },
  {
    question: "How long does a smile makeover take?",
    answer: "A digital smile makeover can vary. Simple whitening and bonding can take 1 visit, while comprehensive veneer or crown transformations typically take 2-3 visits over 2 weeks."
  },
  {
    question: "Do you accept dental insurance?",
    answer: "Yes, we work with most major private dental insurance providers and corporate tie-ups in Pune. Our billing team will help you with all the necessary paperwork."
  },
  {
    question: "Are clear aligners (Invisalign) better than metal braces?",
    answer: "For most adults and teens, clear aligners are highly effective and offer the advantage of being removable and virtually invisible. However, some complex orthodontic cases may still benefit from traditional braces. We offer a free consultation to determine your best path."
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4 italic">Common Queries</h2>
        <h3 className="text-3xl md:text-5xl font-serif text-gray-900 mb-4">Patient FAQ Session</h3>
        <p className="text-gray-600">Got questions? We've got answers based on 15+ years of clinical experience.</p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div 
            key={index} 
            className={`border rounded-2xl overflow-hidden transition-all duration-300 ${openIndex === index ? 'border-blue-200 bg-white shadow-md' : 'border-gray-100 bg-gray-50'}`}
          >
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
            >
              <span className={`text-lg font-bold ${openIndex === index ? 'text-blue-600' : 'text-gray-900'}`}>
                {faq.question}
              </span>
              <svg 
                className={`w-6 h-6 transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-blue-600' : 'text-gray-400'}`} 
                fill="none" viewBox="0 0 24 24" stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div 
              className={`transition-all duration-300 ease-in-out overflow-hidden ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
            >
              <div className="p-6 pt-0 text-gray-600 border-t border-gray-50 mt-2">
                {faq.answer}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-12 text-center">
        <p className="text-gray-600">Still have questions? <a href="#appointment" className="text-blue-600 font-bold hover:underline">Chat with our AI Assistant</a> below or call us.</p>
      </div>
    </div>
  );
};

export default FAQ;
