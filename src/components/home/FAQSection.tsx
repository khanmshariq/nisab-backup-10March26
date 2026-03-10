import { HelpCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How is Nisab.ai different from other Zakat calculators?",
    answer: `Most calculators store your financial data on a server or use generic "global" gold prices that may be inaccurate for your city. **Nisab.ai is 100% Private:** We have no database, no login, and your data never leaves your device. You also enter your **local** gold/silver rate manually, ensuring your Zakat calculation is precise for your specific region.`,
  },
  {
    question: "What is the current Nisab threshold for 2026?",
    answer: `The Nisab threshold is the minimum amount of wealth a Muslim must possess for a full lunar year before Zakat becomes obligatory.

• **Gold Standard:** 87.48 grams (approx. 3 ounces).
• **Silver Standard:** 612.36 grams (approx. 21 ounces).

To find the cash value, check your local gold/silver price per gram and enter it into our calculator above.`,
  },
  {
    question: "Can I deduct my Home Loan or Mortgage from Zakat?",
    answer: `This is a matter of scholarly difference. Many scholars allow deducting the **immediate** upcoming payments (e.g., the next 12 months of mortgage payments) rather than the entire 30-year debt. We recommend consulting a local scholar for a ruling specific to your situation. Our calculator allows you to enter "Liabilities" to deduct them from your total assets.`,
  },
  {
    question: "Is Zakat due on jewelry?",
    answer: `This depends on the scholarly opinion you follow. The Hanafi school generally holds that Zakat is due on all gold and silver jewelry, regardless of whether it's worn regularly. The Shafi'i, Maliki, and Hanbali schools often exempt jewelry that is for personal use. Consult with a local scholar for guidance specific to your situation.`,
  },
];

function renderFormattedText(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

export function FAQSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container">
        <div className="text-center mb-12">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent">
            <HelpCircle className="h-4 w-4" />
            FAQ
          </div>
          <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Common questions about Zakat calculation and how Nisab.ai can help
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border rounded-lg px-6 data-[state=open]:shadow-md transition-shadow"
              >
                <AccordionTrigger className="text-left font-display font-semibold text-foreground hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed whitespace-pre-line">
                  {renderFormattedText(faq.answer)}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
