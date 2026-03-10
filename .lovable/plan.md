

## Issue Analysis

The user wants:
1. `Gold Price-24kt-999` × `24kt Gold-999 grams` ← **already correct** (line 211)
2. `Gold Price-24kt-995` × `24kt Gold-995 grams` ← **needs fix**: currently line 212 uses `localPrices.gold24k999` instead of a dedicated 995 price
3. `Gold Price-18kt` × `18kt Gold grams` ← **already correct** (line 214)
4. `Silver Price` × `Silver-999 + Silver Jewellery` ← **already correct** (line 215)

The missing piece: there's no separate **Gold Price-24kt-995** price field. The existing `gold22k` price field is labeled "Gold Price-22kt-995" which seems like a mislabel — the user actually wants a **24kt-995 price** field, and the **22kt** price field should use the 22kt gold price.

Looking at the current price fields: `gold24k999`, `gold22k`, `gold18k`, `silver`. The `gold22k` field is labeled "Gold Price-22kt-995" per the previous change, but the user now clarifies they want a **24kt-995 price** separate from 22kt.

### Changes needed

**1. Add a `gold24k995` price field** (`ZakatCalculator.tsx`)
- Add `gold24k995` to `localPrices` state (with localStorage persistence)
- Add storage key `STORAGE_KEY_GOLD_24K995`
- Update `handleLocalPriceChange` to accept `"gold24k995"`
- Fix line 212: `data.assets.gold24k995 * localPrices.gold24k995`
- Rename the `gold22k` price label back to "Gold Price-22kt (per gram)" (it's currently mislabeled as "22kt-995")

**2. Update `ZakatForm.tsx`**
- Add a new price input for "Gold Price-24kt-995 (per gram)"
- Ensure "Gold Price-22kt" label is correct

**3. Update `NisabDisplay.tsx`**
- Pass `gold24k995` price if needed (nisab still uses 24kt-999, so no change needed)

**4. Update translations** (`LanguageContext.tsx`)
- Add `price.gold24k995PerGram` key in EN/AR

**5. Update validation** in `calculateZakat`
- Require `gold24k995` price to be non-null before calculating

### Files to modify
- `src/pages/ZakatCalculator.tsx` — add gold24k995 price state, fix calculation
- `src/components/zakat/ZakatForm.tsx` — add price input field
- `src/contexts/LanguageContext.tsx` — add translation key

