export const CONTACT_EMAIL = "dhrutika@vihanitransoceanic.com";
export const SALES_EMAIL = "sales@vihanitransoceanic.com";
// Temporary enquiry recipient override — restore to CONTACT_EMAIL when ready.
export const ENQUIRY_RECIPIENT_EMAIL = "harshgohil109@gmail.com";
export const CONTACT_NAME = "Dhrutika";
export const CONTACT_PHONE = "07945958624";
export const CONTACT_PHONE_HREF = "tel:07945958624";
export const SITE_URL = "https://vihanitransoceanic.com";
export const ORGANIZATION_NAME = "Vihani Transoceanic Pvt. Ltd.";

// TODO: add postal code when confirmed.
export const SITE = {
  name: ORGANIZATION_NAME,
  url: SITE_URL,
  salesEmail: SALES_EMAIL,
  contactEmail: CONTACT_EMAIL,
  contactName: CONTACT_NAME,
  contactPhone: CONTACT_PHONE,
  contactPhoneHref: CONTACT_PHONE_HREF,
  address: {
    line1: "D-502, Yash Arian",
    line2: "Nr Swami Vivekanand Circle, Memnagar",
    city: "Ahmedabad",
    country: "India",
    countryCode: "IN",
  },
  formattedAddress:
    "D-502, Yash Arian, Nr Swami Vivekanand Circle, Memnagar, Ahmedabad, India",
} as const;
