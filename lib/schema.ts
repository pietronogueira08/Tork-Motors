export const motorcycleDealerSchema = {
  "@context": "https://schema.org",
  "@type": "MotorcycleDealer",
  name: "Tork Motors",
  description:
    "Concessionária de motocicletas de alta performance. BMW, Honda, Kawasaki, Yamaha e Ducati. Agendamento de test ride e cotações.",
  url: "https://torkmotors.com.br",
  telephone: "+552299753-6124",
  priceRange: "$$$$",
  image: "https://torkmotors.com.br/og-image.jpg",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. das Nações Unidas, 12901",
    addressLocality: "Campos dos Goytacazes",
    addressRegion: "RJ",
    postalCode: "28010-000",
    addressCountry: "BR",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "13:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "312",
  },
  sameAs: [
    "https://www.instagram.com/torkmotors",
    "https://wa.me/552299753-6124",
  ],
};
