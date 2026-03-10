import type { Language } from "@/contexts/LanguageContext";

export interface BlogPostContent {
  title: string;
  description: string;
  category: string;
  readTime: string;
  content: string;
}

export interface BlogPostData {
  id: string;
  iconName: "AlertTriangle" | "TrendingUp" | "Calendar" | "Scale" | "Coins";
  datePublished: string;
  en: BlogPostContent;
  ar: BlogPostContent;
}

export interface BlogSEO {
  en: { headline: string; description: string };
  ar: { headline: string; description: string };
  slug: string;
}

export const blogSEOMap: Record<string, BlogSEO> = {
  "zakat-mistakes-2026": {
    en: {
      headline: "5 Common Zakat Mistakes Muslims Make (And How to Avoid Them)",
      description: "Avoid the most common Zakat errors including wrong Nisab standards, forgetting digital assets, and miscalculating the Hawl period.",
    },
    ar: {
      headline: "٥ أخطاء شائعة يرتكبها المسلمون في الزكاة (وكيفية تجنبها)",
      description: "تجنب أخطاء الزكاة الأكثر شيوعاً بما في ذلك معايير النصاب الخاطئة ونسيان الأصول الرقمية وسوء حساب فترة الحول.",
    },
    slug: "zakat-mistakes-2026",
  },
  "inflation-nisab": {
    en: {
      headline: "How Inflation Affects Your Nisab Threshold in 2026",
      description: "Understand why rising gold and silver prices change your Zakat obligation and how to use real-time Nisab calculations.",
    },
    ar: {
      headline: "كيف يؤثر التضخم على حد النصاب في ٢٠٢٦",
      description: "افهم لماذا تغيّر أسعار الذهب والفضة المرتفعة التزامك بالزكاة وكيفية استخدام حسابات النصاب الآنية.",
    },
    slug: "inflation-nisab",
  },
  "ramadan-zakat-prep": {
    en: {
      headline: "Ramadan 2026: Your Complete Zakat Preparation Checklist",
      description: "Step-by-step checklist to prepare your Zakat before Ramadan. Covers asset inventory, Hawl dates, and distribution planning.",
    },
    ar: {
      headline: "رمضان ٢٠٢٦: قائمة التحضير الشاملة للزكاة",
      description: "قائمة تحقق خطوة بخطوة لتحضير زكاتك قبل رمضان. تغطي جرد الأصول وتواريخ الحول وتخطيط التوزيع.",
    },
    slug: "ramadan-zakat-prep",
  },
  "zakat-vs-sadaqah": {
    en: {
      headline: "Zakat vs Sadaqah: Understanding the Key Differences",
      description: "Clear breakdown of the differences between Zakat (obligatory) and Sadaqah (voluntary) charity in Islam with practical examples.",
    },
    ar: {
      headline: "الزكاة مقابل الصدقة: فهم الفروق الجوهرية",
      description: "شرح واضح للفروق بين الزكاة (الفريضة) والصدقة (التطوعية) في الإسلام مع أمثلة عملية.",
    },
    slug: "zakat-vs-sadaqah",
  },
  "digital-assets-islam": {
    en: {
      headline: "Cryptocurrency & Digital Assets: An Islamic Finance Perspective",
      description: "Exploring the Islamic ruling on Bitcoin, Ethereum, and NFTs. Covers Zakat on crypto and Sharia screening criteria.",
    },
    ar: {
      headline: "العملات الرقمية والأصول الإلكترونية: منظور المالية الإسلامية",
      description: "استكشاف الحكم الإسلامي للبيتكوين والإيثريوم و NFT. يغطي زكاة العملات الرقمية ومعايير الفحص الشرعي.",
    },
    slug: "digital-assets-islam",
  },
};

