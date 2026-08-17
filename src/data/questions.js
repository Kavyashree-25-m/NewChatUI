export const questions = [
  {
    id: "q1",
    section: "Applicability",
    question: "Does your organization process digital personal data of individuals?",
    description:
      "This includes personal data collected online or data collected offline and later digitized.",
    type: "single-select",
    required: true,
    options: [
      { label: "Yes", value: "yes" },
      { label: "No", value: "no" },
    ],
    terminationRule: {
      value: "no",
      reason:
        "Based on this response, the current DPDP assessment flow may not be applicable to your organization.",
    },
  },
  {
    id: "q2",
    section: "Data Collection",
    question: "Which categories of personal data does your organization collect?",
    type: "multi-select",
    required: true,
    options: [
      { label: "Contact information", value: "contact" },
      { label: "Employee information", value: "employee" },
      { label: "Financial information", value: "financial" },
      { label: "Location information", value: "location" },
      { label: "Government identifiers", value: "government-id" },
      { label: "Other", value: "other" },
    ],
  },
  {
    id: "q3",
    section: "Consent",
    question: "Does your organization obtain valid consent before processing personal data where required?",
    type: "single-select",
    required: true,
    options: [
      { label: "Yes", value: "yes" },
      { label: "Partially", value: "partial" },
      { label: "No", value: "no" },
    ],
  },
  {
    id: "q4",
    section: "Governance",
    question: "Describe how your organization manages requests related to personal data.",
    type: "textarea",
    required: true,
  },
  {
    id: "q5",
    section: "Retention",
    question: "Does your organization maintain a documented data retention and deletion policy?",
    type: "single-select",
    required: true,
    options: [
      { label: "Yes", value: "yes" },
      { label: "In progress", value: "in-progress" },
      { label: "No", value: "no" },
    ],
  },
  {
    id: "q6",
    section: "Evidence",
    question: "Upload a supporting privacy policy or data protection document, if available.",
    type: "file",
    required: false,
  },
];
