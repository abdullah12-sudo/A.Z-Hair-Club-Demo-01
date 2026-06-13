import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

interface FAQ {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  faqs: FAQ[];
  light?: boolean;
}

export function FAQAccordion({ faqs, light = false }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-4">
      {faqs.map((faq, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className={`rounded-xl overflow-hidden ${
            light
              ? "bg-white border border-gray-100 shadow-sm"
              : "glass border-white/10"
          }`}
        >
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="w-full flex items-center justify-between p-5 md:p-6 text-left"
          >
            <span
              className={`font-semibold text-sm md:text-base pr-4 ${
                light ? "text-matte" : "text-white"
              }`}
            >
              {faq.question}
            </span>
            <span
              className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                openIndex === index ? "bg-gold text-matte" : "bg-white/10 text-gold"
              }`}
            >
              {openIndex === index ? (
                <Minus className="w-4 h-4" />
              ) : (
                <Plus className="w-4 h-4" />
              )}
            </span>
          </button>
          <AnimatePresence initial={false}>
            {openIndex === index && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <p
                  className={`px-5 md:px-6 pb-5 md:pb-6 text-sm leading-relaxed ${
                    light ? "text-gray-600" : "text-gray-400"
                  }`}
                >
                  {faq.answer}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  );
}