export const blogPosts: BlogPostData[] = [
  {
    id: "zakat-mistakes-2026",
    iconName: "AlertTriangle",
    datePublished: "2026-02-07",
    en: {
      title: "5 Common Zakat Mistakes Muslims Make (And How to Avoid Them)",
      description: "Many Muslims unknowingly make errors when calculating Zakat. From using the wrong Nisab standard to forgetting digital assets, here are the top mistakes and how to fix them.",
      category: "Zakat",
      readTime: "6 min read",
      content: `
## 5 Common Zakat Mistakes Muslims Make (And How to Avoid Them)

Zakat is one of the five pillars of Islam, yet many Muslims unknowingly make critical errors in their calculations. These mistakes can lead to underpayment — meaning unfulfilled obligations — or overpayment that could strain finances unnecessarily. Here are the five most common mistakes and practical solutions for each.

### Mistake #1: Using the Wrong Nisab Standard

**The Error:** Many calculators default to the gold Nisab standard (87.48g of gold), but they don't explain when the silver standard (612.36g of silver) might apply.

**Why It Matters:** In 2026, the gold Nisab is approximately $5,500-$6,500 depending on market prices, while the silver Nisab is around $500-$600. The difference is enormous.

**The Correct Approach:** According to the Hanafi school, the silver standard should be used as it covers more people and ensures Zakat reaches those in need. The Shafi'i, Maliki, and Hanbali schools generally favor the gold standard. Know which school you follow, and apply consistently.

**Practical Tip:** Use a calculator like Nisab.ai that lets you toggle between both standards and shows the live threshold for each.

### Mistake #2: Forgetting Digital Assets

**The Error:** Many Muslims calculate Zakat on their bank accounts but completely ignore cryptocurrency holdings, digital wallets (PayPal, Venmo), and online investment platforms.

**Why It Matters:** If you hold $2,000 in Bitcoin and $3,000 in a Robinhood account, that's $5,000 of potentially zakatable wealth you're missing. With crypto volatility, the value at your Hawl date matters.

**The Correct Approach:** List ALL assets systematically:
- Bank accounts (checking, savings, CDs)
- Investment accounts (brokerage, retirement)
- Cryptocurrency wallets
- Digital payment balances
- Cash on hand
- Gold and silver (jewelry if following Hanafi)
- Business inventory
- Money owed to you (receivables)

### Mistake #3: Miscalculating the Hawl Period

**The Error:** Using the Gregorian calendar year instead of the Islamic lunar year, or resetting the Hawl every time wealth dips below Nisab.

**Why It Matters:** The lunar year is approximately 354 days versus the solar year's 365 days. Over time, this 11-day difference means you could be delaying Zakat by weeks.

**The Correct Approach:** Pick a consistent Hijri date for your annual Zakat calculation. Many Muslims use 1st Ramadan as their annual checkpoint, which works perfectly since it's a time of spiritual focus and generosity.

**Important Note:** If your wealth drops below Nisab during the year but recovers before your Hawl date, scholars differ on whether the Hawl resets. The safer approach is to pay if you're above Nisab on your chosen date.

### Mistake #4: Not Deducting Legitimate Liabilities

**The Error:** Calculating Zakat on gross assets without subtracting immediate debts and obligations.

**Why It Matters:** Zakat is due on **net** wealth, not gross wealth. If you have $10,000 in savings but owe $4,000 in credit card debt due immediately, your zakatable wealth is $6,000.

**The Correct Approach:** Deduct only debts that are currently due or due within the year:
- Credit card balances
- Rent/mortgage payments due
- Bills and utilities due
- Personal loans you need to repay soon

**Do NOT deduct:** Long-term mortgages (only the current year's payments), future obligations, or potential expenses that haven't materialized.

### Mistake #5: Paying Zakat to Ineligible Recipients

**The Error:** Giving Zakat to family members you're already obligated to support, or to organizations that don't distribute to the eight categories mentioned in the Quran.

**Why It Matters:** Zakat given to ineligible recipients doesn't count as Zakat fulfillment. You may think you've paid, but your obligation remains.

**The Correct Approach:** The Quran (9:60) specifies eight categories of Zakat recipients:
1. The poor (Al-Fuqara)
2. The needy (Al-Masakin)
3. Zakat administrators
4. Those whose hearts are being reconciled
5. Freeing captives
6. Those in debt
7. In the cause of Allah
8. The wayfarer

**Verify** that your chosen charity or recipient falls within these categories. You cannot give Zakat to your parents, children, or spouse — those you're already obligated to support.

### Take Action Today

Don't let these mistakes undermine your obligation. Use our Zakat calculator to get an accurate calculation that accounts for all asset types and lets you choose your Nisab standard. Start fresh this year with confidence.
      `,
    },
    ar: {
      title: "٥ أخطاء شائعة يرتكبها المسلمون في الزكاة (وكيفية تجنبها)",
      description: "يرتكب كثير من المسلمين أخطاءً دون علمهم عند حساب الزكاة. من استخدام معيار النصاب الخاطئ إلى نسيان الأصول الرقمية، إليك أبرز الأخطاء وكيفية تصحيحها.",
      category: "الزكاة",
      readTime: "٦ دقائق قراءة",
      content: `
## ٥ أخطاء شائعة يرتكبها المسلمون في الزكاة (وكيفية تجنبها)

الزكاة أحد أركان الإسلام الخمسة، ومع ذلك يرتكب كثير من المسلمين أخطاءً جوهرية في حساباتهم دون علمهم. قد تؤدي هذه الأخطاء إلى دفع أقل من الواجب — أي عدم الوفاء بالالتزام — أو دفع أكثر مما يجب مما قد يرهق الأوضاع المالية دون داعٍ. إليك الأخطاء الخمسة الأكثر شيوعاً والحلول العملية لكلٍّ منها.

### الخطأ الأول: استخدام معيار النصاب الخاطئ

**الخطأ:** تعتمد كثير من الحاسبات على نصاب الذهب (87.48 غرام من الذهب) دون توضيح متى ينطبق نصاب الفضة (612.36 غرام من الفضة).

**لماذا يهم:** في عام ٢٠٢٦، يبلغ نصاب الذهب حوالي ٥,٥٠٠-٦,٥٠٠ دولار حسب أسعار السوق، بينما نصاب الفضة حوالي ٥٠٠-٦٠٠ دولار. الفرق هائل.

**المنهج الصحيح:** وفقاً للمذهب الحنفي، يُستخدم نصاب الفضة لأنه يشمل عدداً أكبر من الناس ويضمن وصول الزكاة لمستحقيها. أما المذاهب الشافعي والمالكي والحنبلي فتميل عموماً لنصاب الذهب. اعرف أي مذهب تتبع وطبّقه باستمرار.

**نصيحة عملية:** استخدم حاسبة مثل Nisab.ai التي تتيح التبديل بين المعيارين وتعرض الحد المباشر لكلٍّ منهما.

### الخطأ الثاني: نسيان الأصول الرقمية

**الخطأ:** يحسب كثير من المسلمين الزكاة على حساباتهم البنكية متجاهلين تماماً حيازات العملات الرقمية والمحافظ الإلكترونية (PayPal, Venmo) ومنصات الاستثمار عبر الإنترنت.

**لماذا يهم:** إذا كنت تملك ٢,٠٠٠ دولار بالبيتكوين و٣,٠٠٠ دولار في حساب استثماري، فهذا ٥,٠٠٠ دولار من الثروة الزكوية المحتملة التي تتجاهلها.

**المنهج الصحيح:** أدرج جميع الأصول بشكل منهجي:
- الحسابات البنكية (جارية، توفير، ودائع)
- حسابات الاستثمار (وساطة، تقاعد)
- محافظ العملات الرقمية
- أرصدة المحافظ الإلكترونية
- النقد المتاح
- الذهب والفضة (المجوهرات إذا كنت تتبع المذهب الحنفي)
- مخزون الأعمال التجارية
- الأموال المستحقة لك (المدينون)

### الخطأ الثالث: سوء حساب فترة الحول

**الخطأ:** استخدام السنة الميلادية بدلاً من السنة القمرية الإسلامية، أو إعادة بدء الحول كلما انخفضت الثروة عن النصاب.

**لماذا يهم:** السنة القمرية حوالي ٣٥٤ يوماً مقابل ٣٦٥ يوماً للسنة الشمسية. بمرور الوقت، هذا الفرق البالغ ١١ يوماً يعني تأخير الزكاة بأسابيع.

**المنهج الصحيح:** اختر تاريخاً هجرياً ثابتاً لحسابك السنوي للزكاة. يستخدم كثير من المسلمين غرة رمضان كموعد سنوي، وهو مناسب تماماً لأنه وقت التركيز الروحي والكرم.

**ملاحظة هامة:** إذا انخفضت ثروتك عن النصاب خلال العام ثم تعافت قبل تاريخ الحول، يختلف العلماء في هل ينقطع الحول. الأحوط هو الدفع إذا كنت فوق النصاب في التاريخ المحدد.

### الخطأ الرابع: عدم خصم الالتزامات المشروعة

**الخطأ:** حساب الزكاة على إجمالي الأصول دون طرح الديون والالتزامات الفورية.

**لماذا يهم:** الزكاة مستحقة على صافي الثروة وليس إجمالي الثروة. إذا كان لديك ١٠,٠٠٠ دولار في المدخرات لكنك مدين بـ ٤,٠٠٠ دولار ببطاقة الائتمان مستحقة فوراً، فثروتك الزكوية ٦,٠٠٠ دولار.

**المنهج الصحيح:** اخصم فقط الديون المستحقة حالياً أو خلال العام:
- أرصدة بطاقات الائتمان
- الإيجار/أقساط الرهن المستحقة
- الفواتير والمرافق المستحقة
- القروض الشخصية التي تحتاج لسدادها قريباً

**لا تخصم:** الرهون العقارية طويلة الأجل (فقط أقساط السنة الحالية)، الالتزامات المستقبلية، أو النفقات المحتملة التي لم تتحقق.

### الخطأ الخامس: دفع الزكاة لمستحقين غير مؤهلين

**الخطأ:** إعطاء الزكاة لأفراد العائلة الذين أنت ملزم بإعالتهم أصلاً، أو لمؤسسات لا توزع على الأصناف الثمانية المذكورة في القرآن.

**لماذا يهم:** الزكاة المدفوعة لغير المستحقين لا تُحتسب كأداء للزكاة. قد تظن أنك دفعت، لكن التزامك يبقى قائماً.

**المنهج الصحيح:** حدد القرآن (التوبة: ٦٠) ثمانية أصناف لمستحقي الزكاة:
1. الفقراء
2. المساكين
3. العاملون عليها
4. المؤلفة قلوبهم
5. في الرقاب
6. الغارمون
7. في سبيل الله
8. ابن السبيل

**تأكد** من أن الجهة الخيرية أو المستحق الذي اخترته ضمن هذه الأصناف. لا يجوز إعطاء الزكاة لوالديك أو أولادك أو زوجتك — أي من أنت ملزم بإعالتهم.

### ابدأ اليوم

لا تدع هذه الأخطاء تقوّض التزامك. استخدم حاسبة الزكاة لدينا للحصول على حساب دقيق يأخذ في الاعتبار جميع أنواع الأصول ويتيح لك اختيار معيار النصاب. ابدأ هذا العام بثقة.
      `,
    },
  },
  {
    id: "inflation-nisab",
    iconName: "TrendingUp",
    datePublished: "2026-02-07",
    en: {
      title: "How Inflation Affects Your Nisab Threshold in 2026",
      description: "Rising gold and silver prices directly impact when you become eligible for Zakat. Understanding this connection helps you plan better.",
      category: "Finance",
      readTime: "5 min read",
      content: `
## How Inflation Affects Your Nisab Threshold in 2026

Inflation doesn't just affect grocery prices — it directly changes your Zakat obligation. As gold and silver prices rise with inflation, the Nisab threshold shifts, potentially affecting millions of Muslims worldwide.

### The Direct Connection

The Nisab is anchored to physical commodities: 87.48 grams of gold or 612.36 grams of silver. Unlike fiat currency, these amounts never change. What changes is their market price in your local currency.

**Example:**
- In 2020, gold was approximately $55/gram → Gold Nisab ≈ $4,811
- In 2024, gold was approximately $75/gram → Gold Nisab ≈ $6,561
- In 2026, gold is approximately $80/gram → Gold Nisab ≈ $6,998

This means someone with $5,000 in savings was above the gold Nisab in 2020 but below it in 2026. Their Zakat obligation changed — not because their wealth changed, but because gold prices rose.

### Why Gold and Silver Diverge

One of the most significant developments in modern Islamic finance is the growing gap between gold and silver Nisab values.

Historically, the gold-to-silver ratio was around 10:1, meaning both standards produced similar Nisab thresholds. In 2026, the ratio exceeds 80:1, creating a massive gap:

- **Gold Nisab (2026):** ~$6,000-7,000
- **Silver Nisab (2026):** ~$500-600

This divergence is why choosing your Nisab standard matters more than ever. Someone with $1,000 in savings is well below the gold Nisab but well above the silver Nisab.

### The Inflation Hedge Argument

Some scholars argue that gold's rising price is actually the Nisab working as intended. The original Nisab of 20 Gold Dinars represented roughly one year's basic living expenses for a family. If gold prices rise with inflation, the Nisab naturally adjusts to maintain this standard.

However, silver hasn't kept pace with inflation, which is why the silver Nisab now represents a much lower wealth threshold than originally intended.

### Practical Advice for 2026

1. **Check live prices:** Don't rely on Nisab values you calculated last year. Gold and silver prices fluctuate daily.
2. **Use local prices:** Gold prices vary by region. Use your local market rate, not London or New York spot prices.
3. **Be consistent:** Pick one standard (gold or silver) and stick with it year after year. Switching annually to avoid Zakat is not in the spirit of the obligation.
4. **Plan ahead:** If inflation continues, your Nisab threshold will keep rising under the gold standard. Budget accordingly.
5. **Consult scholars:** If you're unsure which standard applies to your situation, consult a knowledgeable scholar in your community.

### The Bigger Picture

Inflation is a reminder of why Islam anchored Zakat to real, tangible commodities rather than paper currency. While currencies can be inflated away by governments, gold and silver maintain intrinsic value. The Nisab system, established 1,400 years ago, remains remarkably relevant in our modern financial landscape.

Use our calculator with real-time metal prices to know your exact Nisab threshold today — not last month's or last year's approximation.
      `,
    },
    ar: {
      title: "كيف يؤثر التضخم على حد النصاب في ٢٠٢٦",
      description: "ارتفاع أسعار الذهب والفضة يؤثر مباشرة على أهليتك للزكاة. فهم هذه العلاقة يساعدك على التخطيط بشكل أفضل.",
      category: "المالية",
      readTime: "٥ دقائق قراءة",
      content: `
## كيف يؤثر التضخم على حد النصاب في ٢٠٢٦

لا يقتصر تأثير التضخم على أسعار البقالة — بل يغيّر مباشرة التزامك بالزكاة. فمع ارتفاع أسعار الذهب والفضة بفعل التضخم، يتحرك حد النصاب مما قد يؤثر على ملايين المسلمين حول العالم.

### العلاقة المباشرة

النصاب مرتبط بسلع مادية: 87.48 غرام من الذهب أو 612.36 غرام من الفضة. بخلاف العملة الورقية، هذه الكميات لا تتغير أبداً. ما يتغير هو سعرها في السوق بعملتك المحلية.

**مثال:**
- في ٢٠٢٠، كان الذهب حوالي ٥٥ دولار/غرام ← نصاب الذهب ≈ ٤,٨١١ دولار
- في ٢٠٢٤، كان الذهب حوالي ٧٥ دولار/غرام ← نصاب الذهب ≈ ٦,٥٦١ دولار
- في ٢٠٢٦، الذهب حوالي ٨٠ دولار/غرام ← نصاب الذهب ≈ ٦,٩٩٨ دولار

هذا يعني أن شخصاً يملك ٥,٠٠٠ دولار في المدخرات كان فوق نصاب الذهب في ٢٠٢٠ لكنه أصبح تحته في ٢٠٢٦. تغير التزامه بالزكاة — ليس لأن ثروته تغيرت، بل لأن أسعار الذهب ارتفعت.

### لماذا يتباين الذهب والفضة

أحد أهم التطورات في المالية الإسلامية المعاصرة هو الفجوة المتزايدة بين قيمتي نصاب الذهب والفضة.

تاريخياً، كانت نسبة الذهب إلى الفضة حوالي ١٠:١، مما يعني أن كلا المعيارين ينتج حدود نصاب متقاربة. في ٢٠٢٦، تتجاوز النسبة ٨٠:١، مما يخلق فجوة هائلة:

- **نصاب الذهب (٢٠٢٦):** ~٦,٠٠٠-٧,٠٠٠ دولار
- **نصاب الفضة (٢٠٢٦):** ~٥٠٠-٦٠٠ دولار

هذا التباين هو السبب في أن اختيار معيار النصاب أصبح أكثر أهمية من أي وقت مضى. شخص يملك ١,٠٠٠ دولار في المدخرات هو أقل بكثير من نصاب الذهب لكنه فوق نصاب الفضة بكثير.

### حجة التحوط ضد التضخم

يرى بعض العلماء أن ارتفاع سعر الذهب هو في الواقع النصاب يعمل كما هو مقصود. فنصاب ٢٠ ديناراً ذهبياً الأصلي كان يمثل تقريباً نفقات المعيشة الأساسية لعائلة لمدة سنة. إذا ارتفعت أسعار الذهب مع التضخم، يتكيف النصاب طبيعياً للحفاظ على هذا المعيار.

لكن الفضة لم تواكب التضخم، وهذا هو السبب في أن نصاب الفضة يمثل الآن حد ثروة أقل بكثير مما كان مقصوداً أصلاً.

### نصائح عملية لعام ٢٠٢٦

1. **تحقق من الأسعار الحية:** لا تعتمد على قيم النصاب التي حسبتها العام الماضي. أسعار الذهب والفضة تتقلب يومياً.
2. **استخدم الأسعار المحلية:** تختلف أسعار الذهب حسب المنطقة. استخدم سعر السوق المحلي وليس أسعار لندن أو نيويورك.
3. **كن متسقاً:** اختر معياراً واحداً (ذهب أو فضة) والتزم به سنة بعد سنة. التبديل السنوي لتجنب الزكاة ليس من روح الالتزام.
4. **خطط للمستقبل:** إذا استمر التضخم، سيستمر حد النصاب في الارتفاع بمعيار الذهب. خطط مالياً وفقاً لذلك.
5. **استشر العلماء:** إذا لم تكن متأكداً من المعيار المناسب لوضعك، استشر عالماً في مجتمعك.

### الصورة الأكبر

التضخم تذكير بسبب ربط الإسلام الزكاة بسلع حقيقية ملموسة بدلاً من العملة الورقية. بينما يمكن للحكومات تخفيض قيمة العملات، يحتفظ الذهب والفضة بقيمتهما الجوهرية. نظام النصاب الذي أُسس قبل ١,٤٠٠ عام يبقى ملائماً بشكل لافت في مشهدنا المالي المعاصر.

استخدم حاسبتنا بأسعار المعادن الحية لمعرفة حد النصاب الدقيق اليوم — وليس تقدير الشهر أو العام الماضي.
      `,
    },
  },
  {
    id: "ramadan-zakat-prep",
    iconName: "Calendar",
    datePublished: "2026-02-07",
    en: {
      title: "Ramadan 2026: Your Complete Zakat Preparation Checklist",
      description: "A step-by-step guide to organizing your finances, calculating your Zakat accurately, and choosing the right distribution channels before Ramadan.",
      category: "Ramadan",
      readTime: "7 min read",
      content: `
## Ramadan 2026: Your Complete Zakat Preparation Checklist

Many Muslims choose to pay their Zakat during Ramadan to maximize spiritual reward. But calculating Zakat shouldn't be a last-minute scramble. This comprehensive checklist will help you prepare systematically.

### Phase 1: Asset Inventory (2-3 Weeks Before Ramadan)

Start by creating a complete picture of your wealth. Many Muslims undercount their assets simply because they forget to include certain categories.

**Cash & Bank Accounts:**
- [ ] Checking accounts (all banks)
- [ ] Savings accounts
- [ ] Fixed deposits / CDs
- [ ] Cash on hand (at home, wallet)
- [ ] Digital wallets (PayPal, Venmo, Apple Pay balances)
- [ ] Foreign currency holdings

**Investments:**
- [ ] Stocks and ETFs (current market value)
- [ ] Mutual funds
- [ ] Retirement accounts (401k, IRA — scholarly difference applies)
- [ ] Cryptocurrency holdings
- [ ] Business investments

**Physical Assets:**
- [ ] Gold jewelry (weigh in grams, note purity)
- [ ] Silver jewelry
- [ ] Gold/silver coins or bullion
- [ ] Business inventory (if applicable)

**Money Owed to You:**
- [ ] Personal loans you've given
- [ ] Security deposits (if refundable)
- [ ] Pending invoices (for business owners)

### Phase 2: Liability Assessment

Next, list all debts and obligations that reduce your zakatable wealth.

**Deductible Liabilities:**
- [ ] Credit card balances (current due amount)
- [ ] Personal loans due within the year
- [ ] Rent or bills currently due
- [ ] Business expenses due

**Non-Deductible (Don't Subtract These):**
- Long-term mortgage (only current installments)
- Future rent payments
- Student loans (only current year's due portion, per many scholars)

### Phase 3: Calculate (1 Week Before Ramadan)

**Step 1:** Get your local gold and silver prices. Use live rates from a reliable source or our calculator.

**Step 2:** Determine which Nisab standard you follow:
- Gold standard: Total assets must exceed 87.48g gold value
- Silver standard: Total assets must exceed 612.36g silver value

**Step 3:** Calculate net zakatable wealth:
Net Wealth = Total Assets − Current Liabilities

**Step 4:** If above Nisab, calculate Zakat:
Zakat Due = Net Wealth × 2.5%

### Phase 4: Distribution Planning

**Research Recipients:**
- Local mosques with Zakat distribution programs
- Verified Islamic charities (check for Zakat-specific funds)
- Individuals in your community who qualify
- International organizations serving the eight categories

**Distribution Strategy:**
- You can split Zakat among multiple recipients
- Consider local needs first, then broader communities
- Keep records of your payments for personal tracking
- Some scholars recommend distributing in the community where wealth was earned

### Phase 5: Zakat al-Fitr (Last Week of Ramadan)

Don't forget — Zakat al-Fitr is a separate, mandatory obligation:
- Due before Eid prayer
- Paid per family member (including children and dependents)
- Approximately the cost of one meal per person in your locality
- Can be paid in food staples or cash equivalent

### Pro Tips for a Smooth Process

1. **Set a recurring date:** Make 1st Ramadan your annual Zakat date. Mark it on your calendar with a reminder 3 weeks before.
2. **Use a spreadsheet:** Track your assets in a simple spreadsheet year over year. This makes next year's calculation much faster.
3. **Round up:** When in doubt, round up slightly. It's better to give a little extra than fall short.
4. **Involve the family:** Teach older children about the process. They'll need to calculate their own Zakat someday.
5. **Don't delay distribution:** Once you've calculated, pay promptly. Delaying Zakat without reason is not recommended.

### Final Thought

Zakat is not just a financial obligation — it's an act of worship. Approaching it with preparation and intention transforms a calculation into a spiritual practice. May your Zakat be accepted and bring barakah to your wealth.
      `,
    },
    ar: {
      title: "رمضان ٢٠٢٦: قائمة التحضير الشاملة للزكاة",
      description: "دليل خطوة بخطوة لتنظيم أموالك وحساب زكاتك بدقة واختيار قنوات التوزيع المناسبة قبل رمضان.",
      category: "رمضان",
      readTime: "٧ دقائق قراءة",
      content: `
## رمضان ٢٠٢٦: قائمة التحضير الشاملة للزكاة

يختار كثير من المسلمين دفع زكاتهم خلال رمضان لتحصيل أقصى أجر روحي. لكن حساب الزكاة لا ينبغي أن يكون في اللحظة الأخيرة. ستساعدك قائمة التحقق الشاملة هذه على التحضير بشكل منهجي.

### المرحلة الأولى: جرد الأصول (٢-٣ أسابيع قبل رمضان)

ابدأ بإنشاء صورة كاملة لثروتك. يقلل كثير من المسلمين من عدد أصولهم ببساطة لأنهم ينسون تضمين فئات معينة.

**النقد والحسابات البنكية:**
- [ ] الحسابات الجارية (جميع البنوك)
- [ ] حسابات التوفير
- [ ] الودائع الثابتة / شهادات الإيداع
- [ ] النقد المتاح (في المنزل، المحفظة)
- [ ] المحافظ الإلكترونية (PayPal, Venmo, أرصدة Apple Pay)
- [ ] حيازات العملات الأجنبية

**الاستثمارات:**
- [ ] الأسهم وصناديق المؤشرات (القيمة السوقية الحالية)
- [ ] صناديق الاستثمار المشترك
- [ ] حسابات التقاعد (401k, IRA — يختلف العلماء فيها)
- [ ] حيازات العملات الرقمية
- [ ] الاستثمارات التجارية

**الأصول المادية:**
- [ ] مجوهرات الذهب (وزنها بالغرام مع ملاحظة العيار)
- [ ] مجوهرات الفضة
- [ ] عملات أو سبائك الذهب/الفضة
- [ ] مخزون الأعمال (إن وُجد)

**الأموال المستحقة لك:**
- [ ] القروض الشخصية التي أعطيتها
- [ ] الضمانات المستردة
- [ ] الفواتير المعلقة (لأصحاب الأعمال)

### المرحلة الثانية: تقييم الالتزامات

بعد ذلك، أدرج جميع الديون والالتزامات التي تقلل من ثروتك الزكوية.

**الالتزامات القابلة للخصم:**
- [ ] أرصدة بطاقات الائتمان (المبلغ المستحق حالياً)
- [ ] القروض الشخصية المستحقة خلال العام
- [ ] الإيجار أو الفواتير المستحقة حالياً
- [ ] نفقات الأعمال المستحقة

**غير قابلة للخصم (لا تطرح هذه):**
- الرهن العقاري طويل الأجل (فقط الأقساط الحالية)
- مدفوعات الإيجار المستقبلية
- قروض الدراسة (فقط الجزء المستحق من السنة الحالية حسب كثير من العلماء)

### المرحلة الثالثة: الحساب (أسبوع واحد قبل رمضان)

**الخطوة ١:** احصل على أسعار الذهب والفضة المحلية. استخدم أسعاراً حية من مصدر موثوق أو من حاسبتنا.

**الخطوة ٢:** حدد معيار النصاب الذي تتبعه:
- نصاب الذهب: إجمالي الأصول يجب أن يتجاوز قيمة 87.48 غرام ذهب
- نصاب الفضة: إجمالي الأصول يجب أن يتجاوز قيمة 612.36 غرام فضة

**الخطوة ٣:** احسب صافي الثروة الزكوية:
صافي الثروة = إجمالي الأصول − الالتزامات الحالية

**الخطوة ٤:** إذا كنت فوق النصاب، احسب الزكاة:
الزكاة المستحقة = صافي الثروة × ٢.٥%

### المرحلة الرابعة: تخطيط التوزيع

**ابحث عن المستحقين:**
- المساجد المحلية ذات برامج توزيع الزكاة
- الجمعيات الخيرية الإسلامية الموثوقة (تحقق من صناديق الزكاة المخصصة)
- أفراد مؤهلون في مجتمعك
- المنظمات الدولية التي تخدم الأصناف الثمانية

**استراتيجية التوزيع:**
- يمكنك تقسيم الزكاة على عدة مستحقين
- ابدأ بالاحتياجات المحلية ثم المجتمعات الأوسع
- احتفظ بسجلات مدفوعاتك للمتابعة الشخصية
- يوصي بعض العلماء بالتوزيع في المجتمع الذي اكتُسبت فيه الثروة

### المرحلة الخامسة: زكاة الفطر (الأسبوع الأخير من رمضان)

لا تنسَ — زكاة الفطر التزام منفصل وواجب:
- تُؤدى قبل صلاة العيد
- تُدفع عن كل فرد من العائلة (بما في ذلك الأطفال والمعالون)
- تقريباً تكلفة وجبة واحدة للشخص في منطقتك
- يمكن دفعها بالمواد الغذائية أو ما يعادلها نقداً

### نصائح لعملية سلسة

1. **حدد تاريخاً ثابتاً:** اجعل غرة رمضان تاريخ زكاتك السنوي. ضع تذكيراً قبل ٣ أسابيع.
2. **استخدم جدول بيانات:** تتبع أصولك في جدول بيانات بسيط سنة بعد سنة. هذا يجعل الحساب أسرع في العام التالي.
3. **قرّب للأعلى:** عند الشك، قرّب لأعلى قليلاً. من الأفضل إعطاء أكثر قليلاً من أن تنقص.
4. **أشرك العائلة:** علّم الأبناء الأكبر عن العملية. سيحتاجون لحساب زكاتهم يوماً ما.
5. **لا تؤخر التوزيع:** بمجرد الحساب، ادفع فوراً. تأخير الزكاة بدون سبب غير مستحب.

### خاتمة

الزكاة ليست مجرد التزام مالي — إنها عبادة. التعامل معها بالتحضير والنية يحوّل الحساب إلى ممارسة روحية. تقبل الله زكاتكم وبارك في أموالكم.
      `,
    },
  },
  {
    id: "zakat-vs-sadaqah",
    iconName: "Scale",
    datePublished: "2026-02-07",
    en: {
      title: "Zakat vs Sadaqah: Understanding the Key Differences",
      description: "Both are acts of charity in Islam, but they serve different purposes and have different rules. Here's everything you need to know.",
      category: "Education",
      readTime: "5 min read",
      content: `
## Zakat vs Sadaqah: Understanding the Key Differences

Both Zakat and Sadaqah involve giving wealth for the sake of Allah, but they differ fundamentally in their nature, rules, and spiritual purpose. Understanding these differences helps Muslims fulfill their obligations correctly while maximizing their generosity.

### Zakat: The Obligatory Pillar

**Definition:** Zakat is one of the five pillars of Islam — a mandatory act of worship for every Muslim whose wealth exceeds the Nisab threshold for one lunar year.

**Key Characteristics:**
- **Mandatory:** Not optional; failing to pay is a serious sin
- **Fixed rate:** Always 2.5% of net zakatable wealth (for most assets)
- **Specific recipients:** Must go to one of eight categories (Quran 9:60)
- **Wealth threshold:** Only applies when wealth exceeds Nisab
- **Time-bound:** Due after one lunar year (Hawl) of holding Nisab-level wealth
- **Specific assets:** Applies to gold, silver, cash, investments, business goods, and agricultural produce

**Who Must Pay:**
Every sane, adult Muslim who owns wealth above Nisab for a complete Hawl period. This includes both men and women — Zakat is an individual obligation, not a household one.

### Sadaqah: The Voluntary Gift

**Definition:** Sadaqah is any voluntary act of charity or kindness done for the sake of Allah. It encompasses far more than just money.

**Key Characteristics:**
- **Voluntary:** No minimum, no maximum, no fixed rate
- **No restrictions on recipients:** Can be given to anyone — Muslim or non-Muslim, family or stranger
- **No wealth threshold:** You can give Sadaqah regardless of your own financial status
- **No time requirement:** Give anytime, as often as you wish
- **Beyond money:** A smile, helping someone, removing harm from a path — all count as Sadaqah

**The Prophet ﷺ said:** "Every act of kindness is Sadaqah." (Bukhari)

### Common Misconceptions

**"I give Sadaqah, so I don't need to pay Zakat."**
Wrong. Sadaqah does not replace Zakat. They are separate obligations. You must pay Zakat first (if eligible), and Sadaqah is additional.

**"Zakat can only be given in Ramadan."**
Wrong. Zakat can be paid at any time. Many people choose Ramadan for the multiplied reward, but it's due whenever your Hawl completes.

**"I can give my Zakat to my parents."**
Generally no. You cannot give Zakat to people you're already obligated to financially support (parents, children, spouse). However, you CAN give them Sadaqah.

**"Sadaqah is only about money."**
Absolutely not. The Prophet ﷺ described many forms of Sadaqah: smiling at someone, speaking a kind word, guiding someone who is lost, removing an obstacle from the road, and even your daily prayers.

### Sadaqah Jariyah: The Continuous Reward

There's a special category called **Sadaqah Jariyah** — ongoing charity that continues to benefit people and earn reward even after your death.

Examples include:
- Building a well or water source
- Contributing to a mosque or school
- Planting a tree
- Teaching knowledge that others pass on
- Contributing to Islamic educational resources

The Prophet ﷺ said: "When a person dies, their deeds end except for three: ongoing charity (Sadaqah Jariyah), beneficial knowledge, and a righteous child who prays for them." (Muslim)

### Practical Guidance

1. **Calculate your Zakat first** — this is your non-negotiable obligation
2. **Give Sadaqah regularly** — even small amounts. The Prophet ﷺ said the most beloved deed to Allah is the most consistent, even if small
3. **Don't publicize** — both are best given privately, though public giving can sometimes encourage others
4. **Include non-monetary Sadaqah** — teach something, volunteer, help a neighbor
5. **Set up automatic giving** — even a small monthly donation builds the habit of generosity

### The Spiritual Connection

Zakat purifies your wealth. Sadaqah purifies your heart. Together, they form a complete system of Islamic generosity that balances obligation with voluntary goodness, ensuring both social welfare and individual spiritual growth.
      `,
    },
    ar: {
      title: "الزكاة مقابل الصدقة: فهم الفروق الجوهرية",
      description: "كلاهما من أعمال الخير في الإسلام، لكنهما يخدمان أغراضاً مختلفة ولهما أحكام مختلفة. إليك كل ما تحتاج معرفته.",
      category: "تعليم",
      readTime: "٥ دقائق قراءة",
      content: `
## الزكاة مقابل الصدقة: فهم الفروق الجوهرية

كلٌّ من الزكاة والصدقة يتضمنان إنفاق المال في سبيل الله، لكنهما يختلفان جوهرياً في طبيعتهما وأحكامهما وغرضهما الروحي. فهم هذه الفروق يساعد المسلمين على أداء التزاماتهم بشكل صحيح مع تعظيم كرمهم.

### الزكاة: الركن الواجب

**التعريف:** الزكاة أحد أركان الإسلام الخمسة — عبادة واجبة على كل مسلم تتجاوز ثروته حد النصاب لمدة سنة قمرية.

**الخصائص الرئيسية:**
- **واجبة:** ليست اختيارية؛ عدم دفعها ذنب كبير
- **نسبة ثابتة:** دائماً ٢.٥% من صافي الثروة الزكوية (لمعظم الأصول)
- **مستحقون محددون:** يجب أن تذهب لأحد الأصناف الثمانية (التوبة: ٦٠)
- **حد الثروة:** تنطبق فقط عندما تتجاوز الثروة النصاب
- **مقيدة بالوقت:** تجب بعد سنة قمرية (الحول) من حيازة ثروة بمستوى النصاب
- **أصول محددة:** تنطبق على الذهب والفضة والنقد والاستثمارات والبضائع التجارية والمحاصيل الزراعية

**من يجب عليه الدفع:**
كل مسلم عاقل بالغ يملك ثروة فوق النصاب لفترة حول كاملة. يشمل ذلك الرجال والنساء — الزكاة التزام فردي وليس عائلي.

### الصدقة: العطاء التطوعي

**التعريف:** الصدقة هي أي عمل خيري أو لطيف تطوعي يُفعل في سبيل الله. تشمل أكثر بكثير من مجرد المال.

**الخصائص الرئيسية:**
- **تطوعية:** لا حد أدنى ولا أقصى ولا نسبة ثابتة
- **لا قيود على المستحقين:** يمكن إعطاؤها لأي شخص — مسلم أو غير مسلم، قريب أو غريب
- **لا حد للثروة:** يمكنك التصدق بغض النظر عن وضعك المالي
- **لا قيد زمني:** تصدق في أي وقت وكلما شئت
- **أبعد من المال:** الابتسامة، مساعدة أحد، إزالة الأذى عن الطريق — كلها صدقة

**قال النبي ﷺ:** "كل معروف صدقة." (البخاري)

### المفاهيم الخاطئة الشائعة

**"أتصدق، فلا أحتاج لدفع الزكاة."**
خطأ. الصدقة لا تحل محل الزكاة. هما التزامان منفصلان. يجب دفع الزكاة أولاً (إن كنت مؤهلاً)، والصدقة إضافية.

**"لا يمكن إخراج الزكاة إلا في رمضان."**
خطأ. يمكن دفع الزكاة في أي وقت. يختار كثيرون رمضان لمضاعفة الأجر، لكنها تجب عند اكتمال الحول.

**"يمكنني إعطاء زكاتي لوالديّ."**
عموماً لا. لا يجوز إعطاء الزكاة لمن أنت ملزم بإعالتهم مالياً (الوالدين، الأبناء، الزوجة). لكن يمكنك إعطاؤهم صدقة.

**"الصدقة تتعلق فقط بالمال."**
بالتأكيد لا. وصف النبي ﷺ أشكالاً عديدة للصدقة: الابتسامة في وجه أخيك، الكلمة الطيبة، إرشاد التائه، إزالة العقبة من الطريق، بل حتى صلاتك اليومية.

### الصدقة الجارية: الأجر المستمر

هناك فئة خاصة تسمى **الصدقة الجارية** — الخير المستمر الذي يفيد الناس ويكسب الأجر حتى بعد الوفاة.

من أمثلتها:
- حفر بئر أو مصدر مياه
- المساهمة في بناء مسجد أو مدرسة
- غرس شجرة
- تعليم علم يُنتفع به
- المساهمة في الموارد التعليمية الإسلامية

قال النبي ﷺ: "إذا مات الإنسان انقطع عمله إلا من ثلاث: صدقة جارية، أو علم يُنتفع به، أو ولد صالح يدعو له." (مسلم)

### إرشادات عملية

1. **احسب زكاتك أولاً** — هذا التزامك غير القابل للتفاوض
2. **تصدق بانتظام** — حتى بمبالغ صغيرة. قال النبي ﷺ أحب الأعمال إلى الله أدومها وإن قلّ
3. **لا تُعلن** — كلاهما أفضل سراً، وإن كان الإعلان أحياناً يشجع الآخرين
4. **أدرج الصدقة غير المالية** — علّم شيئاً، تطوع، ساعد جاراً
5. **أنشئ تبرعاً تلقائياً** — حتى تبرع شهري صغير يبني عادة الكرم

### الصلة الروحية

الزكاة تطهر مالك. الصدقة تطهر قلبك. معاً، يشكلان نظاماً كاملاً للكرم الإسلامي يوازن بين الالتزام والخير التطوعي، مما يضمن الرفاه الاجتماعي والنمو الروحي الفردي.
      `,
    },
  },
  {
    id: "digital-assets-islam",
    iconName: "Coins",
    datePublished: "2026-02-07",
    en: {
      title: "Cryptocurrency & Digital Assets: An Islamic Finance Perspective",
      description: "As Bitcoin and Ethereum become mainstream, Muslims need clarity on their permissibility and Zakat obligations for digital assets.",
      category: "Finance",
      readTime: "8 min read",
      content: `
## Cryptocurrency & Digital Assets: An Islamic Finance Perspective

The rise of Bitcoin, Ethereum, and thousands of other digital assets has created unprecedented questions for Islamic jurisprudence. As these assets become mainstream investment vehicles, Muslims need practical guidance on both their permissibility and Zakat treatment.

### The Scholarly Landscape in 2026

The Islamic ruling on cryptocurrency is not settled with a single unanimous opinion. Instead, scholars have taken various positions based on different aspects of these technologies.

**Arguments for Permissibility:**
- Cryptocurrencies have real-world utility and are accepted as payment
- They represent genuine property (mal) with recognized value
- The underlying blockchain technology is neutral — neither halal nor haram
- They can serve as a medium of exchange, satisfying one key characteristic of money
- Many operate on transparent, open-source protocols

**Arguments Against or for Caution:**
- High volatility raises concerns about gharar (excessive uncertainty)
- Some coins have no utility beyond speculation (resembling gambling)
- Energy consumption concerns (environmental stewardship / khalifah)
- Potential use in illicit transactions
- No government backing or regulation

**The Middle Ground (Most Common Position in 2026):**
Most contemporary scholars and Sharia advisory boards have settled on a nuanced position: cryptocurrency as an asset class is permissible (halal), but individual coins must be evaluated like any other investment for prohibited elements (gambling, interest, harmful industries).

### Sharia Screening for Crypto

Just as stocks must be screened for halal compliance, digital assets require evaluation:

**Generally Considered Halal:**
- Bitcoin (BTC) — digital gold, store of value
- Ethereum (ETH) — smart contract platform with real utility
- Utility tokens with genuine use cases

**Requires Scrutiny:**
- DeFi tokens (many involve interest-like mechanisms)
- Staking rewards (some scholars equate to riba, others see as profit-sharing)
- Meme coins (no utility, primarily speculative — resembles gambling)
- NFTs (depends on the underlying content and purpose)

**Generally Considered Haram:**
- Privacy coins used primarily for illicit purposes
- Tokens representing ownership in haram businesses
- Leveraged trading and margin positions
- Yield farming that mimics interest

### Zakat on Cryptocurrency

Regardless of the permissibility debate, if you hold crypto that has appreciated above the Nisab threshold, Zakat is almost certainly due. Here's how to calculate it:

**Step 1: Determine Your Hawl Date**
Your Hawl (lunar year) begins when your total crypto holdings (combined with other wealth) first exceed the Nisab threshold.

**Step 2: Value at Hawl Date**
Calculate the market value of ALL your crypto holdings on your Hawl date. Use a reputable exchange's closing price.

**Step 3: Include ALL Crypto**
- Coins in exchange wallets
- Coins in hardware wallets
- Coins in DeFi protocols
- Staking positions
- NFTs held for investment (at current floor price)

**Step 4: Calculate 2.5%**
Zakat = Total Crypto Value × 2.5%

**Example:**
- 0.5 BTC at $45,000 = $22,500
- 5 ETH at $3,000 = $15,000
- Various altcoins = $5,000
- Total: $42,500
- Zakat due: $42,500 × 2.5% = $1,062.50

### Staking and DeFi: The Complexity

**Proof-of-Stake Rewards:**
When you stake ETH or similar coins, you earn rewards for validating transactions. Is this halal?

*Permissible view:* Staking is providing a service (network validation) in exchange for compensation — similar to renting out an asset. The reward is earned income, not interest.

*Cautious view:* The fixed-percentage nature of staking rewards resembles interest. Better to avoid.

**DeFi Lending:**
Lending your crypto on platforms like Aave or Compound in exchange for interest is problematic. The mechanism closely mirrors conventional interest-bearing deposits.

**Liquidity Provision:**
Providing liquidity to decentralized exchanges is a gray area. Some scholars see it as a partnership (musharakah) where you share profits and losses. Others view the impermanent loss risk differently.

### Practical Recommendations

1. **Track everything:** Use a portfolio tracker that records purchase dates and prices. You'll need this for both Zakat and tax purposes.

2. **Be conservative:** When in doubt, include assets in your Zakat calculation. It's better to slightly overpay than to miss an obligation.

3. **Use stable valuations:** Don't try to time your Zakat calculation to when prices are lowest. Pick your Hawl date and calculate honestly.

4. **Separate speculation from investment:** Having a genuine investment thesis is different from gambling on meme coins. Be honest with yourself about your intentions.

5. **Stay updated:** The scholarly consensus on crypto is evolving rapidly. What was debated in 2022 may be settled by 2026, and new issues will arise.

### The Broader Lesson

Cryptocurrency challenges us to apply timeless Islamic principles to new technologies. The core framework — avoid riba, minimize gharar, invest in beneficial ventures, share wealth through Zakat — remains unchanged. Only the application evolves.

Whether you invest heavily in crypto or avoid it entirely, the important thing is to make an informed decision based on knowledge, not fear or hype. Consult scholars you trust, understand what you're investing in, and never invest more than you can afford to lose.
      `,
    },
    ar: {
      title: "العملات الرقمية والأصول الإلكترونية: منظور المالية الإسلامية",
      description: "مع انتشار البيتكوين والإيثريوم، يحتاج المسلمون إلى وضوح حول جوازها والتزامات الزكاة على الأصول الرقمية.",
      category: "المالية",
      readTime: "٨ دقائق قراءة",
      content: `
## العملات الرقمية والأصول الإلكترونية: منظور المالية الإسلامية

أثار صعود البيتكوين والإيثريوم وآلاف الأصول الرقمية الأخرى أسئلة غير مسبوقة في الفقه الإسلامي. مع تحول هذه الأصول إلى أدوات استثمارية رئيسية، يحتاج المسلمون إلى إرشاد عملي حول جوازها ومعاملتها الزكوية.

### المشهد الفقهي في ٢٠٢٦

الحكم الإسلامي على العملات الرقمية ليس محسوماً برأي إجماعي واحد. بل اتخذ العلماء مواقف متعددة بناءً على جوانب مختلفة من هذه التقنيات.

**حجج الجواز:**
- العملات الرقمية لها فائدة حقيقية وتُقبل كوسيلة دفع
- تمثل ملكية حقيقية (مال) ذات قيمة معترف بها
- تقنية البلوكتشين الأساسية محايدة — ليست حلالاً ولا حراماً
- يمكن أن تعمل كوسيط تبادل، مما يحقق خاصية جوهرية للنقود
- كثير منها يعمل على بروتوكولات شفافة ومفتوحة المصدر

**حجج المنع أو الحذر:**
- التقلب العالي يثير مخاوف الغرر (عدم اليقين المفرط)
- بعض العملات ليس لها فائدة سوى المضاربة (تشبه القمار)
- مخاوف استهلاك الطاقة (الأمانة البيئية / الخلافة)
- احتمال الاستخدام في معاملات غير مشروعة
- عدم وجود دعم أو تنظيم حكومي

**الموقف الوسط (الأكثر شيوعاً في ٢٠٢٦):**
استقر معظم العلماء المعاصرين والهيئات الشرعية الاستشارية على موقف دقيق: العملات الرقمية كفئة أصول جائزة (حلال)، لكن يجب تقييم كل عملة على حدة كأي استثمار آخر من حيث العناصر المحظورة (القمار، الربا، الصناعات الضارة).

### الفحص الشرعي للعملات الرقمية

كما يجب فحص الأسهم للامتثال الحلال، تتطلب الأصول الرقمية تقييماً:

**تُعتبر عموماً حلالاً:**
- البيتكوين (BTC) — ذهب رقمي، مخزن للقيمة
- الإيثريوم (ETH) — منصة عقود ذكية ذات فائدة حقيقية
- عملات الخدمات ذات حالات الاستخدام الحقيقية

**تتطلب تدقيقاً:**
- عملات التمويل اللامركزي (كثير منها يتضمن آليات شبيهة بالفائدة)
- مكافآت التخزين (بعض العلماء يعادلها بالربا، وآخرون يرونها مشاركة في الأرباح)
- عملات الميم (لا فائدة لها، مضاربة أساساً — تشبه القمار)
- الرموز غير القابلة للاستبدال NFT (تعتمد على المحتوى والغرض)

**تُعتبر عموماً حراماً:**
- عملات الخصوصية المستخدمة أساساً لأغراض غير مشروعة
- العملات التي تمثل ملكية في أعمال محرمة
- التداول بالرافعة المالية والهامش
- زراعة العائد التي تحاكي الفائدة

### زكاة العملات الرقمية

بغض النظر عن جدل الجواز، إذا كنت تحوز عملات رقمية قيمتها فوق حد النصاب، فالزكاة مستحقة على الأرجح. إليك كيفية حسابها:

**الخطوة ١: حدد تاريخ الحول**
يبدأ حولك (السنة القمرية) عندما تتجاوز حيازاتك الرقمية الإجمالية (مع الثروات الأخرى) حد النصاب لأول مرة.

**الخطوة ٢: القيمة في تاريخ الحول**
احسب القيمة السوقية لجميع حيازاتك الرقمية في تاريخ حولك. استخدم سعر الإغلاق من منصة تبادل موثوقة.

**الخطوة ٣: أدرج جميع العملات الرقمية**
- العملات في محافظ المنصات
- العملات في المحافظ الباردة
- العملات في بروتوكولات التمويل اللامركزي
- مراكز التخزين
- الرموز غير القابلة للاستبدال المحتفظ بها للاستثمار (بسعر الحد الأدنى الحالي)

**الخطوة ٤: احسب ٢.٥%**
الزكاة = إجمالي قيمة العملات الرقمية × ٢.٥%

**مثال:**
- ٠.٥ بيتكوين بسعر ٤٥,٠٠٠ دولار = ٢٢,٥٠٠ دولار
- ٥ إيثريوم بسعر ٣,٠٠٠ دولار = ١٥,٠٠٠ دولار
- عملات بديلة متنوعة = ٥,٠٠٠ دولار
- الإجمالي: ٤٢,٥٠٠ دولار
- الزكاة المستحقة: ٤٢,٥٠٠ × ٢.٥% = ١,٠٦٢.٥٠ دولار

### التخزين والتمويل اللامركزي: التعقيدات

**مكافآت إثبات الحصة:**
عندما تخزّن الإيثريوم أو عملات مشابهة، تكسب مكافآت مقابل التحقق من المعاملات. هل هذا حلال؟

*رأي الجواز:* التخزين هو تقديم خدمة (التحقق من الشبكة) مقابل تعويض — مشابه لتأجير أصل. المكافأة دخل مكتسب وليست فائدة.

*رأي التحفظ:* طبيعة النسبة الثابتة لمكافآت التخزين تشبه الفائدة. من الأفضل تجنبها.

**إقراض التمويل اللامركزي:**
إقراض عملاتك الرقمية على منصات مثل Aave أو Compound مقابل فائدة مشكل. الآلية تحاكي بشكل وثيق الودائع التقليدية المنتجة للفائدة.

**توفير السيولة:**
توفير السيولة للبورصات اللامركزية منطقة رمادية. يراه بعض العلماء كشراكة (مشاركة) حيث تتقاسم الأرباح والخسائر. بينما ينظر آخرون لمخاطر الخسارة غير الدائمة بشكل مختلف.

### توصيات عملية

1. **تتبع كل شيء:** استخدم أداة تتبع المحفظة تسجل تواريخ وأسعار الشراء. ستحتاجها لأغراض الزكاة والضرائب.

2. **كن محافظاً:** عند الشك، أدرج الأصول في حساب زكاتك. من الأفضل الدفع أكثر قليلاً من تفويت التزام.

3. **استخدم تقييمات مستقرة:** لا تحاول توقيت حساب زكاتك عندما تكون الأسعار أدنى. اختر تاريخ حولك واحسب بصدق.

4. **افصل المضاربة عن الاستثمار:** امتلاك أطروحة استثمارية حقيقية يختلف عن المقامرة بعملات الميم. كن صادقاً مع نفسك بشأن نواياك.

5. **ابقَ مطلعاً:** الإجماع العلمي حول العملات الرقمية يتطور بسرعة. ما كان محل جدل في ٢٠٢٢ قد يُحسم في ٢٠٢٦، وستظهر قضايا جديدة.

### الدرس الأوسع

تتحدانا العملات الرقمية لتطبيق مبادئ إسلامية خالدة على تقنيات جديدة. الإطار الأساسي — تجنب الربا، تقليل الغرر، الاستثمار في المشاريع النافعة، مشاركة الثروة من خلال الزكاة — يبقى دون تغيير. فقط التطبيق يتطور.

سواء استثمرت بكثافة في العملات الرقمية أو تجنبتها كلياً، المهم هو اتخاذ قرار مبني على المعرفة لا الخوف أو الضجة. استشر العلماء الذين تثق بهم، وافهم ما تستثمر فيه، ولا تستثمر أكثر مما يمكنك تحمل خسارته.
      `,
    },
  },
];

export function getPostContent(post: BlogPostData, language: Language): BlogPostContent {
  return language === "ar" ? post.ar : post.en;
}

export function getPostSEO(id: string, language: Language) {
  const seo = blogSEOMap[id];
  if (!seo) return null;
  return language === "ar" ? seo.ar : seo.en;
}
