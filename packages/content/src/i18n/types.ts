export type LocaleDirection = "ltr" | "rtl";

export type LocaleConfig = {
  code: string;
  label: string;
  nativeLabel: string;
  direction: LocaleDirection;
  dateLocale?: string;
  defaultCurrency?: string;
  numberLocale?: string;
};

export type SiteLanguageConfig = {
  defaultLocale: string;
  fallbackLocale: string;
  enabledLocales: string[];
};

export type LocalizedValue<T = string> =
  | T
  | Array<{
      language: string;
      value: T;
    }>;

export type CommonTranslations = {
  navigation: {
    home: string;
    about: string;
    services: string;
    menu: string;
    rooms: string;
    treatments: string;
    products: string;
    gallery: string;
    events: string;
    offers: string;
    pricing: string;
    team: string;
    contact: string;
    faq: string;
    book: string;
    reserve: string;
    appointment: string;
    shop: string;
    journal: string;
    locations: string;
  };
  actions: {
    bookNow: string;
    reserveNow: string;
    bookAppointment: string;
    requestConsultation: string;
    viewMenu: string;
    viewRooms: string;
    viewServices: string;
    viewTreatments: string;
    viewProducts: string;
    viewGallery: string;
    viewOffers: string;
    viewEvents: string;
    contactUs: string;
    callNow: string;
    sendMessage: string;
    learnMore: string;
    readMore: string;
    getDirections: string;
    subscribe: string;
    continue: string;
    back: string;
    close: string;
    open: string;
    next: string;
    previous: string;
  };
  labels: {
    openingHours: string;
    address: string;
    phone: string;
    email: string;
    socialLinks: string;
    location: string;
    directions: string;
    testimonials: string;
    reviews: string;
    gallery: string;
    faq: string;
    newsletter: string;
    primaryNavigation: string;
    mobileNavigation: string;
    footerNavigation: string;
    privacyPolicy: string;
    terms: string;
    language: string;
    selectedLanguage: string;
    required: string;
    optional: string;
  };
  status: {
    loading: string;
    error: string;
    success: string;
    unavailable: string;
    comingSoon: string;
  };
};

export type FormTranslations = {
  fields: {
    name: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    date: string;
    time: string;
    guests: string;
    adults: string;
    children: string;
    message: string;
    service: string;
    treatment: string;
    room: string;
    bookingType: string;
    appointmentType: string;
    preferredDate: string;
    preferredTime: string;
    eventType: string;
    product: string;
    quantity: string;
    budget: string;
    company: string;
    consent: string;
  };
  placeholders: {
    name: string;
    email: string;
    phone: string;
    message: string;
    date: string;
    time: string;
    guests: string;
    service: string;
    bookingType: string;
    appointmentType: string;
  };
  buttons: {
    submit: string;
    send: string;
    requestBooking: string;
    requestAppointment: string;
    requestConsultation: string;
    reserveTable: string;
    bookStay: string;
    bookTreatment: string;
    sendInquiry: string;
    joinNewsletter: string;
  };
  messages: {
    success: string;
    error: string;
    thankYou: string;
    weWillContactYou: string;
    requiredFieldsNote: string;
    privacyNote: string;
  };
};

export type ValidationTranslations = {
  required: string;
  invalidEmail: string;
  invalidPhone: string;
  invalidDate: string;
  invalidTime: string;
  invalidGuests: string;
  minLength: string;
  minValue: string;
  maxLength: string;
  selectOption: string;
  consentRequired: string;
  genericError: string;
  tryAgain: string;
  formUnavailable: string;
};

export type SeoTranslations = {
  defaultTitleSuffix: string;
  defaultDescriptionFallback: string;
  openGraphSiteNameFallback: string;
  imageAltFallback: string;
  localBusinessFallback: string;
  pageNotFoundTitle: string;
  pageNotFoundDescription: string;
};

