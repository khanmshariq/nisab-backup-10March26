import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, ChevronDown, Sparkles } from "lucide-react";

interface GlossaryTerm {
  term: string;
  arabic: string;
  definition: string;
  example: string;
}

const glossaryTerms: GlossaryTerm[] = [
  {
    term: "Halal",
    arabic: "حَلَال",
    definition: "Something that is permissible and lawful in Islam. Like honey – sweet, pure, and good for you!",
    example: "Investing in a company that makes healthy food is halal because it helps people."
  },
  {
    term: "Haram",
    arabic: "حَرَام",
    definition: "Something that is forbidden in Islam because it can harm you or others. Like too much salt – it spoils everything it touches.",
    example: "Lending money with interest (riba) is haram because it takes unfair advantage of people who need help."
  },
  {
    term: "Barakah",
    arabic: "بَرَكَة",
    definition: "Divine blessing that makes things grow and increase in goodness. It's like sunshine for your wealth!",
    example: "When you give Zakat honestly, Allah puts barakah in your remaining money – it goes further than you expect."
  },
  {
    term: "Riba",
    arabic: "رِبَا",
    definition: "Interest or usury – money charged for lending money. It's unfair growth that Islam prohibits.",
    example: "If a bank gives you $100 and wants $110 back just for waiting, that extra $10 is riba."
  },
  {
    term: "Sadaqah",
    arabic: "صَدَقَة",
    definition: "Voluntary charity given from the heart. Any good deed or gift counts as sadaqah!",
    example: "Sharing your lunch with a classmate, smiling at someone, or donating to help animals are all sadaqah."
  },
  {
    term: "Amanah",
    arabic: "أَمَانَة",
    definition: "A trust or responsibility given to you to take care of. Your wealth is an amanah from Allah.",
    example: "When parents give you pocket money, it's an amanah – you should spend it wisely, not waste it."
  },
  {
    term: "Zakat",
    arabic: "زَكَاة",
    definition: "The required charity (2.5%) that purifies your wealth and helps those in need. It's like pruning a tree to help it grow stronger!",
    example: "If you save $1000 for a year, you give $25 as Zakat to help poor families."
  },
  {
    term: "Nisab",
    arabic: "نِصَاب",
    definition: "The minimum amount of wealth you need before Zakat becomes required. It's the starting line for giving.",
    example: "In 2026, the gold Nisab is about 87 grams of gold – if you have less, you don't need to pay Zakat yet."
  }
];

export function JuniorInvestorGlossary() {
  const [expandedTerm, setExpandedTerm] = useState<string | null>(null);

  return (
    <div className="my-8 rounded-xl border-2 border-gold/30 bg-gradient-to-br from-gold/5 to-accent/5 p-6 md:p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/20">
          <Sparkles className="h-6 w-6 text-gold" />
        </div>
        <div>
          <h3 className="font-display text-xl font-black text-foreground">
            Junior Investor Glossary
          </h3>
          <p className="text-sm text-muted-foreground">
            Important Islamic finance words explained simply
          </p>
        </div>
      </div>

      <div className="space-y-2">
        {glossaryTerms.map((item) => (
          <div
            key={item.term}
            className="rounded-lg border border-border bg-card overflow-hidden"
          >
            <button
              onClick={() => setExpandedTerm(expandedTerm === item.term ? null : item.term)}
              className="w-full flex items-center justify-between p-4 text-left hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="font-display font-bold text-foreground">{item.term}</span>
                <span className="text-sm font-arabic text-accent">({item.arabic})</span>
              </div>
              <ChevronDown 
                className={`h-5 w-5 text-muted-foreground transition-transform ${
                  expandedTerm === item.term ? "rotate-180" : ""
                }`} 
              />
            </button>
            
            <AnimatePresence>
              {expandedTerm === item.term && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="px-4 pb-4 space-y-3">
                    <p className="text-muted-foreground">
                      <strong className="text-foreground">Meaning:</strong> {item.definition}
                    </p>
                    <p className="text-sm bg-muted/50 rounded-lg p-3">
                      <strong className="text-accent">Example:</strong> {item.example}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        💡 Tip: Click on each word to learn more!
      </p>
    </div>
  );
}
