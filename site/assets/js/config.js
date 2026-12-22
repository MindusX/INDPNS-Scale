/* INDPNS SCALE — public configuration. NEVER put a secret key here: this file is downloaded by every visitor.
   E-mails are sent by Mindus Forge (Brevo key stays on the Forge server). */
window.SCALE_CONFIG = {
  formEndpoint: "https://forge.indpns.com/api/forms/scale/contact", // Mindus Forge: POST JSON -> e-mail
  forgeUrl: "https://forge.indpns.com",
  vipUrl: "https://forge.indpns.com/vip",
  legal: {                // shown on the legal pages; fill in before launch (empty = "to be completed")
    entity: "",           // legal name of the publisher
    status: "",           // legal form
    address: "",
    registration: "",     // company registration number
    taxId: "",
    director: "",         // person responsible for publication
    contactEmail: "",     // public contact / privacy e-mail
    jurisdiction: "",     // governing law and competent courts
    retention: "",        // e.g. "12 months after the last exchange"
    updated: ""           // date of last legal review
  }
};
