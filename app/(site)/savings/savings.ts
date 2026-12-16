import type { ReferenceGroup } from "../guide/property-references";

export const savingsGroups: ReferenceGroup[] = [
  {
    id: "before-buying", title: "When comparing or buying", topics: [
      {
        id: "all-in-price", title: "Compare the all-in price per carpet square foot",
        sections: [
          { label: "When it helps", text: "Two homes advertise different area measures, or one quote excludes parking, a corpus contribution, brokerage or a mandatory fit-out." },
          { label: "Example", text: "A ₹92 lakh home with ₹6 lakh in comparable extras and 900 carpet sq ft costs about ₹10,889 per carpet sq ft. A ₹96 lakh home including those extras with 950 carpet sq ft costs about ₹10,105 per carpet sq ft. Add applicable government charges to both before comparing the total cash outlay." },
          { label: "What to request", text: "Ask for the RERA-disclosed carpet area, an itemised tax-inclusive quote, the payment schedule, and which charges are optional or refundable." },
        ], sources: ["rera"], guide: "real-estate-basics",
      },
      {
        id: "completed-vs-construction", title: "Compare a completed home with an under-construction offer",
        sections: [
          { label: "When it helps", text: "The same budget covers a new project and a completed or resale property. For construction services, the GST schedule distinguishes transactions where the builder receives the entire consideration after the completion certificate, where required, or first occupation, whichever is earlier." },
          { label: "Count the costs while waiting", text: "Compare tax-inclusive prices, current rent until possession, construction-linked interest, fit-out and delay exposure. Twelve months of ₹30,000 rent is ₹3.6 lakh before financing costs. A ₹3 lakh headline discount can disappear on rent alone if the completed alternative would have let you move in immediately." },
          { label: "What to verify", text: "Request the certificate and supporting dates for the exact building, and obtain a written explanation of the GST treatment and invoice timing." },
        ], sources: ["gst", "rera", "permits"], guide: "gst-on-property",
      },
      {
        id: "stamp-value", title: "Check the official value and duty before fixing the price",
        sections: [
          { label: "When it helps", text: "The quote uses a rough stamp-duty estimate, the property straddles different classifications, or the transaction is a genuine gift, release, partition or other special instrument." },
          { label: "What to do", text: "Get a Kaveri estimate for the exact instrument and property. Compare declared consideration, official value and whichever basis applies. Ask for the provision and notification behind a claimed concession. Record the true consideration in the documents." },
          { label: "What can offset a concession", text: "A reduced stamp charge can still leave registration fees, bank costs or tax consequences. If you are moving property within a family, review the ownership and inheritance consequences as part of the cost." },
        ], sources: ["stamp", "kaveri", "income"], guide: "stamp-duty",
      },
      {
        id: "resident-withholding", title: "Budget property TDS before the first payment",
        sections: [
          { label: "When it applies", text: "For a covered purchase from a resident transferor in tax year 2026–27, section 393 generally requires withholding at 1% of the higher of consideration and stamp-duty value. Both values must be below ₹50 lakh for the threshold exclusion. Apply the aggregation rule for multiple parties. Agricultural land as defined for this provision and non-resident seller cases need separate checks." },
          { label: "Example", text: "At ₹48 lakh consideration and ₹52 lakh stamp-duty value, the higher value reaches the threshold. At the standard 1% rate, that gives ₹52,000 on the stated facts. Agree the deduction and payment treatment in advance and use the applicable Form 141 process." },
          { label: "Where you save", text: "TDS is credited toward the seller’s tax. Correct withholding and filing protect the buyer from avoidable interest, late fees and settlement disputes. It does not create a discount on the property price." },
        ], sources: ["withholding", "form141"], guide: "property-tax",
      },
      {
        id: "contract-risk", title: "Put the refund and handover terms in writing",
        sections: [
          { label: "When it helps", text: "You are paying a token, booking an under-construction unit or buying a resale with a loan, approval or document still outstanding." },
          { label: "What to negotiate", text: "Make review deadlines and refundable conditions explicit, including failed title checks, an unresolved mortgage or a rejected loan if the seller agrees. For applicable promoter sales, section 13 of RERA restricts collection of more than 10% before a written and registered agreement for sale." },
          { label: "Money at stake", text: "A ₹2 lakh non-refundable token puts ₹2 lakh at risk before you know whether the deal closes. Plan the disbursement so the lender’s release documents and seller’s payment are coordinated." },
        ], sources: ["rera", "transfer", "relief"], guide: "buying-and-due-diligence",
      },
      {
        id: "arrears-repairs", title: "Price overdue charges and repairs into a resale",
        sections: [
          { label: "When it helps", text: "The building is older, association finances are unclear or the seller’s tax, maintenance or utility statements show arrears." },
          { label: "Example", text: "If your unit is expected to contribute ₹1.2 lakh for a planned lift replacement and needs ₹80,000 of immediate repairs, the first-year outlay is ₹2 lakh above the advertised price. Compare with other units and agree which dues the seller will clear before completion." },
          { label: "What to ask for", text: "Obtain recent tax receipts, association statements and minutes, utility bills and written estimates. Check whether the property has a reserve fund and what the declaration or bylaws say about contributions." },
        ], sources: ["apartment", "permits", "transfer"], guide: "bengaluru-pitfalls",
      },
    ],
  },
  {
    id: "borrowing", title: "When financing or refinancing", topics: [
      {
        id: "compare-apr", title: "Compare loan offers by APR, fees and the same term",
        sections: [
          { label: "When it helps", text: "Two lenders quote different nominal rates or one charges a processing fee, legal cost, valuation fee or insurance premium that changes the economics." },
          { label: "What to do", text: "Request the Key Facts Statement and amortisation schedule. Compare annual percentage rate, charges, initial cash, rate resets and remaining principal after the same number of months. Check whether items are paid upfront or financed." },
          { label: "Refinance example", text: "If a transfer costs ₹24,000 upfront and saves ₹2,000 a month on otherwise comparable schedules, simple break-even is 12 months. A lower EMI achieved by extending the term also changes the outstanding balance and total interest, so compare the actual schedules before switching." },
        ], sources: ["kfs", "loans"], guide: "financing",
      },
      {
        id: "prepay-principal", title: "Prepay principal when you can spare the cash",
        sections: [
          { label: "When it helps", text: "You have cash available after essential reserves and the interest avoided is worth more to you than the after-tax return and liquidity you would get by keeping it. For covered floating-rate individual non-business loans sanctioned or renewed from 1 January 2026, the RBI directions bar prepayment charges." },
          { label: "Example", text: "A ₹1 lakh principal reduction at 8% saves roughly ₹8,000 of interest over the next year if the balance difference and rate stay constant. Use the revised amortisation schedule for the actual figure. Keeping the EMI and shortening the term usually avoids more interest than reducing the EMI and keeping the term." },
          { label: "What to verify", text: "Check the sanction or renewal date, rate type at prepayment and lender policy. Recheck any effect on deductions and keep enough liquidity for emergencies and repairs." },
        ], sources: ["prepay", "prepayCurrent", "houseIncome"], guide: "financing",
      },
    ],
  },
  {
    id: "renting-your-home", title: "When renting your home", topics: [
      {
        id: "hra", title: "I get HRA on my payslip. Can rent reduce my tax?",
        sections: [
          { label: "Start with your payslip and tax regime", text: "House Rent Allowance (HRA) is a salary component paid by your employer. If you receive HRA, actually pay rent for a home you occupy and use the old tax regime, part of your HRA may be exempt. The new regime excludes the HRA exemption. If you pay no rent, there is no HRA exemption. Compare your full tax bill under both regimes before choosing." },
          { label: "How to work it out for tax year 2026–27", text: "Take the smallest of three amounts for the same rental period: actual HRA received, rent paid minus 10% of qualifying salary, or the city limit. The city limit is 50% of qualifying salary in Bengaluru, Ahmedabad, Chennai, Delhi, Hyderabad, Kolkata, Mumbai and Pune, and 40% elsewhere. Bengaluru entered the 50% list on 1 April 2026. Use the salary figure under Rule 279, which includes applicable dearness allowance and excludes other allowances and perquisites. Your total compensation package is a different figure." },
          { label: "A Bengaluru example", text: "Say your qualifying salary is ₹50,000 a month, HRA is ₹20,000 and rent is ₹22,000. The three figures are ₹20,000, ₹17,000 and ₹25,000. The smallest is ₹17,000, so ₹17,000 of HRA per month is exempt and ₹3,000 stays taxable. If those figures stay the same for 12 months, taxable salary falls by ₹2,04,000. Your actual tax saving depends on your overall income and tax calculation." },
          { label: "What to give payroll", text: "Keep the rental agreement, rent receipts or bank transfers, and your landlord’s details. For tax year 2026–27, give Form 124 to your employer if you want payroll to account for the exemption. It replaces the earlier Form 12BB. The rules require the landlord’s PAN when aggregate annual rent exceeds ₹1 lakh, and the form asks about any relationship with the landlord. Rework the calculation if your rent, salary, city or occupancy changes." },
        ], sources: ["income", "hraRule", "regime", "hraEvidence"], guide: "renting",
      },
      {
        id: "rent-without-hra", title: "I pay rent but get no HRA. Is there a deduction?",
        sections: [
          { label: "When section 134 can help", text: "If you pay rent for your own residence and do not receive qualifying HRA, you may be eligible under the old tax regime, including in some cases if you are self-employed. Section 134 of the Income-tax Act, 2025 corresponds to the earlier section 80GG. The new regime generally excludes this deduction." },
          { label: "Check the home ownership conditions", text: "A home owned by you, your spouse, minor child or your Hindu undivided family at the place where you live or work can disqualify you. A home you own elsewhere can also disqualify you if it is treated as self-occupied under the specified provisions. Use the current Form 31 declaration, previously Form 10BA." },
          { label: "Example", text: "The annual deduction is the smallest of rent paid above 10% of total income as defined for this section, 25% of that income, and ₹5,000 per eligible month. If the relevant income is ₹6 lakh and you pay ₹12,000 a month for 12 eligible months, the three figures are ₹84,000, ₹1.5 lakh and ₹60,000. The deduction is ₹60,000, which reduces taxable income. It does not produce a ₹60,000 refund." },
        ], sources: ["rentDeduction", "rentDeclaration", "regime"], guide: "renting",
      },
      {
        id: "tenant-budget", title: "Work out the real cost of renting before signing",
        sections: [
          { label: "Compare the year, not just one month", text: "Add rent, maintenance, brokerage, moving costs and the expected rent increase. Separately list the refundable deposit, which ties up cash. Ask the landlord to put deposit deductions, handover condition, notice and refund timing in writing." },
          { label: "A simple comparison", text: "One flat at ₹20,000 per month with ₹3,000 monthly maintenance costs ₹2.76 lakh for the first year before brokerage or moving. Another at ₹22,000 with maintenance included costs ₹2.64 lakh. The second costs ₹12,000 less over the year, despite the higher advertised rent." },
          { label: "If your rent exceeds ₹50,000 a month", text: "Check whether tenant withholding applies before paying. For covered individuals or Hindu undivided families paying rent above that threshold to a resident landlord, the Income Tax Department directs tenants to Form 141, Schedule A, from tax year 2026–27. Different rules can apply to non-resident landlords or business payers. This is a withholding obligation, separate from HRA." },
        ], sources: ["transfer", "rent", "form141"], guide: "renting",
      },
    ],
  },
  {
    id: "owning-and-renting", title: "When owning or letting out", topics: [
      {
        id: "municipal-rebate", title: "Use a municipal payment rebate only while it is open",
        sections: [
          { label: "When it helps", text: "Your city’s property-tax portal shows a rebate for eligible full payment during a specified period. Bengaluru publishes the rebate window and interest or penalty dates for each assessment year." },
          { label: "What to do", text: "Verify the PID or SAS number, measurements, property use, arrears and deadline on the official portal. Pay in the required way and retain the receipt. The Bengaluru portal shows the 2026–27 rebate period as ended, so use the live calendar for the next eligible window." },
        ], sources: ["municipalTax", "kaveri"], guide: "khata-and-records",
      },
      {
        id: "rental-tax", title: "Claim eligible deductions on rental income",
        sections: [
          { label: "When it applies", text: "The property is taxable under the head Income from house property. Under sections 21–22 of the 2025 Act, check annual value, qualifying municipal taxes paid by the owner, the 30% standard deduction and eligible loan interest. Regime and loss rules affect how any resulting loss can be used." },
          { label: "Example", text: "Assume the determined gross annual value is ₹3.6 lakh and eligible municipal taxes actually paid are ₹20,000. Annual value is ₹3.4 lakh. The 30% deduction is ₹1.02 lakh, leaving ₹2.38 lakh before any eligible interest deduction and other adjustments." },
          { label: "What to keep", text: "Save the lease, rent ledger, tax receipts and bank interest certificate. The deduction reduces taxable income. Your rupee tax saving depends on the rest of your return and applicable regime." },
        ], sources: ["income", "houseIncome", "regime"], guide: "renting",
      },
      {
        id: "self-occupied-interest", title: "Test the tax regime before counting a home-loan deduction",
        sections: [
          { label: "When it helps", text: "You occupy the home yourself and are comparing the normal and new tax regimes. The ordinary computation can allow interest subject to conditions, including a ceiling of ₹2 lakh for eligible acquisition or construction and a lower ceiling in other cases. Section 202 excludes the specified self-occupied interest deduction under the new regime." },
          { label: "What to compare", text: "Compare total liability under both regimes using the eligible cap, whether the property qualifies, completion dates and all other income and deductions. Buying a bigger loan to gain a deduction still requires paying the lender interest." },
        ], sources: ["income", "houseIncome", "regime"], guide: "property-tax",
      },
      {
        id: "delay-remedies", title: "Track delay interest and covered defects",
        sections: [
          { label: "When it helps", text: "Your applicable RERA project misses the agreed handover date or you identify a covered defect after possession." },
          { label: "What to do", text: "Record dates, payments and written notices. Section 18 can support a refund with interest on withdrawal or delay interest while remaining in the project in specified cases. Covered defects notified within five years of handover are subject to the statutory rectification provision. Check applicable state procedure and the facts before relying on a recovery." },
        ], sources: ["rera", "krera", "consumer"], guide: "rera",
      },
    ],
  },
  {
    id: "selling", title: "When selling or reinvesting", topics: [
      {
        id: "cost-evidence", title: "Preserve the costs that can reduce taxable gains",
        sections: [
          { label: "When it helps", text: "The sale is taxable as a capital gain and you have allowable acquisition, improvement or transfer expenses supported by records." },
          { label: "What to do", text: "Retain purchase and sale deeds, transfer-expense invoices, improvement bills and payment proof. Separate capital improvements from routine upkeep. Check previous-owner costs and dates where inherited or gifted property has special rules, and avoid claiming any expense twice." },
          { label: "Valuation check", text: "When the declared price is below the stamp value, section 78 can substitute a deemed value for seller capital gains. Check its tolerance and the agreement-date valuation conditions with dated non-cash payment evidence. The buyer’s tax and withholding rules are separate." },
        ], sources: ["income", "capitalGains"], guide: "selling",
      },
      {
        id: "indexation-comparison", title: "Compare grandfathered indexation where eligible",
        sections: [
          { label: "When it applies", text: "A resident individual or resident HUF sells long-term land or a building acquired before 23 July 2024. Section 197 of the 2025 Act can ignore the excess of the 12.5% calculation over the prescribed 20% indexed comparison." },
          { label: "Example", text: "For illustration, a ₹30 lakh unindexed gain gives ₹3.75 lakh at 12.5%, while a ₹15 lakh eligible indexed gain gives ₹3 lakh at 20%. The difference is ₹75,000 before cess, surcharge and other return effects. Verify the official index, holding period, dates and eligibility first." },
        ], sources: ["income", "capitalGains"], guide: "property-tax",
      },
      {
        id: "reinvest-in-home", title: "Reinvest eligible gains when a replacement home suits you",
        sections: [
          { label: "When it applies", text: "Section 82 covers a qualifying long-term residential house sold by an individual or HUF. Generally, purchase a qualifying residential house in India within one year before or two years after the sale, or construct within three years. Eligibility depends on how much qualifying cost is invested." },
          { label: "Deadlines and limits", text: "Check the Capital Gains Accounts Scheme deposit deadline for amounts still unused, the ₹10 crore qualifying cost cap, the restricted one-time two-home option where gains do not exceed ₹2 crore, and the three-year early-transfer consequences." },
          { label: "Compare with section 86", text: "If the original long-term asset is other than a residential house, section 86 instead generally compares qualifying new-house cost with net consideration and has conditions about other homes. A plot sale and a flat sale can therefore produce different relief." },
        ], sources: ["income", "reinvestment", "reinvestmentFAQs"], guide: "selling",
      },
      {
        id: "specified-bonds", title: "Compare eligible capital-gains bonds with keeping the cash",
        sections: [
          { label: "When it applies", text: "Section 85 can reduce taxable long-term gains on land, a building or both if qualifying notified assets are purchased within six months. Check the ₹50 lakh statutory investment limits and the five-year restriction on transfer or conversion, including borrowing against the bonds." },
          { label: "What to compare", text: "Compare the one-time tax relief with the after-tax interest and the cost of locking up money for five years. Check the current issuer and issue terms before transferring funds." },
        ], sources: ["income", "reinvestmentFAQs"], guide: "selling",
      },
    ],
  },
];
