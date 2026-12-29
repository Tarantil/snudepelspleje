"use client";
import classes from './FAQs.module.css';
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "Hvor lang tid tager en behandling?",
    answer:
      "Det afhænger af dit kæledyrs størrelse, pelstype og behandlingens omfang."
  },
  {
    question: "Skal jeg medbringe noget?",
    answer:
      "Du behøver ikke medbringe noget særligt. Dit kæledyr skal blot være klar til behandlingen."
  },
  {
    question: "Kan jeg få min kat behandlet?",
    answer:
      "Ja, jeg tilbyder også pelspleje til katte."
  }
];
export default function FAQs(){
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    return (
        <section className={classes.section}>
            <div className="container">
                <div className="eyebrow">Ofte stillede spørgsmål</div>
                <h2>Har du spørgsmål?</h2>
                <div className={classes.faqs}>
                    {faqs.map((faq, index)=>{
                        const isOpen = openIndex === index;
                        return (
                            <div className={classes.item} key={faq.question}>
                              <button
                                className={classes.question}
                                onClick={() =>
                                  setOpenIndex(isOpen ? null : index)
                                }
                                aria-expanded={isOpen}
                              >
                                <span>{faq.question}</span>
                                {isOpen ? <Minus /> : <Plus />}
                              </button>
                  
                              {isOpen && (
                                <div className={classes.answer}>
                                  <p>{faq.answer}</p>
                                </div>
                              )}
                            </div>
                          );
                    })}
                </div>
            </div>
        </section>
    );
}