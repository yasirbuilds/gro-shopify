"use client";
import * as Accordion from "@radix-ui/react-accordion";
import { useState } from "react";
import MaxWidthWrapper from "../MaxWidthWrapper";
import Link from "next/link";

const FAQS = [
  {
    id: 1,
    question: "What is Shopify Hydrogen, and how does Gro work with it?",
    answer:
      "Shopify Hydrogen is a next-gen framework for building faster, scalable storefronts. Gro makes it easy to access Hydrogen’s benefits without coding or complexity.",
  },
  {
    id: 2,
    question: "Do I need technical skills to manage my store?",
    answer:
      "Not at all! Gro’s drag-and-drop CMS allows anyone to manage their store effortlessly",
  },
  {
    id: 3,
    question: "What does the lifetime warranty cover?",
    answer:
      "The warranty covers all technical issues, ensuring your store remains functional. Design updates are excluded.",
  },
  {
    id: 4,
    question: "How does the free update policy work?",
    answer:
      "Gro ensures your store stays compatible with Shopify’s evolving ecosystem—forever.",
  },
  {
    id: 5,
    question: "What if Shopify updates its platform?",
    answer:
      "We handle all updates to ensure your store remains optimized and compatible.",
  },
  {
    id: 6,
    question: "How do I know if Gro is credible?",
    answer: (
      <>
        Gro is a product of Big O Soft LLC (<Link href='https://bigosoft.us/'>bigosoft.us</Link>). We have been building world class applications since more than 5 years. We are backed by a team of 40+ developers.
      </>
    )
  }
];

const FAQsSection = () => {
  const [openItem, setOpenItem] = useState("item-1");
  const handleAccordionChange = (value: any) => {
    setOpenItem(value);
  };

  return (
    <section className="md:pt-16 pb-96 bg-white" id="faq">
      <MaxWidthWrapper className="relative z-10 md:w-[70%] mx-auto">
        <div className="flex flex-col items-center justify-center space-y-5 max-w-3xl mx-auto">
          <p className="uppercase text-purple-500 text-sm md:text-lg font-medium">
            Got Questions?
          </p>
          <h2 className="md:text-4xl text-3xl font-semibold text-center text-black">
            We’ve Got Answers
          </h2>
        </div>

        <Accordion.Root
          className="space-y-3 mt-12"
          type="single"
          value={openItem}
          onValueChange={handleAccordionChange}
          collapsible
        >
          {FAQS.map((item, index) => (
            <Accordion.Item
              key={`item-${index + 1}`}
              value={`item-${index + 1}`}
              className="bg-blak/30 p-4 rounded-xl border-[1px] border-gray-500 overflow-hidden"
            >
              <Accordion.Trigger className="space-x-1 font-semibold flex justify-between items-center w-full group">
                <span className="text-start text-lg text-black">
                  {item.question}
                </span>
                <span className="text-2xl font-medium md:mr-5 transition-transform duration-300 text-black ease-in-out group-data-[state=open]:rotate-180">
                  {openItem === `item-${index + 1}` ? "-" : "+"}
                </span>
              </Accordion.Trigger>
              <Accordion.Content className="text-sm overflow-hidden transition-all duration-300 ease-in-out data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                <div className="pt-2 pb-1 md:pr-3 text-gray-800">
                  {item.answer}
                </div>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </MaxWidthWrapper>
    </section>
  );
};

export default FAQsSection;
