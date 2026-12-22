import config from "../../config/env.js";

const { address } = config.contact;

export const legalInfo = {
  brand: config.company.name,
  entityName: config.legal.entityName || config.company.name,
  officer: config.legal.grievanceOfficer,
  email: config.legal.email || config.contact.email.info,
  phone: config.contact.phone.primary,
  city: config.company.location,
  address: [
    address.line1,
    address.line2,
    `${address.city}, ${address.state} ${address.postalCode}`,
  ],
  gstin: config.legal.gstin,
  udyam: config.legal.udyam,
};

/** "Acme Services (“Acme”)" when the registered name differs from the brand. */
export function whoWeAre() {
  const { entityName, brand } = legalInfo;
  return entityName === brand ? brand : `${entityName} (“${brand}”)`;
}
