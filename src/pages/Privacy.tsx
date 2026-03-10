import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { ArrowLeft, ArrowRight, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Privacy() {
  const { t, language, isRTL } = useLanguage();
  const BackArrow = isRTL ? ArrowRight : ArrowLeft;

  return (
    <Layout>
      <Helmet>
        <title>{t("privacy.title")} | Nisab.ai</title>
        <meta name="description" content={language === "ar" ? "سياسة الخصوصية لموقع Nisab.ai - أداة حساب الزكاة الخاصة والآمنة." : "Nisab.ai Privacy Policy - Your private, secure Zakat calculation tool."} />
        <link rel="canonical" href="https://nisab.ai/privacy" />
      </Helmet>
      <section className="py-12 md:py-20">
        <div className="container max-w-3xl">
          {/* Back Button */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Link to="/zakat">
              <Button variant="outline" size="sm" className="mb-8">
                <BackArrow className="me-2 h-4 w-4" />
                {t("privacy.backBtn")}
              </Button>
            </Link>
          </motion.div>

          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-12 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent">
              <Shield className="h-4 w-4" />
              {t("privacy.badge")}
            </div>
            <h1 className="font-display text-3xl font-black text-foreground md:text-4xl">
              {t("privacy.title")}
            </h1>
            <p className="mt-4 text-muted-foreground">
              <strong>{t("privacy.lastUpdated")}</strong>
            </p>
          </motion.div>

          {/* Content */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className={`prose prose-gray dark:prose-invert max-w-none ${isRTL ? "font-arabic" : ""}`}>
            {language === "ar" ? <ArabicPrivacyContent t={t} /> : <EnglishPrivacyContent t={t} />}
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}

function EnglishPrivacyContent({ t }: { t: (key: string) => string }) {
  return (
    <>
      <p className="text-lg text-muted-foreground leading-relaxed">
        At <strong className="text-foreground">Nisab.ai</strong>, we believe your financial obligations are between you and your Creator. We have built this tool with a "Privacy-First" architecture to ensure your financial data never leaves your device.
      </p>
      <div className="mt-10 space-y-10">
        <section>
          <h2 className="font-display text-xl font-black text-foreground mb-4">{t("privacy.s1.title")}</h2>
          <p className="text-muted-foreground mb-4"><strong className="text-foreground">We do not collect, store, or transmit your personal data.</strong></p>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground">
            <li>We do not have a database.</li>
            <li>We do not require you to create an account.</li>
            <li>We do not track your IP address for marketing purposes.</li>
            <li>Any numbers you enter (Gold Price, Cash Assets, Liabilities) are processed entirely inside your web browser.</li>
          </ul>
        </section>
        <section>
          <h2 className="font-display text-xl font-black text-foreground mb-4">{t("privacy.s2.title")}</h2>
          <p className="text-muted-foreground mb-4">We use your browser's <strong className="text-foreground">Local Storage</strong> feature solely to improve your experience.</p>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground">
            <li><strong className="text-foreground">What is stored:</strong> Your manually entered Gold/Silver prices and your selected currency.</li>
            <li><strong className="text-foreground">Purpose:</strong> This allows you to close the tab and return later without re-entering the rates.</li>
            <li><strong className="text-foreground">Control:</strong> You can clear this data at any time by clearing your browser cache.</li>
          </ul>
        </section>
        <section>
          <h2 className="font-display text-xl font-black text-foreground mb-4">{t("privacy.s3.title")}</h2>
          <p className="text-muted-foreground mb-4"><strong className="text-foreground">We use Google AdSense to serve advertisements on our website.</strong> Google uses cookies—including the DART cookie—to serve ads based on your prior visits.</p>
          <div className="bg-amber-50/50 dark:bg-amber-900/10 border border-amber-200/50 dark:border-amber-800/30 rounded-lg p-4 mb-4">
            <p className="text-sm text-foreground font-medium mb-2">How Google AdSense Works:</p>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              <li>Google places cookies on your browser when you visit our site</li>
              <li>The DART cookie enables Google to serve ads based on your visits</li>
              <li>These cookies help Google show you relevant advertisements</li>
              <li>Google and its advertising partners may collect browsing data</li>
            </ul>
          </div>
          <p className="text-muted-foreground mb-4"><strong className="text-foreground">Your Choices:</strong></p>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground">
            <li><strong className="text-foreground">Opt Out:</strong> Visit <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">Google Ads Settings</a>.</li>
            <li><strong className="text-foreground">Industry Opt-Out:</strong> Visit the <a href="https://optout.aboutads.info/" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">DAA opt-out page</a>.</li>
            <li><strong className="text-foreground">Browser Settings:</strong> Most browsers allow you to block or delete cookies.</li>
          </ul>
          <p className="text-muted-foreground mt-4">For details, review <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">Google's Privacy & Terms</a>.</p>
        </section>
        <section>
          <h2 className="font-display text-xl font-black text-foreground mb-4">{t("privacy.s4.title")}</h2>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground">
            <li>Apart from Google AdSense, we do not use other advertising trackers.</li>
            <li>We do not sell your personal data to third parties.</li>
          </ul>
        </section>
        <section>
          <h2 className="font-display text-xl font-black text-foreground mb-4">{t("privacy.s5.title")}</h2>
          <p className="text-muted-foreground">This site is hosted on <strong className="text-foreground">Cloudflare Pages</strong>. While we do not collect data, Cloudflare may process standard server logs for security purposes.</p>
        </section>
        <section>
          <h2 className="font-display text-xl font-black text-foreground mb-4">{t("privacy.s6.title")}</h2>
          <p className="text-muted-foreground">Our website may contain links to external sites. We are not responsible for the privacy practices of those sites.</p>
        </section>
        <section>
          <h2 className="font-display text-xl font-black text-foreground mb-4">{t("privacy.s7.title")}</h2>
          <p className="text-muted-foreground">Our service is not directed to individuals under 13. We do not knowingly collect personal information from children.</p>
        </section>
        <section>
          <h2 className="font-display text-xl font-black text-foreground mb-4">{t("privacy.s8.title")}</h2>
          <p className="text-muted-foreground">We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated date.</p>
        </section>
        <section>
          <h2 className="font-display text-xl font-black text-foreground mb-4">{t("privacy.s9.title")}</h2>
          <p className="text-muted-foreground">Contact us at: <a href="mailto:contact@nisab.ai" className="text-accent hover:underline font-medium">contact@nisab.ai</a></p>
        </section>
      </div>
    </>
  );
}

function ArabicPrivacyContent({ t }: { t: (key: string) => string }) {
  return (
    <>
      <p className="text-lg text-muted-foreground leading-relaxed">
        في <strong className="text-foreground">Nisab.ai</strong>، نؤمن بأن التزاماتك المالية بينك وبين خالقك. لقد بنينا هذه الأداة بهندسة "الخصوصية أولاً" لضمان عدم مغادرة بياناتك المالية لجهازك أبداً.
      </p>
      <div className="mt-10 space-y-10">
        <section>
          <h2 className="font-display text-xl font-black text-foreground mb-4">{t("privacy.s1.title")}</h2>
          <p className="text-muted-foreground mb-4"><strong className="text-foreground">نحن لا نجمع أو نخزن أو ننقل بياناتك الشخصية.</strong></p>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground">
            <li>لا نملك قاعدة بيانات.</li>
            <li>لا نطلب منك إنشاء حساب.</li>
            <li>لا نتتبع عنوان IP الخاص بك لأغراض تسويقية.</li>
            <li>جميع الأرقام التي تدخلها تتم معالجتها بالكامل داخل متصفحك.</li>
          </ul>
        </section>
        <section>
          <h2 className="font-display text-xl font-black text-foreground mb-4">{t("privacy.s2.title")}</h2>
          <p className="text-muted-foreground mb-4">نستخدم ميزة <strong className="text-foreground">التخزين المحلي</strong> في متصفحك فقط لتحسين تجربتك.</p>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground">
            <li><strong className="text-foreground">ما يتم تخزينه:</strong> أسعار الذهب والفضة المدخلة يدوياً والعملة المختارة.</li>
            <li><strong className="text-foreground">الغرض:</strong> يتيح لك إغلاق التبويب والعودة لاحقاً دون إعادة إدخال الأسعار.</li>
            <li><strong className="text-foreground">التحكم:</strong> يمكنك مسح هذه البيانات في أي وقت بمسح ذاكرة التخزين المؤقت.</li>
          </ul>
        </section>
        <section>
          <h2 className="font-display text-xl font-black text-foreground mb-4">{t("privacy.s3.title")}</h2>
          <p className="text-muted-foreground mb-4"><strong className="text-foreground">نستخدم Google AdSense لعرض الإعلانات على موقعنا.</strong> تستخدم Google ملفات تعريف الارتباط لعرض الإعلانات بناءً على زياراتك السابقة.</p>
          <p className="text-muted-foreground mb-4"><strong className="text-foreground">خياراتك:</strong></p>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground">
            <li><strong className="text-foreground">إلغاء الاشتراك:</strong> زر <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">إعدادات إعلانات Google</a>.</li>
            <li><strong className="text-foreground">إعدادات المتصفح:</strong> معظم المتصفحات تتيح حظر أو حذف ملفات تعريف الارتباط.</li>
          </ul>
          <p className="text-muted-foreground mt-4">للتفاصيل، راجع <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">خصوصية وشروط Google</a>.</p>
        </section>
        <section>
          <h2 className="font-display text-xl font-black text-foreground mb-4">{t("privacy.s4.title")}</h2>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground">
            <li>بخلاف Google AdSense، لا نستخدم أدوات تتبع إعلانية أخرى.</li>
            <li>لا نبيع بياناتك الشخصية لأطراف ثالثة.</li>
          </ul>
        </section>
        <section>
          <h2 className="font-display text-xl font-black text-foreground mb-4">{t("privacy.s5.title")}</h2>
          <p className="text-muted-foreground">هذا الموقع مستضاف على <strong className="text-foreground">Cloudflare Pages</strong>. بينما لا نجمع البيانات، قد تعالج Cloudflare سجلات الخادم القياسية لأغراض أمنية.</p>
        </section>
        <section>
          <h2 className="font-display text-xl font-black text-foreground mb-4">{t("privacy.s6.title")}</h2>
          <p className="text-muted-foreground">قد يحتوي موقعنا على روابط لمواقع خارجية. نحن غير مسؤولين عن ممارسات الخصوصية لتلك المواقع.</p>
        </section>
        <section>
          <h2 className="font-display text-xl font-black text-foreground mb-4">{t("privacy.s7.title")}</h2>
          <p className="text-muted-foreground">خدمتنا غير موجهة للأفراد دون سن 13 عاماً. لا نجمع عن قصد معلومات شخصية من الأطفال.</p>
        </section>
        <section>
          <h2 className="font-display text-xl font-black text-foreground mb-4">{t("privacy.s8.title")}</h2>
          <p className="text-muted-foreground">قد نحدّث سياسة الخصوصية هذه من وقت لآخر. سيتم نشر التغييرات على هذه الصفحة مع تحديث التاريخ.</p>
        </section>
        <section>
          <h2 className="font-display text-xl font-black text-foreground mb-4">{t("privacy.s9.title")}</h2>
          <p className="text-muted-foreground">تواصل معنا على: <a href="mailto:contact@nisab.ai" className="text-accent hover:underline font-medium">contact@nisab.ai</a></p>
        </section>
      </div>
    </>
  );
}
