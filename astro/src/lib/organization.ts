// The MobiFlight organization as schema.org data, shared by structured data on several pages
export const organization = {
  "@type": "Organization",
  "@id": "https://mobiflight.com/#organization",
  name: "MobiFlight",
  url: "https://mobiflight.com/",
  logo: "https://mobiflight.com/apple-touch-icon.png",
  sameAs: [
    "https://github.com/MobiFlight",
    "https://www.youtube.com/@MobiFlight",
    "https://discord.com/invite/MP37wt8sCm",
  ],
}

// Reference to the organization above, for use inside other structured data
export const organizationRef = { "@id": organization["@id"] }
