import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { BookOpen, TrendingUp, Coins, Scale, History, Landmark, ChevronRight, Users, Gem, Search } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { JuniorInvestorGlossary } from "@/components/guides/JuniorInvestorGlossary";
import { MetalZakatFormula } from "@/components/guides/MetalZakatFormula";
import { useLanguage } from "@/contexts/LanguageContext";

interface GuideSEO {
  headline: string;
  description: string;
  slug: string;
}

const guideSEOMap: Record<string, GuideSEO> = {
  "halal-kids": {
    headline: "A Parent's Guide to Halal Money & Islamic Investing for Children",
    description: "Teach children about halal investing, amanah, and Islamic wealth principles. Age-appropriate activities and metaphors for Muslim families.",
    slug: "halal-kids",
  },
  "precious-metals": {
    headline: "Gold & Silver Investing 2026: Halal Precious Metals Guide",
    description: "Complete guide to halal gold and silver investing in 2026. Covers Nisab standards, Zakat on bullion vs jewelry, and Sharia-compliant strategies.",
    slug: "precious-metals",
  },
  "zakat-stocks": {
    headline: "Zakat on Stocks, 401k & Investments: Complete 2026 Guide",
    description: "Learn how to calculate Zakat on stocks, ETFs, 401k, and crypto. Two scholarly approaches explained with practical step-by-step examples.",
    slug: "zakat-stocks",
  },
  "history-nisab": {
    headline: "The History and Significance of the Nisab Threshold",
    description: "Explore the origins of Nisab from the Prophetic era to modern finance. Understand gold and silver standards and scholarly debates on thresholds.",
    slug: "history-nisab",
  },
  "wealth-purification": {
    headline: "Wealth Purification: The Spiritual Economics of Zakat",
    description: "Discover the spiritual and economic dimensions of Zakat. From Quranic foundations to modern wealth purification and social impact.",
    slug: "wealth-purification",
  },
  "business-zakat": {
    headline: "Business Zakat: Complete Guide to Commercial Asset Calculation",
    description: "Step-by-step guide to calculating Zakat on business inventory, receivables, and net assets. Includes valuation methods and industry examples.",
    slug: "business-zakat",
  },
  "zakat-jewelry": {
    headline: "Zakat on Jewelry: Scholarly Positions & Calculation Guide",
    description: "Compare Hanafi and majority scholarly positions on Zakat for personal-use jewelry. Includes purity calculations and practical guidelines.",
    slug: "zakat-jewelry",
  },
};

interface Guide {
  id: string;
  titleKey: string;
  descKey: string;
  icon: React.ElementType;
  content: string;
  hasGlossary?: boolean;
  hasFormula?: boolean;
  metaDescription?: string;
}

// Helper to get translated title/desc or fallback to English
const getGuideTitle = (guide: Guide, t: (key: string) => string): string => {
  const translated = t(guide.titleKey);
  return translated === guide.titleKey ? guide.titleKey.replace('guides.', '').split('.')[0] : translated;
};

const getGuideDesc = (guide: Guide, t: (key: string) => string): string => {
  const translated = t(guide.descKey);
  return translated === guide.descKey ? guide.descKey : translated;
};

