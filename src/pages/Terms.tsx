import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { ArrowLeft, ArrowRight, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Terms() {
  const { t, language, isRTL } = useLanguage();
  const BackArrow = isRTL ? ArrowRight : ArrowLeft;

  return (
    <Layout>
      <Helmet>
        <title>{t("terms.title")} | Nisab.ai</title>
        <meta name="description" content={language === "ar" ? "شروط خدمة Nisab.ai - حاسبة الزكاة المجانية والمتوافقة مع الشريعة." : "Nisab.ai Terms of Service - Free, Sharia-compliant Zakat calculator."} />
        <link rel="canonical" href="https://nisab.ai/terms" />
      </Helmet>
      <section className="py-12 md:py-20">
        <div className="container max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Link to="/zakat">
              <Button variant="outline" size="sm" className="mb-8">
                <BackArrow className="me-2 h-4 w-4" />
                {t("terms.backBtn")}
              </Button>
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-12 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent">
              <FileText className="h-4 w-4" />
              {t("terms.badge")}
            </div>
            <h1 className="font-display text-3xl font-black text-foreground md:text-4xl">{t("terms.title")}</h1>
            <p className="mt-4 text-muted-foreground"><strong>{t("terms.effectiveDate")}</strong></p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className={`prose prose-gray dark:prose-invert max-w-none ${isRTL ? "font-arabic" : ""}`}>
            {language === "ar" ? <ArabicTermsContent t={t} /> : <EnglishTermsContent t={t} />}
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}

function EnglishTermsContent({ t }: { t: (key: string) => string }) {
  return (
    <>
      <p className="text-lg text-muted-foreground leading-relaxed">
        Welcome to <strong className="text-foreground">Nisab.ai</strong>. By accessing or using our website, you agree to be bound by these Terms of Service.
      </p>
      <div className="mt-10 space-y-10">
        <section><h2 className="font-display text-xl font-black text-foreground mb-4">{t("terms.s1.title")}</h2><p className="text-muted-foreground">By accessing and using Nisab.ai, you accept and agree to be bound by these terms. If you do not agree, please do not use this service.</p></section>
        <section><h2 className="font-display text-xl font-black text-foreground mb-4">{t("terms.s2.title")}</h2><p className="text-muted-foreground mb-4">Nisab.ai provides Islamic financial calculators, including:</p><ul className="list-disc list-inside space-y-2 text-muted-foreground"><li>Zakat on Wealth Calculator (personal assets, gold, silver, investments)</li><li>Business Zakat Calculator</li><li>Agricultural Zakat (Ushr) Calculator</li><li>Zakat al-Fitr (Fitrana) Calculator</li><li>Fidya and Kaffarah Calculator</li><li>Islamic Investment Screening Tools</li><li>Prayer Times and Qibla Direction</li></ul></section>
        <section><h2 className="font-display text-xl font-black text-foreground mb-4">{t("terms.s3.title")}</h2><p className="text-muted-foreground mb-4"><strong className="text-foreground">IMPORTANT:</strong> The calculations are for <strong className="text-foreground">educational and informational purposes only</strong>. They are NOT:</p><ul className="list-disc list-inside space-y-2 text-muted-foreground"><li>Religious rulings or fatwas</li><li>Financial, tax, or legal advice</li><li>A substitute for consultation with qualified Islamic scholars</li><li>Official determinations of your Zakat obligations</li></ul><p className="text-muted-foreground mt-4">Consult with a qualified Islamic scholar for specific questions.</p></section>
        <section><h2 className="font-display text-xl font-black text-foreground mb-4">{t("terms.s4.title")}</h2><p className="text-muted-foreground mb-4">You are responsible for:</p><ul className="list-disc list-inside space-y-2 text-muted-foreground"><li>Providing accurate information for calculations</li><li>Verifying local gold and silver prices</li><li>Understanding limitations of automated calculations</li><li>Seeking scholarly guidance for complex situations</li><li>Complying with applicable laws</li></ul></section>
        <section><h2 className="font-display text-xl font-black text-foreground mb-4">{t("terms.s5.title")}</h2><p className="text-muted-foreground">While we strive for accuracy, Nisab.ai does not guarantee accuracy, may present different scholarly opinions, and relies on user-provided data for metal prices.</p></section>
        <section><h2 className="font-display text-xl font-black text-foreground mb-4">{t("terms.s6.title")}</h2><p className="text-muted-foreground">All content on Nisab.ai is our property and protected by intellectual property laws.</p></section>
        <section><h2 className="font-display text-xl font-black text-foreground mb-4">{t("terms.s7.title")}</h2><p className="text-muted-foreground">Nisab.ai shall not be liable for any direct, indirect, incidental, or consequential damages arising from use of our services.</p></section>
        <section><h2 className="font-display text-xl font-black text-foreground mb-4">{t("terms.s8.title")}</h2><p className="text-muted-foreground">Links to external resources are for convenience and do not imply endorsement.</p></section>
        <section><h2 className="font-display text-xl font-black text-foreground mb-4">{t("terms.s9.title")}</h2><p className="text-muted-foreground">We may modify these terms at any time. Continued use constitutes acceptance.</p></section>
        <section><h2 className="font-display text-xl font-black text-foreground mb-4">{t("terms.s10.title")}</h2><p className="text-muted-foreground">These terms are governed by applicable laws.</p></section>
        <section><h2 className="font-display text-xl font-black text-foreground mb-4">{t("terms.s11.title")}</h2><p className="text-muted-foreground">Contact us at: <a href="mailto:contact@nisab.ai" className="text-accent hover:underline font-medium">contact@nisab.ai</a></p></section>
      </div>
    </>
  );
}

function ArabicTermsContent({ t }: { t: (key: string) => string }) {
  return (
    <>
      <p className="text-lg text-muted-foreground leading-relaxed">
        مرحباً بك في <strong className="text-foreground">Nisab.ai</strong>. باستخدامك لموقعنا، فإنك توافق على الالتزام بشروط الخدمة هذه.
      </p>
      <div className="mt-10 space-y-10">
        <section><h2 className="font-display text-xl font-black text-foreground mb-4">{t("terms.s1.title")}</h2><p className="text-muted-foreground">باستخدام Nisab.ai، فإنك تقبل وتوافق على الالتزام بهذه الشروط. إذا كنت لا توافق، يرجى عدم استخدام هذه الخدمة.</p></section>
        <section><h2 className="font-display text-xl font-black text-foreground mb-4">{t("terms.s2.title")}</h2><p className="text-muted-foreground mb-4">يوفر Nisab.ai حاسبات مالية إسلامية تشمل:</p><ul className="list-disc list-inside space-y-2 text-muted-foreground"><li>حاسبة زكاة المال (الأصول الشخصية والذهب والفضة والاستثمارات)</li><li>حاسبة زكاة الأعمال</li><li>حاسبة الزكاة الزراعية (العُشر)</li><li>حاسبة زكاة الفطر</li><li>حاسبة الفدية والكفارة</li><li>أدوات فحص الاستثمار الإسلامي</li><li>أوقات الصلاة واتجاه القبلة</li></ul></section>
        <section><h2 className="font-display text-xl font-black text-foreground mb-4">{t("terms.s3.title")}</h2><p className="text-muted-foreground mb-4"><strong className="text-foreground">مهم:</strong> الحسابات لأغراض <strong className="text-foreground">تعليمية وإعلامية فقط</strong>. وهي ليست:</p><ul className="list-disc list-inside space-y-2 text-muted-foreground"><li>أحكام دينية أو فتاوى</li><li>نصائح مالية أو ضريبية أو قانونية</li><li>بديل عن استشارة العلماء المؤهلين</li><li>تحديدات رسمية لالتزامات الزكاة</li></ul></section>
        <section><h2 className="font-display text-xl font-black text-foreground mb-4">{t("terms.s4.title")}</h2><p className="text-muted-foreground mb-4">أنت مسؤول عن:</p><ul className="list-disc list-inside space-y-2 text-muted-foreground"><li>تقديم معلومات دقيقة للحسابات</li><li>التحقق من أسعار الذهب والفضة المحلية</li><li>فهم حدود الحسابات الآلية</li><li>طلب التوجيه العلمي للحالات المعقدة</li></ul></section>
        <section><h2 className="font-display text-xl font-black text-foreground mb-4">{t("terms.s5.title")}</h2><p className="text-muted-foreground">بينما نسعى للدقة، لا يضمن Nisab.ai الدقة الكاملة ويعتمد على البيانات المقدمة من المستخدم.</p></section>
        <section><h2 className="font-display text-xl font-black text-foreground mb-4">{t("terms.s6.title")}</h2><p className="text-muted-foreground">جميع المحتوى على Nisab.ai ملكية خاصة ومحمي بقوانين الملكية الفكرية.</p></section>
        <section><h2 className="font-display text-xl font-black text-foreground mb-4">{t("terms.s7.title")}</h2><p className="text-muted-foreground">لن يكون Nisab.ai مسؤولاً عن أي أضرار مباشرة أو غير مباشرة ناتجة عن استخدام خدماتنا.</p></section>
        <section><h2 className="font-display text-xl font-black text-foreground mb-4">{t("terms.s8.title")}</h2><p className="text-muted-foreground">الروابط إلى مصادر خارجية للراحة ولا تعني التأييد.</p></section>
        <section><h2 className="font-display text-xl font-black text-foreground mb-4">{t("terms.s9.title")}</h2><p className="text-muted-foreground">يمكننا تعديل هذه الشروط في أي وقت. الاستمرار في الاستخدام يعني القبول.</p></section>
        <section><h2 className="font-display text-xl font-black text-foreground mb-4">{t("terms.s10.title")}</h2><p className="text-muted-foreground">تخضع هذه الشروط للقوانين المعمول بها.</p></section>
        <section><h2 className="font-display text-xl font-black text-foreground mb-4">{t("terms.s11.title")}</h2><p className="text-muted-foreground">تواصل معنا على: <a href="mailto:contact@nisab.ai" className="text-accent hover:underline font-medium">contact@nisab.ai</a></p></section>
      </div>
    </>
  );
}
