import { explanations } from "./explanations";

const sources = {
  rera: { label: "India Code · RERA Act", url: "https://www.indiacode.nic.in/indiacode/handle/123456789/2158?view_type=browse" },
  krera: { label: "Karnataka RERA", url: "https://rera.karnataka.gov.in/" },
  transfer: { label: "India Code · Transfer of Property Act", url: "https://www.indiacode.nic.in/bitstream/123456789/14037/1/transfer_of_property_act8_%281%29.pdf" },
  kaveri: { label: "Karnataka Stamps and Registration · Kaveri services", url: "https://igr.karnataka.gov.in/97/e-governance-initiatives/en" },
  khata: { label: "Greater Bengaluru Authority · e-Khata", url: "https://gba.karnataka.gov.in/ekhata-mela/" },
  bhoomi: { label: "Karnataka Land Records · Bhoomi", url: "https://kalaburagi.nic.in/en/service/land-records/" },
  permits: { label: "Bengaluru Building Permission System · FAQs", url: "https://bpas.bbmpgov.in/BPAMSClient4/CommonForms/FAQs.aspx" },
  apartment: { label: "India Code · Karnataka Apartment Ownership Act", url: "https://www.indiacode.nic.in/bitstream/123456789/7623/1/17_of_1973_%28e%29.pdf" },
  metro: { label: "BMRCL · Namma Metro network", url: "https://english.bmrc.co.in/metro-network/" },
  rail: { label: "K-RIDE · Bengaluru Suburban Rail Project", url: "https://kride.in/sub-urban-rail-project/" },
  rbi: { label: "Reserve Bank of India · Housing loans", url: "https://rbi.org.in/scripts/FS_FAQs.aspx?Id=77&fn=2754" },
  tax: { label: "Income Tax Department · Income-tax Act, 2025", url: "https://www.incometaxindia.gov.in/documents/20117/43006/Income-tax-Act-2025_2026_2026-08-25_10-41-45_a1d3cd_en.pdf/b6240d88-c54c-d2b6-04ee-5703d0bcde4f" },
  tds: { label: "Income Tax Department · Property purchase TDS", url: "https://www.incometaxindia.gov.in/documents/20117/42998/TDS-Purchase-of-Immovable-property_2026-07-29_05-34-44_30041d_en.pdf/21d2c550-98de-0977-ccdd-7cc4391ab5bf" },
  eaasthi: { label: "Bengaluru e-Aasthi · Citizen services", url: "https://bbmpeaasthi.karnataka.gov.in/index.html?pg=video_tutorials" },
  eaasthiDocs: { label: "Bengaluru e-Aasthi · Application documents", url: "https://bbmpeaasthi.karnataka.gov.in/frmRequiredDocuments.aspx" },
  kaveriFAQs: { label: "Karnataka Stamps and Registration · Service FAQs", url: "https://igr.karnataka.gov.in/69/faqs/en" },
  landRevenue: { label: "India Code · Karnataka Land Revenue Act", url: "https://upload.indiacode.nic.in/showfile?actid=AC_KA_71_596_00007_12_1551859218716&filename=12_of_1964_%28e%29.pdf&type=actfile" },
  gst: { label: "CBIC · GST rates and construction services", url: "https://cbic-gst.gov.in/hindi/gst-goods-services-rates.html" },
  easements: { label: "India Code · Indian Easements Act", url: "https://www.indiacode.nic.in/indiacode/handle/123456789/2349?view_type=browse" },
  fema: { label: "RBI · Acquisition and transfer of immovable property", url: "https://rbi.org.in/scripts/NotificationUser.aspx?Id=10196&Mode=0&fn=5" },
  reits: { label: "SEBI Investor · Understanding REITs", url: "https://investor.sebi.gov.in/understanding_reit_invit.html" },
  consumer: { label: "India Code · Consumer Protection Act", url: "https://www.indiacode.nic.in/indiacode/handle/123456789/15256?sam_handle=123456789%2F1362&view_type=browse" },
};

type Source = (typeof sources)[keyof typeof sources];
type Entry = { id: string; title: string; body: string; action: string; sources: Source[] };

