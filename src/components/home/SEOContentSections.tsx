import { Building2, Calculator, Shield, TrendingUp } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function SEOContentSections() {
  const { t, language, isRTL } = useLanguage();

  const sections = [
    {
      titleKey: "seo.s1.title",
      icon: null,
      useImage: true,
      gradientFrom: "from-yellow-100 to-amber-100 dark:from-yellow-900/30 dark:to-amber-900/30",
      enContent: [
        'Our <strong class="text-foreground">online zakat calculator</strong> makes <strong class="text-foreground">calculating zakat on gold</strong> straightforward and spiritually fulfilling. Whether you own gold jewelry, bullion, or coins, our tool uses live market rates to ensure your calculations reflect the true value of your assets.',
        'For those holding silver assets, determining <strong class="text-foreground">Zakat on silver</strong> follows the same principles of accuracy and trust. The nisab threshold for silver is 612.36 grams, and our calculator automatically applies this standard while allowing you to enter your local silver prices for the most accurate regional valuations.',
      ],
      arContent: [
        'تجعل <strong class="text-foreground">حاسبة الزكاة عبر الإنترنت</strong> لدينا <strong class="text-foreground">حساب زكاة الذهب</strong> أمراً سهلاً ومُرضياً روحياً. سواء كنت تمتلك مجوهرات ذهبية أو سبائك أو عملات، تستخدم أداتنا أسعار السوق الحية لضمان دقة حساباتك.',
        'لحاملي الفضة، يتبع تحديد <strong class="text-foreground">زكاة الفضة</strong> نفس مبادئ الدقة والثقة. حد النصاب للفضة هو 612.36 جرام، وتطبق حاسبتنا هذا المعيار تلقائياً مع السماح بإدخال أسعار الفضة المحلية.',
      ],
    },
    {
      titleKey: "seo.s2.title",
      icon: Building2,
      useImage: false,
      gradientFrom: "from-emerald-100 to-teal-100 dark:from-emerald-900/30 dark:to-teal-900/30",
      enContent: [
        'Entrepreneurs and business owners face unique challenges when calculating their annual Zakat. Our comprehensive <strong class="text-foreground">business zakat calculator</strong> provides a robust framework for managing complex commercial holdings, inventory valuations, and accounts receivable.',
        'The beauty of our approach lies in its simplicity: enter your local gold or silver rates, add your business assets, deduct any legitimate liabilities, and receive an instant, Shariah-compliant calculation.',
      ],
      arContent: [
        'يواجه رواد الأعمال وأصحاب الشركات تحديات فريدة عند حساب زكاتهم السنوية. توفر <strong class="text-foreground">حاسبة زكاة الأعمال</strong> الشاملة لدينا إطاراً قوياً لإدارة الممتلكات التجارية المعقدة وتقييمات المخزون والمستحقات.',
        'جمال نهجنا يكمن في بساطته: أدخل أسعار الذهب أو الفضة المحلية، أضف أصول عملك، اخصم أي التزامات مشروعة، واحصل على حساب فوري متوافق مع الشريعة.',
      ],
    },
    {
      titleKey: "seo.s3.title",
      icon: Calculator,
      useImage: false,
      gradientFrom: "from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30",
      enContent: [
        'The <strong class="text-foreground">nisab threshold for 2026</strong> is determined by the current market value of either 85 grams of pure gold or 612.36 grams of pure silver. This threshold represents the minimum amount of wealth a Muslim must possess before Zakat becomes obligatory.',
        'Our <strong class="text-foreground">2026 nisab calculator</strong> automatically fetches current gold and silver prices. The calculation follows the traditional methodology: if your total zakatable wealth exceeds the nisab and has been held for one lunar year (hawl), you are required to pay 2.5% as Zakat.',
      ],
      arContent: [
        'يتم تحديد <strong class="text-foreground">حد النصاب لعام 2026</strong> بالقيمة السوقية الحالية لـ 85 جراماً من الذهب الخالص أو 612.36 جراماً من الفضة الخالصة. يمثل هذا الحد الأدنى من الثروة التي يجب أن يمتلكها المسلم قبل أن تصبح الزكاة واجبة.',
        'تقوم <strong class="text-foreground">حاسبة النصاب 2026</strong> لدينا بجلب أسعار الذهب والفضة الحالية تلقائياً. يتبع الحساب المنهجية التقليدية: إذا تجاوزت ثروتك الزكوية النصاب وبقيت في حوزتك لسنة قمرية (حول)، فيجب عليك دفع 2.5% كزكاة.',
      ],
    },
    {
      titleKey: "seo.s4.title",
      icon: TrendingUp,
      useImage: false,
      gradientFrom: "from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30",
      enContent: [
        'Understanding <strong class="text-foreground">Zakat on retirement accounts</strong> like 401k plans requires careful consideration. Unlike cash savings, 401k accounts present unique challenges: early withdrawal penalties, employer matching, and the distinction between vested and unvested funds.',
        'The scholarly consensus suggests that <strong class="text-foreground">Zakat on 401k</strong> should be calculated on the portion of funds that are fully vested and accessible, excluding penalty amounts.',
      ],
      arContent: [
        'فهم <strong class="text-foreground">زكاة حسابات التقاعد</strong> مثل خطط 401k يتطلب دراسة دقيقة. على عكس المدخرات النقدية، تقدم حسابات 401k تحديات فريدة: غرامات السحب المبكر ومطابقة صاحب العمل والتمييز بين الأموال المكتسبة وغير المكتسبة.',
        'يشير الإجماع العلمي إلى أن <strong class="text-foreground">زكاة 401k</strong> يجب أن تُحسب على الجزء من الأموال المكتسبة بالكامل والمتاحة لك، باستثناء مبالغ الغرامات.',
      ],
    },
    {
      titleKey: "seo.s5.title",
      icon: Shield,
      useImage: false,
      gradientFrom: "from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30",
      enContent: [
        'In an era of digital banking, cryptocurrency, and complex financial instruments, maintaining <strong class="text-foreground">Shariah-compliance in digital finance</strong> has never been more important. Traditional Zakat calculations were designed for tangible assets like gold, livestock, and agricultural produce.',
        '<strong class="text-foreground">Shariah-compliant financial tools</strong> like Nisab.ai bridge this gap by applying established Islamic principles to modern assets. Our privacy-first architecture reflects these values—your financial data never leaves your device, ensuring your ibadah remains between you and Allah.',
      ],
      arContent: [
        'في عصر الخدمات المصرفية الرقمية والعملات المشفرة والأدوات المالية المعقدة، أصبح الحفاظ على <strong class="text-foreground">الامتثال الشرعي في التمويل الرقمي</strong> أكثر أهمية من أي وقت مضى.',
        '<strong class="text-foreground">الأدوات المالية المتوافقة مع الشريعة</strong> مثل Nisab.ai تسد هذه الفجوة بتطبيق المبادئ الإسلامية الراسخة على الأصول الحديثة. تعكس هندستنا القائمة على الخصوصية هذه القيم — بياناتك المالية لا تغادر جهازك أبداً.',
      ],
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-muted/20" aria-labelledby="seo-content-heading">
      <div className="container">
        <h2 id="seo-content-heading" className="sr-only">
          {language === "ar" ? "فهم الزكاة والمالية الإسلامية" : "Understanding Zakat and Islamic Finance"}
        </h2>
        <div className="max-w-4xl mx-auto space-y-16">
          {sections.map((section, index) => {
            const content = language === "ar" ? section.arContent : section.enContent;
            return (
              <div key={index} className={`flex flex-col md:flex-row gap-8 items-start`}>
                <div className="flex-shrink-0">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${section.gradientFrom} flex items-center justify-center shadow-lg`}>
                    {section.useImage ? (
                      <img src="/favicon.svg" alt="Nisab.ai" className="w-12 h-12" />
                    ) : section.icon ? (
                      <section.icon className="w-10 h-10 text-accent" aria-hidden="true" />
                    ) : null}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
                    {t(section.titleKey)}
                  </h3>
                  <div className="space-y-4 text-muted-foreground leading-relaxed">
                    {content.map((paragraph, i) => (
                      <p key={i} dangerouslySetInnerHTML={{ __html: paragraph }} />
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
