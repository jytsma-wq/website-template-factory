import { initialLocaleCodes, type InitialLocaleCode } from "../registry";
import type { TranslationPack } from "../types";
import { phrase } from "./copy";

function createBaseTranslationPack(locale: InitialLocaleCode): TranslationPack {
  return {
    common: {
      navigation: {
        home: phrase(locale, "home"),
        about: phrase(locale, "about"),
        services: phrase(locale, "services"),
        menu: phrase(locale, "menu"),
        rooms: phrase(locale, "rooms"),
        treatments: phrase(locale, "treatments"),
        products: phrase(locale, "products"),
        gallery: phrase(locale, "gallery"),
        events: phrase(locale, "events"),
        offers: phrase(locale, "offers"),
        pricing: phrase(locale, "pricing"),
        team: phrase(locale, "team"),
        contact: phrase(locale, "contact"),
        faq: phrase(locale, "faq"),
        book: phrase(locale, "book"),
        reserve: phrase(locale, "reserve"),
        appointment: phrase(locale, "appointment"),
        shop: phrase(locale, "shop"),
        journal: phrase(locale, "journal"),
        locations: phrase(locale, "locations")
      },
      actions: {
        bookNow: phrase(locale, "bookNow"),
        reserveNow: phrase(locale, "reserveNow"),
        bookAppointment: phrase(locale, "bookAppointment"),
        requestConsultation: phrase(locale, "requestConsultation"),
        viewMenu: phrase(locale, "viewMenu"),
        viewRooms: phrase(locale, "viewRooms"),
        viewServices: phrase(locale, "viewServices"),
        viewTreatments: phrase(locale, "viewTreatments"),
        viewProducts: phrase(locale, "viewProducts"),
        viewGallery: phrase(locale, "viewGallery"),
        viewOffers: phrase(locale, "viewOffers"),
        viewEvents: phrase(locale, "viewEvents"),
        contactUs: phrase(locale, "contactUs"),
        callNow: phrase(locale, "callNow"),
        sendMessage: phrase(locale, "sendMessage"),
        learnMore: phrase(locale, "learnMore"),
        readMore: phrase(locale, "readMore"),
        getDirections: phrase(locale, "getDirections"),
        subscribe: phrase(locale, "subscribe"),
        continue: phrase(locale, "continue"),
        back: phrase(locale, "back"),
        close: phrase(locale, "close"),
        open: phrase(locale, "open"),
        next: phrase(locale, "next"),
        previous: phrase(locale, "previous")
      },
      labels: {
        openingHours: phrase(locale, "openingHours"),
        address: phrase(locale, "address"),
        phone: phrase(locale, "phone"),
        email: phrase(locale, "email"),
        socialLinks: phrase(locale, "socialLinks"),
        location: phrase(locale, "location"),
        directions: phrase(locale, "directions"),
        testimonials: phrase(locale, "testimonials"),
        reviews: phrase(locale, "reviews"),
        gallery: phrase(locale, "gallery"),
        faq: phrase(locale, "faq"),
        newsletter: phrase(locale, "newsletter"),
        primaryNavigation: phrase(locale, "primaryNavigation"),
        mobileNavigation: phrase(locale, "mobileNavigation"),
        footerNavigation: phrase(locale, "footerNavigation"),
        privacyPolicy: phrase(locale, "privacyPolicy"),
        terms: phrase(locale, "terms"),
        language: phrase(locale, "language"),
        selectedLanguage: phrase(locale, "selectedLanguage"),
        required: phrase(locale, "required"),
        optional: phrase(locale, "optional")
      },
      status: {
        loading: phrase(locale, "loading"),
        error: phrase(locale, "error"),
        success: phrase(locale, "success"),
        unavailable: phrase(locale, "unavailable"),
        comingSoon: phrase(locale, "comingSoon")
      }
    },
    forms: {
      fields: {
        name: phrase(locale, "name"),
        firstName: phrase(locale, "firstName"),
        lastName: phrase(locale, "lastName"),
        email: phrase(locale, "email"),
        phone: phrase(locale, "phone"),
        date: phrase(locale, "date"),
        time: phrase(locale, "time"),
        guests: phrase(locale, "guests"),
        adults: phrase(locale, "adults"),
        children: phrase(locale, "children"),
        message: phrase(locale, "message"),
        service: phrase(locale, "service"),
        treatment: phrase(locale, "treatment"),
        room: phrase(locale, "room"),
        bookingType: phrase(locale, "bookingType"),
        appointmentType: phrase(locale, "appointmentType"),
        preferredDate: phrase(locale, "preferredDate"),
        preferredTime: phrase(locale, "preferredTime"),
        eventType: phrase(locale, "eventType"),
        product: phrase(locale, "product"),
        quantity: phrase(locale, "quantity"),
        budget: phrase(locale, "budget"),
        company: phrase(locale, "company"),
        consent: phrase(locale, "consent")
      },
      placeholders: {
        name: phrase(locale, "placeholderName"),
        email: phrase(locale, "placeholderEmail"),
        phone: phrase(locale, "placeholderPhone"),
        message: phrase(locale, "placeholderMessage"),
        date: phrase(locale, "placeholderDate"),
        time: phrase(locale, "placeholderTime"),
        guests: phrase(locale, "placeholderGuests"),
        service: phrase(locale, "placeholderService"),
        bookingType: phrase(locale, "placeholderBookingType"),
        appointmentType: phrase(locale, "placeholderAppointmentType")
      },
      buttons: {
        submit: phrase(locale, "submit"),
        send: phrase(locale, "send"),
        requestBooking: phrase(locale, "requestBooking"),
        requestAppointment: phrase(locale, "requestAppointment"),
        requestConsultation: phrase(locale, "requestConsultation"),
        reserveTable: phrase(locale, "reserveTable"),
        bookStay: phrase(locale, "bookStay"),
        bookTreatment: phrase(locale, "bookTreatment"),
        sendInquiry: phrase(locale, "sendInquiry"),
        joinNewsletter: phrase(locale, "joinNewsletter")
      },
      messages: {
        success: phrase(locale, "success"),
        error: phrase(locale, "error"),
        thankYou: phrase(locale, "thankYou"),
        weWillContactYou: phrase(locale, "weWillContactYou"),
        requiredFieldsNote: phrase(locale, "requiredFieldsNote"),
        privacyNote: phrase(locale, "privacyNote")
      }
    },
    validation: {
      required: phrase(locale, "required"),
      invalidEmail: phrase(locale, "invalidEmail"),
      invalidPhone: phrase(locale, "invalidPhone"),
      invalidDate: phrase(locale, "invalidDate"),
      invalidTime: phrase(locale, "invalidTime"),
      invalidGuests: phrase(locale, "invalidGuests"),
      minLength: phrase(locale, "minLength"),
      minValue: phrase(locale, "minValue"),
      maxLength: phrase(locale, "maxLength"),
      selectOption: phrase(locale, "selectOption"),
      consentRequired: phrase(locale, "consentRequired"),
      genericError: phrase(locale, "genericError"),
      tryAgain: phrase(locale, "tryAgain"),
      formUnavailable: phrase(locale, "formUnavailable")
    },
    seo: {
      defaultTitleSuffix: phrase(locale, "defaultTitleSuffix"),
      defaultDescriptionFallback: phrase(locale, "defaultDescriptionFallback"),
      openGraphSiteNameFallback: phrase(locale, "openGraphSiteNameFallback"),
      imageAltFallback: phrase(locale, "imageAltFallback"),
      localBusinessFallback: phrase(locale, "localBusinessFallback"),
      pageNotFoundTitle: phrase(locale, "pageNotFoundTitle"),
      pageNotFoundDescription: phrase(locale, "pageNotFoundDescription")
    },
    legal: {
      privacyPolicy: phrase(locale, "privacyPolicy"),
      terms: phrase(locale, "terms"),
      cookieNotice: phrase(locale, "cookieNotice"),
      dataProcessingNotice: phrase(locale, "dataProcessingNotice"),
      medicalReviewReminder: phrase(locale, "medicalReviewReminder"),
      aestheticMedicalReviewReminder: phrase(locale, "aestheticMedicalReviewReminder"),
      alcoholAgePolicy: phrase(locale, "alcoholAgePolicy"),
      responsibleHospitalityNotice: phrase(locale, "responsibleHospitalityNotice"),
      ecommerceLimitationNotice: phrase(locale, "ecommerceLimitationNotice"),
      bookingLimitationNotice: phrase(locale, "bookingLimitationNotice"),
      noMedicalAdviceNotice: phrase(locale, "noMedicalAdviceNotice"),
      professionalReviewRequired: phrase(locale, "professionalReviewRequired")
    }
  };
}

export const baseTranslationPacks = Object.fromEntries(
  initialLocaleCodes.map((locale) => [locale, createBaseTranslationPack(locale)])
) as Record<InitialLocaleCode, TranslationPack>;

export const baseLocaleParts = baseTranslationPacks;