const entries: Entry[] = [
  { id: "real-estate-basics", title: "Compare apartment sizes", body: "Under RERA, carpet area measures the usable floor area inside an apartment. It includes internal partition walls and excludes external walls, service shafts, exclusive balconies or verandahs, and exclusive open terraces.", action: "Ask for the disclosed carpet area and the total quoted price. Compare similar units using the same area definition and list parking and other charges separately.", sources: [sources.rera] },
  { id: "ownership-and-title", title: "Trace ownership and signing authority", body: "An agreement to sell sets the terms of a future sale. The Transfer of Property Act distinguishes it from the instrument that transfers ownership.", action: "Collect the chain of deeds. Ask a property lawyer to verify the seller’s identity, co-owners, inheritance documents and signing authority wherever relevant.", sources: [sources.transfer] },
  { id: "legal-framework", title: "Know which document does what", body: "The sale agreement records the bargain. A conveyance records the transfer. The RERA project record, where applicable, contains information about the development.", action: "Keep these documents together and compare the project phase, unit number, property schedule and seller names across the records.", sources: [sources.transfer, sources.rera] },
  { id: "rera", title: "What is RERA?", body: "RERA requires project registration in applicable cases and provides for separate registration of phases. Its disclosures include sanctioned plans, proposed facilities and the documents intended for buyers.", action: "Search Karnataka RERA using the registration number. Check the exact phase, promoter, disclosed completion timeline and documents before paying a booking amount.", sources: [sources.rera, sources.krera] },
  { id: "buying-and-due-diligence", title: "Build a due diligence file", body: "Karnataka’s registration department provides encumbrance certificate services through Kaveri. A property file may also include prior deeds, sanctioned plans and certificates from the competent authority.", action: "Compare survey or property identifiers across the records. Have a lawyer check the title, search period, unresolved charges and any issues outside the available records.", sources: [sources.kaveri, sources.kaveriFAQs, sources.transfer, sources.permits] },
  { id: "selling", title: "Prepare a property for sale", body: "A resale brings together the conveyance, registration and tax records. Property transfer can raise separate capital gains and withholding questions.", action: "Assemble deeds, cost invoices, lender release documents where relevant and draft payment milestones before agreeing to a closing date.", sources: [sources.transfer, sources.kaveri, sources.tax, sources.tds] },
  { id: "bengaluru-governance", title: "Find the relevant Bengaluru authority", body: "The Greater Bengaluru Authority provides e-Khata services. Bengaluru’s building permission system lists plan sanction, commencement and occupancy services. Karnataka RERA maintains the state project register.", action: "Start with the property location and the document you need. Confirm which authority covers that address before requesting a record.", sources: [sources.khata, sources.permits, sources.krera] },
  { id: "khata-and-records", title: "What is e-Khata?", body: "Use the GBA e-Khata service for the municipal record, Bhoomi for Karnataka land records such as RTC, and Kaveri for registration and encumbrance services.", action: "Record the PID, survey number or deed number that each system uses. Investigate mismatches in identifiers or ownership names before proceeding.", sources: [sources.khata, sources.eaasthi, sources.eaasthiDocs, sources.bhoomi, sources.kaveri] },
  { id: "approvals", title: "Read a sanctioned plan and occupancy record", body: "Bengaluru’s building permission portal treats plan sanction, commencement certificates and occupancy certificates as distinct services.", action: "Match the building or phase to the approval, then compare the approved plans with what you can see at the site. Ask the issuing authority about any unresolved differences.", sources: [sources.permits, sources.rera] },
  { id: "layouts-and-sites", title: "Check a layout or plot", body: "Registered development disclosures under RERA include sanctioned layout plans where relevant. Karnataka land and registration records provide separate information about the underlying parcel and documents.", action: "Check the individual plot against the approved layout and parcel identifiers. Verify the issuing planning authority and request any land-use approvals relevant to the property.", sources: [sources.rera, sources.landRevenue, sources.bhoomi, sources.kaveri] },
  { id: "stamp-duty", title: "Check guidance value and registration costs", body: "Karnataka’s Stamps and Registration department provides Kaveri online services for property registration.", action: "Check the latest value and fees against the specific locality, property class and document type. Save the assumptions with your written cost estimate.", sources: [sources.kaveri] },
  { id: "karnataka-laws", title: "Read the apartment ownership documents", body: "The Karnataka Apartment Ownership Act deals with individual apartment ownership and interests in common areas for property brought under the Act.", action: "Ask for the declaration and the applicable association documents. Review who can use common areas and who pays for their upkeep.", sources: [sources.apartment] },
  { id: "micro-markets", title: "Compare neighbourhoods on a like-for-like basis", body: "Start with a shortlist you can visit, such as Whitefield, Indiranagar or JP Nagar. For each, compare recent evidence using the same property type, area definition and building condition.", action: "Record the observation date and whether a price is an asking price or a completed transaction. Compare your actual commute using the operating metro network.", sources: [sources.kaveri, sources.metro] },
  { id: "infrastructure", title: "Separate operating transport from project plans", body: "BMRCL publishes the Namma Metro network. K-RIDE publishes information and documents for the Bengaluru Suburban Rail Project.", action: "Check the existing route before valuing a daily commute. Record proposed projects separately, with their source and status date.", sources: [sources.metro, sources.rail] },
  { id: "bengaluru-pitfalls", title: "Inspect water, utilities and maintenance", body: "RERA project disclosures include details of proposed facilities and development works, including water supply and fire safety provisions where applicable.", action: "At the site, ask how water and sewage are handled, who maintains common equipment, and which charges are recurring. Request recent bills or records for material costs.", sources: [sources.rera, sources.permits] },
  { id: "case-studies", title: "Walk through a Bengaluru resale", body: "For a resale apartment, a practical cross-check is to line up the prior deed, encumbrance search, municipal record and any building approvals that apply.", action: "Create a one-page table with the flat number, building phase, owner name and property identifier. Record which document supports each value and flag conflicting entries for review.", sources: [sources.kaveri, sources.khata, sources.permits] },
  { id: "financing", title: "Compare home loan offers", body: "Housing loans can serve different purposes, including purchase, construction or improvements. Review what the lender finances and the terms of disbursement.", action: "Ask for a written offer showing the rate type, reset terms, fees, disbursement stages and the cash you need before completion.", sources: [sources.rbi] },
  { id: "property-tax", title: "Understand withholding and capital gains", body: "Property purchase withholding and the seller’s capital gains are separate tax questions. The applicable treatment depends on the transaction facts and the law in force for the relevant period.", action: "Record the transaction date, seller residency, consideration, stamp-duty value and acquisition records before checking the official guidance or consulting a tax professional.", sources: [sources.tax, sources.tds] },
  { id: "investing", title: "Compare recurring income and costs", body: "Gross rental yield compares annual rent with the price. To compare properties fairly, also track vacancy, maintenance, municipal charges and the cash cost of acquiring each property.", action: "Use consistent assumptions and write down which costs each estimate includes. Test lower rent and longer vacancy before relying on an expected return.", sources: [sources.tax] },
  { id: "renting", title: "Prepare a rental agreement and income record", body: "The Transfer of Property Act sets out general lease concepts. The Income Tax Department publishes the rules for income from house property.", action: "Write down the rent, deposit, notice arrangements, repairs and handover condition. Keep rent receipts and expense records, and check the requirements that apply to the specific lease.", sources: [sources.transfer, sources.tax] },
  {
    id: "gst-on-property",
    title: "When does GST enter a property purchase?",
    body: "CBIC’s construction-services schedule distinguishes construction intended for sale from cases where the entire consideration is received after the completion certificate, where required, or first occupation, whichever is earlier.",
    action: "Ask for the completion or occupation evidence, the payment schedule and the supplier’s tax breakdown. Use the applicable project and apartment category when checking the official schedule.",
    sources: [sources.gst, sources.permits],
  },
  {
    id: "easements",
    title: "Easements and rights of way",
    body: "An easement can give the owner or occupier of one property a right over another property for the benefit of the first. Access across a neighbouring parcel is a common example.",
    action: "For a site that relies on shared access, identify the route and which document or legal basis establishes the right. Ask who can use it and for what purpose.",
    sources: [sources.easements],
  },
  {
    id: "buyer-disputes",
    title: "Where can a buyer raise a dispute?",
    body: "RERA provides a complaint route for contraventions of its Act, rules or regulations. The Consumer Protection Act establishes a separate consumer dispute framework. The available route and remedy depend on the facts and claim.",
    action: "Put the agreement, advertisements, payments, dated correspondence and requested remedy in one file. Check the current filing requirements for the forum you are considering.",
    sources: [sources.rera, sources.krera, sources.consumer],
  },
  {
    id: "nri-oci",
    title: "Buying or selling as an NRI or OCI",
    body: "The RBI direction describes what non-resident Indians and Overseas Citizens of India can purchase under the FEMA framework. Its general purchase permission excludes agricultural land, plantation property and farmhouses. Gift, inheritance, sale and repatriation have separate conditions.",
    action: "Check your status, the legal property classification and the permitted payment route with an authorised dealer bank before committing or moving funds.",
    sources: [sources.fema, sources.kaveriFAQs],
  },
  {
    id: "reits",
    title: "How a REIT differs from buying a property",
    body: "A real estate investment trust pools money from investors and holds property through a trust structure. Investors own units, which are traded on stock exchanges, while the portfolio is managed on their behalf.",
    action: "Review the underlying properties, occupancy, borrowing, fees and distribution history. Compare those disclosures with the costs and responsibilities of owning a single property.",
    sources: [sources.reits],
  },
];

