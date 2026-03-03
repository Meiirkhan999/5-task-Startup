export type LanguageCode = 'kk' | 'ru' | 'en';

type TranslationKey =
  | 'appName'
  | 'tabHome'
  | 'tabCheck'
  | 'tabReport'
  | 'tabHistory'
  | 'tabSettings'
  | 'homeTitle'
  | 'homeSubtitle'
  | 'blocked'
  | 'threats'
  | 'checked'
  | 'quickActions'
  | 'checkNow'
  | 'reportScam'
  | 'enableShield'
  | 'language'
  | 'kk'
  | 'ru'
  | 'en'
  | 'checkTitle'
  | 'checkSubtitle'
  | 'link'
  | 'phone'
  | 'sms'
  | 'enterLink'
  | 'enterPhone'
  | 'enterSms'
  | 'check'
  | 'resultSafe'
  | 'resultSuspicious'
  | 'resultDanger'
  | 'safe'
  | 'suspicious'
  | 'danger'
  | 'reportTitle'
  | 'reportSubtitle'
  | 'type'
  | 'category'
  | 'description'
  | 'evidence'
  | 'attachMock'
  | 'send'
  | 'historyTitle'
  | 'historySubtitle'
  | 'search'
  | 'filterAll'
  | 'filterSafe'
  | 'filterDanger'
  | 'clear'
  | 'settingsTitle'
  | 'settingsSubtitle'
  | 'notifications'
  | 'autoProtection'
  | 'premiumTitle'
  | 'premiumMonthly'
  | 'premiumYearly'
  | 'premiumDescription'
  | 'logout'
  | 'loading'
  | 'noResults';

