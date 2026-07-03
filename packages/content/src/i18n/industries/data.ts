import { initialLocaleCodes, type InitialLocaleCode } from "../registry";
import type {
  BarIndustryTranslations,
  BeautyIndustryTranslations,
  DentistIndustryTranslations,
  HotelIndustryTranslations,
  IndustryTranslationPackMap,
  RestaurantIndustryTranslations,
  ShopIndustryTranslations
} from "../types";
import { phrase } from "../base/copy";

function createBarTranslations(locale: InitialLocaleCode): BarIndustryTranslations {
  return {
    navigation: {
      drinks: phrase(locale, "drinks"),
      food: phrase(locale, "food"),
      events: phrase(locale, "events"),
      privateHire: phrase(locale, "privateHire"),
      reservations: phrase(locale, "reservations"),
      gallery: phrase(locale, "gallery"),
      contact: phrase(locale, "contact")
    },
    actions: {
      reserveTable: phrase(locale, "reserveTable"),
      viewDrinks: phrase(locale, "viewDrinks"),
      viewEvents: phrase(locale, "viewEvents"),
      requestPrivateBooking: phrase(locale, "requestPrivateBooking"),
      viewGroupPackages: phrase(locale, "viewGroupPackages"),
      getDirections: phrase(locale, "getDirections")
    },
    labels: {
      signatureDrinks: phrase(locale, "signatureDrinks"),
      cocktailMenu: phrase(locale, "cocktailMenu"),
      drinksMenu: phrase(locale, "drinksMenu"),
      foodMenu: phrase(locale, "foodMenu"),
      alcoholFreeOptions: phrase(locale, "alcoholFreeOptions"),
      privateBookings: phrase(locale, "privateBookings"),
      groupPackages: phrase(locale, "groupPackages"),
      openingHours: phrase(locale, "openingHours"),
      agePolicy: phrase(locale, "agePolicy"),
      responsibleHospitality: phrase(locale, "responsibleHospitality"),
      liveEvents: phrase(locale, "liveEvents"),
      tableReservation: phrase(locale, "tableReservation"),
      guestCount: phrase(locale, "guestCount"),
      bookingType: phrase(locale, "bookingType")
    },
    forms: {
      reservationFormTitle: phrase(locale, "reservationFormTitle"),
      privateBookingFormTitle: phrase(locale, "privateBookingFormTitle"),
      bookingTypeTable: phrase(locale, "bookingTypeTable"),
      bookingTypeGroup: phrase(locale, "bookingTypeGroup"),
      bookingTypePrivateEvent: phrase(locale, "bookingTypePrivateEvent")
    },
    safeCopy: {
      responsibleHospitalityNotice: phrase(locale, "responsibleHospitalityNotice"),
      agePolicyPlaceholder: phrase(locale, "agePolicyPlaceholder"),
      noExcessiveDrinkingReminder: phrase(locale, "noExcessiveDrinkingReminder")
    }
  };
}

function createHotelTranslations(locale: InitialLocaleCode): HotelIndustryTranslations {
  return {
    navigation: {
      rooms: phrase(locale, "rooms"),
      suites: phrase(locale, "suites"),
      villas: phrase(locale, "villas"),
      dining: phrase(locale, "dining"),
      spa: phrase(locale, "spa"),
      experiences: phrase(locale, "experiences"),
      offers: phrase(locale, "offers"),
      booking: phrase(locale, "booking"),
      contact: phrase(locale, "contact")
    },
    actions: {
      bookStay: phrase(locale, "bookStay"),
      exploreRooms: phrase(locale, "exploreRooms"),
      viewOffers: phrase(locale, "viewOffers"),
      requestConcierge: phrase(locale, "requestConcierge"),
      checkAvailability: phrase(locale, "checkAvailability")
    },
    labels: {
      rooms: phrase(locale, "rooms"),
      suites: phrase(locale, "suites"),
      amenities: phrase(locale, "amenities"),
      concierge: phrase(locale, "concierge"),
      checkIn: phrase(locale, "checkIn"),
      checkOut: phrase(locale, "checkOut"),
      guests: phrase(locale, "guests"),
      nights: phrase(locale, "nights"),
      breakfast: phrase(locale, "breakfast"),
      spa: phrase(locale, "spa"),
      dining: phrase(locale, "dining"),
      location: phrase(locale, "location"),
      transfer: phrase(locale, "transfer"),
      directBooking: phrase(locale, "directBooking"),
      seasonalOffer: phrase(locale, "seasonalOffer")
    },
    forms: {
      bookingInquiryTitle: phrase(locale, "bookingInquiryTitle"),
      arrivalDate: phrase(locale, "arrivalDate"),
      departureDate: phrase(locale, "departureDate"),
      roomType: phrase(locale, "roomType"),
      specialRequests: phrase(locale, "specialRequests")
    }
  };
}