const stages = [
  {
    id: "foundations", title: "Property basics",
    description: "Start by identifying what you are buying, which rights come with it and how much usable space you get.",
    topics: ["real-estate-basics", "ownership-and-title", "legal-framework", "easements"],
  },
  {
    id: "regulation", title: "Developers & RERA",
    description: "Read project disclosures and understand how buyers are protected before and after booking.",
    topics: ["rera", "approvals", "buyer-disputes"],
  },
  {
    id: "bengaluru", title: "Bengaluru records",
    description: "Learn which records belong to the city, the land department and the registration office.",
    topics: ["bengaluru-governance", "khata-and-records", "layouts-and-sites"],
  },
  {
    id: "transactions", title: "Buying & registration",
    description: "Put title checks, financing, taxes and closing paperwork in the right order.",
    topics: ["buying-and-due-diligence", "stamp-duty", "financing", "gst-on-property", "nri-oci"],
  },
  {
    id: "ownership", title: "Owning & renting",
    description: "Understand shared areas, running costs and what to put in a rental agreement.",
    topics: ["karnataka-laws", "bengaluru-pitfalls", "renting"],
  },
  {
    id: "money", title: "Investing & selling",
    description: "Compare evidence on prices and infrastructure, then plan a sale and its tax questions.",
    topics: ["micro-markets", "infrastructure", "investing", "reits", "selling", "property-tax"],
  },
  {
    id: "practice", title: "Worked example",
    description: "Bring the entire process together with a Bengaluru apartment resale.",
    topics: ["case-studies"],
  },
];

