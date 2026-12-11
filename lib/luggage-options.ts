/** Luggage options shared by the quote page form and the booking form at the top of every luggage page. */

/** Luggage services, grouped as on the luggage pages. Keys match the ?c= value used by the "Get a Luggage Quote" buttons. */
export const LUGGAGE: Record<string, { n: string; d: string; list: string[] }> = {
  storage: { n: "Luggage storage", d: "Suitcases and bags", list: ["Suitcase storage", "Large and oversized luggage", "Cabin bag and hand luggage", "Backpack storage", "Duffel and holdall storage", "Sports bag storage", "Shopping bag storage", "Multiple bags or group"] },
  delivery: { n: "Collection and delivery", d: "Door to door, same day", list: ["Luggage collection", "Luggage delivery", "Door to door delivery", "Same day delivery", "Airport collection", "Storage to airport delivery", "Luggage packing and repacking"] },
  airport: { n: "Airport luggage", d: "All 5 London airports", list: ["Heathrow", "Gatwick", "Stansted", "Luton", "London City"] },
  short: { n: "Left luggage", d: "Hours, overnight, day trips", list: ["Hourly storage", "Overnight storage", "Sightseeing storage"] },
  long: { n: "Long term storage", d: "30 days or more", list: ["Monthly storage", "Student storage", "Expat and relocation storage"] },
  special: { n: "Special items", d: "Bikes, instruments, sports kit", list: ["Guitar", "Musical instrument", "Camera equipment", "Sports equipment", "Golf clubs", "Skis or snowboard", "Bicycle or folding bike", "Camping equipment", "Baby equipment", "Wheelchair or mobility equipment"] },
  business: { n: "Parcels and business", d: "Parcels, events, couriers", list: ["Parcel storage", "Box storage", "Business luggage", "Corporate storage account", "Courier collection and drop off", "Drop off point", "Event equipment storage", "Exhibition and trade show storage"] },
  hotel: { n: "Hotel and Airbnb", d: "Before check in, after check out", list: ["Hotel guest storage", "Airbnb guest storage", "Hotel to storage collection"] },
};
export const HOW = ["Collect and deliver", "Collect, store and return", "Long term (30 days or more)", "Business or account enquiry"];
export const BAGS = ["Cabin bag", "Suitcase", "Large suitcase", "Backpack", "Duffel or holdall", "Box or carton", "Parcel", "Golf bag", "Skis or snowboard", "Bicycle", "Instrument", "Pram or car seat", "Wheelchair or mobility aid"];
export const HEAVY = ["Up to 23 kg", "23 to 32 kg", "Over 32 kg"];
export const LUGGAGE_EXTRAS = ["Protective wrap and seal", "Priority two hour collection window", "Airport meet and greet", "Packing or repacking", "Extra cover for valuable items"];