export type LegalTranslations = {
  privacyPolicy: string;
  terms: string;
  cookieNotice: string;
  dataProcessingNotice: string;
  medicalReviewReminder: string;
  aestheticMedicalReviewReminder: string;
  alcoholAgePolicy: string;
  responsibleHospitalityNotice: string;
  ecommerceLimitationNotice: string;
  bookingLimitationNotice: string;
  noMedicalAdviceNotice: string;
  professionalReviewRequired: string;
};

export type TranslationPack = {
  common: CommonTranslations;
  forms: FormTranslations;
  validation: ValidationTranslations;
  seo: SeoTranslations;
  legal: LegalTranslations;
};

export type TranslationLayer = Record<string, unknown>;

export type BarIndustryTranslations = {
  navigation: Record<
    "drinks" | "food" | "events" | "privateHire" | "reservations" | "gallery" | "contact",
    string
  >;
  actions: Record<
    | "reserveTable"
    | "viewDrinks"
    | "viewEvents"
    | "requestPrivateBooking"
    | "viewGroupPackages"
    | "getDirections",
    string
  >;
  labels: Record<
    | "signatureDrinks"
    | "cocktailMenu"
    | "drinksMenu"
    | "foodMenu"
    | "alcoholFreeOptions"
    | "privateBookings"
    | "groupPackages"
    | "openingHours"
    | "agePolicy"
    | "responsibleHospitality"
    | "liveEvents"
    | "tableReservation"
    | "guestCount"
    | "bookingType",
    string
  >;
  forms: Record<
    | "reservationFormTitle"
    | "privateBookingFormTitle"
    | "bookingTypeTable"
    | "bookingTypeGroup"
    | "bookingTypePrivateEvent",
    string
  >;
  safeCopy: Record<
    "responsibleHospitalityNotice" | "agePolicyPlaceholder" | "noExcessiveDrinkingReminder",
    string
  >;
};

export type HotelIndustryTranslations = {
  navigation: Record<
    | "rooms"
    | "suites"
    | "villas"
    | "dining"
    | "spa"
    | "experiences"
    | "offers"
    | "booking"
    | "contact",
    string
  >;
  actions: Record<
    "bookStay" | "exploreRooms" | "viewOffers" | "requestConcierge" | "checkAvailability",
    string
  >;
  labels: Record<
    | "rooms"
    | "suites"
    | "amenities"
    | "concierge"
    | "checkIn"
    | "checkOut"
    | "guests"
    | "nights"
    | "breakfast"
    | "spa"
    | "dining"
    | "location"
    | "transfer"
    | "directBooking"
    | "seasonalOffer",
    string
  >;
  forms: Record<
    "bookingInquiryTitle" | "arrivalDate" | "departureDate" | "roomType" | "specialRequests",
    string
  >;
};

export type DentistIndustryTranslations = {
  navigation: Record<
    "treatments" | "team" | "emergencyDental" | "appointment" | "insurance" | "reviews" | "contact",
    string
  >;
  actions: Record<
    | "bookAppointment"
    | "requestConsultation"
    | "callEmergencyLine"
    | "viewTreatments"
    | "meetTheTeam",
    string
  >;
  labels: Record<
    | "treatments"
    | "preventiveCare"
    | "cosmeticDentistry"
    | "implants"
    | "hygiene"
    | "emergencyDental"
    | "insurance"
    | "paymentOptions"
    | "consultation"
    | "patientComfort"
    | "safetyAndHygiene"
    | "qualifications"
    | "treatmentPlanning"
    | "aftercare"
    | "medicalDisclaimer",
    string
  >;
  forms: Record<
    | "appointmentFormTitle"
    | "consultationFormTitle"
    | "appointmentType"
    | "preferredDate"
    | "preferredTime"
    | "newPatient"
    | "existingPatient",
    string
  >;
  safeCopy: Record<
    | "consultationRequired"
    | "noGuaranteedResults"
    | "medicalReviewRequired"
    | "treatmentSuitabilityAssessment",
    string
  >;
};