function createDentistTranslations(locale: InitialLocaleCode): DentistIndustryTranslations {
  return {
    navigation: {
      treatments: phrase(locale, "treatments"),
      team: phrase(locale, "team"),
      emergencyDental: phrase(locale, "emergencyDental"),
      appointment: phrase(locale, "appointment"),
      insurance: phrase(locale, "insurance"),
      reviews: phrase(locale, "reviews"),
      contact: phrase(locale, "contact")
    },
    actions: {
      bookAppointment: phrase(locale, "bookAppointment"),
      requestConsultation: phrase(locale, "requestConsultation"),
      callEmergencyLine: phrase(locale, "callEmergencyLine"),
      viewTreatments: phrase(locale, "viewTreatments"),
      meetTheTeam: phrase(locale, "meetTheTeam")
    },
    labels: {
      treatments: phrase(locale, "treatments"),
      preventiveCare: phrase(locale, "preventiveCare"),
      cosmeticDentistry: phrase(locale, "cosmeticDentistry"),
      implants: phrase(locale, "implants"),
      hygiene: phrase(locale, "hygiene"),
      emergencyDental: phrase(locale, "emergencyDental"),
      insurance: phrase(locale, "insurance"),
      paymentOptions: phrase(locale, "paymentOptions"),
      consultation: phrase(locale, "consultation"),
      patientComfort: phrase(locale, "patientComfort"),
      safetyAndHygiene: phrase(locale, "safetyAndHygiene"),
      qualifications: phrase(locale, "qualifications"),
      treatmentPlanning: phrase(locale, "treatmentPlanning"),
      aftercare: phrase(locale, "aftercare"),
      medicalDisclaimer: phrase(locale, "medicalDisclaimer")
    },
    forms: {
      appointmentFormTitle: phrase(locale, "appointmentFormTitle"),
      consultationFormTitle: phrase(locale, "consultationFormTitle"),
      appointmentType: phrase(locale, "appointmentType"),
      preferredDate: phrase(locale, "preferredDate"),
      preferredTime: phrase(locale, "preferredTime"),
      newPatient: phrase(locale, "newPatient"),
      existingPatient: phrase(locale, "existingPatient")
    },
    safeCopy: {
      consultationRequired: phrase(locale, "consultationRequired"),
      noGuaranteedResults: phrase(locale, "noGuaranteedResults"),
      medicalReviewRequired: phrase(locale, "medicalReviewRequired"),
      treatmentSuitabilityAssessment: phrase(locale, "treatmentSuitabilityAssessment")
    }
  };
}