const guides: Guide[] = [
  {
    id: "halal-kids",
    titleKey: "guides.halalKids.title",
    descKey: "guides.halalKids.desc",
    icon: Users,
    metaDescription: "800-word guide for parents teaching children about halal investing, amanah, and Islamic wealth principles.",
    hasGlossary: true,
    content: `
## A Parent's Guide to Halal Investing for Children

Teaching children about money is one of the most important responsibilities we have as Muslim parents. But in a world filled with interest-based banking and questionable investments, how do we raise the next generation to understand ethical wealth? This guide provides a framework for instilling Islamic financial values in children aged 8-15.

### Wealth as an Amanah: The Foundation

The most fundamental concept to teach children is that **wealth is an Amanah** – a sacred trust from Allah. We don't truly "own" our money; we are temporary guardians responsible for using it wisely.

Imagine Allah has given you a beautiful garden to take care of. The garden doesn't belong to you forever – you're just looking after it for a while. Your job is to:
- Water the plants (invest wisely)
- Remove the weeds (avoid haram)
- Share the fruits with neighbors (give Zakat and Sadaqah)
- Leave it better than you found it (build generational wealth)

When children understand they are caretakers, not owners, their relationship with money transforms. They become more thoughtful about spending and more generous with giving.

### The Honey and Salt Metaphor: Understanding Halal vs. Haram

Children learn best through vivid imagery. Here's a powerful metaphor to explain halal and haram earning:

**Halal income is like honey.** It's sweet, pure, and nourishing. When you earn money by helping others – working hard, creating something useful, or investing in beneficial businesses – your wealth has barakah (blessing). Like honey, it heals and strengthens.

**Haram income is like salt in honey.** Even a small amount of salt ruins the entire jar. Interest (riba), gambling, and money from harmful businesses contaminate your entire wealth. The Prophet ﷺ warned that a body nourished by haram cannot enter Paradise.

Ask your children: "Would you eat honey mixed with salt?" When they say no, explain that this is exactly how we should feel about mixing halal and haram in our money.

### The Date Palm Metaphor: Long-Term Growth

In Arabian culture, date palms are the ultimate symbol of patience and reward. Use this metaphor to teach investment thinking:

**Planting the seed:** When you save money instead of spending everything, you're planting a seed. It requires sacrifice today.

**Watering daily:** Regular contributions (like monthly savings) are like watering your palm tree. Consistency matters more than amount.

**Years of patience:** A date palm takes 4-8 years to bear fruit. Similarly, halal investments need time to grow. Quick-money schemes are often haram because they promise unrealistic returns.

**The abundant harvest:** Eventually, one palm tree produces dates for decades. Your patient, halal investments can provide for your children and grandchildren.

**Sharing the dates:** The Prophet ﷺ said charity from a date palm continues benefiting the planter even after death. Teach children that wealth should be shared, not hoarded.

### Practical Steps for Different Ages

**Ages 8-10: The Basics**
- Open a savings account in their name
- Give them three jars: Spending, Saving, and Giving
- Match their Sadaqah contributions to encourage generosity
- Read stories of the Sahabah's generosity

**Ages 11-13: Building Understanding**
- Explain why we avoid interest (use the salt metaphor)
- Show them halal investment options (real estate, ethical stocks)
- Let them research if a company is halal or haram
- Introduce the concept of Zakat calculation

**Ages 14-15: Real Participation**
- Open a custodial investment account with halal ETFs
- Let them track their investments monthly
- Teach them to calculate their own Zakat
- Discuss career paths and halal income sources

### Conversations to Have

**"Why don't we use regular banks?"**
Explain that conventional banks charge and pay interest. Interest takes money from those who have little and gives it to those who have much. Allah prohibited it to protect the poor.

**"My friend says investing is gambling."**
There's a difference. Gambling creates no value – someone wins only because someone else loses. Halal investing means owning part of a real business that creates jobs, products, and services people need.

**"Why give money away when I could keep it?"**
Because Zakat purifies wealth. Imagine your money has invisible dust on it. Zakat cleans it and makes what remains blessed. Plus, the Prophet ﷺ promised wealth never decreases from charity.

### The Power of Example

Children learn more from watching than listening. They need to see you:
- Choosing halal investments even when haram options seem more profitable
- Calculating and paying your Zakat with joy, not reluctance  
- Discussing financial decisions in terms of Islamic values
- Giving Sadaqah regularly, not just in Ramadan
- Avoiding interest even when it's inconvenient

One father shared: "My daughter saw me refuse a promotion because the new role involved interest-based transactions. She understood more about our values in that moment than from years of lectures."

### Starting Today

You don't need to be wealthy to start teaching these principles. Begin with whatever you have:

1. **This week:** Explain the Amanah concept during dinner
2. **This month:** Set up their three-jar system
3. **This year:** Open an investment account together
4. **Ongoing:** Make Islamic finance a natural part of family conversations

Remember, you're not just teaching money management – you're transmitting values that will shape how they interact with the world. A child who understands that wealth is a trust, that halal income is blessed, and that patience leads to abundance will make ethical choices long after they leave your home.

The date palms we plant today will shade generations we'll never meet. What better legacy could we leave?
    `
  },
  {
    id: "precious-metals",
    titleKey: "guides.preciousMetals.title",
    descKey: "guides.preciousMetals.desc",
    icon: Gem,
    metaDescription: "Technical guide to halal gold and silver investing in 2026, covering Nisab standards and Zakat on bullion vs jewelry.",
    hasFormula: true,
    content: `
## Investing in Precious Metals: Gold & Silver in 2026

Gold and silver hold a unique position in Islamic finance. They are not merely investment vehicles – they are the original standards by which Zakat was established over 1,400 years ago. This comprehensive guide explores how Muslims can invest in precious metals today while fulfilling their religious obligations.

### The Historical Foundation: Dinar and Dirham

The Islamic Gold Dinar and Silver Dirham were the primary currencies during the Prophet's ﷺ time and continued through the great Islamic civilizations. Understanding this history illuminates why gold and silver remain the Nisab standards.

**The Gold Dinar** weighed approximately 4.25 grams of pure gold. It was stable currency for over 1,000 years across the Islamic world, from Spain to Indonesia. The Nisab threshold of 20 Dinars (87.48 grams) represented a year's basic living expenses for a family.

**The Silver Dirham** weighed approximately 2.975 grams of pure silver. The Nisab of 200 Dirhams (612.36 grams) was roughly equivalent in purchasing power to 20 gold Dinars – a 1:10 ratio that remained stable for centuries.

This dual-metal system provided economic stability that modern fiat currencies cannot match. While paper money inflates away, gold has preserved purchasing power across millennia. An ounce of gold bought a fine Roman toga 2,000 years ago; today it buys a quality suit.

### Gold as an Inflation Hedge in 2026

In an era of unprecedented money printing and currency devaluation, gold's role as an inflation hedge has become more relevant than ever.

**Why Gold Preserves Wealth:**
- **Limited supply:** Only about 3,000 tons are mined annually, while existing stock totals 200,000+ tons
- **Universal value:** Recognized and liquid in every country on Earth
- **No counterparty risk:** Unlike stocks or bonds, gold doesn't depend on any institution's promises
- **Crisis performance:** Historically rises during economic turmoil and uncertainty

**2026 Market Context:**
As of 2026, gold prices reflect ongoing concerns about:
- Government debt levels reaching historic highs
- Central bank digital currencies (CBDCs) raising privacy concerns
- Geopolitical tensions affecting traditional investments
- De-dollarization trends among major economies

For Muslim investors, gold offers a tangible, halal asset that can be held physically or through Sharia-compliant vehicles.

### Silver: The Accessible Alternative

Silver offers many of gold's benefits at a more accessible price point, making it ideal for beginning investors or those with modest savings.

**Silver's Unique Characteristics:**
- **Industrial demand:** Unlike gold, silver has significant industrial uses (electronics, solar panels, medicine)
- **Higher volatility:** Silver typically moves more dramatically than gold, offering higher risk and reward
- **Affordability:** At roughly 1/80th the price of gold, silver allows smaller purchases
- **Physical accessibility:** Easier to use for small transactions if ever needed

**The Gold-to-Silver Ratio:**
Historically, the ratio was around 10:1 (reflecting the Islamic Dinar-to-Dirham relationship). In 2026, the ratio hovers between 70:1 and 85:1. Some investors view silver as undervalued and expect this ratio to eventually normalize.

### Zakat on Precious Metals: Bullion vs. Jewelry

This is where Islamic jurisprudence becomes crucial. The Zakat treatment differs based on what form your precious metals take and how you use them.

**Bullion and Investment Metals (All Schools Agree):**
Gold and silver held as investments – bars, coins, or allocated accounts – are unanimously zakatable. There is no scholarly disagreement here.

- Weigh your total holdings in grams
- Value at current market price
- If total exceeds Nisab and held for one lunar year: pay 2.5%

**Jewelry for Personal Use (Scholarly Difference):**
This is where the four major schools of Islamic jurisprudence differ:

*Hanafi Position:* All gold and silver jewelry is zakatable regardless of use. The metal's inherent value and growth potential make it subject to Zakat.

*Majority Position (Shafi'i, Maliki, Hanbali):* Jewelry worn regularly for personal adornment is exempt, similar to clothing or vehicles used for personal need. However, jewelry kept in storage, jewelry beyond customary amounts, or jewelry held for investment remains zakatable.

**Practical Guidelines:**
1. If following the Hanafi school: include all jewelry in your calculation
2. If following the majority: only include stored, excessive, or investment jewelry
3. When in doubt: the cautious approach is to pay Zakat (better to overpay than underpay)
4. Consult local scholars for your specific situation

### Calculating Zakat on Your Metals

The formula for calculating the total value of your precious metals is straightforward:

[Formula Component - See Interactive Display]

**Step-by-Step Calculation:**

1. **Weigh your gold and silver** separately in grams
2. **Determine purity:**
   - 24K gold = 100% pure (multiply weight by 1.00)
   - 22K gold = 91.6% pure (multiply weight by 0.916)
   - 18K gold = 75% pure (multiply weight by 0.75)
   - Sterling silver = 92.5% pure (multiply weight by 0.925)

3. **Get current prices** from local markets or our calculator
4. **Calculate total value** using the formula
5. **Compare to Nisab** (87.48g gold or 612.36g silver equivalent)
6. **Pay 2.5%** if above threshold and held for lunar year

**Example Calculation:**
- You own 50g of 22K gold and 200g of sterling silver
- Pure gold: 50g × 0.916 = 45.8g
- Pure silver: 200g × 0.925 = 185g
- Gold price: $70/gram → 45.8g × $70 = $3,206
- Silver price: $0.85/gram → 185g × $0.85 = $157.25
- Total: $3,363.25
- Zakat due: $3,363.25 × 2.5% = $84.08

### Halal Ways to Invest in Precious Metals

**Physical Ownership (Most Preferred):**
- Bullion bars and coins from reputable dealers
- Store in home safe or allocated vault storage
- Complete ownership with no counterparty risk
- Consider storage and insurance costs

**Allocated Metal Accounts:**
- Your specific bars are segregated and identified
- You own actual metal, not a claim
- Can request physical delivery
- Sharia-compliant when properly structured

**Gold-Backed ETFs and Funds (Requires Due Diligence):**
- Must be fully backed by physical gold
- Should have Sharia board certification
- Avoid funds that lend their gold for interest
- Check for any prohibited investment practices

**What to Avoid:**
- Paper gold with no physical backing
- Gold futures and options (speculative derivatives)
- Leveraged gold investments
- Gold mining stocks in companies with interest-based debt

### Storage and Practical Considerations

**Home Storage:**
- Invest in a quality safe bolted to floor/wall
- Consider fire and theft insurance
- Keep inventory and photos for insurance and Zakat records
- Don't advertise your holdings

**Professional Vault Storage:**
- Choose allocated (not pooled) storage
- Verify insurance coverage
- Ensure you can take physical delivery
- Review fee structures carefully

**Digital Gold Platforms:**
- Growing in 2026, especially in Muslim-majority countries
- Verify Sharia certification
- Ensure full physical backing
- Check liquidity and withdrawal options

### Building Your Precious Metals Position

For Muslim investors new to precious metals:

1. **Start small:** Begin with silver coins or small gold bars
2. **Dollar-cost average:** Buy regularly rather than timing markets
3. **Diversify:** Hold both gold and silver
4. **Think long-term:** This is wealth preservation, not speculation
5. **Maintain records:** Track weights, purities, and purchase prices for Zakat
6. **Stay informed:** Monitor prices and market conditions

Precious metals aren't meant to be your entire portfolio – most advisors suggest 5-15% of total assets. They serve as insurance against economic turmoil and currency devaluation while connecting you to the monetary tradition of Islam.

### Conclusion: Returning to Sound Money

In an age of digital currencies and financial abstraction, there's wisdom in owning tangible, time-tested assets. Gold and silver have served humanity for 5,000 years and Muslims specifically since the time of the Prophet ﷺ.

When you hold a gold coin, you hold the same form of wealth that the Sahabah used to pay their Zakat. This connection to Islamic financial tradition, combined with gold's proven track record as a store of value, makes precious metals a cornerstone of any halal investment strategy.

Use our Zakat calculator to value your metals using current market prices and ensure you fulfill your obligations accurately.
    `
  },
  {
    id: "zakat-stocks",
    titleKey: "guides.zakatStocks.title",
    descKey: "guides.zakatStocks.desc",
    icon: TrendingUp,
    content: `
## Understanding Zakat on Stocks & Investments

Investing in the stock market has become increasingly common among Muslims worldwide. However, many investors are uncertain about how to properly calculate Zakat on their investment portfolios. This comprehensive guide will walk you through the principles and methodologies endorsed by major Islamic scholars and institutions.

### The Fundamental Principle

Zakat is obligatory on wealth that has the potential to grow. Stocks and shares represent ownership in companies, making them zakatable assets when they meet certain conditions. The key factors to consider are:

1. **Ownership Duration**: Your investment must be held for a complete lunar year (Hawl)
2. **Nisab Threshold**: The total value must exceed the Nisab threshold
3. **Investment Intent**: Whether you hold stocks for trading or long-term growth

### Two Approaches to Stock Zakat

**Approach 1: Trading Portfolio (Quick Turnover)**
If you actively trade stocks with the intention of profit from price fluctuations, the entire market value of your portfolio is subject to Zakat at 2.5%. This is similar to how merchants calculate Zakat on trade goods.

*Calculation*: Market Value × 2.5% = Zakat Due

**Approach 2: Long-Term Investment**
For stocks held as long-term investments (for dividends or capital appreciation over years), many scholars recommend paying Zakat only on the zakatable assets portion of the underlying company.

*Calculation*: (Your Shares ÷ Total Shares) × Company's Liquid Assets × 2.5%

### Practical Steps for Calculation

1. **List all your stock holdings** with current market values
2. **Categorize each holding** as either trading stock or long-term investment
3. **For trading stocks**: Calculate 2.5% of the total market value
4. **For long-term holdings**: Research the company's balance sheet to find cash, receivables, and inventory values
5. **Add dividends received** during the year to your zakatable wealth
6. **Subtract any outstanding debts** related to the investment (margin loans, etc.)

### Special Considerations

**Retirement Accounts (401k, IRA)**: Many scholars permit calculating Zakat only on the accessible portion after penalties. However, a growing number advise calculating on the full value since the wealth belongs to you regardless of access restrictions.

**Mutual Funds & ETFs**: Treat these like stocks. For actively managed funds, consider the entire market value. For passively held investments, use the proportional zakatable assets method if feasible.

**Cryptocurrency Holdings**: Though a newer asset class, the prevailing scholarly opinion treats crypto like trade goods – Zakat at 2.5% on market value.

### When to Pay

Choose a consistent date each lunar year (many use Ramadan) to calculate and pay your Zakat. The value of your portfolio on that specific date determines your obligation.

### Common Mistakes to Avoid

- Ignoring unrealized gains (paper profits are still zakatable)
- Forgetting to include dividends in your calculation
- Double-counting by paying Zakat on shares and then on cash from dividends
- Not maintaining records of purchase dates for Hawl calculations

By following these guidelines, you can fulfill your Zakat obligation on investments with confidence and precision.
    `
  },
  {
    id: "history-nisab",
    titleKey: "guides.nisab.title",
    descKey: "guides.nisab.desc",
    icon: History,
    content: `
## The History and Significance of Nisab

The concept of Nisab is central to the Islamic obligation of Zakat. Understanding its historical origins provides deeper insight into the wisdom behind this threshold and its relevance to modern Muslims.

### Origins in the Prophetic Era

The term "Nisab" (نِصَاب) comes from the Arabic root meaning "origin" or "starting point." In Islamic jurisprudence, it refers to the minimum amount of wealth one must possess before Zakat becomes obligatory.

During the lifetime of Prophet Muhammad ﷺ, the Nisab was established through divine revelation and prophetic tradition. The two primary standards were set:

**Gold Standard**: 20 Dinars (approximately 87.48 grams of pure gold)
**Silver Standard**: 200 Dirhams (approximately 612.36 grams of pure silver)

The Prophet ﷺ said: "No Zakat is due on less than five Uqiyyah of silver, and no Zakat is due on less than five Dhawdi (a camel load) of grain." (Bukhari)

### The Wisdom Behind Two Standards

Many people question why there are two different Nisab standards. The historical context provides clarity:

In 7th century Arabia, both gold and silver served as currency. The ratio between them was approximately 1:10 (one gold Dinar was worth about 10 silver Dirhams). Both standards represented roughly equivalent purchasing power.

Today, this ratio has drastically changed. Silver is now significantly cheaper relative to gold. This has led to scholarly discussions about which standard to apply.

### Evolution Through Islamic Civilization

**The Rightly Guided Caliphs (632-661 CE)**
Abu Bakr رضي الله عنه famously declared war against those who refused to pay Zakat, demonstrating its non-negotiable status. Umar رضي الله عنه established the first formal Zakat administration, creating a treasury (Bayt al-Mal) for collection and distribution.

**The Umayyad and Abbasid Periods**
As the Islamic empire expanded, scholars codified Zakat laws. The four major schools of thought (Madhabs) developed their detailed rulings on Nisab, largely agreeing on the core thresholds while differing on some applications.

**The Ottoman Era**
The Ottoman Empire institutionalized Zakat collection as part of state administration. They maintained the gold and silver standards but also adapted to local currencies across their vast territories.

### The Modern Challenge

Today's Muslims face a unique challenge: the massive divergence between gold and silver values. Using the silver standard results in a much lower Nisab threshold, making Zakat obligatory on more people. Using the gold standard creates a higher threshold.

**The Silver Standard Argument**:
- Benefits more poor and needy recipients
- Follows the principle of caution (ihtiyat)
- Aligns with the spirit of wealth purification

**The Gold Standard Argument**:
- More stable value over time
- Better represents the original purchasing power
- Less burdensome on modest earners

### Scholarly Positions

Most contemporary scholars and Islamic finance institutions recommend:

1. **Conservative Approach**: Use the silver standard to maximize benefit for Zakat recipients
2. **Proportional Approach**: Consider the type of wealth (gold wealth against gold Nisab, silver wealth against silver Nisab)
3. **Local Guidance**: Follow the prevailing scholarly opinion in your community

### Nisab in the Digital Age

Our calculator at Nisab.ai uses both standards, allowing users to make an informed choice based on their scholarly guidance. We provide real-time metal prices converted to local currencies, ensuring accurate calculations regardless of where you live.

The fundamental principle remains unchanged from the time of the Prophet ﷺ: Zakat purifies wealth and supports those in need. The Nisab threshold ensures this obligation falls only on those with sufficient means.
    `
  },
  {
    id: "wealth-purification",
    titleKey: "guides.purification.title",
    descKey: "guides.purification.desc",
    icon: Coins,
    content: `
## Wealth Purification: The Spiritual Economics of Zakat

Zakat is often translated simply as "alms" or "charity," but this translation fails to capture its profound meaning. The Arabic word Zakat (زَكَاة) comes from the root "z-k-w" which means both "to purify" and "to grow." This dual meaning reveals the essence of this pillar of Islam.

### The Quranic Foundation

Allah سُبْحَانَهُ وَتَعَالَى commands in the Quran:

*"Take from their wealth a charity by which you purify them and cause them to increase, and invoke Allah's blessings upon them. Indeed, your invocations are reassurance for them."* (Quran 9:103)

This verse establishes three key concepts:
1. **Purification** (tatahiruhum) - cleansing wealth from spiritual impurity
2. **Growth** (tuzakkihim) - blessed increase in what remains
3. **Tranquility** (sakanun) - peace of heart for the giver

### The Spiritual Dimension

**Purifying the Soul**
Wealth can create attachment, greed, and spiritual diseases. Zakat serves as a remedy by:
- Breaking the hold of material possessions over the heart
- Cultivating generosity (sakhaa) as a character trait
- Developing gratitude (shukr) for Allah's blessings
- Building trust (tawakkul) in divine provision

**Removing Impurities from Wealth**
Islamic scholars explain that our earnings may contain elements that are less than perfectly pure – doubtful transactions, overlooked debts, or unconscious wrongdoing in business. Zakat acts as a spiritual cleansing agent for the entire wealth portfolio.

The Prophet ﷺ said: *"Charity does not decrease wealth."* (Muslim)

This seems counterintuitive – how can giving away 2.5% not reduce your wealth? The answer lies in barakah (blessing) that Allah places in purified wealth.

### The Economic Wisdom

**Wealth Circulation**
Zakat ensures that wealth does not stagnate among the rich. By mandating 2.5% annual redistribution, Islam creates a continuous flow of capital from those with surplus to those with need.

**Poverty Alleviation**
The eight categories of Zakat recipients specified in the Quran (9:60) target the most vulnerable:
- The poor (Fuqara)
- The needy (Masakin)
- Zakat administrators
- Those whose hearts are to be reconciled
- Slaves seeking freedom
- Debtors
- Those striving in Allah's cause
- Travelers in need

**Economic Stability**
Unlike voluntary charity that fluctuates with emotions and circumstances, Zakat provides a reliable, calculable flow of resources. This predictability enables sustainable support programs.

### Modern Applications

**Beyond Basic Needs**
Contemporary scholars note that Zakat can address modern forms of poverty: educational poverty, healthcare access, and economic opportunity. Zakat funds can be used for:
- Scholarships and vocational training
- Medical treatments for the poor
- Small business microloans (Qard Hasan)
- Emergency relief operations

**Calculating with Integrity**
The spiritual benefit of Zakat requires honest calculation. Understating your wealth or using loopholes defeats the purpose of purification. This is why Nisab.ai emphasizes accurate, comprehensive calculation using your local market prices.

### The Psychological Transformation

Regular Zakat payment creates a psychological shift in the believer:

1. **Ownership Mindset → Stewardship Mindset**
   You begin to see wealth as a trust (amanah) from Allah, not absolute personal property.

2. **Scarcity Mentality → Abundance Mentality**
   Experiencing that giving does not diminish you cultivates faith in divine provision.

3. **Individual Focus → Community Focus**
   Your financial awareness expands to include the welfare of others.

### Practical Steps for Spiritual Zakat

1. Calculate your Zakat carefully and completely
2. Pay it with joy, not reluctance
3. Give beyond the minimum when possible (Sadaqah)
4. Make dua for the recipients
5. Reflect on the blessings in your remaining wealth

By understanding Zakat as wealth purification rather than mere taxation, Muslims transform a financial obligation into a spiritual practice that benefits the giver as much as the receiver.
    `
  },
  {
    id: "business-zakat",
    titleKey: "guides.history.title",
    descKey: "guides.history.desc",
    icon: Landmark,
    content: `
## Complete Guide to Business Zakat (Zakat al-Tijarah)

Business Zakat, known as Zakat al-Tijarah or Zakat on trade goods, applies to commercial enterprises of all sizes. Whether you run a small e-commerce store or a large corporation, understanding these principles ensures your business fulfills its Islamic obligations.

### The Fundamental Principle

The Prophet ﷺ and his companions established that goods acquired for the purpose of trade are subject to Zakat. This includes:

- Physical inventory intended for sale
- Raw materials for manufacturing products for sale
- Work-in-progress goods
- Finished goods awaiting customers

Imam Ibn Qudamah stated: "The scholars are unanimously agreed that Zakat must be paid on trade goods."

### What Qualifies as Trade Goods?

**Zakatable Business Assets:**
- Inventory for resale
- Cash and bank balances
- Accounts receivable (money owed to you)
- Investments held for profit
- Prepaid expenses that benefit future periods

**Non-Zakatable Business Assets:**
- Fixed assets (buildings, land, machinery, vehicles) used in operations
- Equipment and tools for business use
- Intangible assets (patents, trademarks, goodwill)
- Personal-use items

The key distinction is *intention*: assets held for use in the business are exempt, while assets held for trade are zakatable.

### The Calculation Method

Business Zakat follows a straightforward formula:

**Zakatable Net Assets = Current Assets - Current Liabilities**
**Zakat Due = Zakatable Net Assets × 2.5%**

**Step 1: Calculate Current Assets**
- Cash in registers and bank accounts
- Inventory at current market value (not cost)
- Accounts receivable (net of doubtful accounts)
- Short-term investments
- Prepayments

**Step 2: Calculate Current Liabilities**
- Accounts payable (money you owe suppliers)
- Short-term loans and overdrafts
- Accrued expenses (wages, rent, utilities due)
- Tax liabilities
- Customer deposits/prepayments

**Step 3: Determine Net Zakatable Assets**
Subtract liabilities from assets.

**Step 4: Check Against Nisab**
If net assets exceed the Nisab threshold, Zakat is obligatory.

**Step 5: Calculate Zakat at 2.5%**
Multiply net zakatable assets by 0.025.

### Inventory Valuation

One of the most debated aspects of business Zakat is how to value inventory:

**Market Value Method (Preferred)**
Most scholars recommend using the current selling price minus reasonable selling expenses. This follows the Hadith principle of valuing trade goods at their current worth.

**Cost Method (Permissible)**
Some scholars allow using purchase cost, especially for businesses with high markup ratios. This can significantly reduce the Zakat calculation.

**Lower of Cost or Market**
A conservative approach using the lower of the two values.

### Special Situations

**Manufacturing Businesses**
Include raw materials, work-in-progress, and finished goods. Value each at the appropriate stage of production.

**Service Businesses**
With minimal inventory, focus on cash, receivables, and any assets that could be sold. Professional service firms may have primarily cash-based Zakat calculations.

**Real Estate Development**
Properties held for resale are trade goods subject to Zakat. Properties held for rental income are generally not zakatable (though rental income is zakatable as cash).

**E-commerce and Digital Products**
Digital inventory (software licenses, downloadable products) held for sale is zakatable. Physical dropship inventory is typically the supplier's responsibility.

### Common Questions

**Q: My business has debt exceeding assets. Do I owe Zakat?**
A: No. If your net assets are negative or below Nisab, no business Zakat is due.

**Q: Can I use business Zakat to pay my employees?**
A: Yes, if employees qualify as Zakat recipients (poor/needy). However, you cannot use Zakat to fulfill your wage obligations.

**Q: When should I calculate business Zakat?**
A: Choose a consistent annual date, often matching your fiscal year-end. This ensures accurate financial records for calculation.

**Q: My inventory fluctuates throughout the year. Which value do I use?**
A: The value on your Zakat calculation date. Fluctuations during the year don't affect the calculation.

### Partnership and Corporate Zakat

**Partnerships**
Each partner is responsible for Zakat on their share of the business assets. Calculate the total business Zakat, then divide according to ownership percentages.

**Corporations**
Scholarly opinion varies. Some hold that companies pay Zakat at the entity level, while others say shareholders are individually responsible based on their shares. Check with your local Islamic authority.

### Using Nisab.ai for Business Zakat

Our Business Zakat Calculator simplifies this process:
1. Enter your total business assets
2. Enter your total business liabilities
3. The system calculates your net zakatable assets
4. Zakat is computed at 2.5%

This ensures accurate calculation while keeping all your business data private and secure on your device.
    `
  },
  {
    id: "zakat-jewelry",
    titleKey: "guides.jewelry.title",
    descKey: "guides.jewelry.desc",
    icon: Scale,
    content: `
## Zakat on Gold & Silver Jewelry: A Comprehensive Analysis

One of the most frequently asked questions about Zakat concerns personal jewelry. This guide examines the scholarly positions and provides practical guidance for Muslims navigating this important issue.

### The Core Debate

Scholars have historically differed on whether personal-use gold and silver jewelry is subject to Zakat. This difference stems from varying interpretations of the prophetic traditions.

### Position 1: Zakat is Obligatory (Hanafi View)

The Hanafi school holds that all gold and silver is zakatable, regardless of its use. This is based on several evidences:

**Hadith Evidence:**
The Prophet ﷺ saw a woman with gold bracelets and asked if she paid Zakat on them. When she said no, he warned that they would become bracelets of fire on the Day of Judgment. (Abu Dawud)

**Reasoning:**
- Gold and silver are inherently valuable and capable of growth
- The general verses commanding Zakat on gold and silver apply universally
- Personal use doesn't change the nature of the wealth
- This ensures more Zakat reaches the needy

**Practical Application:**
- Weigh all gold and silver jewelry
- Value at current market rates for pure metal
- Include in total zakatable assets
- Pay 2.5% if above Nisab

### Position 2: Zakat is Not Obligatory (Shafi'i, Maliki, Hanbali View)

The majority view from three major schools exempts personal-use jewelry from Zakat:

**Hadith Evidence:**
"No Zakat is due on your camel which you ride, your slave who serves you, or your clothing." (Abu Dawud) – extended by analogy to jewelry worn for personal adornment.

**Reasoning:**
- Jewelry for personal use is like clothing or vehicles – items of need
- The Hadith about fire is interpreted as discouraging hoarding, not regular wear
- Personal adornment is a legitimate use that removes the growth potential
- Intent and usage determine zakatable status

**Practical Application:**
- Jewelry regularly worn for adornment is exempt
- Jewelry stored or unused for a year becomes zakatable
- Jewelry exceeding customary limits may be zakatable
- Jewelry held for investment purposes is always zakatable

### Position 3: Lending Approach (Some Scholars)

Some scholars suggest a middle path: pay Zakat once when jewelry is acquired, then it's exempt if used regularly. This combines the caution of the Hanafi position with the ease of the majority view.

### Determining "Personal Use"

The exemption for personal-use jewelry has limits. Consider these factors:

**Regularly Worn**: Jewelry kept in a safe and rarely worn may not qualify as personal use.

**Reasonable Amount**: Excessive jewelry beyond cultural norms may be partially zakatable.

**Intent**: Jewelry kept as investment or savings is always zakatable.

**Spousal Ownership**: Jewelry gifted to a wife belongs to her for Zakat purposes.

### Practical Calculation Guide

**Step 1: Categorize Your Jewelry**
- List all gold and silver items
- Identify weight and purity (18K, 22K, 24K)
- Separate regularly worn from stored pieces

**Step 2: Determine Your Scholarly Position**
- Follow a consistent school of thought
- Consult local scholars if uncertain
- Consider the more cautious approach if in doubt

**Step 3: Calculate Pure Metal Weight**
- 24K gold = 100% pure
- 22K gold = 91.6% pure  
- 18K gold = 75% pure
- Multiply total weight by purity percentage

**Step 4: Value at Current Prices**
- Use local gold/silver rates (as Nisab.ai provides)
- Value represents what you could sell the metal for today

**Step 5: Include in Total Assets (If Following Hanafi View)**
- Add to cash, investments, and other zakatable wealth
- Deduct liabilities
- Pay 2.5% on total if above Nisab

### Special Considerations

**White Gold and Platinum**
These are not gold or silver, so technically not zakatable under the traditional categories. However, if held as investment or having significant value, some scholars recommend paying Zakat on them.

**Gemstones and Diamonds**
Pure gemstones are not zakatable unless held for trade. A diamond ring would only have its gold band zakatable, not the diamond itself.

**Gifted Jewelry**
Once jewelry is gifted to another person, it becomes their property and their Zakat responsibility. A husband's Zakat does not cover his wife's jewelry.

### Our Recommendation

Given the difference of scholarly opinion, we recommend:

1. Follow the scholarly tradition of your community
2. When in doubt, choose the more cautious position (pay Zakat)
3. Keep records of jewelry weights and values
4. Use our calculator to determine the exact amount if including jewelry
5. Consult a knowledgeable local scholar for your specific situation

The Prophet ﷺ said: "Leave that which makes you doubt for that which does not make you doubt." Following the cautious approach ensures you fulfill your obligation regardless of which scholarly position is correct.
    `
  }
];

