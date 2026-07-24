export const siteConfig = {
  name: "მზა",
  nameEn: "MZA",
  title: "მზა · MZA — ქართული კაფე და რესტორანი",
  description:
    "მზა — თანამედროვე ქართული კაფე-რესტორანი თბილისში. სეზონური სამზარეულო, სპეციალიზებული ყავა და ავტორისეული ტკბილეული.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://mza.ge",
  locale: "ka_GE",
  phone: "+995551588522",
  phoneDisplay: "+995 551 58 85 22",
  email: "beqapapidze92@gmail.com",
  facebook: "https://www.facebook.com/profile.php?id=61592118841230",
  address: {
    street: "ფარნავაზ მეფის გამზირი N22",
    streetEn: "Parnavaz Mepe Avenue 22",
    city: "თბილისი",
    cityEn: "Tbilisi",
    country: "საქართველო",
    countryEn: "Georgia",
    countryCode: "GE",
  },
  keywords: [
    "მზა",
    "MZA",
    "ქართული რესტორანი",
    "ქართული კაფე",
    "თბილისი რესტორანი",
    "თბილისი კაფე",
    "სეზონური სამზარეულო",
    "ქართული სამზარეულო",
    "ხინკალი",
    "ხაჭაპური",
    "სპეციალიზებული ყავა",
    "Georgian restaurant Tbilisi",
    "Georgian cafe",
    "Tbilisi restaurant",
    "specialty coffee Tbilisi",
    "Parnavaz Mepe Avenue",
  ],
} as const;

export function absoluteUrl(path = "/") {
  const base = siteConfig.url.replace(/\/$/, "");
  if (path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
