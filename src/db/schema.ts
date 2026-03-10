import { pgTable, serial, text, numeric, timestamp, boolean, integer } from "drizzle-orm/pg-core";

// Zakat Calculations Table
export const zakatCalculations = pgTable("zakat_calculations", {
  id: serial("id").primaryKey(),
  userId: text("user_id"),
  totalAssets: numeric("total_assets"),
  zakatDue: numeric("zakat_due"),
  currency: text("currency"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Salary Calculations Table
export const salaryCalculations = pgTable("salary_calculations", {
  id: serial("id").primaryKey(),
  userId: text("user_id"),
  region: text("region").notNull(),
  grossSalary: numeric("gross_salary").notNull(),
  netPay: numeric("net_pay").notNull(),
  tax: numeric("tax").default("0"),
  nationalInsurance: numeric("national_insurance").default("0"),
  gratuity: numeric("gratuity").default("0"),
  zakatableSavings: numeric("zakatable_savings").default("0"),
  currency: text("currency").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Investment Calculations Table
export const investmentCalculations = pgTable("investment_calculations", {
  id: serial("id").primaryKey(),
  userId: text("user_id"),
  initialAmount: numeric("initial_amount").notNull(),
  monthlyContribution: numeric("monthly_contribution").notNull(),
  expectedReturn: numeric("expected_return").notNull(),
  durationYears: integer("duration_years").notNull(),
  isCompound: boolean("is_compound").default(true),
  totalContributed: numeric("total_contributed").notNull(),
  totalValue: numeric("total_value").notNull(),
  projectedProfit: numeric("projected_profit").notNull(),
  currency: text("currency").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});
