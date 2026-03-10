import { motion } from "framer-motion";
import { BookOpen, Scale, HelpCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

type CalculatorType = "personal" | "business" | "agricultural" | "fitr" | "fidya";

interface EducationalContentProps {
  calculatorType: CalculatorType;
}

const educationalData = {
  personal: {
    title: "Understanding Zakat on Wealth",
    titleAr: "فهم زكاة المال",
    shariahBasis: {
      title: "Shariah Basis",
      titleAr: "الأساس الشرعي",
      content: `Zakat is one of the Five Pillars of Islam, established through the Quran and Sunnah. Allah (SWT) says: "Take from their wealth a charity by which you purify them and cause them increase" (Quran 9:103). The Prophet Muhammad (ﷺ) said: "Islam is built upon five pillars... and paying Zakat" (Bukhari & Muslim).

The obligation of Zakat applies to every Muslim who possesses wealth above the Nisab threshold for a complete lunar year (Hawl). The standard rate is 2.5% (1/40th) of eligible wealth, as established by the Prophet (ﷺ) in numerous authentic hadith.`,
      contentAr: `الزكاة ركن من أركان الإسلام الخمسة، ثابتة بالقرآن والسنة. قال الله تعالى: "خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِم بِهَا" (التوبة: 103). وقال النبي ﷺ: "بُني الإسلام على خمس... وإيتاء الزكاة" (البخاري ومسلم).`
    },
    howToCalculate: {
      title: "How to Calculate Your Zakat",
      titleAr: "كيفية حساب زكاتك",
      content: `**Step 1: Determine Your Nisab Threshold**
The Nisab is the minimum wealth threshold. You can use either the Gold Standard (87.48 grams of gold) or Silver Standard (612.36 grams of silver). Most scholars recommend the Silver Standard as it is more inclusive and benefits the poor.

**Step 2: Calculate Your Total Zakatable Assets**
Include: Cash and bank balances, gold and silver (including jewelry per Hanafi opinion), stocks and investments at current market value, business inventory, money owed to you (receivables), and retirement accounts (401k, IRA) that you can access.

**Step 3: Subtract Eligible Liabilities**
Deduct immediate debts due within the next 12 months, including credit card balances, loans, and bills.

**Step 4: Apply the Zakat Rate**
If your net assets exceed the Nisab, pay 2.5% of the total as Zakat.`,
      contentAr: `الخطوة 1: تحديد نصاب الزكاة - النصاب هو الحد الأدنى من المال الذي تجب فيه الزكاة.

الخطوة 2: حساب إجمالي الأموال الزكوية - يشمل ذلك النقد والذهب والفضة والاستثمارات.

الخطوة 3: خصم الديون المستحقة - اخصم الديون المستحقة خلال السنة القادمة.

الخطوة 4: تطبيق نسبة الزكاة - إذا تجاوزت أصولك النصاب، ادفع 2.5% زكاة.`
    },
    faqs: [
      {
        q: "Do I pay Zakat on my primary residence?",
        qAr: "هل أدفع الزكاة على منزلي الذي أسكنه؟",
        a: "No, your primary home is exempt from Zakat as it is considered a personal necessity (hajat asliyyah). However, investment properties may be subject to Zakat on their rental income or sale value.",
        aAr: "لا، المسكن الشخصي معفى من الزكاة لأنه من الحاجات الأصلية."
      },
      {
        q: "Is Zakat due on my 401(k) or retirement account?",
        qAr: "هل تجب الزكاة على حساب التقاعد؟",
        a: "Scholars differ on this. Many hold that Zakat is due on the accessible portion of retirement accounts. Some calculate it on the full value, while others only on what can be withdrawn without penalty. Consult a scholar for your specific situation.",
        aAr: "اختلف العلماء في ذلك. الكثير يرى أن الزكاة تجب على الجزء المتاح من حسابات التقاعد."
      },
      {
        q: "When should I pay my Zakat?",
        qAr: "متى يجب علي دفع الزكاة؟",
        a: "Zakat becomes due after your wealth has been above the Nisab for one complete lunar year (Hawl). Many Muslims pay during Ramadan for increased reward, but you should establish your own Zakat anniversary date.",
        aAr: "تجب الزكاة بعد مرور حول قمري كامل على المال وهو فوق النصاب. كثير من المسلمين يدفعونها في رمضان."
      }
    ]
  },
  business: {
    title: "Understanding Business Zakat",
    titleAr: "فهم زكاة الأعمال",
    shariahBasis: {
      title: "Shariah Basis",
      titleAr: "الأساس الشرعي",
      content: `Business Zakat is derived from the concept of Zakat on trade goods (Urud al-Tijarah). The Prophet (ﷺ) said: "The Messenger of Allah used to order us to give charity (Zakat) from that which we prepared for sale" (Abu Dawud). This establishes that inventory and business assets held for trade are subject to Zakat.

The rate remains 2.5% of net business assets, calculated annually. Business assets include cash, inventory, receivables, and raw materials. Fixed assets like machinery, vehicles used for business operations, and real estate not held for sale are exempt.`,
      contentAr: `زكاة الأعمال مستمدة من زكاة عروض التجارة. قال النبي ﷺ في حديث رواه أبو داود أنه كان يأمرنا بإخراج الصدقة مما نعده للبيع.`
    },
    howToCalculate: {
      title: "How to Calculate Business Zakat",
      titleAr: "كيفية حساب زكاة الأعمال",
      content: `**Step 1: Identify Zakatable Business Assets**
Include: Cash in business accounts, inventory at current market value, raw materials, work in progress, accounts receivable (money owed to you), and short-term investments.

**Step 2: Exclude Non-Zakatable Assets**
Exclude: Fixed assets (machinery, equipment, vehicles for business use), real estate used for operations, furniture and fixtures, and long-term investments in property.

**Step 3: Calculate Net Zakatable Assets**
Subtract current liabilities: accounts payable, short-term loans, taxes due, and other business debts.

**Step 4: Apply 2.5% Rate**
If net zakatable assets exceed the Nisab threshold, calculate 2.5% as your business Zakat obligation.`,
      contentAr: `الخطوة 1: تحديد الأصول التجارية الزكوية - تشمل النقد والمخزون والمستحقات.

الخطوة 2: استبعاد الأصول غير الزكوية - استبعد الأصول الثابتة والآلات.

الخطوة 3: حساب صافي الأصول الزكوية - اخصم الالتزامات الحالية.

الخطوة 4: تطبيق نسبة 2.5% على الأصول الزكوية.`
    },
    faqs: [
      {
        q: "Is Zakat due on business equipment and machinery?",
        qAr: "هل تجب الزكاة على معدات وآلات العمل؟",
        a: "No, fixed assets used in business operations (machinery, vehicles, computers) are exempt from Zakat. Only assets held for sale or trade are zakatable.",
        aAr: "لا، الأصول الثابتة المستخدمة في العمليات التجارية معفاة من الزكاة."
      },
      {
        q: "How do I value my inventory for Zakat?",
        qAr: "كيف أقيّم المخزون لغرض الزكاة؟",
        a: "Inventory should be valued at current market price (what it can be sold for), not the cost price. This follows the opinion of the majority of scholars.",
        aAr: "يجب تقييم المخزون بسعر السوق الحالي وليس سعر التكلفة."
      }
    ]
  },
  agricultural: {
    title: "Understanding Agricultural Zakat (Ushr)",
    titleAr: "فهم الزكاة الزراعية (العُشر)",
    shariahBasis: {
      title: "Shariah Basis",
      titleAr: "الأساس الشرعي",
      content: `Agricultural Zakat (Ushr) is established in the Quran: "O you who believe, spend from the good things which you have earned and from that which We have produced for you from the earth" (Quran 2:267). The Prophet (ﷺ) said: "On that which is watered by rain or springs, a tenth (10%); and on that which is watered by camels (irrigation), half of a tenth (5%)" (Bukhari).

The Nisab for agricultural produce is 5 Wasq, equivalent to approximately 653 kg of wheat or dates. Unlike wealth Zakat, agricultural Zakat is due at harvest time and does not require a year to pass.`,
      contentAr: `العُشر ثابت في القرآن: "يَا أَيُّهَا الَّذِينَ آمَنُوا أَنفِقُوا مِن طَيِّبَاتِ مَا كَسَبْتُمْ وَمِمَّا أَخْرَجْنَا لَكُم مِّنَ الْأَرْضِ" (البقرة: 267). وقال النبي ﷺ: "فيما سقت السماء والعيون العُشر، وفيما سُقي بالنضح نصف العُشر" (البخاري).`
    },
    howToCalculate: {
      title: "How to Calculate Agricultural Zakat",
      titleAr: "كيفية حساب زكاة المحاصيل",
      content: `**Step 1: Determine the Irrigation Method**
- Natural irrigation (rain, rivers, springs): 10% (Ushr)
- Artificial irrigation (wells, pumps, purchased water): 5% (Half Ushr)
- Mixed irrigation: 7.5%

**Step 2: Check the Nisab Threshold**
Your harvest must exceed 5 Wasq (approximately 653 kg) for Zakat to be obligatory. Quantities below this threshold are exempt.

**Step 3: Calculate at Harvest Time**
Unlike wealth Zakat, agricultural Zakat is due immediately at harvest. No waiting period (Hawl) is required.

**Step 4: Deduct Legitimate Expenses (Scholars Differ)**
Some scholars allow deducting seeds and farming expenses before calculating Zakat. Consult local scholarship.`,
      contentAr: `الخطوة 1: تحديد طريقة الري - سقي طبيعي: 10%، سقي صناعي: 5%، مختلط: 7.5%.

الخطوة 2: التحقق من النصاب - يجب أن يتجاوز المحصول 5 أوسق (حوالي 653 كجم).

الخطوة 3: الحساب عند الحصاد - لا يشترط مرور الحول.`
    },
    faqs: [
      {
        q: "What crops are subject to Ushr?",
        qAr: "ما المحاصيل التي تجب فيها الزكاة؟",
        a: "Scholars differ: Hanafis include all crops from cultivated land; Shafi'is and Hanbalis focus on grains and dried fruits that can be stored; Malikis include grains, legumes, and oil-producing crops.",
        aAr: "اختلف العلماء: الحنفية يشملون جميع المحاصيل، والشافعية والحنابلة يركزون على الحبوب والثمار المجففة."
      },
      {
        q: "Is Zakat due on vegetables and fruits?",
        qAr: "هل تجب الزكاة على الخضروات والفواكه؟",
        a: "The majority of scholars (Shafi'i, Maliki, Hanbali) exempt fresh vegetables and fruits that cannot be stored. The Hanafi school includes all agricultural produce.",
        aAr: "جمهور العلماء يعفون الخضروات الطازجة والفواكه التي لا يمكن تخزينها."
      }
    ]
  },
  fitr: {
    title: "Understanding Zakat al-Fitr (Fitrana)",
    titleAr: "فهم زكاة الفطر",
    shariahBasis: {
      title: "Shariah Basis",
      titleAr: "الأساس الشرعي",
      content: `Zakat al-Fitr was prescribed by the Prophet (ﷺ) in the second year of Hijrah. Ibn Umar reported: "The Messenger of Allah (ﷺ) made Zakat al-Fitr obligatory—one Sa' of dates or one Sa' of barley—on every slave and free person, male and female, young and old among the Muslims" (Bukhari & Muslim).

The wisdom behind Zakat al-Fitr is twofold: it purifies the fasting person from idle talk and obscene speech during Ramadan, and it provides food for the poor so they can celebrate Eid. The Prophet (ﷺ) said: "The fast remains suspended between heaven and earth until the Zakat al-Fitr is paid" (some scholars cite this).`,
      contentAr: `فرض النبي ﷺ زكاة الفطر في السنة الثانية من الهجرة. روى ابن عمر: "فرض رسول الله ﷺ زكاة الفطر صاعًا من تمر أو صاعًا من شعير على العبد والحر، والذكر والأنثى، والصغير والكبير من المسلمين" (البخاري ومسلم).`
    },
    howToCalculate: {
      title: "How to Calculate Zakat al-Fitr",
      titleAr: "كيفية حساب زكاة الفطر",
      content: `**Step 1: Count Household Members**
Zakat al-Fitr is due for every Muslim in your household—yourself, spouse, children, and dependents. The head of household typically pays for everyone.

**Step 2: Determine the Amount Per Person**
The standard amount is 1 Sa' (approximately 2.5-3 kg) of staple food. The Prophet (ﷺ) mentioned dates, barley, raisins, and dried yogurt. Today, scholars allow rice, wheat, or the local staple food.

**Step 3: Calculate Monetary Value (If Paying Cash)**
Many scholars permit paying the cash equivalent based on local food prices. Multiply the weight by the local price per kg of staple food.

**Step 4: Pay Before Eid Prayer**
Zakat al-Fitr must be paid before the Eid prayer. The best time is a day or two before Eid. Paying after Eid prayer renders it as regular charity, not Fitrana.`,
      contentAr: `الخطوة 1: عد أفراد الأسرة - تجب زكاة الفطر عن كل مسلم في الأسرة.

الخطوة 2: تحديد المقدار - صاع واحد (حوالي 2.5-3 كجم) من الطعام الأساسي.

الخطوة 3: حساب القيمة النقدية إن دفعتها نقدًا.

الخطوة 4: الدفع قبل صلاة العيد.`
    },
    faqs: [
      {
        q: "Can I pay Zakat al-Fitr in cash?",
        qAr: "هل يجوز دفع زكاة الفطر نقدًا؟",
        a: "Scholars differ: The Hanafi school permits cash payment as it may better serve the needs of the poor. The majority (Shafi'i, Maliki, Hanbali) prefer food as explicitly mentioned in hadith. Both opinions are valid.",
        aAr: "اختلف العلماء: الحنفية تجيز الدفع نقدًا، والجمهور يفضلون الطعام."
      },
      {
        q: "When is the best time to pay Zakat al-Fitr?",
        qAr: "ما أفضل وقت لدفع زكاة الفطر؟",
        a: "The best time is a day or two before Eid al-Fitr to allow distribution to the needy. It must be paid before the Eid prayer. Payment after Eid prayer is considered regular charity.",
        aAr: "أفضل وقت هو قبل العيد بيوم أو يومين. يجب دفعها قبل صلاة العيد."
      }
    ]
  },
  fidya: {
    title: "Understanding Fidya and Kaffarah",
    titleAr: "فهم الفدية والكفارة",
    shariahBasis: {
      title: "Shariah Basis",
      titleAr: "الأساس الشرعي",
      content: `Fidya is established in the Quran: "And upon those who are able [to fast, but with hardship] - a ransom [as substitute] of feeding a poor person" (Quran 2:184). This applies to those who cannot fast due to permanent illness, old age, or pregnancy/nursing with health concerns.

Kaffarah is a more severe expiation for deliberately breaking the fast without valid excuse. The Prophet (ﷺ) prescribed: freeing a slave (no longer applicable), or fasting 60 consecutive days, or feeding 60 poor people (Bukhari & Muslim). Kaffarah applies when someone intentionally breaks their fast through eating, drinking, or intimate relations without a valid Islamic excuse.`,
      contentAr: `الفدية ثابتة في القرآن: "وَعَلَى الَّذِينَ يُطِيقُونَهُ فِدْيَةٌ طَعَامُ مِسْكِينٍ" (البقرة: 184). والكفارة عقوبة أشد لمن أفطر عمدًا بغير عذر شرعي.`
    },
    howToCalculate: {
      title: "How to Calculate Fidya and Kaffarah",
      titleAr: "كيفية حساب الفدية والكفارة",
      content: `**Fidya Calculation:**
- Feed one poor person for each missed fast
- Amount: Two meals (or one full day's food) per fast
- Can be given as food or monetary equivalent
- Example: 30 missed fasts = feed 30 poor people

**Kaffarah Calculation:**
- For each deliberately broken fast:
  1. Fast 60 consecutive days (preferred option), OR
  2. Feed 60 poor people
- Amount per person: One average meal or its monetary value
- Days must be consecutive; breaking the sequence means restarting

**When Each Applies:**
- Fidya: Chronic illness, old age, pregnancy/nursing with hardship, terminal illness
- Kaffarah: Deliberately eating/drinking without excuse, intentional intimate relations during fasting hours`,
      contentAr: `حساب الفدية: إطعام مسكين واحد عن كل يوم فائت (وجبتين أو طعام يوم كامل).

حساب الكفارة: صيام 60 يومًا متتابعًا أو إطعام 60 مسكينًا عن كل يوم أفطره عمدًا.`
    },
    faqs: [
      {
        q: "Can I pay Fidya in advance for the whole month?",
        qAr: "هل يجوز دفع الفدية مقدمًا عن الشهر كله؟",
        a: "Yes, scholars permit paying Fidya at the beginning of Ramadan for the entire month if you know you cannot fast due to permanent conditions like old age or chronic illness.",
        aAr: "نعم، يجوز دفع الفدية في بداية رمضان عن الشهر كله إذا كنت تعلم أنك لا تستطيع الصيام."
      },
      {
        q: "What if I cannot fast 60 consecutive days for Kaffarah?",
        qAr: "ماذا لو لم أستطع صيام 60 يومًا متتابعًا للكفارة؟",
        a: "If you genuinely cannot fast 60 days due to health or age, you must feed 60 poor people. The monetary value should equal the cost of two average meals per person.",
        aAr: "إذا لم تستطع صيام 60 يومًا بسبب صحتك، عليك إطعام 60 مسكينًا."
      }
    ]
  }
};

export function EducationalContent({ calculatorType }: EducationalContentProps) {
  const { language } = useLanguage();
  const data = educationalData[calculatorType];
  const isArabic = language === "ar";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="mt-12 space-y-8"
    >
      {/* Section Header */}
      <div className="text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent mb-4">
          <BookOpen className="h-4 w-4" />
          {isArabic ? "معلومات تعليمية" : "Educational Information"}
        </div>
        <h2 className="font-display text-2xl font-black text-foreground">
          {isArabic ? data.titleAr : data.title}
        </h2>
      </div>

      {/* Shariah Basis */}
      <div className="card-elevated p-6 md:p-8">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-success/10">
            <Scale className="h-6 w-6 text-success" />
          </div>
          <div className={isArabic ? "font-arabic" : ""}>
            <h3 className="font-display text-xl font-black text-foreground mb-4">
              {isArabic ? data.shariahBasis.titleAr : data.shariahBasis.title}
            </h3>
            <div className="text-muted-foreground leading-relaxed whitespace-pre-line">
              {isArabic ? data.shariahBasis.contentAr : data.shariahBasis.content}
            </div>
          </div>
        </div>
      </div>

      {/* How to Calculate */}
      <div className="card-elevated p-6 md:p-8">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10">
            <BookOpen className="h-6 w-6 text-accent" />
          </div>
          <div className={isArabic ? "font-arabic" : ""}>
            <h3 className="font-display text-xl font-black text-foreground mb-4">
              {isArabic ? data.howToCalculate.titleAr : data.howToCalculate.title}
            </h3>
            <div className="text-muted-foreground leading-relaxed prose prose-sm max-w-none">
              {(isArabic ? data.howToCalculate.contentAr : data.howToCalculate.content)
                .split('\n')
                .map((line, i) => {
                  if (line.startsWith('**') && line.endsWith('**')) {
                    return (
                      <p key={i} className="font-semibold text-foreground mt-4 mb-2">
                        {line.replace(/\*\*/g, '')}
                      </p>
                    );
                  }
                  if (line.startsWith('**')) {
                    const parts = line.split('**');
                    return (
                      <p key={i} className="mt-4 mb-2">
                        <strong className="text-foreground">{parts[1]}</strong>
                        {parts[2]}
                      </p>
                    );
                  }
                  if (line.startsWith('- ')) {
                    return (
                      <li key={i} className="ml-4 list-disc">
                        {line.replace('- ', '')}
                      </li>
                    );
                  }
                  return line ? <p key={i}>{line}</p> : null;
                })}
            </div>
          </div>
        </div>
      </div>

      {/* FAQs */}
      <div className="card-elevated p-6 md:p-8">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
            <HelpCircle className="h-6 w-6 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="font-display text-xl font-black text-foreground mb-6">
              {isArabic ? "الأسئلة الشائعة" : "Frequently Asked Questions"}
            </h3>
            <div className="space-y-6">
              {data.faqs.map((faq, index) => (
                <div key={index} className={`border-b border-border/50 pb-6 last:border-0 last:pb-0 ${isArabic ? "font-arabic" : ""}`}>
                  <h4 className="font-semibold text-foreground mb-2">
                    {isArabic ? faq.qAr : faq.q}
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {isArabic ? faq.aAr : faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