function createBeautyTranslations(locale: InitialLocaleCode): BeautyIndustryTranslations {
  return {
    navigation: {
      services: phrase(locale, "services"),
      treatments: phrase(locale, "treatments"),
      stylists: phrase(locale, "stylists"),
      pricing: phrase(locale, "pricing"),
      gallery: phrase(locale, "gallery"),
      booking: phrase(locale, "booking"),
      contact: phrase(locale, "contact"),
      aftercare: phrase(locale, "aftercare")
    },
    actions: {
      bookTreatment: phrase(locale, "bookTreatment"),
      viewServices: phrase(locale, "viewServices"),
      viewTreatments: phrase(locale, "viewTreatments"),
      requestConsultation: phrase(locale, "requestConsultation"),
      viewPricing: phrase(locale, "viewPricing")
    },
    labels: {
      services: phrase(locale, "services"),
      treatments: phrase(locale, "treatments"),
      hair: phrase(locale, "hair"),
      color: phrase(locale, "color"),
      styling: phrase(locale, "styling"),
      brows: phrase(locale, "brows"),
      spaPackages: phrase(locale, "spaPackages"),
      memberships: phrase(locale, "memberships"),
      giftCards: phrase(locale, "giftCards"),
      skinTreatments: phrase(locale, "skinTreatments"),
      facialAesthetics: phrase(locale, "facialAesthetics"),
      consultation: phrase(locale, "consultation"),
      aftercare: phrase(locale, "aftercare"),
      practitioner: phrase(locale, "practitioner"),
      safety: phrase(locale, "safety"),
      realisticExpectations: phrase(locale, "realisticExpectations")
    },
    forms: {
      bookingFormTitle: phrase(locale, "bookingFormTitle"),
      consultationFormTitle: phrase(locale, "consultationFormTitle"),
      treatmentType: phrase(locale, "treatmentType"),
      preferredStylist: phrase(locale, "preferredStylist"),
      preferredPractitioner: phrase(locale, "preferredPractitioner")
    },
    safeCopy: {
      consultationRequired: phrase(locale, "consultationRequired"),
      noGuaranteedResults: phrase(locale, "noGuaranteedResults"),
      aestheticMedicalReviewRequired: phrase(locale, "aestheticMedicalReviewRequired"),
      aftercareGuidance: phrase(locale, "aftercareGuidance")
    }
  };
}

function createRestaurantTranslations(locale: InitialLocaleCode): RestaurantIndustryTranslations {
  return {
    navigation: {
      menu: phrase(locale, "menu"),
      reservations: phrase(locale, "reservations"),
      about: phrase(locale, "about"),
      privateDining: phrase(locale, "privateDining"),
      events: phrase(locale, "events"),
      gallery: phrase(locale, "gallery"),
      contact: phrase(locale, "contact")
    },
    actions: {
      reserveTable: phrase(locale, "reserveTable"),
      viewMenu: phrase(locale, "viewMenu"),
      orderOnline: phrase(locale, "orderOnline"),
      requestPrivateDining: phrase(locale, "requestPrivateDining"),
      viewEvents: phrase(locale, "viewEvents"),
      getDirections: phrase(locale, "getDirections")
    },
    labels: {
      menu: phrase(locale, "menu"),
      tastingMenu: phrase(locale, "tastingMenu"),
      foodMenu: phrase(locale, "foodMenu"),
      drinksMenu: phrase(locale, "drinksMenu"),
      dietaryInfo: phrase(locale, "dietaryInfo"),
      allergenInfo: phrase(locale, "allergenInfo"),
      openingHours: phrase(locale, "openingHours"),
      reservation: phrase(locale, "reservation"),
      guestCount: phrase(locale, "guestCount"),
      privateDining: phrase(locale, "privateDining"),
      takeaway: phrase(locale, "takeaway"),
      catering: phrase(locale, "catering"),
      locations: phrase(locale, "locations")
    },
    forms: {
      reservationFormTitle: phrase(locale, "reservationFormTitle"),
      privateDiningFormTitle: phrase(locale, "privateDiningFormTitle"),
      cateringInquiryFormTitle: phrase(locale, "cateringInquiryFormTitle"),
      numberOfGuests: phrase(locale, "numberOfGuests"),
      dietaryNotes: phrase(locale, "dietaryNotes")
    },
    safeCopy: {
      allergenNotice: phrase(locale, "allergenNotice"),
      orderBackendRequiredNotice: phrase(locale, "orderBackendRequiredNotice")
    }
  };
}