export const translations: Record<LanguageCode, Record<TranslationKey, string>> = {
  kk: {
    appName: 'ScamShield',
    tabHome: 'Басты',
    tabCheck: 'Тексеру',
    tabReport: 'Шағым',
    tabHistory: 'Тарих',
    tabSettings: 'Баптаулар',
    homeTitle: 'Алаяқтардан қорған',
    homeSubtitle: 'Қоңырауларды, SMS және сілтемелерді бір жерден тексер',
    blocked: 'бұғатталды',
    threats: 'қауіп',
    checked: 'тексерілді',
    quickActions: 'Жылдам әрекеттер',
    checkNow: 'Нөмір/сілтеме тексеру',
    reportScam: 'Алаяқ туралы шағым',
    enableShield: 'Автоқорғанысты қосу',
    language: 'Тіл',
    kk: 'Қазақша',
    ru: 'Русский',
    en: 'English',
    checkTitle: 'Қауіп тексеру',
    checkSubtitle: 'Сілтемені, телефонды немесе SMS мәтінін енгіз',
    link: 'Сілтеме',
    phone: 'Телефон',
    sms: 'SMS',
    enterLink: 'Сілтемені енгізіңіз',
    enterPhone: 'Телефон нөмірін енгізіңіз',
    enterSms: 'SMS мәтінін енгізіңіз',
    check: 'Тексеру',
    resultSafe: 'Қауіп табылған жоқ. Сіз қауіпсізсіз.',
    resultSuspicious: 'Күдікті белсенділік анықталды. Абай болыңыз.',
    resultDanger: 'Жоғары қауіп! Бұл алаяқтық болуы мүмкін.',
    safe: 'Қауіпсіз',
    suspicious: 'Күдікті',
    danger: 'Қауіпті',
    reportTitle: 'Алаяқ туралы хабарлау',
    reportSubtitle: 'Басқаларды қорғауға көмектесіңіз',
    type: 'Тип',
    category: 'Категория',
    description: 'Сипаттама',
    evidence: 'Дәлелдеме',
    attachMock: 'Скрин / файл (mock)',
    send: 'Жіберу',
    historyTitle: 'Тексеру тарихы',
    historySubtitle: 'Соңғы әрекеттер',
    search: 'Іздеу',
    filterAll: 'Барлығы',
    filterSafe: 'Қауіпсіз',
    filterDanger: 'Қауіпті',
    clear: 'Тазалау',
    settingsTitle: 'Баптаулар',
    settingsSubtitle: 'Жеке қауіпсіздік параметрлері',
    notifications: 'Хабарландырулар',
    autoProtection: 'Автоқорғаныс',
    premiumTitle: 'Premium қорғаныс',
    premiumMonthly: '799₸ / ай',
    premiumYearly: '1499₸ / жыл',
    premiumDescription: 'Реал-тайм талдау, priority қолдау және кеңейтілген фильтрлер.',
    logout: 'Шығу',
    loading: 'Талдау жүріп жатыр...',
    noResults: 'Тарих табылмады'
  },
  ru: {
    appName: 'ScamShield',
    tabHome: 'Главная',
    tabCheck: 'Проверка',
    tabReport: 'Жалоба',
    tabHistory: 'История',
    tabSettings: 'Настройки',
    homeTitle: 'Защита от мошенников',
    homeSubtitle: 'Проверяй звонки, SMS и ссылки в одном месте',
    blocked: 'заблокировано',
    threats: 'угроз',
    checked: 'проверено',
    quickActions: 'Быстрые действия',
    checkNow: 'Проверить номер/ссылку',
    reportScam: 'Пожаловаться на мошенника',
    enableShield: 'Включить авто-защиту',
    language: 'Язык',
    kk: 'Қазақша',
    ru: 'Русский',
    en: 'English',
    checkTitle: 'Проверка угроз',
    checkSubtitle: 'Введи ссылку, телефон или текст SMS',
    link: 'Ссылка',
    phone: 'Телефон',
    sms: 'SMS',
    enterLink: 'Введите ссылку',
    enterPhone: 'Введите номер телефона',
    enterSms: 'Введите текст SMS',
    check: 'Проверить',
    resultSafe: 'Угроз не обнаружено. Всё в порядке.',
    resultSuspicious: 'Обнаружена подозрительная активность. Будьте осторожны.',
    resultDanger: 'Высокий риск! Возможное мошенничество.',
    safe: 'Безопасно',
    suspicious: 'Подозрительно',
    danger: 'Опасно',
    reportTitle: 'Сообщить о мошеннике',
    reportSubtitle: 'Помогите защитить других',
    type: 'Тип',
    category: 'Категория',
    description: 'Описание',
    evidence: 'Доказательства',
    attachMock: 'Скрин / файл (mock)',
    send: 'Отправить',
    historyTitle: 'История проверок',
    historySubtitle: 'Последние действия',
    search: 'Поиск',
    filterAll: 'Все',
    filterSafe: 'Безопасно',
    filterDanger: 'Опасно',
    clear: 'Очистить',
    settingsTitle: 'Настройки',
    settingsSubtitle: 'Персональные параметры безопасности',
    notifications: 'Уведомления',
    autoProtection: 'Авто-защита',
    premiumTitle: 'Premium защита',
    premiumMonthly: '799₸ / месяц',
    premiumYearly: '1499₸ / год',
    premiumDescription: 'Реальное время, приоритетная поддержка и расширенные фильтры.',
    logout: 'Выйти',
    loading: 'Идёт анализ...',
    noResults: 'История пуста'
  },
  en: {
    appName: 'ScamShield',
    tabHome: 'Home',
    tabCheck: 'Check',
    tabReport: 'Report',
    tabHistory: 'History',
    tabSettings: 'Settings',
    homeTitle: 'Shield against scams',
    homeSubtitle: 'Check calls, SMS and links in one place',
    blocked: 'blocked',
    threats: 'threats',
    checked: 'checked',
    quickActions: 'Quick actions',
    checkNow: 'Check number/link',
    reportScam: 'Report a scammer',
    enableShield: 'Enable auto shield',
    language: 'Language',
    kk: 'Қазақша',
    ru: 'Русский',
    en: 'English',
    checkTitle: 'Threat scan',
    checkSubtitle: 'Paste a link, phone number or SMS text',
    link: 'Link',
    phone: 'Phone',
    sms: 'SMS',
    enterLink: 'Enter a link',
    enterPhone: 'Enter a phone number',
    enterSms: 'Enter SMS text',
    check: 'Scan',
    resultSafe: 'No threats found. You are safe.',
    resultSuspicious: 'Suspicious patterns detected. Be careful.',
    resultDanger: 'High risk! This may be a scam.',
    safe: 'Safe',
    suspicious: 'Suspicious',
    danger: 'Dangerous',
    reportTitle: 'Report a scam',
    reportSubtitle: 'Help protect other people',
    type: 'Type',
    category: 'Category',
    description: 'Description',
    evidence: 'Evidence',
    attachMock: 'Screenshot / file (mock)',
    send: 'Send',
    historyTitle: 'Scan history',
    historySubtitle: 'Recent checks',
    search: 'Search',
    filterAll: 'All',
    filterSafe: 'Safe',
    filterDanger: 'Dangerous',
    clear: 'Clear',
    settingsTitle: 'Settings',
    settingsSubtitle: 'Personal security preferences',
    notifications: 'Notifications',
    autoProtection: 'Auto protection',
    premiumTitle: 'Premium protection',
    premiumMonthly: '799₸ / month',
    premiumYearly: '1499₸ / year',
    premiumDescription: 'Realtime analysis, priority support and advanced filters.',
    logout: 'Logout',
    loading: 'Analyzing...',
    noResults: 'No history yet'
  }
};

export const t = (lang: LanguageCode, key: TranslationKey): string =>
  translations[lang][key] ?? key;
