export const signupFormSections = [
  {
    title: "Personal Details",
    fields: [
      { name: "name", label: "Full Name", type: "text", required: true },
      { name: "pan", label: "PAN Number", type: "text", required: true },
      { name: "aadhaar_number", label: "Aadhaar (Last 4 digits)", type: "text", required: true, maxLength: 4 },
      { name: "father_name", label: "Father's Name", type: "text", required: true },
      { name: "gender", label: "Gender", type: "select", options: ["Male", "Female", "Other"], required: true },
      { name: "date_of_birth", label: "Date of Birth", type: "date", required: true },
      { name: "marital_status", label: "Marital Status", type: "select", options: ["Single", "Married", "Other"], required: true },
      { name: "residential_status", label: "Residential Status", type: "static", value: "Indian Resident Individual" },
      { name: "occupation_type", label: "Occupation", type: "select", options: ["Salaried", "Self-Employed", "Other"], required: true },
    ],
  },
  {
    title: "Contact & Citizenship",
    fields: [
      { name: "citizenship_countries", label: "Country of Citizenship", type: "text", required: true },
      { name: "nationality_country", label: "Country of Nationality", type: "text", required: true },
      { name: "country_of_birth", label: "Country of Birth", type: "text", required: true },
      { name: "place_of_birth", label: "Place of Birth", type: "text", required: true },
      { name: "income_slab", label: "Income Slab", type: "select", options: ["<2L", "2-5L", "5-10L", "10L+"], required: true },
      { name: "pep_details", label: "Political Exposure", type: "select", options: ["Yes", "No"], required: true },
      { name: "tax_residency_other_than_india", label: "Non-Indian Tax Residency", type: "select", options: ["Yes", "No"], required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "mobile", label: "Mobile Number", type: "text", required: true },
    ],
  },
  {
    title: "Documents & Declarations",
    fields: [
      // { name: "signature", label: "Signature", type: "signature", required: true },
      { name: "identity_proof", label: "Proof of Identity", type: "file", required: true },
      { name: "address", label: "Proof of Address", type: "file", required: true },
      // { name: "geolocation", label: "Geo Location", type: "geolocation", required: true },
      // { name: "electronic_signature", label: "Electronic Signature", type: "signature", required: true },
    ],
  },
];