const entriesById = new Map(entries.map((entry) => [entry.id, entry]));

export const timeline = stages.map(({ topics, ...stage }) => ({
  ...stage,
  entries: topics.map((id) => {
    const entry = entriesById.get(id);
    if (!entry) throw new Error(`Missing property guide topic: ${id}`);
    return { ...entry, explanation: explanations[id] };
  }),
}));

export const sourceLibrary = [
  {
    id: "law", title: "Acts & regulation",
    publications: [
      { ...sources.rera, note: "Definitions, project registration and disclosures, buyer rights and complaints." },
      { ...sources.krera, note: "Search registered Karnataka projects and look up state-level services." },
      { ...sources.transfer, note: "Sales, mortgages, leases and gifts of immovable property." },
      { ...sources.apartment, note: "Apartment ownership and interests in common areas in Karnataka." },
      { ...sources.landRevenue, note: "Land records, land use and diversion of agricultural land." },
      { ...sources.easements, note: "Rights of way and other rights over neighbouring property." },
      { ...sources.consumer, note: "Consumer rights and the dispute redressal framework." },
    ],
  },
  {
    id: "records", title: "Karnataka records & services",
    publications: [
      { ...sources.khata, note: "Greater Bengaluru Authority’s e-Khata initiative." },
      { ...sources.eaasthi, note: "Citizen portal and e-Khata service tutorials." },
      { ...sources.eaasthiDocs, note: "Published document list for e-Aasthi applications." },
      { ...sources.bhoomi, note: "Government overview of RTC and mutation services." },
      { ...sources.kaveri, note: "Encumbrance certificates, value lookups, duty and registration services." },
      { ...sources.kaveriFAQs, note: "Find the service for the period of your EC or certified copy search." },
      { ...sources.permits, note: "Bengaluru building-plan, commencement and occupancy services." },
    ],
  },
  {
    id: "finance", title: "Finance & tax",
    publications: [
      { ...sources.rbi, note: "What to ask about home loans and financing terms." },
      { ...sources.tax, note: "Statutory provisions for capital gains and income from house property." },
      { ...sources.tds, note: "Income Tax Department guidance on withholding for property purchases." },
      { ...sources.gst, note: "Official GST schedule for services, including construction." },
      { ...sources.fema, note: "Foreign-exchange rules and directions for property transactions by non-residents." },
      { ...sources.reits, note: "How listed property trusts work and what investors own." },
    ],
  },
  {
    id: "transport", title: "Bengaluru transport",
    publications: [
      { ...sources.metro, note: "Check the Namma Metro network for your route." },
      { ...sources.rail, note: "Official corridors, updates and documents for the suburban rail project." },
    ],
  },
];