export default function Guides() {
  const [selectedGuide, setSelectedGuide] = useState<Guide | null>(null);
  const { t, isRTL } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get("q") || "";

  const filteredGuides = useMemo(() => {
    if (!searchQuery.trim()) return guides;
    const q = searchQuery.toLowerCase();
    return guides.filter(guide => {
      const title = t(guide.titleKey).toLowerCase();
      const desc = t(guide.descKey).toLowerCase();
      return title.includes(q) || desc.includes(q);
    });
  }, [searchQuery, t]);

  const handleSearch = (value: string) => {
    if (value.trim()) {
      setSearchParams({ q: value });
    } else {
      setSearchParams({});
    }
  };

  return (
    <Layout>
      <Helmet>
        <title>Islamic Finance Guides &amp; Zakat Education - Nisab</title>
        <meta name="description" content="Expert guides on Zakat calculation, halal investing, gold & silver, and Islamic finance. Learn Shariah-compliant wealth management for 2026." />
        <link rel="canonical" href="https://nisab.ai/guides" />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta property="og:title" content="Islamic Finance Guides & Zakat Education - Nisab" />
        <meta property="og:site_name" content="Nisab" />
        <meta property="og:url" content="https://nisab.ai/guides" />
        <meta property="og:description" content="Expert guides on Zakat calculation, halal investing, gold & silver, and Islamic finance. Learn Shariah-compliant wealth management for 2026." />
        <meta property="og:image" content="https://nisab.ai/favicon.svg" />
        <meta name="twitter:title" content="Islamic Finance Guides & Zakat Education - Nisab" />
        <meta name="twitter:description" content="Expert guides on Zakat calculation, halal investing, gold & silver, and Islamic finance. Learn Shariah-compliant wealth management for 2026." />
        <meta name="twitter:image" content="https://nisab.ai/favicon.svg" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://nisab.ai" },
              { "@type": "ListItem", "position": 2, "name": "Guides", "item": "https://nisab.ai/guides" }
            ]
          })}
        </script>
      </Helmet>
      <section className="py-12 md:py-20">
        <div className="container max-w-5xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 text-center"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent">
              <BookOpen className="h-4 w-4" />
              {t("guides.badge")}
            </div>
            <h1 className="font-display text-3xl font-black text-foreground md:text-4xl">
              {t("guides.title")}
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              {t("guides.subtitle")}
            </p>
          </motion.div>

          {/* Search Bar (visible on grid view) */}
          {!selectedGuide && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-8 max-w-md mx-auto"
            >
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  placeholder={isRTL ? "ابحث في الأدلة..." : "Search guides..."}
                  className="w-full rounded-lg border border-border bg-card pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-colors"
                />
              </div>
            </motion.div>
          )}

          {selectedGuide ? (
            /* Single Guide View */
            (() => {
              const seo = guideSEOMap[selectedGuide.id];
              const guideUrl = `https://nisab.ai/guides#${selectedGuide.id}`;
              return (
                <>
                  {seo && (
                    <Helmet>
                      <title>{seo.headline} - Nisab</title>
                      <meta name="description" content={seo.description} />
                      <link rel="canonical" href={guideUrl} />
                      <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
                      <meta property="og:title" content={seo.headline} />
                      <meta property="og:description" content={seo.description} />
                      <meta property="og:url" content={guideUrl} />
                      <meta property="og:site_name" content="Nisab" />
                      <meta property="og:image" content="https://nisab.ai/favicon.svg" />
                      <meta name="twitter:title" content={seo.headline} />
                      <meta name="twitter:description" content={seo.description} />
                      <meta name="twitter:image" content="https://nisab.ai/favicon.svg" />
                      <script type="application/ld+json">
                        {JSON.stringify({
                          "@context": "https://schema.org",
                          "@type": "BlogPosting",
                          "@id": `https://nisab.ai/guides#schema-${selectedGuide.id}`,
                          "headline": seo.headline,
                          "description": seo.description,
                          "url": guideUrl,
                          "datePublished": "2026-02-07",
                          "dateModified": "2026-02-07",
                          "author": {
                            "@type": "Organization",
                            "name": "Nisab.ai",
                            "url": "https://nisab.ai"
                          },
                          "publisher": {
                            "@type": "Organization",
                            "name": "Nisab.ai",
                            "url": "https://nisab.ai",
                            "logo": {
                              "@type": "ImageObject",
                              "url": "https://nisab.ai/favicon.svg"
                            }
                          },
                          "mainEntityOfPage": {
                            "@type": "WebPage",
                            "@id": guideUrl
                          }
                        })}
                      </script>
                      <script type="application/ld+json">
                        {JSON.stringify({
                          "@context": "https://schema.org",
                          "@type": "BreadcrumbList",
                          "itemListElement": [
                            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://nisab.ai" },
                            { "@type": "ListItem", "position": 2, "name": "Guides", "item": "https://nisab.ai/guides" },
                            { "@type": "ListItem", "position": 3, "name": seo.headline, "item": guideUrl }
                          ]
                        })}
                      </script>
                    </Helmet>
                  )}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <button
                      onClick={() => setSelectedGuide(null)}
                      className="mb-6 flex items-center gap-2 text-accent hover:underline font-medium"
                    >
                      {t("guides.backToAll")}
                    </button>
              
              <article className="card-elevated p-8 md:p-12">
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10">
                    <selectedGuide.icon className="h-7 w-7 text-accent" />
                  </div>
                  <div>
                    <h1 className="font-display text-2xl md:text-3xl font-black text-foreground">
                      {t(selectedGuide.titleKey)}
                    </h1>
                    <p className="text-muted-foreground mt-1">{t(selectedGuide.descKey)}</p>
                  </div>
                </div>
                
                <div 
                  className="prose prose-slate dark:prose-invert max-w-none
                    prose-headings:font-display prose-headings:font-bold
                    prose-h2:text-xl prose-h2:mt-8 prose-h2:mb-4
                    prose-h3:text-lg prose-h3:mt-6 prose-h3:mb-3
                    prose-p:text-muted-foreground prose-p:leading-relaxed
                    prose-li:text-muted-foreground
                    prose-strong:text-foreground
                    prose-em:text-accent"
                  dangerouslySetInnerHTML={{ __html: selectedGuide.content.replace(/\n/g, '<br/>').replace(/## /g, '<h2>').replace(/### /g, '<h3>').replace(/<br\/><h/g, '</p><h').replace(/<br\/><br\/>/g, '</p><p>') }}
                />
                
                {/* Interactive Components */}
                {selectedGuide.hasGlossary && <JuniorInvestorGlossary />}
                {selectedGuide.hasFormula && <MetalZakatFormula />}
                
                <div className="mt-12 pt-8 border-t border-border">
                  <p className="text-sm text-muted-foreground text-center">
                    {t("guides.readyCta")}{" "}
                    <Link to="/zakat" className="text-accent hover:underline font-medium">
                      {t("guides.useCalculator")}
                    </Link>
                  </p>
                </div>
              </article>
                  </motion.div>
                </>
              );
            })()
          ) : (
            /* Guide List View */
            <div className="grid gap-6 md:grid-cols-2">
              {filteredGuides.map((guide, index) => (
                <motion.button
                  key={guide.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setSelectedGuide(guide)}
                  className="card-elevated p-6 text-left hover:shadow-lg transition-shadow group"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 group-hover:bg-accent/20 transition-colors">
                      <guide.icon className="h-6 w-6 text-accent" />
                    </div>
                    <div className="flex-1">
                      <h2 className="font-display text-lg font-bold text-foreground group-hover:text-accent transition-colors">
                        {t(guide.titleKey)}
                      </h2>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                        {t(guide.descKey)}
                      </p>
                      <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-accent">
                        {t("guides.readGuide")} <ChevronRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </motion.button>
              ))}
              {filteredGuides.length === 0 && (
                <div className="col-span-full text-center py-12">
                  <Search className="h-10 w-10 text-muted-foreground/40 mx-auto mb-3" />
                  <p className="text-muted-foreground">No guides found for "{searchQuery}"</p>
                </div>
              )}
            </div>
          )}

          {/* CTA Section */}
          {!selectedGuide && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-16 text-center"
            >
              <div className="card-elevated p-8 md:p-12 bg-accent/5">
                <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                  {t("guides.ctaTitle")}
                </h2>
                <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                  {t("guides.ctaDesc")}
                </p>
                <Link
                  to="/zakat"
                  className="inline-flex items-center gap-2 btn-accent px-6 py-3 rounded-lg font-semibold"
                >
                  {t("guides.openCalculator")}
                  <ChevronRight className={`h-4 w-4 ${isRTL ? "icon-directional" : ""}`} />
                </Link>
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </Layout>
  );
}