import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

export function ZakatIntroSection() {
  const { language } = useLanguage();

  if (language === "ar") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="mb-12 max-w-4xl mx-auto space-y-8"
      >
        {/* H2: Calculating Zakat on Gold */}
        <div className="text-center">
          <h2 className="font-display text-xl font-bold text-foreground mb-3">
            حساب زكاة الذهب والفضة بدقة متناهية
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            مرحباً بكم في حاسبة الزكاة الإلكترونية من nisab.ai — رفيقكم الموثوق في أداء هذه الفريضة الإسلامية الأساسية. نحن ندرك أن حساب الزكاة ليس مجرد التزام مالي، بل هو رحلة روحية تربطكم بالمجتمع والإيمان. أداتنا مصممة لإزالة التعقيد من هذه العملية، لتتمكنوا من التركيز على ما يهم حقاً — إتمام عبادتكم بثقة وطمأنينة.
          </p>
        </div>

        {/* H2: Business Zakat Calculator */}
        <div className="text-center">
          <h2 className="font-display text-xl font-bold text-foreground mb-3">
            حاسبة زكاة الأعمال والنصاب الدقيقة
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            تكمن دقة حساب الزكاة في تحديد النصاب الصحيح، ولهذا تعمل حاسبة النصاب لدينا بأسعار السوق الحية لضمان أعلى مستوى من الدقة. سواء كنتم تحسبون زكاة الذهب أو زكاة الفضة، ستحصلون دائماً على أحدث التقييمات المتوافقة مع الأسعار العالمية الحالية. بالنسبة لأصحاب الأعمال والمشاريع، توفر حاسبة زكاة الأعمال التجارية لدينا إطاراً شاملاً لإدارة الأصول المعقدة والمخزون والحسابات التجارية.
          </p>
        </div>

        {/* H2: Shariah Compliance */}
        <div className="text-center">
          <h2 className="font-display text-xl font-bold text-foreground mb-3">
            متوافقة مع الشريعة وخصوصية تامة
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            أداتنا مبنية على مبادئ الشريعة الإسلامية، بتوجيه من المصادر الموثوقة والمعتمدة. نحن نؤمن بأن التكنولوجيا يجب أن تخدم إيمانكم، لا أن تعقده. لهذا صممنا واجهة بسيطة وسهلة الاستخدام ترشدكم خطوة بخطوة، مع الحفاظ على خصوصية بياناتكم المالية بالكامل — فجميع الحسابات تتم محلياً على جهازكم.
          </p>
          <p className="mt-4 text-accent font-semibold">
            ابدأوا حساب زكاتكم الآن — مجاناً وبخصوصية تامة ↓
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className="mb-12 max-w-4xl mx-auto space-y-8"
    >
      {/* H2: Calculating Zakat on Gold */}
      <div className="text-center">
        <h2 className="font-display text-xl font-bold text-foreground mb-3">
          Calculating Zakat on Gold & Silver with Precision
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          Welcome to the <strong className="text-foreground">online zakat calculator</strong> at nisab.ai — your trusted companion in fulfilling one of Islam's most essential pillars. We understand that calculating Zakat is more than a financial obligation; it is a spiritual journey that connects you to your community and your faith. Our <strong className="text-foreground">Zakat calculator</strong> is designed to remove the complexity from this sacred duty, so you can focus on what truly matters — completing your worship with confidence and peace of mind.
        </p>
      </div>

      {/* H2: Business Zakat Calculator */}
      <div className="text-center">
        <h2 className="font-display text-xl font-bold text-foreground mb-3">
          Business Zakat Calculator & Accurate Nisab Threshold
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          Accuracy in Zakat calculation begins with determining the correct nisab threshold, which is why our <strong className="text-foreground">nisab calculator</strong> utilizes live market rates to ensure precision down to the last gram. Whether you are <strong className="text-foreground">calculating zakat on gold</strong> or determining <strong className="text-foreground">Zakat on silver</strong>, you'll always receive up-to-date valuations that align with current global prices. For entrepreneurs and business owners, our comprehensive <strong className="text-foreground">business zakat calculator</strong> features provide a robust framework for managing complex assets, inventory, and commercial holdings.
        </p>
      </div>

      {/* H2: Shariah Compliance */}
      <div className="text-center">
        <h2 className="font-display text-xl font-bold text-foreground mb-3">
          Shariah-Compliant & Completely Private
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          Our tool is built upon the principles of Shariah, guided by authentic scholarly sources and trusted jurisprudential standards. We believe that technology should serve your faith, not complicate it. That's why we've created an intuitive, step-by-step interface that guides you through the entire process while keeping your financial data completely private — all calculations happen locally on your device.
        </p>
        <p className="mt-4 text-accent font-semibold">
          Begin your Zakat calculation now — free and completely private ↓
        </p>
      </div>
    </motion.div>
  );
}
