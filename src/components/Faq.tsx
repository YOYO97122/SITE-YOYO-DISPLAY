"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { site } from "@/config/site";
import { ChevronIcon } from "./Icons";
import { Reveal } from "./Reveal";

function Item({ question, answer }: { question: string; answer: string | null }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <li className="border-b border-black/10">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-button`}
          onClick={() => setOpen((o) => !o)}
          className="group flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left text-[17px] font-semibold tracking-[-0.01em] text-ink transition-colors hover:text-accent-strong md:text-[21px]"
        >
          {question}
          <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full bg-black/[0.04] transition-[transform,background-color] duration-300 ease-yd group-hover:bg-black/[0.07] ${open ? "rotate-180" : ""}`}>
            <ChevronIcon />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-button`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.2, 0.8, 0.2, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-[720px] pb-6 pr-10 text-[16px] leading-[1.6] text-mute md:text-[17px]">
              {answer ?? site.faqPendingAnswer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export function Faq() {
  return (
    <section id="faq" className="bg-white px-6 py-24 text-ink md:py-36">
      <div className="mx-auto max-w-[820px]">
        <Reveal className="text-center">
          <p className="text-[17px] font-semibold text-accent-strong">FAQ</p>
          <h2 className="mt-3 text-[36px] font-semibold leading-[1.08] tracking-[-0.02em] md:text-[56px]">Des questions ? Des réponses.</h2>
        </Reveal>
        <Reveal delay={0.08}>
          <ul className="mt-12 border-t border-black/10 md:mt-16">
            {site.faq.map((f) => (
              <Item key={f.question} question={f.question} answer={f.answer} />
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
