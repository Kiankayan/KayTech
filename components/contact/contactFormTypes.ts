export type ContactFormLabels = {
  name: string;
  namePlaceholder: string;
  email: string;
  emailPlaceholder: string;
  company: string;
  companyPlaceholder: string;
  service: string;
  servicePlaceholder: string;
  webDevelopment: string;
  systemDevelopment: string;
  itConsulting: string;
  other: string;
  message: string;
  messagePlaceholder: string;
  submit: string;
  sending: string;
  successTitle: string;
  successMessage: string;
  errorTitle: string;
  errorMessage: string;
  required: string;
};

export type ContactFormProps = {
  labels: ContactFormLabels;
};

export type ContactFormData = {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
};