export type BeautyIndustryTranslations = {
  navigation: Record<
    | "services"
    | "treatments"
    | "stylists"
    | "pricing"
    | "gallery"
    | "booking"
    | "contact"
    | "aftercare",
    string
  >;
  actions: Record<
    "bookTreatment" | "viewServices" | "viewTreatments" | "requestConsultation" | "viewPricing",
    string
  >;
  labels: Record<
    | "services"
    | "treatments"
    | "hair"
    | "color"
    | "styling"
    | "brows"
    | "spaPackages"
    | "memberships"
    | "giftCards"
    | "skinTreatments"
    | "facialAesthetics"
    | "consultation"
    | "aftercare"
    | "practitioner"
    | "safety"
    | "realisticExpectations",
    string
  >;
  forms: Record<
    | "bookingFormTitle"
    | "consultationFormTitle"
    | "treatmentType"
    | "preferredStylist"
    | "preferredPractitioner",
    string
  >;
  safeCopy: Record<
    | "consultationRequired"
    | "noGuaranteedResults"
    | "aestheticMedicalReviewRequired"
    | "aftercareGuidance",
    string
  >;
};

export type RestaurantIndustryTranslations = {
  navigation: Record<
    "menu" | "reservations" | "about" | "privateDining" | "events" | "gallery" | "contact",
    string
  >;
  actions: Record<
    | "reserveTable"
    | "viewMenu"
    | "orderOnline"
    | "requestPrivateDining"
    | "viewEvents"
    | "getDirections",
    string
  >;
  labels: Record<
    | "menu"
    | "tastingMenu"
    | "foodMenu"
    | "drinksMenu"
    | "dietaryInfo"
    | "allergenInfo"
    | "openingHours"
    | "reservation"
    | "guestCount"
    | "privateDining"
    | "takeaway"
    | "catering"
    | "locations",
    string
  >;
  forms: Record<
    | "reservationFormTitle"
    | "privateDiningFormTitle"
    | "cateringInquiryFormTitle"
    | "numberOfGuests"
    | "dietaryNotes",
    string
  >;
  safeCopy: Record<"allergenNotice" | "orderBackendRequiredNotice", string>;
};

export type ShopIndustryTranslations = {
  navigation: Record<
    | "products"
    | "collections"
    | "categories"
    | "productDetail"
    | "buyingGuide"
    | "comparison"
    | "cartPreview"
    | "contact"
    | "faq",
    string
  >;
  actions: Record<
    | "browseProducts"
    | "shopCollection"
    | "viewProduct"
    | "compareProducts"
    | "readBuyingGuide"
    | "getExpertAdvice"
    | "sendInquiry"
    | "viewCartPreview",
    string
  >;
  labels: Record<
    | "products"
    | "collections"
    | "categories"
    | "specifications"
    | "materials"
    | "care"
    | "variants"
    | "price"
    | "availability"
    | "cartPreview"
    | "inquiry"
    | "expertAdvice"
    | "reviews"
    | "buyingGuide"
    | "comparison",
    string
  >;
  forms: Record<
    "productInquiryFormTitle" | "quantity" | "productInterest" | "inquiryMessage",
    string
  >;
  safeCopy: Record<
    | "ecommerceLimitationNotice"
    | "checkoutNotIncluded"
    | "stockManagementNotIncluded"
    | "paymentIntegrationRequired",
    string
  >;
};

export type IndustrySlug = "bar" | "hotel" | "dentist" | "beauty" | "restaurant" | "shop";

export type IndustryTranslations =
  | BarIndustryTranslations
  | HotelIndustryTranslations
  | DentistIndustryTranslations
  | BeautyIndustryTranslations
  | RestaurantIndustryTranslations
  | ShopIndustryTranslations;

export type IndustryTranslationPackMap = {
  bar: { bar: BarIndustryTranslations };
  hotel: { hotel: HotelIndustryTranslations };
  dentist: { dentist: DentistIndustryTranslations };
  beauty: { beauty: BeautyIndustryTranslations };
  restaurant: { restaurant: RestaurantIndustryTranslations };
  shop: { shop: ShopIndustryTranslations };
};

export type AnyIndustryTranslationPack = IndustryTranslationPackMap[IndustrySlug];
