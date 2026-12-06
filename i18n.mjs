const messages = {
  en: {
    title: 'Eight Nights of Light', home: 'Eight Nights of Light home', brand: 'EIGHT NIGHTS OF LIGHT',
    topNote: 'A LITTLE LIGHT, EVERY NIGHT', language: 'Language', eyebrow: 'A CELEBRATION OF LIGHT',
    headline: 'Let there be', headlineEm: 'light.',
    intro: 'Eight nights, one beautiful tradition. Gather close and watch the light grow.',
    festival: 'THE FESTIVAL OF LIGHTS', menorahTitle: 'Your Hanukkah menorah', yearLabel: 'Hanukkah year',
    previousYear: 'Previous year', nextYear: 'Next year', imageTitle: 'Hanukkah menorah',
    explore: 'EXPLORE THE CELEBRATION', chooseNight: 'Choose a night', chooseNightLabel: 'Choose a Hanukkah night',
    returnToday: 'Return to today', aboutLabel: 'About the menorah',
    lightHeading: 'A light for each night', lightText: 'One more candle joins the glow each evening, until all eight shine together.',
    shamashHeading: 'Meet the shamash', shamashText: 'The raised helper candle lights the others. It shines separately and is not one of the eight.',
    timingHeading: 'A note on timing', timingText: 'Dates use the Hebrew calendar. “Today” changes at an approximate 6 p.m. in your device’s time zone, not actual local sunset or candle-lighting time.',
    footerLabel: 'MADE FOR MOMENTS OF LIGHT', footerWish: 'Wishing you a bright Hanukkah',
    nightNames: ['ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT'],
    stage: night => `NIGHT ${messages.en.nightNames[night - 1]}`,
    count: night => `${night} ${night === 1 ? 'CANDLE' : 'CANDLES'} + THE SHAMASH`,
    description: night => `${night} of eight holiday candles lit, plus the raised shamash helper candle.`,
    evening: date => `${date} evening`,
    nightLabel: (night, date) => `Night ${night}, ${date} evening`,
    today: 'Today’s approximate night', upcoming: 'Upcoming celebration preview',
    range: (first, last, year) => `${first} – ${last}, ${year}`,
  },
  he: {
    title: 'שמונה לילות של אור', home: 'שמונה לילות של אור - דף הבית', brand: 'שמונה לילות של אור',
    topNote: 'קצת אור, בכל לילה', language: 'שפה', eyebrow: 'חגיגה של אור',
    headline: 'ויהי', headlineEm: 'אור.',
    intro: 'שמונה לילות, מסורת אחת יפה. בואו להתקרב ולראות את האור גדל.',
    festival: 'חג האורים', menorahTitle: 'החנוכייה שלכם', yearLabel: 'שנת החנוכה',
    previousYear: 'השנה הקודמת', nextYear: 'השנה הבאה', imageTitle: 'חנוכייה',
    explore: 'לגלות את החג', chooseNight: 'בחרו לילה', chooseNightLabel: 'בחירת לילה של חנוכה',
    returnToday: 'חזרה להיום', aboutLabel: 'על החנוכייה',
    lightHeading: 'אור לכל לילה', lightText: 'בכל ערב מצטרף נר נוסף, עד שכל שמונת הנרות מאירים יחד.',
    shamashHeading: 'הכירו את השמש', shamashText: 'נר העזר המוגבה מדליק את שאר הנרות. הוא מאיר בנפרד ואינו נכלל בשמונת נרות החג.',
    timingHeading: 'הערה על הזמנים', timingText: 'התאריכים מחושבים לפי הלוח העברי. ״היום״ מתחלף בקירוב בשעה 18:00 באזור הזמן של המכשיר, ולא בזמן השקיעה או הדלקת הנרות בפועל.',
    footerLabel: 'נוצר לרגעים של אור', footerWish: 'מאחלים לכם חנוכה מלא אור',
    nightNames: ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שביעי', 'שמיני'],
    stage: night => `לילה ${messages.he.nightNames[night - 1]}`,
    count: night => `${night} ${night === 1 ? 'נר' : 'נרות'} + השמש`,
    description: night => `${night} מתוך שמונת נרות החג דולקים, בנוסף לנר השמש המוגבה.`,
    evening: date => `ערב ${date}`,
    nightLabel: (night, date) => `לילה ${night}, ערב ${date}`,
    today: 'הלילה המשוער של היום', upcoming: 'תצוגה מקדימה של החג הקרוב',
    range: (first, last, year) => `${first} – ${last}, ${year}`,
  },
};

export function getMessages(language) {
  return messages[language];
}

export function formatDate(language, date, long = false) {
  return new Intl.DateTimeFormat(language, long
    ? { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }
    : { month: 'short', day: 'numeric', timeZone: 'UTC' }).format(date);
}
