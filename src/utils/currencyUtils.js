// utils/currencyUtils.js

export const SUPPORTED_CURRENCIES = [
  { code: "AED", symbol: "د.إ", name: "UAE Dirham", locale: "ar-AE" },
  { code: "ARS", symbol: "$", name: "Argentine Peso", locale: "es-AR" },
  { code: "AUD", symbol: "$", name: "Australian Dollar", locale: "en-AU" },
  { code: "BRL", symbol: "R$", name: "Brazilian Real", locale: "pt-BR" },
  { code: "BWP", symbol: "P", name: "Botswana Pula", locale: "en-BW" },
  { code: "CAD", symbol: "$", name: "Canadian Dollar", locale: "en-CA" },
  { code: "CHF", symbol: "CHF", name: "Swiss Franc", locale: "de-CH" },
  { code: "CNY", symbol: "¥", name: "Chinese Yuan", locale: "zh-CN" },
  { code: "DKK", symbol: "kr", name: "Danish Krone", locale: "da-DK" },
  { code: "DZD", symbol: "د.ج", name: "Algerian Dinar", locale: "ar-DZ" },
  { code: "EGP", symbol: "£", name: "Egyptian Pound", locale: "ar-EG" },
  { code: "ETB", symbol: "Br", name: "Ethiopian Birr", locale: "am-ET" },
  { code: "EUR", symbol: "€", name: "Euro", locale: "de-DE" },
  { code: "GBP", symbol: "£", name: "British Pound", locale: "en-GB" },
  { code: "GHS", symbol: "GH₵", name: "Ghanaian Cedi", locale: "en-GH" },
  { code: "HKD", symbol: "$", name: "Hong Kong Dollar", locale: "en-HK" },
  { code: "IDR", symbol: "Rp", name: "Indonesian Rupiah", locale: "id-ID" },
  { code: "INR", symbol: "₹", name: "Indian Rupee", locale: "en-IN" },
  { code: "JPY", symbol: "¥", name: "Japanese Yen", locale: "ja-JP" },
  { code: "KES", symbol: "KSh", name: "Kenyan Shilling", locale: "en-KE" },
  { code: "KRW", symbol: "₩", name: "South Korean Won", locale: "ko-KR" },
  { code: "MAD", symbol: "د.م.", name: "Moroccan Dirham", locale: "ar-MA" },
  { code: "MUR", symbol: "₨", name: "Mauritian Rupee", locale: "en-MU" },
  { code: "MXN", symbol: "$", name: "Mexican Peso", locale: "es-MX" },
  { code: "MYR", symbol: "RM", name: "Malaysian Ringgit", locale: "en-MY" },
  { code: "NGN", symbol: "₦", name: "Nigerian Naira", locale: "en-NG" },
  { code: "NOK", symbol: "kr", name: "Norwegian Krone", locale: "nb-NO" },
  { code: "NZD", symbol: "$", name: "New Zealand Dollar", locale: "en-NZ" },
  { code: "PHP", symbol: "₱", name: "Philippine Peso", locale: "en-PH" },
  { code: "PLN", symbol: "zł", name: "Polish Zloty", locale: "pl-PL" },
  { code: "RUB", symbol: "₽", name: "Russian Ruble", locale: "ru-RU" },
  { code: "RWF", symbol: "RF", name: "Rwandan Franc", locale: "rw-RW" },
  { code: "SAR", symbol: "﷼", name: "Saudi Riyal", locale: "ar-SA" },
  { code: "SEK", symbol: "kr", name: "Swedish Krona", locale: "sv-SE" },
  { code: "SGD", symbol: "$", name: "Singapore Dollar", locale: "en-SG" },
  { code: "THB", symbol: "฿", name: "Thai Baht", locale: "th-TH" },
  { code: "TND", symbol: "د.ت", name: "Tunisian Dinar", locale: "ar-TN" },
  { code: "TRY", symbol: "₺", name: "Turkish Lira", locale: "tr-TR" },
  { code: "TZS", symbol: "TSh", name: "Tanzanian Shilling", locale: "sw-TZ" },
  { code: "UGX", symbol: "USh", name: "Ugandan Shilling", locale: "en-UG" },
  { code: "USD", symbol: "$", name: "US Dollar", locale: "en-US" },
  {
    code: "XAF",
    symbol: "FCFA",
    name: "Central African CFA Franc",
    locale: "fr-FR",
  },
  {
    code: "XOF",
    symbol: "CFA",
    name: "West African CFA Franc",
    locale: "fr-FR",
  },
  { code: "ZAR", symbol: "R", name: "South African Rand", locale: "en-ZA" },
  { code: "ZMW", symbol: "ZK", name: "Zambian Kwacha", locale: "en-ZM" },
];

// Get currency info by code
export const getCurrencyByCode = (code) => {
  return (
    SUPPORTED_CURRENCIES.find((currency) => currency.code === code) ||
    SUPPORTED_CURRENCIES[0]
  );
};

// Format currency for display in the UI
export const formatCurrency = (amount, currencyCode = "USD") => {
  const currency = getCurrencyByCode(currencyCode);
  const num = parseFloat(amount) || 0;

  try {
    return new Intl.NumberFormat(currency.locale, {
      style: "currency",
      currency: currency.code,
      minimumFractionDigits:
        currency.code === "JPY" || currency.code === "KRW" ? 0 : 2,
      maximumFractionDigits:
        currency.code === "JPY" || currency.code === "KRW" ? 0 : 2,
    }).format(num);
  } catch (error) {
    return `${currency.symbol}${num.toFixed(2)}`;
  }
};

// Format currency for PDF (simpler formatting for PDF compatibility)
export const formatCurrencyForPDF = (amount, currencyCode = "USD") => {
  const currency = getCurrencyByCode(currencyCode);
  const num = parseFloat(amount) || 0;

  // For currencies that don't use decimal places
  if (currency.code === "JPY" || currency.code === "KRW") {
    return `${currency.symbol}${Math.round(num).toLocaleString()}`;
  }

  // For most currencies
  return `${currency.symbol}${num.toFixed(2)}`;
};

// Get user's preferred currency from localStorage
export const getUserCurrency = () => {
  if (typeof window !== "undefined") {
    const companyInfo = JSON.parse(localStorage.getItem("companyInfo") || "{}");
    return companyInfo.currency || "USD";
  }
  return "USD";
};

// Set user's preferred currency in localStorage
export const setUserCurrency = (currencyCode) => {
  if (typeof window !== "undefined") {
    const companyInfo = JSON.parse(localStorage.getItem("companyInfo") || "{}");
    companyInfo.currency = currencyCode;
    localStorage.setItem("companyInfo", JSON.stringify(companyInfo));
  }
};
