(() => {
  const languages = {
    en: 'English', uk: 'Українська', pl: 'Polski', ru: 'Русский', de: 'Deutsch'
  };
  const keys = 'portfolio|report|case|print|language|scope|summary|runs|checks|scenarios|findings|confirmed|warnings|coverage|functional|responsive|accessibility|performance|seo|network|visual|evidence|recommendations|limits|status|browser|viewport|http|overflow|images|events|blocked|rule|impact|elements|reproduce|fix|passed|failed|warning|skipped|incomplete|error|unknown|yes|no|none|notMeasured|baseline|design|designText|lab|scopeText|reviewText|visualText|networkText|back|all|search|category|date|open|methods|source|result|assertion|close|unlisted|ready|focus|score|metric|retest|designNeed|noResults|profile|requests|transfer|checksText|manual|high|moderate|minor|critical|serious'.split('|');
  const strings = {
    en:'QA Portfolio|QA Engineering Report|Case study|Print / Save PDF|Language|Test scope|Run summary|ELLIS runs|ELLIS checks|Interaction runs|Automated accessibility findings|Confirmed defects|Warnings|Coverage|Functional|Responsive|Accessibility|Performance|SEO|Console & Network|Visual|Evidence|Recommendations|Limitations|Status|Browser|Viewport|HTTP|Horizontal overflow|Images|Runtime events|Blocked requests|Rule|Impact|Elements|Reproduce|Recommendation|Passed|Failed|Warning|Skipped|Incomplete|Error|Unknown|Yes|No|None recorded|Not measured|Initial captures only. No historical visual regression comparison was performed.|Design review|Design and documentation only. No runnable application or test environment was available.|Lighthouse mobile lab measurements. Results vary with network and the restricted test environment.|Read-only scope. Form submissions, authentication, payments and external navigation were excluded.|Automated findings require manual confirmation. WCAG conformance has not been established.|Redacted viewport captures from Chromium. Images are interface evidence, not approved regression baselines.|Blocked external resources and network failures can affect results. Events require triage before classification.|Back|All|Search projects|Category|Last run|View report|Methods|Source|Result|Assertion|Close|Unlisted project|Measured|Testing focus|Score|Metric|Retest after changes|Provide a runnable build, test data and a safe environment to execute interaction tests.|No matching projects|Profile|Requests|Transfer|Check outcomes from ELLIS QA 2.0.|Manual review required|High|Moderate|Minor|Critical|Serious',
    uk:'QA Portfolio|Звіт з QA-інженерії|Опис проєкту|Друк / PDF|Мова|Обсяг тестування|Підсумок запусків|Запуски ELLIS|Перевірки ELLIS|Інтерактивні прогони|Автоматичні знахідки доступності|Підтверджені дефекти|Попередження|Покриття|Функціональність|Адаптивність|Доступність|Продуктивність|SEO|Консоль і мережа|Візуальна перевірка|Докази|Рекомендації|Обмеження|Статус|Браузер|Розмір екрана|HTTP|Горизонтальне переповнення|Зображення|Події виконання|Заблоковані запити|Правило|Вплив|Елементи|Відтворення|Рекомендація|Пройдено|Помилка перевірки|Попередження|Пропущено|Неповно|Помилка|Невідомо|Так|Ні|Немає записів|Не виміряно|Лише початкові знімки. Порівняння з історичними знімками не проводилось.|Перевірка дизайну|Доступні лише дизайн і документація. Робочої програми або тестового середовища немає.|Лабораторні вимірювання Lighthouse для мобільного профілю. Результати залежать від мережі й обмежень середовища.|Лише читання. Надсилання форм, авторизацію, платежі та зовнішню навігацію виключено.|Автоматичні знахідки потребують ручного підтвердження. Відповідність WCAG не встановлено.|Знімки Chromium з прихованими даними. Це докази інтерфейсу, початкові знімки для майбутніх порівнянь.|Зовнішні блокування та мережеві помилки можуть впливати на результати. Події потребують аналізу.|Назад|Усі|Пошук проєктів|Категорія|Останній запуск|Відкрити звіт|Методи|Джерело|Результат|Перевірка|Закрити|Прихований проєкт|Виміряно|Фокус тестування|Оцінка|Метрика|Повторити після змін|Для інтерактивних тестів потрібні робоча збірка, тестові дані й безпечне середовище.|Проєктів не знайдено|Профіль|Запити|Передано|Результати перевірок ELLIS QA 2.0.|Потрібна ручна перевірка|Високий|Помірний|Незначний|Критичний|Серйозний',
    pl:'QA Portfolio|Raport inżynierii QA|Opis projektu|Drukuj / PDF|Język|Zakres testów|Podsumowanie uruchomień|Uruchomienia ELLIS|Kontrole ELLIS|Przebiegi interakcji|Automatyczne ustalenia dostępności|Potwierdzone błędy|Ostrzeżenia|Pokrycie|Funkcjonalność|Responsywność|Dostępność|Wydajność|SEO|Konsola i sieć|Testy wizualne|Dowody|Zalecenia|Ograniczenia|Status|Przeglądarka|Rozmiar ekranu|HTTP|Przewijanie poziome|Obrazy|Zdarzenia wykonania|Zablokowane żądania|Reguła|Wpływ|Elementy|Odtworzenie|Zalecenie|Zaliczono|Niepowodzenie|Ostrzeżenie|Pominięto|Niepełne|Błąd|Nieznane|Tak|Nie|Brak zapisów|Nie zmierzono|Tylko zrzuty początkowe. Bez porównania z historycznym wzorcem.|Przegląd projektu|Dostępne są projekt i dokumentacja. Brak działającej aplikacji lub środowiska testowego.|Mobilne pomiary laboratoryjne Lighthouse. Wyniki zależą od sieci i ograniczonego środowiska.|Tylko odczyt. Wykluczono wysyłanie formularzy, logowanie, płatności i nawigację zewnętrzną.|Automatyczne ustalenia wymagają ręcznego potwierdzenia. Zgodność z WCAG nie została ustalona.|Zrzuty Chromium z ukrytymi danymi. Są dowodami interfejsu i początkowymi zapisami.|Blokady zasobów zewnętrznych i błędy sieci mogą wpływać na wyniki. Zdarzenia wymagają analizy.|Wróć|Wszystkie|Szukaj projektów|Kategoria|Ostatnie uruchomienie|Otwórz raport|Metody|Źródło|Wynik|Asercja|Zamknij|Projekt niepubliczny|Zmierzono|Priorytet testów|Ocena|Metryka|Powtórz po zmianach|Testy interakcji wymagają działającej wersji, danych testowych i bezpiecznego środowiska.|Brak pasujących projektów|Profil|Żądania|Transfer|Wyniki kontroli ELLIS QA 2.0.|Wymaga ręcznej oceny|Wysoki|Umiarkowany|Niewielki|Krytyczny|Poważny',
    ru:'QA Portfolio|Инженерный QA-отчёт|Описание кейса|Печать / PDF|Язык|Область проверки|Итоги запусков|Запуски ELLIS|Проверки ELLIS|Интерактивные прогоны|Автоматические находки доступности|Подтверждённые дефекты|Предупреждения|Покрытие|Функциональность|Адаптивность|Доступность|Производительность|SEO|Консоль и сеть|Визуальная проверка|Доказательства|Рекомендации|Ограничения|Статус|Браузер|Размер экрана|HTTP|Горизонтальное переполнение|Изображения|События выполнения|Заблокированные запросы|Правило|Серьёзность|Элементы|Воспроизведение|Рекомендация|Пройдено|Проверка не пройдена|Предупреждение|Пропущено|Неполно|Ошибка|Неизвестно|Да|Нет|Нет записей|Не измерено|Только начальные снимки. Сравнение с историческими снимками не выполнялось.|Проверка дизайна|Доступны только дизайн и документация. Рабочего приложения или тестовой среды нет.|Мобильные лабораторные замеры Lighthouse. Результаты зависят от сети и ограничений среды.|Только чтение. Отправка форм, авторизация, платежи и внешняя навигация исключены.|Автоматические находки требуют ручного подтверждения. Соответствие WCAG не установлено.|Снимки Chromium с закрытыми данными. Это доказательства интерфейса и начальные снимки для будущих сравнений.|Блокировки внешних ресурсов и сетевые ошибки могут влиять на результаты. События требуют разбора.|Назад|Все|Поиск проектов|Категория|Последний запуск|Открыть отчёт|Методы|Источник|Результат|Проверка|Закрыть|Непубличный проект|Измерено|Фокус тестирования|Оценка|Метрика|Повторить после изменений|Для интерактивных тестов нужны рабочая сборка, тестовые данные и безопасная среда.|Проекты не найдены|Профиль|Запросы|Передано|Результаты проверок ELLIS QA 2.0.|Нужна ручная проверка|Высокий|Умеренный|Незначительный|Критический|Серьёзный',
    de:'QA Portfolio|QA Engineering Bericht|Fallstudie|Drucken / PDF|Sprache|Prüfumfang|Laufübersicht|ELLIS-Läufe|ELLIS-Prüfungen|Interaktionsläufe|Automatische Barrierefreiheitsbefunde|Bestätigte Fehler|Warnungen|Abdeckung|Funktionalität|Responsivität|Barrierefreiheit|Performance|SEO|Konsole und Netzwerk|Visuelle Prüfung|Nachweise|Empfehlungen|Einschränkungen|Status|Browser|Ansichtsgröße|HTTP|Horizontales Überlaufen|Bilder|Laufzeitereignisse|Blockierte Anfragen|Regel|Auswirkung|Elemente|Reproduktion|Empfehlung|Bestanden|Fehlgeschlagen|Warnung|Übersprungen|Unvollständig|Fehler|Unbekannt|Ja|Nein|Keine erfasst|Nicht gemessen|Nur Ausgangsaufnahmen. Kein Vergleich mit historischen Referenzen.|Designprüfung|Design und Dokumentation sind verfügbar. Eine ausführbare Anwendung oder Testumgebung fehlt.|Mobile Lighthouse-Labormessungen. Ergebnisse hängen von Netzwerk und Testumgebung ab.|Nur Lesezugriff. Formularversand, Anmeldung, Zahlungen und externe Navigation wurden ausgeschlossen.|Automatische Befunde erfordern manuelle Bestätigung. WCAG-Konformität wurde nicht festgestellt.|Bereinigte Chromium-Aufnahmen dienen als Nachweis und Ausgangspunkt für spätere Vergleiche.|Blockierte externe Ressourcen und Netzwerkfehler können Ergebnisse beeinflussen. Ereignisse müssen geprüft werden.|Zurück|Alle|Projekte suchen|Kategorie|Letzter Lauf|Bericht öffnen|Methoden|Quelle|Ergebnis|Assertion|Schließen|Nicht gelistetes Projekt|Gemessen|Prüfschwerpunkt|Punktzahl|Messwert|Nach Änderungen erneut prüfen|Für Interaktionstests werden ein ausführbarer Build, Testdaten und eine sichere Umgebung benötigt.|Keine passenden Projekte|Profil|Anfragen|Transfer|Ergebnisse der ELLIS QA 2.0 Prüfungen.|Manuelle Prüfung erforderlich|Hoch|Mittel|Gering|Kritisch|Schwerwiegend'
  };
  const focus = {
    'on-off':['Neon configurator colour selection and responsive controls','Вибір кольору неону й адаптивні елементи','Wybór koloru neonu i kontrolki responsywne','Выбор цвета неона и адаптивные элементы','Neon-Farbauswahl und responsive Bedienelemente'],
    '3345':['Record catalogue navigation and language routes','Навігація каталогом платівок і мовні маршрути','Nawigacja katalogu płyt i wersje językowe','Навигация каталогом пластинок и языковые маршруты','Plattenkatalog und Sprachrouten'],
    'seve-deve':['Fragrance cards and interactive collection controls','Картки ароматів та елементи колекції','Karty zapachów i sterowanie kolekcją','Карточки ароматов и элементы коллекции','Duftkarten und interaktive Kollektion'],
    maria:['Apartment discovery and language switching','Пошук апартаментів і зміна мови','Wyszukiwanie apartamentów i zmiana języka','Поиск апартаментов и смена языка','Wohnungssuche und Sprachwechsel'],
    arced:['Service content and concrete project selector','Послуги та вибір бетонного проєкту','Usługi i wybór projektu betonowego','Услуги и выбор бетонного проекта','Leistungen und Auswahl von Betonprojekten'],
    'arced-1':['Tile categories and installation selector','Категорії плитки й вибір монтажу','Kategorie płytek i wybór montażu','Категории плитки и выбор монтажа','Fliesenkategorien und Montageauswahl'],
    vanta:['Personal finance flows and mobile design documentation','Фінансові сценарії та мобільна документація','Procesy finansowe i dokumentacja mobilna','Финансовые сценарии и мобильная документация','Finanzabläufe und mobile Designdokumentation'],
    vetra:['Veterinary workflow and SaaS interface documentation','Ветеринарні процеси й документація SaaS','Procesy weterynaryjne i dokumentacja SaaS','Ветеринарные процессы и документация SaaS','Veterinärabläufe und SaaS-Dokumentation'],
    'ellis-olfactory-office':['Scent selection and collection presentation','Вибір аромату й показ колекції','Wybór zapachu i prezentacja kolekcji','Выбор аромата и показ коллекции','Duftauswahl und Kollektionsdarstellung'],
    'atelier-aureline':['Jewellery gallery and item details','Галерея прикрас і деталі','Galeria biżuterii i szczegóły','Галерея украшений и детали','Schmuckgalerie und Details'],
    'lucent-dentistry':['Treatment FAQ and accessible expansion','FAQ про лікування й доступне розгортання','FAQ leczenia i dostępne rozwijanie','FAQ о лечении и доступное раскрытие','Behandlungs-FAQ und barrierefreies Aufklappen'],
    novahq:['Dashboard search and data-table semantics','Пошук панелі й семантика таблиць','Wyszukiwanie panelu i semantyka tabel','Поиск панели и семантика таблиц','Dashboard-Suche und Tabellensemantik'],
    'ellis-bank':['Account navigation and dashboard readability','Навігація рахунками й читабельність панелі','Nawigacja rachunków i czytelność panelu','Навигация счетов и читаемость панели','Kontonavigation und Lesbarkeit'],
    'lvl-home':['Floor filters and apartment presentation','Фільтри поверхів і показ квартир','Filtry pięter i prezentacja mieszkań','Фильтры этажей и показ квартир','Etagenfilter und Wohnungsdarstellung'],
    'tavola-nostra':['Menu categories and category overlays','Категорії меню й накладки','Kategorie menu i okna kategorii','Категории меню и окна категорий','Menükategorien und Dialoge'],
    aeternum:['Collection navigation and product presentation','Навігація колекціями й показ продуктів','Nawigacja kolekcji i prezentacja produktów','Навигация коллекциями и показ продуктов','Kollektion und Produktdarstellung'],
    pelagea:['About navigation and responsive content','Навігація «Про нас» й адаптивний контент','Nawigacja „O nas” i treść responsywna','Навигация «О нас» и адаптивный контент','Über-uns-Navigation und responsive Inhalte'],
    'crt-terminal':['Keyboard command input and terminal output','Клавіатурні команди й вивід термінала','Komendy klawiatury i wynik terminala','Клавиатурные команды и вывод терминала','Tastaturbefehle und Terminalausgabe'],
    noir:['Case-file overlay and keyboard access','Вікно кейсу й доступ із клавіатури','Okno sprawy i dostęp z klawiatury','Окно кейса и доступ с клавиатуры','Fallakten-Dialog und Tastaturzugriff']
  };
  const langOrder = ['en','uk','pl','ru','de'];
  const r = key => window.QA_REVIEW(key,lang);
  const dateLabel = value => {
    if(!value)return '—';
    const date=new Date(value+'T12:00:00Z');
    return Number.isNaN(date.getTime())?esc(value):new Intl.DateTimeFormat(lang,{year:'numeric',month:'short',day:'numeric',timeZone:'UTC'}).format(date);
  };
  const caseDate = c => c.portfolioAdded ? esc(r('caseAdded'))+' · '+esc(dateLabel(c.portfolioAdded.date)) : '';
  const fmt = (key,value) => {
    if(typeof value!=='number') return esc(value??'—');
    if(key==='cumulative-layout-shift') return value.toFixed(3);
    if(['performance','accessibility','best-practices','seo'].includes(key)) return Math.round(value)+' / 100';
    if(key.endsWith('-paint')||key.endsWith('-time')||key==='speed-index') return Math.round(value)+' ms';
    return String(Math.round(value));
  };
  const overview={
    'on-off':['Custom neon signage studio with an interactive design configurator.','Студія неонових вивісок з інтерактивним конструктором.','Studio neonów z interaktywnym konfiguratorem.','Студия неоновых вывесок с интерактивным конструктором.','Neonstudio mit interaktivem Konfigurator.'],
    '3345':['Independent record store with a multilingual catalogue and editorial sections.','Музична крамниця з багатомовним каталогом і редакційними розділами.','Niezależny sklep płytowy z wielojęzycznym katalogiem i artykułami.','Независимый магазин пластинок с многоязычным каталогом и статьями.','Unabhängiger Plattenladen mit mehrsprachigem Katalog und Redaktion.'],
    'seve-deve':['Fragrance boutique presenting a collection through interactive product cards.','Парфумерна крамниця з інтерактивними картками колекції.','Butik zapachów z interaktywnymi kartami kolekcji.','Парфюмерный бутик с интерактивными карточками коллекции.','Duftboutique mit interaktiven Produktkarten.'],
    maria:['Apartment discovery website for short stays with language controls.','Сайт пошуку апартаментів для короткого проживання з вибором мови.','Strona wyszukiwania apartamentów na krótkie pobyty.','Сайт поиска апартаментов для краткосрочного проживания с выбором языка.','Website für Kurzzeitwohnungen mit Sprachauswahl.'],
    arced:['Construction services website with a project enquiry selector.','Сайт будівельних послуг із вибором типу проєкту.','Strona usług budowlanych z wyborem rodzaju projektu.','Сайт строительных услуг с выбором типа проекта.','Bauleistungswebsite mit Projektauswahl.'],
    vanta:['Mobile personal-finance design for budgets and spending.','Мобільний фінансовий дизайн для бюджетів і витрат.','Projekt mobilnych finansów osobistych i budżetów.','Мобильный финансовый дизайн для бюджета и расходов.','Mobiles Finanzdesign für Budgets und Ausgaben.'],
    vetra:['Veterinary practice dashboard design for appointments and patient workflows.','Дизайн панелі клініки для прийомів і роботи з пацієнтами.','Projekt panelu kliniki dla wizyt i obsługi pacjentów.','Дизайн панели клиники для приёмов и работы с пациентами.','Dashboard-Design für tierärztliche Termine und Patientenabläufe.'],
    'ellis-olfactory-office':['Fragrance concept with an interactive scent collection.','Парфумерний концепт з інтерактивною колекцією ароматів.','Koncept perfum z interaktywną kolekcją zapachów.','Парфюмерный концепт с интерактивной коллекцией ароматов.','Duftkonzept mit interaktiver Duftkollektion.'],
    'atelier-aureline':['Jewellery portfolio with a gallery and item details.','Портфоліо прикрас із галереєю та деталями виробів.','Portfolio biżuterii z galerią i szczegółami.','Портфолио украшений с галереей и деталями изделий.','Schmuckportfolio mit Galerie und Produktdetails.'],
    'lucent-dentistry':['Dental practice concept with treatment information and expandable FAQ.','Концепт стоматології з описом лікування й розкривним FAQ.','Koncept gabinetu stomatologicznego z opisami i FAQ.','Концепт стоматологии с описанием лечения и раскрываемым FAQ.','Zahnmedizin-Konzept mit Behandlungsinformationen und FAQ.'],
    novahq:['Dashboard concept with search, navigation and data tables.','Концепт панелі з пошуком, навігацією й таблицями.','Koncept panelu z wyszukiwaniem, nawigacją i tabelami.','Концепт панели с поиском, навигацией и таблицами.','Dashboard-Konzept mit Suche, Navigation und Tabellen.'],
    'ellis-bank':['Banking interface concept with account navigation and summaries.','Концепт банківського інтерфейсу з навігацією рахунками.','Koncept bankowości z nawigacją rachunków.','Концепт банковского интерфейса с навигацией счетов.','Banking-Konzept mit Kontonavigation und Übersichten.'],
    'lvl-home':['Residential property concept with floor selection and apartment views.','Концепт житлової нерухомості з вибором поверху й переглядом квартир.','Koncept nieruchomości z wyborem piętra i widokiem mieszkań.','Концепт жилой недвижимости с выбором этажа и просмотром квартир.','Wohnimmobilien-Konzept mit Etagenwahl und Wohnungsansichten.'],
    'tavola-nostra':['Restaurant concept with interactive menu categories.','Концепт ресторану з інтерактивними категоріями меню.','Koncept restauracji z interaktywnymi kategoriami menu.','Концепт ресторана с интерактивными категориями меню.','Restaurant-Konzept mit interaktiven Menükategorien.'],
    aeternum:['Luxury product concept with collection navigation.','Преміальний продуктовий концепт із навігацією колекціями.','Koncept produktów premium z nawigacją kolekcji.','Премиальный продуктовый концепт с навигацией коллекциями.','Luxusprodukt-Konzept mit Kollektionsnavigation.'],
    pelagea:['Immersive editorial concept with dedicated content routes.','Імерсивний редакційний концепт з окремими сторінками.','Koncept redakcyjny z osobnymi stronami treści.','Иммерсивный редакционный концепт с отдельными страницами.','Immersives Editorial-Konzept mit eigenen Inhaltsrouten.'],
    'crt-terminal':['Retro terminal concept controlled through typed commands.','Ретро-термінал із керуванням через текстові команди.','Retroterminal sterowany poleceniami tekstowymi.','Ретро-терминал с управлением через текстовые команды.','Retro-Terminal mit textbasierten Befehlen.'],
    noir:['Interactive detective case file with layered narrative states.','Інтерактивна детективна справа з послідовними станами.','Interaktywna sprawa detektywistyczna z kolejnymi stanami.','Интерактивное детективное дело с последовательными состояниями.','Interaktive Detektivakte mit aufeinanderfolgenden Zuständen.']
  };
  overview['arced-1']=['Tile services website with a project type selector.','Сайт монтажу плитки з вибором типу проєкту.','Strona usług glazurniczych z wyborem projektu.','Сайт плиточных работ с выбором типа проекта.','Fliesenservice-Website mit Projekttypauswahl.'];
  const designReview={
    vanta:['The supplied overview shows a balance, trend chart, budget bars and transaction placeholders. Axis labels and numeric budget values are not visible in this image. Review the chart legend, units and transaction detail states with the design owner.','На наданому екрані є баланс, графік, бюджетні індикатори й місця транзакцій. Підписи осей і числові значення бюджету не видно. Варто перевірити легенду, одиниці та деталі транзакцій.','Ekran pokazuje saldo, wykres, paski budżetu i miejsca transakcji. Etykiety osi i wartości budżetu nie są widoczne. Sprawdź legendę, jednostki i szczegóły transakcji.','На предоставленном экране видны баланс, график, полосы бюджета и места для транзакций. Подписи осей и числовые значения бюджета не видны. Стоит проверить легенду, единицы и детали транзакций.','Die Übersicht zeigt Saldo, Verlauf, Budgetbalken und Transaktionsplätze. Achsenbeschriftungen und numerische Budgetwerte sind nicht sichtbar. Legende, Einheiten und Transaktionsdetails prüfen.'],
    vetra:['The supplied dashboard shows appointments, a patient queue and follow-up reminders with status labels. The image cannot establish keyboard order, privacy controls or scheduling conflicts. Review these states in a safe build with synthetic patient data.','На екрані є прийоми, черга пацієнтів і нагадування зі статусами. Зображення не підтверджує порядок фокусу, приватність чи конфлікти розкладу. Перевірте їх на безпечній збірці зі штучними даними.','Panel pokazuje wizyty, kolejkę i przypomnienia z etykietami statusu. Obraz nie potwierdza kolejności fokusu, prywatności ani konfliktów terminów. Sprawdź je na bezpiecznej wersji z danymi syntetycznymi.','На экране показаны приёмы, очередь пациентов и напоминания со статусами. Изображение не подтверждает порядок фокуса, приватность и конфликты расписания. Проверьте эти состояния в безопасной сборке с синтетическими данными.','Das Dashboard zeigt Termine, Warteschlange und Erinnerungen mit Status. Das Bild belegt keine Fokusreihenfolge, Datenschutzkontrollen oder Terminkonflikte. Diese Zustände in einem sicheren Build mit Testdaten prüfen.']
  };
  const assertions={
    'on-off':['Select red and verify the configurator selection state changes.','Вибрати червоний і перевірити зміну стану конструктора.','Wybierz czerwony i sprawdź zmianę stanu konfiguratora.','Выбрать красный и проверить изменение состояния конструктора.','Rot auswählen und den geänderten Auswahlzustand prüfen.'],
    '3345':['Open EN and verify the URL contains /en/.','Відкрити EN і перевірити /en/ в URL.','Otwórz EN i sprawdź /en/ w adresie.','Открыть EN и проверить /en/ в URL.','EN öffnen und /en/ in der URL prüfen.'],
    'seve-deve':['Select BOISÉ and verify the filter state changes.','Вибрати BOISÉ й перевірити зміну стану фільтра.','Wybierz BOISÉ i sprawdź zmianę stanu filtra.','Выбрать BOISÉ и проверить изменение состояния фильтра.','BOISÉ wählen und den Filterzustand prüfen.'],
    maria:['Select EN and verify the English apartment selector appears.','Вибрати EN й перевірити англомовний вибір квартири.','Wybierz EN i sprawdź angielski wybór mieszkania.','Выбрать EN и проверить англоязычный выбор квартиры.','EN wählen und die englische Wohnungsauswahl prüfen.'],
    arced:['Select Concrete driveway and verify the selector value.','Вибрати Concrete driveway і перевірити значення.','Wybierz Concrete driveway i sprawdź wartość.','Выбрать Concrete driveway и проверить значение.','Concrete driveway wählen und den Auswahlwert prüfen.'],
    'arced-1':['Select Bathroom tile installation and verify the selector value.','Вибрати Bathroom tile installation і перевірити значення.','Wybierz Bathroom tile installation i sprawdź wartość.','Выбрать Bathroom tile installation и проверить значение.','Bathroom tile installation wählen und den Auswahlwert prüfen.'],
    'ellis-olfactory-office':['Select IRIS and verify the scent control state changes.','Вибрати IRIS і перевірити зміну стану.','Wybierz IRIS i sprawdź zmianę stanu.','Выбрать IRIS и проверить изменение состояния.','IRIS wählen und den geänderten Zustand prüfen.'],
    'atelier-aureline':['Open Celestial Shoulder and verify the detail is visible.','Відкрити Celestial Shoulder і перевірити деталі.','Otwórz Celestial Shoulder i sprawdź szczegóły.','Открыть Celestial Shoulder и проверить детали.','Celestial Shoulder öffnen und Details prüfen.'],
    'lucent-dentistry':['Expand the treatment-price FAQ and verify aria-expanded=true.','Розгорнути FAQ про ціну й перевірити aria-expanded=true.','Rozwiń FAQ ceny i sprawdź aria-expanded=true.','Раскрыть FAQ о цене и проверить aria-expanded=true.','Preis-FAQ öffnen und aria-expanded=true prüfen.'],
    novahq:['Enter Revenue in search and verify the input value.','Ввести Revenue й перевірити значення пошуку.','Wpisz Revenue i sprawdź wartość pola.','Ввести Revenue и проверить значение поиска.','Revenue eingeben und den Suchwert prüfen.'],
    'ellis-bank':['Open Accounts and verify the Accounts heading.','Відкрити Accounts і перевірити заголовок.','Otwórz Accounts i sprawdź nagłówek.','Открыть Accounts и проверить заголовок.','Accounts öffnen und die Überschrift prüfen.'],
    'lvl-home':['Select Floors 5–8 and verify the filter value.','Вибрати Floors 5–8 і перевірити значення.','Wybierz Floors 5–8 i sprawdź wartość.','Выбрать Floors 5–8 и проверить значение.','Floors 5–8 wählen und den Filterwert prüfen.'],
    'tavola-nostra':['Open Second Courses and verify the close control is visible.','Відкрити Second Courses і перевірити кнопку закриття.','Otwórz Second Courses i sprawdź przycisk zamknięcia.','Открыть Second Courses и проверить кнопку закрытия.','Second Courses öffnen und die Schaltfläche zum Schließen prüfen.'],
    aeternum:['Open COLLECTIONS and verify the passage gallery appears.','Відкрити COLLECTIONS і перевірити галерею переходів.','Otwórz COLLECTIONS i sprawdź galerię przejść.','Открыть COLLECTIONS и проверить галерею переходов.','COLLECTIONS öffnen und die Galerie prüfen.'],
    pelagea:['Open ABOUT and verify the /about/ route.','Відкрити ABOUT і перевірити маршрут /about/.','Otwórz ABOUT i sprawdź trasę /about/.','Открыть ABOUT и проверить маршрут /about/.','ABOUT öffnen und die /about/-Route prüfen.'],
    'crt-terminal':['Type help and verify AVAILABLE COMMANDS appears.','Ввести help і перевірити AVAILABLE COMMANDS.','Wpisz help i sprawdź AVAILABLE COMMANDS.','Ввести help и проверить AVAILABLE COMMANDS.','help eingeben und AVAILABLE COMMANDS prüfen.'],
    noir:['Open the case file and verify CLOSE FILE is visible.','Відкрити справу й перевірити CLOSE FILE.','Otwórz akta i sprawdź CLOSE FILE.','Открыть дело и проверить CLOSE FILE.','Fallakte öffnen und CLOSE FILE prüfen.']
  };
  const statusKeys = {Passed:'passed',Failed:'failed',Warning:'warning',Skipped:'skipped',Incomplete:'incomplete',Error:'error'};
  const categoryKeys = {Functional:'functional',Responsive:'responsive',Accessibility:'accessibility',Performance:'performance',SEO:'seo','Console & Network':'network',Visual:'visual'};
  const esc = x => String(x ?? '').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let lang = new URLSearchParams(location.search).get('lang') || localStorage.getItem('yana-ellis-language') || 'en';
  if (!languages[lang]) lang='en';
  const t = k => ['bug','code','scroll','reports'].includes(k) ? window.QA_REVIEW(k,lang) : (strings[lang].split('|')[keys.indexOf(k)] || strings.en.split('|')[keys.indexOf(k)] || k);
  const status = s => t(statusKeys[s] || 'unknown');
  const badge = s => '<span class="badge '+esc(s.toLowerCase())+'">'+esc(status(s))+'</span>';
  const f = id => esc((focus[id] || [id])[langOrder.indexOf(lang)] || (focus[id] || [id])[0]);
  const data = window.QA_DATA || [], id=document.body.dataset.project;
  const app=document.getElementById('app');
  const languageSelect = () => '<label class="lang">'+esc(t('language'))+' <select id="language">'+Object.entries(languages).map(([k,v])=>'<option value="'+k+'" '+(k===lang?'selected':'')+'>'+v+'</option>').join('')+'</select></label>';
  const caseHref = c => '../../'+c.casePath;
  const metric = (n,label) => '<div class="metric"><strong>'+esc(n)+'</strong><span>'+esc(t(label))+'</span></div>';
  const section = (id,title,body) => '<section id="'+id+'"><h2>'+esc(t(title))+'</h2>'+body+'</section>';
  const table = (headers,rows) => '<div class="table-wrap"><table><thead><tr>'+headers.map(h=>'<th scope="col">'+esc(t(h))+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
  const distribution = v => {
    const total=Object.values(v).reduce((a,b)=>a+b,0);
    if(!total)return '';
    const label=Object.entries(v).map(([s,n])=>status(s)+' '+n).join(', ');
    return '<div class="distribution" role="img" aria-label="'+esc(label)+'">'+Object.entries(v).map(([s,n])=>'<span class="'+esc(s.toLowerCase())+'" style="width:'+n/total*100+'%"></span>').join('')+'</div>';
  };
  const impact = s => ['minor','moderate','serious','critical'].includes(s)?t(s):s;
  function guidance(rule) {
    if(rule==='image-redundant-alt') return esc(r('altFix'));
    if(rule==='landmark-unique') return esc(r('landmarkFix'));
    const groups = [
      [/contrast/,['Adjust foreground and background tokens, then rerun contrast checks.','Змініть кольори тексту й тла та повторіть перевірку.','Zmień kolory tekstu i tła, a następnie sprawdź kontrast.','Измените цвета текста и фона, затем повторите проверку контраста.','Text- und Hintergrundfarben anpassen und Kontrast erneut prüfen.']],
      [/name|label|alt|header/,['Provide a meaningful accessible name matching the visible label where applicable.','Додайте змістовну доступну назву, що відповідає видимому підпису.','Dodaj znaczącą nazwę dostępną zgodną z widoczną etykietą.','Добавьте содержательное доступное имя, соответствующее видимой подписи.','Aussagekräftigen zugänglichen Namen passend zur sichtbaren Beschriftung ergänzen.']],
      [/focus|nested|aria|button/,['Inspect semantics and keyboard focus order. Use native controls and remove conflicting interaction semantics.','Перевірте семантику й порядок фокусу. Використайте нативні елементи без конфліктів.','Sprawdź semantykę i kolejność fokusu. Użyj natywnych elementów sterujących.','Проверьте семантику и порядок фокуса. Используйте нативные элементы без конфликтов.','Semantik und Fokusreihenfolge prüfen. Native Bedienelemente verwenden.']],
      [/region|landmark/,['Review landmark structure and give repeated regions distinct accessible names.','Перевірте структуру орієнтирів і надайте повторюваним областям різні назви.','Sprawdź strukturę obszarów i nadaj powtarzanym regionom różne nazwy.','Проверьте структуру ориентиров и дайте повторяющимся областям разные имена.','Landmark-Struktur prüfen und wiederholte Bereiche eindeutig benennen.']],
      [/skip/,['Point the skip link to an existing focusable destination.','Спрямуйте посилання пропуску на наявний фокусований елемент.','Skieruj odnośnik pomijający do istniejącego elementu z fokusem.','Направьте ссылку пропуска на существующий фокусируемый элемент.','Sprunglink auf ein vorhandenes fokussierbares Ziel setzen.']]
    ];
    return esc((groups.find(([re])=>re.test(rule))?.[1] || groups[2][1])[langOrder.indexOf(lang)]);
  }
  function projectPage(c) {
    const ps=c.products, checks=ps.flatMap(p=>p.checks), finds=ps.flatMap(p=>p.findings), funcs=ps.flatMap(p=>[...p.functional,...(p.localFunctional||[])]);
    const warnings=checks.filter(x=>x.status==='Warning').length;
    const confirmed=ps.reduce((n,p)=>n+(p.bugs||[]).length,0);
    const dates=ps.map(p=>p.date).filter(Boolean);
    let body='<header class="top"><a class="brand" href="../index.html">E / '+esc(t('portfolio'))+'</a><div class="tools">'+languageSelect()+'<button id="print">'+esc(t('print'))+'</button></div></header>';
    body+='<main class="page"><div class="eyebrow">ELLIS QA 2.0 · '+esc(t('report'))+' · v1.0</div><h1>'+esc(c.name)+'</h1><p class="lead">'+esc(overview[c.id]?.[langOrder.indexOf(lang)]||f(c.id))+'</p>'+(c.portfolioAdded?'<p class="muted">'+caseDate(c)+' · <a href="https://github.com/yanyoellis/Yana-Ellis/commit/'+esc(c.portfolioAdded.commit)+'">Git '+esc(c.portfolioAdded.commit.slice(0,7))+'</a></p>':'')+'<div class="actions"><a href="'+esc(caseHref(c))+'">← '+esc(t('case'))+'</a><a href="../index.html">'+esc(t('portfolio'))+' ↗</a></div>';
    if(!ps.length) {
      body+=section('scope','scope','<p>'+f(c.id)+'</p><p>'+esc(t('designText'))+'</p>')+section('design','design','<p>'+esc(designReview[c.id]?.[langOrder.indexOf(lang)]||'')+'</p>')+section('limits','limits','<p>'+esc(t('designNeed'))+'</p>');
      return body+'</main>';
    }
    body+=section('summary','summary','<div class="metrics">'+metric(ps.length,'runs')+metric(checks.length,'checks')+metric(funcs.length,'scenarios')+metric(finds.length,'findings')+metric(confirmed,'confirmed')+metric(warnings,'warnings')+'</div><p class="muted">'+esc(t('date'))+' · '+esc(dates.map(dateLabel).join(' · '))+'</p>');
    body+='<div class="summary-notes">'+ps.map(p=>{
      const failed=p.checks.filter(x=>['Failed','Error'].includes(x.status));
      const categories=[...new Set(failed.map(x=>x.category))];
      return '<p><b>'+esc(p.name)+' · '+esc(r('run'))+'</b> '+badge(p.status||'Incomplete')+
        (failed.length?' · '+esc(r('failedChecks'))+' '+failed.length+' · '+categories.map(k=>esc(t(categoryKeys[k]||k))).join(', '):'')+'</p>'+
        (failed.length?'<details><summary>'+esc(t('methods'))+'</summary><ul>'+failed.map(x=>'<li>'+esc(x.name)+'</li>').join('')+'</ul></details>':'')+
        ((p.bugs||[]).length?'<p><a href="#bug-'+esc(p.id)+'">'+esc(r('bug'))+' →</a></p>':'');
    }).join('')+'</div>';
    body+='<div class="summary-notes"><p>'+f(c.id)+' · '+esc(t('scopeText'))+'</p>'+
      '<p>'+esc(r('scenario'))+' · '+esc(t('passed'))+' '+funcs.filter(x=>x.status==='Passed').length+' / '+funcs.length+'</p>'+
      '<p>'+esc(r('runNote'))+' '+esc(r('findingsNote'))+'</p><p>'+esc(r('confirmedNote'))+'</p></div>';
    body+='<nav class="toc" aria-label="'+esc(t('coverage'))+'">'+['scope','coverage','functional','accessibility','performance','evidence','limits'].map(x=>'<a href="#'+x+(['scope','limits'].includes(x)?'':'-'+ps[0].id)+'">'+esc(t(x))+'</a>').join('')+'</nav>';
    body+=section('scope','scope','<p><b>'+esc(t('focus'))+'</b> · '+f(c.id)+'</p><p>'+esc(t('scopeText'))+'</p><p>'+esc(t('manual'))+' · '+esc(t('reviewText'))+'</p>');
    for(const p of ps) {
      body+='<article class="product"><h3>'+esc(p.name)+'</h3><p class="muted">'+esc(p.date)+' · ELLIS QA 2.0 · '+esc(p.runId)+'</p>';
      body+=section('environment-'+p.id,'profile','<p><a href="'+esc(p.url)+'" target="_blank" rel="noopener noreferrer">'+esc(p.url)+'</a></p><p>Windows · Playwright · axe-core · ELLIS QA 2.0 · '+esc(p.duration??'—')+' ms</p>');
      body+=section('coverage-'+p.id,'coverage','<p>'+esc(r('countsNote'))+'</p>'+table(['category','status','checks'],Object.entries(p.categories).map(([k,v])=>[esc(t(categoryKeys[k]||k)),Object.entries(v).map(([s,n])=>badge(s)+' × '+n).join(' ')+distribution(v),String(Object.values(v).reduce((a,b)=>a+b,0))]))+
        (p.id==='on-off'&&p.bugs?.some(b=>b.type==='horizontal-overflow')?'<p class="summary-notes"><b>'+esc(t('responsive'))+'</b> · '+esc(r('coverageResponsive'))+' <a href="#bug-on-off">'+esc(r('bug'))+' →</a></p>':''));
      body+=section('functional-'+p.id,'functional','<p>'+f(p.id)+'</p>'+table(['browser','assertion','result'],p.functional.map(x=>[esc(x.browser),esc(assertions[p.id]?.[langOrder.indexOf(lang)]||x.name||''),badge(x.status)+(x.reason?'<br><code>'+esc(x.reason)+'</code>':'')]))+
        (p.localFunctional?.length?'<p>'+esc(t('profile'))+' · localhost · Playwright</p>'+table(['browser','status'],p.localFunctional.map(x=>[esc(x.browser),badge(x.status)+(x.reason?'<br><code>'+esc(x.reason)+'</code>':'')])):'')+
        (p.studio?.status?'<p>ELLIS QA 2.0 · Automation Studio · '+badge(p.studio.status)+'</p>':''));
      body+=section('responsive-'+p.id,'responsive','<p>'+esc(r('layout'))+' · '+esc(r(p.layoutAssessment==='issue'?'layoutIssue':'layoutOK'))+'</p>'+
        table(['browser','viewport','http','overflow','scroll','images'],p.profiles.map(x=>[esc(x.browser+' '+(x.version||'')),esc(x.width+' × '+x.height),esc(x.http??'—'),x.complete?esc(t(x.overflow?'yes':'no')):badge('Incomplete')+(x.reason?'<br><code>'+esc(x.reason)+'</code>':''),x.scrollWidth!=null?esc(x.scrollWidth+' px'):'—',x.complete?esc(x.images+' / '+x.brokenImages):'—'])));
      for(const bug of p.bugs||[]){
        if(bug.type!=='horizontal-overflow')continue;
        body+=section('bug-'+p.id,'bug','<div class="bug-card"><p><b>'+esc(bug.id)+'</b> · '+esc(r('severity'))+' · '+esc(r('severityValue'))+'</p>'+
          '<p><b>'+esc(r('environment'))+'</b> · '+esc(r('bugEnv'))+'</p><h3>'+esc(r('steps'))+'</h3><ol>'+r('bugSteps').split(' ~').map(x=>'<li>'+esc(x.trim())+'</li>').join('')+'</ol>'+
          '<p><b>'+esc(r('expected'))+'</b> · '+esc(r('bugExpected'))+'</p><p><b>'+esc(r('actual'))+'</b> · '+esc(r('bugActual'))+'</p>'+
          '<p><b>'+esc(r('retest'))+'</b> · '+esc(r('bugRetest'))+'</p><p><a href="../tests/responsive.spec.cjs">Playwright · ONOFF-RESP-001</a></p><figure><button class="zoom" data-src="'+esc(bug.evidence)+'"><img loading="lazy" src="'+esc(bug.evidence)+'" alt="'+esc(r('bug'))+'"></button><figcaption>Chromium · 360 × 800</figcaption></figure></div>');
      }
      if(p.id==='on-off'&&p.review?.interaction){
        body+=section('assertion-'+p.id,'code','<p>'+esc(r('codeNote'))+'</p><pre><code>'+esc(window.QA_COLOR_ASSERTION)+'</code></pre>'+
          table(['browser','result'],p.review.interaction.map(x=>[esc(x.browser),badge(x.assertion)]))+
          '<p><a href="../tests/portfolio.spec.cjs">Playwright · portfolio.spec.cjs</a></p>');
      }
      body+=section('accessibility-'+p.id,'accessibility','<p>'+esc(t('reviewText'))+'</p>'+ (p.findings.length?table(['rule','impact','elements','fix'],p.findings.map(x=>['<code>'+esc(x.rule)+'</code>',esc(impact(x.impact)),esc(x.nodes),guidance(x.rule)])):'<p>'+esc(t('none'))+'</p>')+'<details><summary>'+esc(t('reproduce'))+'</summary><p>ELLIS QA 2.0 → Chromium → Laptop / Mobile → axe-core. '+esc(t('retest'))+'.</p></details>');
      for(const x of p.findings.filter(x=>x.reproduced)){
        body+='<details open><summary>'+esc(r('manual'))+' · <code>'+esc(x.rule)+'</code></summary><p>'+esc(t('reproduce'))+' · Chromium · 1440 × 900 · <code>'+esc(x.target)+'</code></p>'+
          (x.contrast?'<p>'+esc(t('metric'))+' · '+esc(x.contrast.contrastRatio)+':1 · '+esc(x.contrast.fgColor)+' / '+esc(x.contrast.bgColor)+' · '+esc(x.contrast.expectedContrastRatio)+'</p>':'')+
          '<p>'+esc(t('fix'))+' · '+guidance(x.rule)+'</p><p>'+esc(t('retest'))+' · axe-core</p></details>';
      }
      let perf=p.lighthouse?'<p>'+esc(t('lab'))+' · Lighthouse '+esc(p.lighthouse.version)+' · n='+p.lighthouse.repeats+'</p>'+table(['metric','score'],Object.entries({...p.lighthouse.scores,...p.lighthouse.metrics}).map(([k,v])=>['<code>'+esc(k)+'</code>',fmt(k,v)])):'<p>Lighthouse · '+esc(t('notMeasured'))+'</p>';
      if(p.timing?.navigation?.length) perf+='<p>Playwright · '+esc(t('profile'))+' 1440 × 900 · n=1</p>'+table(['metric','result'],[
        ['DOMContentLoaded (ms)',esc(Math.round(p.timing.navigation[0].domContentLoadedEventEnd||0)+' ms')],
        ['load (ms)',esc(Math.round(p.timing.navigation[0].loadEventEnd||0)+' ms')],
        [esc(t('requests')),esc(p.timing.requests)],[esc(t('transfer'))+' (bytes)',esc(p.timing.transferBytes+' B')]
      ]);
      body+=section('performance-'+p.id,'performance',perf);
      if(p.seo && !p.seo.error){
        const fields=['title','description','canonical','robots','openGraph','twitter','structuredData','hreflang'];
        body+=section('seo-'+p.id,'seo','<p>HTML · HTTP '+esc(p.seo.http)+' · H1: '+esc(p.seo.h1)+'</p>'+table(['metric','result'],fields.map(k=>['<code>'+esc(k)+'</code>',esc(t(p.seo[k]?'yes':'no'))])));
      }
      body+=section('network-'+p.id,'network','<p>'+esc(t('networkText'))+'</p><p><b>'+esc(r('networkReview'))+'</b> · '+esc(r(p.review?.network==='cloudflare-policy-blocked'?'networkPolicy':'networkUnknown'))+'</p>'+table(['browser','events','blocked'],p.profiles.map(x=>[esc(x.browser+' · '+x.size),esc(x.events),esc(x.blocked)])));
      body+=section('evidence-'+p.id,'evidence','<p>'+esc(t('visualText'))+'</p><div class="shots">'+p.screenshots.map(x=>'<figure><button class="zoom" data-src="'+esc(x.src)+'"><img loading="lazy" src="'+esc(x.src)+'" alt="'+esc(p.name+' '+x.viewport)+'"></button><figcaption>'+esc(x.browser+' · '+x.width+' × '+x.height+' · '+x.timestamp)+(x.type==='Local source capture'?' · '+esc(t('profile'))+' · localhost':'')+'</figcaption></figure>').join('')+'</div>');
      body+=section('recommendations-'+p.id,'recommendations',p.findings.length?'<ol>'+p.findings.map(x=>'<li><code>'+esc(x.rule)+'</code> — '+guidance(x.rule)+'</li>').join('')+'</ol>':'<p>'+esc(t('manual'))+'</p>');
      body+='<details><summary>'+esc(t('methods'))+'</summary>'+table(['source','status','result'],p.checks.map(x=>[esc(x.name),badge(x.status),esc(x.actual||'—')]))+'</details></article>';
    }
    body+=section('limits','limits','<p>'+esc(t('scopeText'))+'</p><p>'+esc(t('reviewText'))+'</p><p>'+esc(t('visualText'))+'</p><p>'+esc(t('networkText'))+'</p>');
    body+='<footer><a href="'+esc(caseHref(c))+'">← '+esc(t('case'))+'</a></footer></main><dialog id="lightbox"><button id="close">'+esc(t('close'))+'</button><img alt=""></dialog>';
    return body;
  }
  function portfolio() {
    return '<header class="top"><span class="brand">E / ELLIS QA</span>'+languageSelect()+'</header><main class="page"><div class="eyebrow">ELLIS QA 2.0</div><h1>'+esc(t('portfolio'))+'</h1><div class="metrics">'+metric(data.length,'reports')+metric(data.reduce((n,c)=>n+c.products.length,0),'runs')+metric(data.flatMap(c=>c.products).reduce((n,p)=>n+p.checks.length,0),'checks')+'</div><div class="filters"><input id="search" type="search" placeholder="'+esc(t('search'))+'" aria-label="'+esc(t('search'))+'"><select id="filter" aria-label="'+esc(t('category'))+'"><option value="">'+esc(t('all'))+'</option><option value="web">'+esc(t('functional'))+'</option><option value="design">'+esc(t('design'))+'</option></select></div><div class="cards">'+data.map(c=>'<article class="card" data-kind="'+(c.products.length?'web':'design')+'" data-name="'+esc(c.name.toLowerCase())+'"><p class="eyebrow">'+esc(lang==='en'?c.category:t(c.products.length?'functional':'design'))+'</p><h2>'+esc(c.name)+'</h2><p>'+f(c.id)+'</p><p class="muted">'+(caseDate(c) || esc(t('design')))+'</p><div class="actions"><a href="'+esc(c.id+'/index.html')+'">'+esc(t('open'))+' ↗</a><a href="../'+esc(c.casePath)+'">'+esc(t('case'))+'</a></div></article>').join('')+'</div><p id="empty" hidden>'+esc(t('noResults'))+'</p></main>';
  }
  function render() {
    document.documentElement.lang=lang;
    const c=data.find(x=>x.id===id);
    app.innerHTML=c?projectPage(c):portfolio();
    document.getElementById('language').onchange=e=>{
      lang=e.target.value;localStorage.setItem('yana-ellis-language',lang);
      const u=new URL(location.href);u.searchParams.set('lang',lang);history.replaceState(null,'',u);render();
    };
    document.getElementById('print')?.addEventListener('click',()=>window.print());
    const dlg=document.getElementById('lightbox');
    document.querySelectorAll('.zoom').forEach(b=>b.onclick=()=>{dlg.querySelector('img').src=b.dataset.src;dlg.showModal();});
    document.getElementById('close')?.addEventListener('click',()=>dlg.close());
    const filter=()=>{
      const q=document.getElementById('search').value.toLowerCase(),k=document.getElementById('filter').value;
      let n=0;document.querySelectorAll('.card').forEach(el=>{el.hidden=!(el.dataset.name.includes(q)&&(!k||el.dataset.kind===k));if(!el.hidden)n++;});
      document.getElementById('empty').hidden=!!n;
    };
    document.getElementById('search')?.addEventListener('input',filter);
    document.getElementById('filter')?.addEventListener('change',filter);
  }
  render();
})();
