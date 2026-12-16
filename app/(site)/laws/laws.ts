import type { ReferenceGroup } from "../guide/property-references";

export const lawGroups: ReferenceGroup[] = [
  {
    id: "rights-and-title", title: "Ownership, contracts & registration", topics: [
      {
        id: "transfer-of-property", title: "Transfer of Property Act, 1882",
        sections: [
          { label: "Sale and title · sections 54–55", text: "A sale transfers ownership for a price. An agreement to sell records the bargain and by itself creates no interest or charge. In an ordinary property purchase, review the registered conveyance and the prior chain. Section 55 addresses buyer and seller duties, including disclosure of relevant defects and production of title documents, subject to the contract and the statutory conditions." },
          { label: "Mortgages, leases and gifts", text: "Section 58 deals with property interests used as loan security. Section 105 defines a lease as a right to enjoy property under agreed terms. Sections 122–123 deal with gifts, including acceptance and the instrument required for a gift of immovable property." },
          { label: "Where it affects your budget", text: "Before paying a large advance, confirm which rights the seller can transfer, who must sign and how a live mortgage will be discharged. Make return of the advance and release of funds explicit in the agreement." },
        ], sources: ["transfer", "registration"], guide: "ownership-and-title",
      },
      {
        id: "registration-act", title: "Registration Act, 1908",
        sections: [
          { label: "Which documents must be registered", text: "Section 17 covers compulsory registration, including specified documents affecting interests in land and leases from year to year, for a term exceeding one year, or reserving yearly rent. Read it with state amendments and the specific instrument." },
          { label: "Timing and legal effect", text: "Section 23 generally allows four months to present a document after execution, subject to exceptions. Section 49 limits the effect and use of a document that required registration and was left unregistered, with specified exceptions. A stamp-duty payment, notarisation and registration are separate steps." },
          { label: "Where it affects your budget", text: "Check the instrument, signatories, execution date and property schedule before booking the registration appointment. Late or corrected paperwork can add fees, delay disbursement and require another visit." },
        ], sources: ["registration", "kaveri"], guide: "buying-and-due-diligence",
      },
      {
        id: "stamp-act", title: "Karnataka Stamp Act, 1957",
        sections: [
          { label: "How duty is determined", text: "Duty follows the instrument and the applicable schedule. A conveyance, lease, gift, release or mortgage can have a different entry. Kaveri provides a guidance-value lookup and charge estimates. Check the basis of valuation and relevant notifications for the property and date." },
          { label: "When a concession can apply", text: "A lower or fixed duty under one entry only helps where the instrument and facts genuinely fit it. For example, check how the current schedule defines an eligible relationship before budgeting duty for a family transfer. Confirm separately whether the transfer creates any income-tax consequences or registration fees." },
        ], sources: ["stamp", "kaveri"], guide: "stamp-duty",
      },
      {
        id: "contract-act", title: "Indian Contract Act, 1872",
        sections: [
          { label: "What makes an agreement enforceable", text: "Section 10 sets out general conditions for a contract, including competent parties, free consent and lawful consideration and object. For property, also check writing, stamping and registration requirements." },
          { label: "When a deposit is at risk", text: "Sections 73–74 cover compensation for breach. Check refund, forfeiture and notice terms together with the legal rules. Set a review deadline and spell out which title, finance or approval issues permit cancellation before paying a token." },
        ], sources: ["contract", "registration", "relief"], guide: "legal-framework",
      },
      {
        id: "specific-relief", title: "Specific Relief Act, 1963",
        sections: [
          { label: "What a remedy can do", text: "Specific performance asks a court to enforce a contract. The Act also addresses injunctions, declarations and cancellation of instruments. Eligibility depends on the agreement, the kind of relief sought, statutory exclusions and the claimant’s conduct." },
          { label: "What to preserve", text: "Keep the signed agreement, notices, payment records and proof of readiness to perform. A clear agreement can make it easier to establish whether a deposit is refundable and when a party is in breach." },
        ], sources: ["relief", "transfer"],
      },
      {
        id: "easements-act", title: "Indian Easements Act, 1882",
        sections: [
          { label: "What it covers", text: "An easement is a right connected to one property and exercised over another. Access, light and other rights can have different legal bases. The manner of use and limits depend on how the right arose and the underlying instrument or facts." },
          { label: "Where it affects your budget", text: "Have access verified before valuing a landlocked site as usable. Check the path, width, permitted vehicles and obligations to maintain it. The presence of a path on site is a lead for a title review." },
        ], sources: ["easements"], guide: "easements",
      },
      {
        id: "inheritance", title: "Indian Succession Act and Hindu Succession Act",
        sections: [
          { label: "Will or intestacy", text: "Testamentary succession concerns a will. Intestate succession concerns an estate where no effective will disposes of the asset. Applicable rules can depend on personal law, family circumstances and the property’s history. Under Hindu succession law, distinguish separate property from coparcenary property before assuming who inherited a share." },
          { label: "Before funding a resale", text: "Request the ownership documents, death and succession records, relevant will or court documents and evidence of authority to sell. Establish who must join the conveyance and whether any prior distribution or release is registered." },
        ], sources: ["succession", "hindu", "registration"], guide: "ownership-and-title",
      },
      {
        id: "benami-act", title: "Prohibition of Benami Property Transactions Act, 1988",
        sections: [
          { label: "What it regulates", text: "The Act defines and prohibits benami transactions, subject to its exact definition and exceptions. It can restrict recovery by a claimed beneficial owner and expose property to confiscation. An arrangement where one person pays and another is named needs a legal purpose and documented facts." },
          { label: "What to verify", text: "Record the true purchaser, source of funds, ownership shares and any lawful family gift or loan. Get advice before using someone else’s name for perceived duty, financing or tax advantages." },
        ], sources: ["benami"],
      },
    ],
  },
  {
    id: "development", title: "Development, builders & disputes", topics: [
      {
        id: "rera-law", title: "Real Estate (Regulation and Development) Act, 2016",
        sections: [
          { label: "Before advertising and booking · sections 3–5", text: "Section 3 governs registration and exemptions. Inspect the status of the exact project phase. Section 4 covers disclosures, including plans, title, encumbrances, completion time and the separate account for 70% of allottee receipts for land and construction costs." },
          { label: "During construction · sections 11–15", text: "Promoters have ongoing obligations to disclose progress, honour the agreement and follow sanctioned plans. Section 13 restricts collecting more than 10% before entering into a written and registered agreement for sale. Section 14 sets consent rules for changes and a five-year window from handover to notify covered defects, with a 30-day rectification period." },
          { label: "Delay, complaints and appeals · sections 18, 19, 31 and 43", text: "In specified cases, a buyer can seek return and interest on withdrawal or delay interest while staying in the project. Document the contractual date, payment and actual handover. The Act provides complaint and appeal routes. Karnataka’s authority administers state procedures, so check its published forms and current directions." },
        ], sources: ["rera", "krera"], guide: "rera",
      },
      {
        id: "consumer-law", title: "Consumer Protection Act, 2019",
        sections: [
          { label: "What it can address", text: "A qualifying consumer dispute can involve alleged deficiency in service or an unfair trade practice. Housing disputes may involve delay, promised amenities or misleading marketing. Eligibility and which commission can hear the complaint depend on the facts and current rules." },
          { label: "Different routes and remedies", text: "Compare a consumer complaint with RERA or civil relief before filing. Gather booking materials, the agreement, payments, correspondence and a timeline, then identify the precise remedy and any limitation issue." },
        ], sources: ["consumer", "rera", "relief"], guide: "buyer-disputes",
      },
      {
        id: "planning-act", title: "Karnataka Town and Country Planning Act, 1961",
        sections: [
          { label: "Planning and permission", text: "The Act establishes a planning framework for land use, development control and permissions. Match a site to the planning area and applicable plan. Change of land use, layout approval and permission for building work address distinct questions." },
          { label: "Check the approved use before paying", text: "Ask for the sanctioned layout or plan with its conditions and issuing authority. A site sold at a residential price can become costly if its notified land use or development conditions do not support the intended building." },
        ], sources: ["planning", "permits"], guide: "layouts-and-sites",
      },
      {
        id: "land-revenue", title: "Karnataka Land Revenue Act, 1964",
        sections: [
          { label: "Records and use", text: "The Act governs land-revenue administration, record changes and requirements for other uses of agricultural land. Section 95 deals with diversion and has been amended. Check the latest provision, planning status and applicable records before assuming a separate conversion order is required or available." },
          { label: "Where it affects your budget", text: "Trace the RTC and mutation references to the deed and survey map. Verify restrictions, conversion conditions and outstanding charges before pricing a plot as buildable." },
        ], sources: ["revenue", "planning"], guide: "khata-and-records",
      },
      {
        id: "land-reforms", title: "Karnataka Land Reforms Act, 1961",
        sections: [
          { label: "Agricultural holding and title questions", text: "The Act addresses agricultural land matters including tenancy and holding limits. Amendments change how particular provisions apply, so older online summaries can produce the wrong answer for a current purchase." },
          { label: "What to verify", text: "Before buying agricultural or converted land, verify the purchaser’s status, land class, prior grants and any restrictions recorded in the title. Separately check land use, access, permitted development and applicable FEMA rules." },
        ], sources: ["reforms", "revenue", "fema"], guide: "layouts-and-sites",
      },
      {
        id: "granted-lands", title: "Karnataka PTCL Act, 1978",
        sections: [
          { label: "When special restrictions can apply", text: "The Act restricts certain transfers of land granted to Scheduled Caste or Scheduled Tribe beneficiaries. Sections 4–5 cover prohibited transfers and restoration. The grant terms, dates, permissions and later amendments matter." },
          { label: "Why it matters after earlier resales", text: "A restricted transfer can leave a defect in later title. Check the original grant order, non-alienation terms, any required government permission and proceedings before paying for a plot." },
        ], sources: ["granted", "revenue", "reforms"], guide: "layouts-and-sites",
      },
      {
        id: "greater-bengaluru", title: "Greater Bengaluru Governance Act, 2024",
        sections: [
          { label: "Which office serves the property", text: "The Act sets the framework for the Greater Bengaluru Area, the Greater Bengaluru Authority and city corporations. Confirm the authority that serves the exact address and issues the particular record or approval you need." },
          { label: "Keep permissions and records together", text: "A municipal account, sanctioned plan and occupancy document answer different questions. Confirm their references against the unit and deed before paying for any correction, claimed regularisation or approval." },
        ], sources: ["gba", "permits"], guide: "bengaluru-governance",
      },
    ],
  },
  {
    id: "occupation", title: "Apartments & tenancies", topics: [
      {
        id: "apartment-law", title: "Karnataka Apartment Ownership Act, 1972",
        sections: [
          { label: "Apartment and common areas", text: "For property submitted to the Act, the registered declaration and related documents describe each apartment and its share of common interests. Review bylaws and amendments for voting, common costs and management responsibilities." },
          { label: "What to inspect before paying", text: "Ask for the maintenance budget, reserve fund, recent minutes, major repair plans and arrears. Verify claimed parking or exclusive-use rights in the underlying approvals and documents." },
        ], sources: ["apartment", "rera"], guide: "karnataka-laws",
      },
      {
        id: "ownership-flats", title: "Karnataka Ownership Flats Act, 1972",
        sections: [
          { label: "What it covers", text: "The Act deals with the construction, sale, management and transfer of ownership flats. Check promoter disclosures, agreements, outgoings and conveyance obligations under the state framework together with RERA where applicable." },
          { label: "Where it affects your budget", text: "Before paying a handover demand, verify which outgoings each party must bear, what amounts are held for shared expenses and how ownership and common areas will be conveyed." },
        ], sources: ["flats", "apartment", "rera"], guide: "karnataka-laws",
      },
      {
        id: "rent-law", title: "Karnataka Rent Act, 1999",
        sections: [
          { label: "Check section 2 first", text: "Application depends on the area, premises and statutory exclusions. If the Act covers the premises, its rules can affect rent and eviction. Otherwise, review the lease with the general property and contract framework and other applicable local law." },
          { label: "Put money terms in writing", text: "Specify rent escalation, deposit deductions and refund timing, notice, repairs, utilities and inventory. For a lease, check stamp and registration requirements against the actual term and rent structure." },
        ], sources: ["rent", "transfer", "registration", "stamp"], guide: "renting",
      },
    ],
  },
  {
    id: "finance-rules", title: "Tax, lending & non-resident rules", topics: [
      {
        id: "income-tax-act", title: "Income-tax Acts and Finance Acts",
        sections: [
          { label: "Match the law to the period", text: "For the tax year beginning 1 April 2026, use the Income-tax Act, 2025 and amendments applicable to that year. Older returns and transactions can refer to sections of the 1961 Act. Check the relevant Finance Act, rules and forms rather than applying numbers from an older article." },
          { label: "Four questions to separate", text: "Ask how rental income is computed, whether the buyer must withhold tax, how the seller calculates gains and what relief is available on reinvestment. A withholding amount is collected toward the seller’s tax and can differ from the final liability." },
          { label: "Where to read", text: "The 2025 Act covers house property in sections 20–22, capital gains and eligible reinvestment in sections 67 onward, long-term rates and transition relief in section 197, and resident property withholding in section 393." },
        ], sources: ["income", "houseIncome", "withholding", "capitalGains"], guide: "property-tax",
      },
      {
        id: "gst-law", title: "GST and construction-service notifications",
        sections: [
          { label: "When timing changes the treatment", text: "The official construction schedule distinguishes cases where all consideration is received after the completion certificate, where required, or first occupation, whichever is earlier. Where the construction service is taxable, the apartment and project categories, scheme and applicable notification matter." },
          { label: "Verification before booking", text: "Ask the developer for the notification basis, price split and supporting completion or occupation evidence. Compare tax-inclusive outlays and timing rather than assuming all ready or nearly ready inventory receives identical treatment." },
        ], sources: ["gst", "permits"], guide: "gst-on-property",
      },
      {
        id: "rbi-lending", title: "RBI housing lending and prepayment directions",
        sections: [
          { label: "The loan contract and lender disclosure", text: "Compare the rate type, reset benchmark, spread, fees, tenor, repayment schedule and disbursement conditions. For loans covered by the prepayment directions, applicability depends on the lender category, purpose, rate type and sanction or renewal date." },
          { label: "Floating non-business loans to individuals", text: "For covered loans sanctioned or renewed from 1 January 2026, RBI prohibits prepayment charges on floating-rate loans granted to individuals for non-business purposes. Check your lender’s consolidated directions and the actual rate at the time of prepayment for dual-rate loans." },
        ], sources: ["loans", "prepay", "prepayCurrent"], guide: "financing",
      },
      {
        id: "fema-law", title: "FEMA and the Non-Debt Instruments Rules",
        sections: [
          { label: "Residence status and type of property", text: "Rules differ for resident and non-resident persons, and for purchase, gift, inheritance and transfer. The ordinary NRI and OCI purchase route excludes agricultural land, plantation property and farmhouses." },
          { label: "Check funds as well as title", text: "Ask an authorised dealer bank to verify the payment route and remittance documents. Check the seller’s income-tax residency separately for withholding. A citizenship, OCI or overseas address label alone does not settle every tax or FEMA question." },
        ], sources: ["fema", "income", "withholding"], guide: "nri-oci",
      },
      {
        id: "reit-rules", title: "SEBI framework for real estate investment trusts",
        sections: [
          { label: "What you own", text: "A REIT pools investor funds. Unit holders have an interest through the trust and its structure. They do not hold a deed to an individual office or flat. Check the issuer’s filings for assets, leverage, tenants, distributions and risks." },
          { label: "Compare the costs", text: "A unit purchase avoids financing and maintaining a whole building, but it has price volatility and portfolio-level costs. Compare total return after taxes and charges with the realistic cash flow of direct ownership." },
        ], sources: ["reit", "income"], guide: "reits",
      },
    ],
  },
];