function createShopTranslations(locale: InitialLocaleCode): ShopIndustryTranslations {
  return {
    navigation: {
      products: phrase(locale, "products"),
      collections: phrase(locale, "collections"),
      categories: phrase(locale, "categories"),
      productDetail: phrase(locale, "productDetail"),
      buyingGuide: phrase(locale, "buyingGuide"),
      comparison: phrase(locale, "comparison"),
      cartPreview: phrase(locale, "cartPreview"),
      contact: phrase(locale, "contact"),
      faq: phrase(locale, "faq")
    },
    actions: {
      browseProducts: phrase(locale, "browseProducts"),
      shopCollection: phrase(locale, "shopCollection"),
      viewProduct: phrase(locale, "viewProduct"),
      compareProducts: phrase(locale, "compareProducts"),
      readBuyingGuide: phrase(locale, "readBuyingGuide"),
      getExpertAdvice: phrase(locale, "getExpertAdvice"),
      sendInquiry: phrase(locale, "sendInquiry"),
      viewCartPreview: phrase(locale, "viewCartPreview")
    },
    labels: {
      products: phrase(locale, "products"),
      collections: phrase(locale, "collections"),
      categories: phrase(locale, "categories"),
      specifications: phrase(locale, "specifications"),
      materials: phrase(locale, "materials"),
      care: phrase(locale, "care"),
      variants: phrase(locale, "variants"),
      price: phrase(locale, "price"),
      availability: phrase(locale, "availability"),
      cartPreview: phrase(locale, "cartPreview"),
      inquiry: phrase(locale, "inquiry"),
      expertAdvice: phrase(locale, "expertAdvice"),
      reviews: phrase(locale, "reviews"),
      buyingGuide: phrase(locale, "buyingGuide"),
      comparison: phrase(locale, "comparison")
    },
    forms: {
      productInquiryFormTitle: phrase(locale, "productInquiryFormTitle"),
      quantity: phrase(locale, "quantity"),
      productInterest: phrase(locale, "productInterest"),
      inquiryMessage: phrase(locale, "inquiryMessage")
    },
    safeCopy: {
      ecommerceLimitationNotice: phrase(locale, "ecommerceLimitationNotice"),
      checkoutNotIncluded: phrase(locale, "checkoutNotIncluded"),
      stockManagementNotIncluded: phrase(locale, "stockManagementNotIncluded"),
      paymentIntegrationRequired: phrase(locale, "paymentIntegrationRequired")
    }
  };
}

function industryRecord<T>(createTranslations: (locale: InitialLocaleCode) => T) {
  return Object.fromEntries(
    initialLocaleCodes.map((locale) => [locale, createTranslations(locale)])
  ) as Record<InitialLocaleCode, T>;
}

export const industryTranslationPacks = {
  bar: Object.fromEntries(
    Object.entries(industryRecord(createBarTranslations)).map(([locale, translations]) => [
      locale,
      { bar: translations }
    ])
  ),
  hotel: Object.fromEntries(
    Object.entries(industryRecord(createHotelTranslations)).map(([locale, translations]) => [
      locale,
      { hotel: translations }
    ])
  ),
  dentist: Object.fromEntries(
    Object.entries(industryRecord(createDentistTranslations)).map(([locale, translations]) => [
      locale,
      { dentist: translations }
    ])
  ),
  beauty: Object.fromEntries(
    Object.entries(industryRecord(createBeautyTranslations)).map(([locale, translations]) => [
      locale,
      { beauty: translations }
    ])
  ),
  restaurant: Object.fromEntries(
    Object.entries(industryRecord(createRestaurantTranslations)).map(([locale, translations]) => [
      locale,
      { restaurant: translations }
    ])
  ),
  shop: Object.fromEntries(
    Object.entries(industryRecord(createShopTranslations)).map(([locale, translations]) => [
      locale,
      { shop: translations }
    ])
  )
} as {
  [K in keyof IndustryTranslationPackMap]: Record<InitialLocaleCode, IndustryTranslationPackMap[K]>;
};
