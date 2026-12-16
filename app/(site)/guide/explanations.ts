type Section = { heading: string; text: string };
type Explanation = { sections: Section[]; example?: string };

export const explanations: Record<string, Explanation> = {
  "real-estate-basics": {
    sections: [
      { heading: "Plot, flat or independent house?", text: "A plot purchase starts with the land parcel, boundaries and permitted use. A flat purchase adds a unit within a building and shared facilities. An independent house combines questions about the land and the building on it." },
      { heading: "Carpet, built-up and saleable area", text: "Carpet area is the defined RERA measure. A brochure may also quote built-up area or a saleable figure that incorporates a share of common space. Ask for each number separately and request the calculation before comparing listings." },
    ],
    example: "If two apartments are ₹90 lakh, one with 900 sq ft and one with 750 sq ft of carpet area, the comparable base figures are ₹10,000 and ₹12,000 per carpet sq ft. Add the same categories of extra costs to both before deciding.",
  },
  "ownership-and-title": {
    sections: [
      { heading: "What title means", text: "Title is the legal basis on which someone claims an interest. A chain of title traces how earlier owners obtained that interest and how it reached the seller. A chain might include a sale deed, gift deed or inheritance records." },
      { heading: "Sale, lease, gift and mortgage", text: "The Transfer of Property Act distinguishes transfer of ownership for a price, a right to enjoy the property under a lease, a voluntary transfer without consideration by gift, and an interest transferred to secure a debt by mortgage. Read the instrument to see which right is actually being offered." },
    ],
    example: "If two siblings appear in the ownership records and one is signing, ask which interest that person can sell and what establishes authority to sign for the other.",
  },
  "legal-framework": {
    sections: [
      { heading: "A document for each job", text: "The agreement records price, payment and possession terms. The conveyance records the transfer. A registered project record helps you check the development. The approved plan and occupancy records answer different building questions." },
      { heading: "Identifiers tie the records together", text: "The property schedule describes what is being dealt with. Read it with the survey number or property identifier, building and unit number, measurements and boundaries. Legacy and current references may require a documented link." },
    ],
  },
  "rera": {
    sections: [
      { heading: "What the Act does", text: "RERA refers to the Real Estate (Regulation and Development) Act, 2016, and is also used as shorthand for the regulator it establishes. Section 3 generally requires promoters to register applicable projects before advertising, booking or selling. It also sets out exemptions and treats phases as separate projects for registration." },
      { heading: "What you can learn from a registration", text: "Section 4 covers documents and declarations such as the sanctioned plan, approvals, carpet areas, title, encumbrances and proposed completion period. Section 11 requires promoters to keep specified information, including progress and approvals, updated on the project page." },
      { heading: "Money and changes to plans", text: "Section 4 requires 70% of amounts realised from allottees for the project to be deposited in a separate scheduled-bank account for construction and land costs. Withdrawals track certified completion. Section 13 generally caps advances or application fees at 10% of the cost before a written and registered agreement for sale. Section 14 governs changes to disclosed plans and specifications." },
      { heading: "Delay, defects and complaints", text: "Under section 18, specified failures to complete or hand over can trigger refund and interest if an allottee withdraws, or monthly delay interest if the allottee stays. Section 14 gives a five-year period from handover to notify covered defects, with 30 days for rectification. Section 31 provides a complaint route to the authority or adjudicating officer, as applicable." },
    ],
    example: "A brochure shows one registration number for a development with three phases. Look up the number and match the tower and phase to the filed plan and completion date, then compare those details with the agreement.",
  },
  "buying-and-due-diligence": {
    sections: [
      { heading: "What is an encumbrance certificate?", text: "An EC is a registration search result for the property references and dates used in the request. Read the transactions shown for that period and obtain copies of any documents that need investigation. Karnataka offers separate workflows for older records, later records and GIS-based EC searches." },
      { heading: "Search beyond the EC", text: "Review the underlying deeds, seller authority, loan releases and building records. A search result is limited by the records and inputs searched. Have a lawyer assess unrecorded claims, litigation and any issues the documents leave open." },
      { heading: "A useful sequence", text: "Identify the exact property, collect its documents, check title and permissions, settle payment conditions, review the conveyance, register and document handover. Keep evidence for each step." },
    ],
  },
  "bengaluru-governance": {
    sections: [
      { heading: "Start with jurisdiction", text: "Use the municipal revenue service for khata, the competent planning or building authority for permissions, and the state registration department for registered deeds and the EC. Use Karnataka RERA for the applicable development’s registration and disclosures." },
      { heading: "Why multiple records exist", text: "A tax account, land record and building plan serve different purposes. A plot on Bengaluru’s outskirts may have a different local authority or record workflow from a flat within the city." },
    ],
  },
  "khata-and-records": {
    sections: [
      { heading: "What is e-Khata?", text: "Khata is a municipal property account used for assessment and property-tax administration. E-Khata is its digital record. A sale deed records a transfer and belongs in your title file. Compare the recorded holder and property details across both documents." },
      { heading: "Find or update the digital record", text: "Start with the official e-Aasthi service for the property’s location. Check for an existing or draft record and choose the appropriate service, such as a new record, a correction or transfer. The portal publishes application status tools and document guidance. Its published application list includes identity, property photos, a title document, existing khata material and the current tax receipt where applicable. Follow the instructions for your specific application." },
      { heading: "A Khata, B Khata and supporting evidence", text: "If a seller describes a record as A or B Khata, ask to see the actual entry and confirm its classification and basis with the municipal authority. Assess title, layout and occupancy separately. Ask the authority about the current process and eligibility before relying on a possible conversion." },
      { heading: "RTC and mutation", text: "RTC is Karnataka’s Record of Rights, Tenancy and Crops. Bhoomi provides access to digitised land records. Mutation is the process through which changes are recorded in the land record. Compare the survey number, recorded name and mutation reference with the registered deed." },
    ],
    example: "A flat’s tax account still lists the previous owner. Gather the registered sale deed and the existing account details, then check the applicable khata transfer or correction service and track the application reference.",
  },
  "approvals": {
    sections: [
      { heading: "Read approvals in order", text: "A sanctioned plan shows the development permitted by the issuing authority. A commencement certificate concerns authorisation to start the applicable work. Completion and occupancy certificates address different questions about the completed development and its use." },
      { heading: "Match the scope", text: "Find the date, document number, issuing authority and plot or survey references. Read the covered blocks, floors and conditions. A certificate for one building in a project should be matched to the specific building you are reviewing." },
    ],
  },
  "layouts-and-sites": {
    sections: [
      { heading: "Land use, layout and site are different checks", text: "The Karnataka Land Revenue Act addresses use of agricultural land for other purposes. Separately, map the advertised plot to the applicable approved layout and verify the actual boundaries and access." },
      { heading: "Before relying on a plot number", text: "Ask for the underlying survey number, the approved layout sheet and a schedule describing the plot. Confirm access, reservations, easements and any conditions that affect development." },
    ],
  },
  "stamp-duty": {
    sections: [
      { heading: "Separate the amounts", text: "Guidance value is the reference value you look up for the property. The agreement price is the figure the parties agree to. Stamp duty and registration fees are distinct charges calculated for the applicable instrument and facts." },
      { heading: "Use the official workflow", text: "Kaveri’s published services include value and fee calculation, data entry for registration and appointment booking. Look up the category and locality for the specific property and confirm your inputs before budgeting." },
    ],
  },
  "financing": {
    sections: [
      { heading: "Rate, term and repayment", text: "The quoted rate is only one part of an offer. Compare fixed or floating terms, reset frequency, payment schedule, total cost and what happens if you repay early or interest rates rise." },
      { heading: "Sanction versus disbursement", text: "A sanction describes the amount and terms the lender may make available. Disbursement is the release of funds after required conditions are met. Ask what cash you must bring to each milestone." },
    ],
  },
  "property-tax": {
    sections: [
      { heading: "Identify the tax before looking up a rate", text: "A sale can involve the seller’s capital gains and a buyer’s withholding obligation. Municipal property tax, stamp duty and GST on applicable construction arrangements each answer a separate question." },
      { heading: "Gather the facts for the right rule", text: "For withholding, start with seller residency and the consideration and stamp-duty value. For gains, record acquisition and sale dates, costs and any improvements. Check the official guidance for the applicable period and transaction type." },
    ],
  },
  "karnataka-laws": {
    sections: [
      { heading: "Read the declaration and association rules", text: "For property brought under the Karnataka Apartment Ownership Act, review the declaration for the apartment and its interests in common areas. Check the association documents for voting, contributions, repairs and use restrictions." },
    ],
  },
  "renting": {
    sections: [
      { heading: "Turn a verbal deal into a checklist", text: "Record who pays utilities and maintenance, inventory at handover, when rent is due, how deposits are returned and how notice works. Check registration and stamp requirements for the arrangement before finalising it." },
    ],
  },
  "investing": {
    sections: [
      { heading: "Build a simple cash-flow comparison", text: "Track gross rent, vacancy, operating expenses and acquisition costs as separate lines. Compare properties over the same period and run a second estimate with higher costs or lower occupancy." },
    ],
    example: "On a ₹1 crore property, ₹40,000 monthly rent gives 4.8% gross annual yield at full occupancy. One vacant month brings collected rent to ₹4.4 lakh before expenses. This is an arithmetic example using hypothetical figures.",
  },
  "micro-markets": {
    sections: [
      { heading: "Compare addresses before neighbourhood averages", text: "List the exact address, time of visit, building age, carpet area, asking or recorded price and walking distance to transport. Two addresses with the same neighbourhood name can have very different access and upkeep." },
    ],
  },
  "infrastructure": {
    sections: [
      { heading: "Read a project update as dated evidence", text: "Record the source, publication date and exact corridor or station. Distinguish route proposals, construction and operational service. Compare your present-day journey before assigning value to a future one." },
    ],
  },
  "bengaluru-pitfalls": {
    sections: [
      { heading: "Observe the building in use", text: "Ask residents about water supply, lifts, backup power and recurring repair issues. Check the actual bills and maintenance budgets alongside the list of amenities." },
    ],
  },
  "selling": {
    sections: [
      { heading: "Plan closing and handover separately", text: "Agree how any outstanding loan is released, when payments clear, what is signed at registration and when keys and records are delivered. Retain an inventory, payment evidence and copies of the signed documents." },
    ],
  },
  "case-studies": {
    sections: [
      { heading: "Step 1 · Create a property reference sheet", text: "Use the deed to note owners, unit number, plot or survey details and registration number. Use these references across the EC, municipal account and approvals." },
      { heading: "Step 2 · Track gaps", text: "Write down each missing or conflicting item, who can resolve it and what evidence would close it. For example, match a renamed tower using the sanctioned plan rather than relying on the sales name." },
      { heading: "Step 3 · Make a closing file", text: "Keep reviewed deeds, search results, approvals, finance and tax records, and a handover statement in one place. Date each lookup so you know what to refresh before signing." },
    ],
  },
};
