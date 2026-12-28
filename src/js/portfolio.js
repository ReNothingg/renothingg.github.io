(() => {
  const resaveProject = {
    title: 'ReSave',
    category: 'Telegram-бот для скачивания видео, музыки и фото',
    media: [
      'public/project/resave/start.webp',
      'public/project/resave/format.webp',
      'public/project/resave/help.webp',
      'public/project/resave/queue.webp',
    ],
    showFullSize: true,
    linkLabel: 'Открыть бота в Telegram ↗',
  };

  const masterPaySections = [
    ['Обзор', [
      ['web-month', 'Оборот за месяц · зимняя тема'],
      ['web-analytics', 'Конверсия и статистика трейдеров'],
      ['web-alerts', 'Уведомления в кабинете'],
      ['web-settings-full', 'Telegram и безопасность'],
    ]],
    ['Бот', [
      ['bot-menu', 'Меню администратора · Telegram'],
      ['bot-profile', 'Профиль @mastermindpaybot'],
      ['bot-confirm', 'Подтверждённый запрос на вход'],
    ]],
    ['Mini App', [
      ['tg-mini', 'Сводка администратора'],
      ['tg-payout', 'Проверка выплат и PDF-чеков'],
      ['tg-new-out', 'Новая выплата'],
      ['tg-filters', 'История входящих платежей'],
      ['tg-payin-filter', 'Фильтры по банку, мерчанту и датам'],
      ['tg-stats', 'Отчёт за неделю'],
      ['tg-topups', 'Проверка пополнений и доливов'],
      ['tg-disputes', 'Открытые и решённые споры'],
      ['tg-settings', 'Двухфакторная защита и автовход'],
      ['tg-callback', 'Доставка событий мерчанту'],
      ['tg-more', 'Разделы кабинета в Telegram'],
    ]],
    ['Платежи', [
      ['web-payin-full', 'Очередь входящих платежей'],
      ['web-payin-filter', 'Поиск и фильтры PayIn'],
      ['web-create', 'Создание PayIn'],
      ['web-create-out', 'Выплата на карту, телефон или счёт'],
      ['desk-payout-filter', 'Карточки PayOut на проверке'],
      ['web-disputes-full', 'Арбитражи · поиск по заявке'],
    ]],
    ['Управление', [
      ['desk-merchant', 'Подключение мерчанта и тарифы'],
      ['web-team-full', 'Роли и статус сотрудников'],
      ['desk-team', 'Создание команды и выбор руководителя'],
      ['desk-member-final', 'Настройки участника команды'],
      ['web-req-full', 'Лимиты и доступность реквизитов'],
      ['desk-req', 'Банк, лимиты и таймер приёма'],
      ['web-finance-full', 'Рабочий баланс, резерв и выводы'],
      ['web-journal-full', 'Журнал действий'],
    ]],
    ['Интеграции', [
      ['web-connect-full', 'Подключение и методы API'],
      ['web-inx', 'Интеграция inXpay'],
      ['web-callbacks', 'Журнал доставки callback'],
    ]],
    ['Сайт', [
      ['public-login', 'Вход по паролю'],
      ['public-token', 'Вход по токену'],
      ['public-payin', 'Приём платежей'],
      ['public-payout', 'Выплаты по СБП, на карты и счета'],
      ['public-traders', 'Условия работы для трейдеров'],
    ]],
    ['API', [
      ['public-docs', 'Merchant API · начало работы'],
      ['public-in-api', 'Создание входящего платежа'],
      ['public-outapi3', 'Запрос выплаты и повторная отправка'],
      ['public-receipts', 'Загрузка чека к платежу'],
      ['public-stat3', 'Статусы платежей'],
      ['public-callback', 'События и проверка подписи'],
      ['public-err3', 'Ошибки и API для доливщика'],
    ]],
    ['Видео', [
      ['movie', 'Обзор Mini App · демоданные · 1:15'],
    ]],
  ];
  const masterPaySlides = masterPaySections.flatMap(([, slides]) => slides);
  const masterPay = {
    title: 'MasterMindPay',
    slug: 'masterpay',
    category: 'Платёжная платформа · 1 160 $ · 37 дней',
    description: 'Веб-кабинет, Telegram-бот, Mini App и API. На снимках скрыты личные данные и суммы операций.',
    showFullSize: true,
    videoPoster: 'public/client-cases/masterpay-telegram.webp',
    groups: masterPaySections.map(([label, slides]) => ({
      label,
      index: masterPaySlides.indexOf(slides[0]),
    })),
    media: masterPaySlides.map(([file]) => file === 'movie'
      ? 'public/client-cases/masterpay-mini.mp4'
      : `public/client-cases/mastermindpay/${file}.webp`),
    captions: masterPaySlides.map(([, caption]) => caption),
  };

  const portfolioItems = [
    masterPay,
    {
      title: 'RusStav',
      slug: 'russtav',
      category: 'Telegram + Chrome · 275 $ · 4⭐',
      description: 'Бот следит за коэффициентами до начала матча и в лайве. В чате можно настроить уведомления и посмотреть историю. Расширение Chrome показывает, где нужен вход, и открывает нужную вкладку. Отбор матчей — [скрыто по требованию заказчика].',
      fit: 'contain',
      showFullSize: true,
      media: [
        'public/client-cases/russtav-panel.webp',
        'public/client-cases/russtav-settings.webp',
        'public/client-cases/russtav-extension.webp',
        'public/client-cases/russtav-chrome-card.webp',
      ],
      captions: [
        'Панель бота',
        'Фильтры матчей',
        'Подключения',
        'Расширение',
      ],
    },
    {
      title: 'KassaParser',
      slug: 'kassaparser',
      category: 'Telegram-бот · 10 000 ₽ · 2 дня',
      description: 'Оператор пишет «сбп 7500» в рабочей группе и получает реквизиты со сроком оплаты. Даже если суммы совпадают, бот находит нужную заявку по ID или ответу на карточку, передаёт чек и сообщает результат. В балансе оператора видны успешные оплаты и заявки на вывод.',
      fit: 'contain',
      showFullSize: true,
      media: [
        'public/client-cases/kassaparser-order.webp',
        'public/client-cases/kassaparser-start.webp',
        'public/client-cases/kassaparser-active.webp',
        'public/client-cases/kassaparser-receipt.webp',
        'public/client-cases/kassaparser-balance.webp',
      ],
      captions: [
        'Реквизиты для оплаты по СБП',
        'Команды оператора',
        'Выбор активной заявки',
        'Привязка PDF-чека',
        'Баланс и вывод средств',
      ],
    },
    {
      title: 'ClipFlow',
      category: 'Telegram-бот для нарезки видео · 100 $ · 8d',
      media: [
        'public/client-cases/clipflow-bot.webp',
        'public/client-cases/clipflow-group.webp',
        'public/client-cases/clipflow-accounts.webp',
        'public/client-cases/clipflow-youtube-channel.webp',
        'public/client-cases/clipflow-youtube-shorts.webp',
      ],
      captions: [
        'Главный экран бота',
        'Предпросмотр клипа в группе',
        'Аккаунты и площадки группы',
        'Канал YouTube',
        'Серия опубликованных Shorts',
      ],
    },
    {
      title: 'RICO QR Grab — AutoPay',
      category: 'Telegram-бот и Android-приложение',
      fit: 'contain',
      media: [
        'public/client-cases/rico-autopay-notifications.webp',
        'public/client-cases/rico-autopay-payment.webp',
      ],
    },
    {
      title: 'In the Mine',
      category: 'Симулятор добычи и автоматизации · Unity · Android',
      fit: 'contain',
      cover: 'public/client-cases/in-the-mine/tablet-10-inch/01-mine.webp',
      showFullSize: true,
      groups: [
        { index: 0, label: "Телефоны" },
        { index: 8, label: "Планшеты 7″" },
        { index: 16, label: "Планшеты 10″" },
        { index: 24, label: "Раскладушки" },
      ],
      media: [
        "public/client-cases/in-the-mine/phone/01-mine.webp",
        "public/client-cases/in-the-mine/phone/02-forest.webp",
        "public/client-cases/in-the-mine/phone/03-factory.webp",
        "public/client-cases/in-the-mine/phone/04-workbench.webp",
        "public/client-cases/in-the-mine/phone/05-blueprint.webp",
        "public/client-cases/in-the-mine/phone/06-furnace.webp",
        "public/client-cases/in-the-mine/phone/07-warehouse.webp",
        "public/client-cases/in-the-mine/phone/08-achievements.webp",
        "public/client-cases/in-the-mine/tablet-7-inch/01-mine.webp",
        "public/client-cases/in-the-mine/tablet-7-inch/02-forest.webp",
        "public/client-cases/in-the-mine/tablet-7-inch/03-factory.webp",
        "public/client-cases/in-the-mine/tablet-7-inch/04-garden.webp",
        "public/client-cases/in-the-mine/tablet-7-inch/05-blueprint.webp",
        "public/client-cases/in-the-mine/tablet-7-inch/06-furnace.webp",
        "public/client-cases/in-the-mine/tablet-7-inch/07-generator.webp",
        "public/client-cases/in-the-mine/tablet-7-inch/08-achievements.webp",
        "public/client-cases/in-the-mine/tablet-10-inch/01-mine.webp",
        "public/client-cases/in-the-mine/tablet-10-inch/02-forest.webp",
        "public/client-cases/in-the-mine/tablet-10-inch/03-factory.webp",
        "public/client-cases/in-the-mine/tablet-10-inch/04-garden.webp",
        "public/client-cases/in-the-mine/tablet-10-inch/05-blueprint.webp",
        "public/client-cases/in-the-mine/tablet-10-inch/06-furnace.webp",
        "public/client-cases/in-the-mine/tablet-10-inch/07-generator.webp",
        "public/client-cases/in-the-mine/tablet-10-inch/08-achievements.webp",
        "public/client-cases/in-the-mine/foldables/01-inner-square-mine.webp",
        "public/client-cases/in-the-mine/foldables/02-inner-wide-blueprint.webp",
        "public/client-cases/in-the-mine/foldables/03-outer-forest.webp",
        "public/client-cases/in-the-mine/foldables/04-inner-wide-factory.webp",
        "public/client-cases/in-the-mine/foldables/05-inner-square-garden.webp",
        "public/client-cases/in-the-mine/foldables/06-inner-square-furnace.webp",
        "public/client-cases/in-the-mine/foldables/07-inner-square-generator.webp",
        "public/client-cases/in-the-mine/foldables/08-inner-square-achievements.webp",
      ],
      captions: [
        "Добыча руды",
        "Работа в лесу",
        "Производственная линия",
        "Крафт на верстаке",
        "Проектирование в 3D",
        "Переплавка руды",
        "Склад ресурсов",
        "Журнал достижений",
        "Добыча руды",
        "Работа в лесу",
        "Производственная линия",
        "Выращивание сада",
        "Проектирование в 3D",
        "Переплавка руды",
        "Панель генератора",
        "Журнал достижений",
        "Добыча руды",
        "Работа в лесу",
        "Производственная линия",
        "Выращивание сада",
        "Проектирование в 3D",
        "Переплавка руды",
        "Панель генератора",
        "Журнал достижений",
        "Шахта на квадратном экране",
        "Чертёж на широком внутреннем экране",
        "Лес на внешнем экране",
        "Фабрика на широком внутреннем экране",
        "Выращивание сада",
        "Переплавка руды",
        "Панель генератора",
        "Журнал достижений",
      ],
    },
    {
      title: 'Drone Studio',
      category: 'Компьютерное зрение · 3D-симуляция',
      media: [
        'public/client-cases/drone-studio-3d-follow.webp',
        'public/client-cases/drone-studio-3d-overview.webp',
        'public/client-cases/drone-studio-3d-camera.webp',
        'public/client-cases/drone-studio-detection-01.webp',
        'public/client-cases/drone-studio-detection-02.webp',
        'public/client-cases/drone-studio-detection-03.webp',
        'public/client-cases/drone-studio-detection-04.webp',
        'public/client-cases/drone-studio-detection-05.webp',
        'public/client-cases/drone-studio-bird.webp',
      ],
    },
    {
      title: 'RBook',
      category: 'Читалка для iPad · SwiftUI',
      fit: 'contain',
      media: [
        'public/client-cases/rbook-library.webp',
        'public/client-cases/rbook-reading-now.webp',
        'public/client-cases/rbook-epub.webp',
        'public/client-cases/rbook-contents.webp',
        'public/client-cases/rbook-pdf.webp',
      ],
    },
    {
      title: 'Ловец выплат 911Pay',
      category: 'Telegram · @dayndayndaynloxbot · Go',
      fit: 'contain',
      showFullSize: true,
      media: [
        'public/client-cases/911pay-dashboard.webp',
        'public/client-cases/911pay-history.webp',
        'public/client-cases/911pay-request.webp',
        'public/client-cases/911pay-pool.webp',
        'public/client-cases/911pay-pool-alert.webp',
        'public/client-cases/911pay-auto-intake.webp',
        'public/client-cases/911pay-settings.webp',
        'public/client-cases/911pay-filters.webp',
        'public/client-cases/911pay-auto-details.webp',
        'public/client-cases/911pay-accounts.webp',
        'public/client-cases/911pay-diagnostics.webp',
        'public/client-cases/911pay-speed.webp',
        'public/client-cases/911pay-statistics.webp',
        'public/client-cases/911pay-profit.webp',
        'public/client-cases/911pay-cryptobank.webp',
      ],
      captions: [
        'Главная панель',
        'История пойманных выплат',
        'Карточка выплаты и сверка чеков',
        'Пул свободных выплат',
        'Уведомление о заявке в пуле',
        'Автовзятие и оферы',
        'Настройки и расписание',
        'Фильтры заявок и уведомления',
        'Автовыставление реквизитов',
        'Управление аккаунтами',
        'Проверка входа и доступа к заявкам',
        'Скорость и тестовый режим',
        'Статистика по заявкам',
        'Отчёт по чистой прибыли',
        'Панель CryptoBank → 911',
      ],
    },
    {
      title: 'WatchGPT — ChatGPT на Apple Watch',
      category: 'Приложение watchOS · SwiftUI',
      fit: 'contain',
      cover: 'public/client-cases/watchgpt-01-home.webp',
      media: [
        'public/client-cases/watchgpt-01-home.webp',
        'public/client-cases/watchgpt-02-record.webp',
        'public/client-cases/watchgpt-03-recognize.webp',
        'public/client-cases/watchgpt-04-attach.webp',
        'public/client-cases/watchgpt-05-photo.webp',
        'public/client-cases/watchgpt-06-table.webp',
        'public/client-cases/watchgpt-07-code.webp',
        'public/client-cases/watchgpt-08-search.webp',
        'public/client-cases/watchgpt-09-news.webp',
        'public/client-cases/watchgpt-10-chats.webp',
        'public/client-cases/watchgpt-11-history.webp',
        'public/client-cases/watchgpt-12-limits.webp',
        'public/client-cases/watchgpt-13-usage.webp',
        'public/client-cases/watchgpt-14-models.webp',
        'public/client-cases/watchgpt-15-claude.webp',
        'public/client-cases/watchgpt-16-quick.webp',
        'public/client-cases/watchgpt-17-settings.webp',
        'public/client-cases/watchgpt-18-answers.webp',
        'public/client-cases/watchgpt-19-settings-more.webp',
        'public/client-cases/watchgpt-20-voice.webp',
        'public/client-cases/watchgpt-21-whisper.webp',
        'public/client-cases/watchgpt-22-places.webp',
        'public/client-cases/watchgpt-23-privacy.webp',
      ],
    },
    {
      title: 'IGROSHOP — магазин цифровых игр',
      category: 'Веб-сайт · PlayStation и Xbox',
      fit: 'contain',
      cover: 'public/client-cases/igroshop-01.webp',
      media: [
        'public/client-cases/igroshop-01.webp',
        'public/client-cases/igroshop-02.webp',
        'public/client-cases/igroshop-03.webp',
        'public/client-cases/igroshop-04.webp',
      ],
    },
    {
      title: 'AutoAdd — каталог товаров с ИИ',
      category: 'Веб-приложение · МойСклад',
      fit: 'contain',
      cover: 'public/client-cases/autoadd-01-import.webp',
      media: [
        'public/client-cases/autoadd-01-import.webp',
        'public/client-cases/autoadd-02-review.webp',
        'public/client-cases/autoadd-03-enriched-card.webp',
        'public/client-cases/autoadd-04-catalogue.webp',
        'public/client-cases/autoadd-05-editor.webp',
        'public/client-cases/autoadd-06-description.webp',
        'public/client-cases/autoadd-07-bulk.webp',
        'public/client-cases/autoadd-08-commands.webp',
        'public/client-cases/autoadd-09-variants.webp',
        'public/client-cases/autoadd-10-journal.webp',
        'public/client-cases/autoadd-11-history.webp',
      ],
    },
    {
      title: 'Liquid Glass — React / WebGL',
      category: 'Интерактивная графика',
      fit: 'contain',
      cover: 'public/client-cases/liquid-glass-metaballs-three.jpg',
      media: [
        'public/client-cases/liquid-glass-optics.jpg',
        'public/client-cases/liquid-glass-refraction-08.jpg',
        'public/client-cases/liquid-glass-refraction-32.jpg',
        'public/client-cases/liquid-glass-refraction-64.jpg',
        'public/client-cases/liquid-glass-metaballs-two.jpg',
        'public/client-cases/liquid-glass-metaballs-three.jpg',
        'public/client-cases/liquid-glass-specular.jpg',
        'public/client-cases/liquid-glass-geometry.jpg',
      ],
    },
    {
      title: 'Aurus',
      category: 'Telegram-бот и Mini App',
      media: [
        'public/client-cases/aurus-home.jpg',
        'public/client-cases/aurus-orders.jpg',
        'public/client-cases/aurus-history.jpg',
        'public/client-cases/aurus-admin-overview.jpg',
        'public/client-cases/aurus-admin-orders.jpg',
        'public/client-cases/aurus-admin-more.jpg',
      ],
    },
    {
      title: 'StellerPay Market',
      category: 'Telegram-бот и Mini App',
      media: [
        'public/client-cases/stellerpay-stars.jpg',
        'public/client-cases/stellerpay-premium.jpg',
        'public/client-cases/stellerpay-vpn.jpg',
        'public/client-cases/stellerpay-balance.jpg',
      ],
    },
    {
      title: 'Зубрык',
      category: 'Telegram-бот и Mini App',
      media: [
        'public/client-cases/zubryk-home.jpg',
        'public/client-cases/zubryk-tests.jpg',
        'public/client-cases/zubryk-grammar.jpg',
        'public/client-cases/zubryk-bot.jpg',
        'public/client-cases/zubryk-settings.jpg',
      ],
    },
    {
      title: "Работа №36",
      category: "Игры",
      media: [
        "public/client-cases/23793815-01.webp",
        "public/client-cases/23793815-02.webp",
        "public/client-cases/23793815-03.webp",
      ],
    },
    {
      title: 'Flowex',
      category: 'Создание сайта',
      media: [
        'public/client-cases/23732913-01.webp',
        'public/client-cases/23732913-02.webp',
        'public/client-cases/23732913-03.webp',
        'public/client-cases/23732913-04.webp',
        'public/client-cases/23732913-05.webp',
        'public/client-cases/23732913-06.webp',
      ],
    },
    {
      title: 'Работа №34',
      category: 'Создание сайта',
      media: [
        'public/client-cases/23682370-01.webp',
        'public/client-cases/23682370-02.webp',
        'public/client-cases/23682370-03.webp',
        'public/client-cases/23682370-04.webp',
      ],
    },
    {
      title: 'Моя личная работа, не на заказ',
      category: 'Создание сайта',
      media: [
        'public/client-cases/23549711-01.webp',
        'public/client-cases/23549711-02.webp',
        'public/client-cases/23549711-03.webp',
      ],
    },
    {
      title: 'Работа №32',
      category: 'Создание сайта',
      media: [
        'public/client-cases/23535582-01.webp',
        'public/client-cases/23535582-02.webp',
      ],
    },
    {
      title: 'Работа №31',
      category: 'Создание сайта',
      media: [
        'public/client-cases/23495367-01.webp',
        'public/client-cases/23495367-02.webp',
      ],
    },
    {
      title: 'Приложение под macOS и Windows',
      category: 'Создание сайта',
      cover: 'public/client-cases/23389778-02.webp',
      media: [
        'public/client-cases/23389778-01.webp',
        'public/client-cases/23389778-02.webp',
      ],
    },
    {
      ...resaveProject,
      title: 'Работа №29',
      fit: 'contain',
    },
    {
      title: 'Аналог Codex Micro',
      category: 'Создание сайта',
      cover: 'public/client-cases/23389719-cover.webp',
      media: ['public/client-cases/23389719-01.webp'],
    },
    {
      title: 'Работа №27',
      category: 'Создание сайта',
      media: [
        'public/client-cases/23385952-01.webp',
        'public/client-cases/23385952-02.webp',
        'public/client-cases/23385952-03.webp',
        'public/client-cases/23385952-04.webp',
        'public/client-cases/23385952-05.webp',
      ],
    },
    {
      title: 'Работа №26',
      category: 'Создание сайта',
      cover: 'public/client-cases/23385878-02.webp',
      media: [
        'public/client-cases/23385878-01.webp',
        'public/client-cases/23385878-02.webp',
      ],
    },
    {
      title: 'Работа №25',
      category: 'Игры',
      cover: 'public/client-cases/23320329-03.webp',
      media: [
        'public/client-cases/23320329-01.webp',
        'public/client-cases/23320329-02.webp',
        'public/client-cases/23320329-03.webp',
      ],
    },
    {
      title: 'Работа №23',
      category: 'Игры',
      media: ['public/client-cases/23320198-01.webp'],
    },
    {
      title: 'Работа №21',
      category: 'Игры',
      cover: 'public/client-cases/23320183-02.webp',
      media: [
        'public/client-cases/23320183-01.webp',
        'public/client-cases/23320183-02.webp',
      ],
    },
    {
      title: 'Работа №20',
      category: 'Игры',
      media: [
        'public/client-cases/23320170-01.webp',
        'public/client-cases/23320170-02.webp',
        'public/client-cases/23320170-03.webp',
        'public/client-cases/23320170-04.webp',
        'public/client-cases/23320170-05.webp',
        'public/client-cases/23320170-06.webp',
      ],
    },
    {
      title: 'Работа №19',
      category: 'Игры',
      media: [
        'public/client-cases/23320133-01.webp',
        'public/client-cases/23320133-02.webp',
        'public/client-cases/23320133-03.webp',
        'public/client-cases/23320133-04.webp',
        'public/client-cases/23320133-05.webp',
        'public/client-cases/23320133-06.webp',
        'public/client-cases/23320133-07.webp',
        'public/client-cases/23320133-08.webp',
      ],
    },
    {
      title: 'Работа №18',
      category: 'Создание сайта',
      cover: 'public/client-cases/23319977-04.webp',
      media: [
        'public/client-cases/23319977-01.webp',
        'public/client-cases/23319977-02.webp',
        'public/client-cases/23319977-03.webp',
        'public/client-cases/23319977-04.webp',
      ],
    },
    {
      title: 'Работа №17',
      category: 'Создание сайта',
      media: [
        'public/client-cases/23202144-01.webp',
        'public/client-cases/23202144-02.webp',
        'public/client-cases/23202144-03.webp',
      ],
    },
    {
      title: 'Работа №16',
      category: 'Создание сайта',
      media: [
        'public/client-cases/23202020-01.webp',
        'public/client-cases/23202020-02.webp',
        'public/client-cases/23202020-03.webp',
        'public/client-cases/23202020-04.webp',
      ],
    },
    {
      title: 'Работа №15',
      category: 'Создание сайта',
      media: [
        'public/client-cases/23187470-01.webp',
        'public/client-cases/23187470-02.webp',
      ],
    },
    {
      title: 'TGift',
      category: 'Создание сайта',
      media: [
        'public/client-cases/23187453-01.webp',
        'public/client-cases/23187453-02.webp',
      ],
    },
    {
      title: 'Работа №14',
      category: 'Создание сайта',
      media: [
        'public/client-cases/23187403-01.webp',
        'public/client-cases/23187403-02.webp',
        'public/client-cases/23187403-03.webp',
        'public/client-cases/23187403-04.webp',
      ],
    },
    {
      title: 'Метки для Organic Maps',
      category: 'Создание сайта',
      media: [
        'public/client-cases/23184509-01.webp',
        'public/client-cases/23184509-02.webp',
      ],
    },
    {
      title: 'StellerPay',
      category: 'Создание сайта',
      media: [
        'public/client-cases/23184447-01.webp',
        'public/client-cases/23184447-02.webp',
        'public/client-cases/23184447-03.webp',
        'public/client-cases/23184447-04.webp',
        'public/client-cases/23184447-05.webp',
        'public/client-cases/23184447-06.webp',
      ],
    },
    {
      title: 'SynvexAI.com',
      category: 'Создание сайта',
      media: [
        'public/client-cases/23184414-01.webp',
        'public/client-cases/23184414-02.webp',
      ],
    },
    {
      title: 'chat.synvexai.com',
      category: 'Создание сайта',
      media: [
        'public/client-cases/23184389-01.webp',
        'public/client-cases/23184389-02.webp',
        'public/client-cases/23184389-03.webp',
      ],
    },
    {
      title: 'Работа №7',
      category: 'Мобильные приложения',
      media: [
        'public/client-cases/23184273-01.webp',
        'public/client-cases/23184273-02.mp4',
      ],
    },
  ];

  const createMediaElement = (source, title, position, total, options = {}) => {
    if (source.endsWith('.mp4')) {
      const video = document.createElement('video');
      video.controls = true;
      video.playsInline = true;
      video.preload = options.poster ? 'none' : 'metadata';
      if (options.poster) video.poster = options.poster;
      video.setAttribute('aria-label', `${title}, видео ${position} из ${total}`);
      video.src = source;
      return video;
    }

    const image = document.createElement('img');
    image.alt = options.caption ? `${title} — ${options.caption}` : `${title}, изображение ${position} из ${total}`;
    image.loading = options.loading || 'lazy';
    image.fetchPriority = options.priority || 'auto';
    image.decoding = 'async';
    image.src = source;
    return image;
  };

  const createProjectViewer = () => {
    const dialog = document.createElement('dialog');
    dialog.className = 'project-viewer';
    dialog.setAttribute('aria-labelledby', 'project-viewer-title');
    dialog.innerHTML = `
      <div class="project-viewer-window">
        <header class="project-viewer-header">
          <div>
            <p class="project-viewer-category" hidden></p>
            <div class="project-viewer-title-row">
              <h2 id="project-viewer-title"></h2>
              <button type="button" class="project-viewer-browse" aria-controls="project-sheet" aria-expanded="false" hidden></button>
            </div>
            <p class="project-viewer-description" hidden></p>
          </div>
          <div class="project-viewer-header-actions">
            <a class="project-viewer-website" data-full-size target="_blank" rel="noopener noreferrer" hidden aria-label="Полный размер"><span>Полный размер </span>↗</a>
            <button class="project-viewer-close" type="button" aria-label="Закрыть проект" autofocus>×</button>
          </div>
        </header>
        <div class="project-viewer-groups" role="group" aria-label="Разделы галереи" hidden></div>
        <div class="project-viewer-gallery" role="region" aria-label="Галерея проекта" aria-roledescription="карусель">
          <div class="project-viewer-stage"></div>
          <div class="project-viewer-navigation">
            <button class="project-viewer-arrow" type="button" data-direction="-1" aria-label="Предыдущий слайд">←</button>
            <p class="project-viewer-counter" aria-live="polite" aria-atomic="true"></p>
            <button class="project-viewer-arrow" type="button" data-direction="1" aria-label="Следующий слайд">→</button>
          </div>
          <input class="project-viewer-range" type="range" min="1" step="1" aria-label="Номер слайда">
        </div>
        <div class="project-sheet" id="project-sheet" hidden></div>
        <footer class="project-viewer-footer" hidden>
          <a class="project-viewer-website" target="_blank" rel="noopener noreferrer">Перейти к проекту ↗</a>
        </footer>
      </div>`;
    document.body.append(dialog);

    const stage = dialog.querySelector('.project-viewer-stage');
    const gallery = dialog.querySelector('.project-viewer-gallery');
    const browse = dialog.querySelector('.project-viewer-browse');
    const sheet = dialog.querySelector('.project-sheet');
    const groupList = dialog.querySelector('.project-viewer-groups');
    const counter = dialog.querySelector('.project-viewer-counter');
    const range = dialog.querySelector('.project-viewer-range');
    const footer = dialog.querySelector('.project-viewer-footer');
    const website = footer.querySelector('.project-viewer-website');
    const fullSize = dialog.querySelector('[data-full-size]');
    const arrows = [...dialog.querySelectorAll('[data-direction]')];
    let currentItem;
    let activeIndex = 0;
    let opener;
    let previousOverflow;
    let pointerStart;
    let suppressClick = false;
    let lastWheel = 0;
    let wheelDistance = 0;
    let lastWheelEvent = 0;
    let slides = [];
    let groupButtons = [];
    let rangeFrame = 0;

    const render = () => {
      const total = currentItem.media.length;
      slides.forEach((slide, index) => {
        const offset = index - activeIndex;
        const distance = Math.abs(offset);
        const active = offset === 0;
        const nearby = distance <= 1;
        slide.hidden = !nearby;
        slide.classList.toggle('is-active', active);
        slide.style.setProperty('--offset', offset);
        slide.style.setProperty('--distance', distance);
        slide.style.setProperty('--side', Math.sign(offset));
        slide.style.zIndex = 10 - distance;
        slide.setAttribute('aria-hidden', String(!active));
        if (nearby && !slide.firstChild) {
          const media = createMediaElement(currentItem.media[index], currentItem.title, index + 1, total, {
            caption: currentItem.captions?.[index],
            poster: currentItem.videoPoster,
            loading: 'eager',
            priority: active ? 'high' : 'low',
          });
          media.draggable = false;
          slide.append(media);
        }
        const image = slide.querySelector('img');
        if (image) image.fetchPriority = active ? 'high' : 'low';
        const video = slide.querySelector('video');
        if (video) {
          video.controls = active;
          video.tabIndex = active ? 0 : -1;
          if (!active) video.pause();
        }
        if (!nearby && slide.firstChild) {
          if (video) {
            video.removeAttribute('src');
            video.load();
          }
          slide.replaceChildren();
        }
      });
      const position = `${activeIndex + 1}\u00a0/\u00a0${total}`;
      const caption = currentItem.captions?.[activeIndex];
      counter.textContent = caption ? `${caption}\u00a0·\u00a0${position}` : position;
      range.value = activeIndex + 1;
      range.setAttribute('aria-valuetext', `${activeIndex + 1} из ${total}`);
      arrows[0].disabled = activeIndex === 0;
      arrows[1].disabled = activeIndex === total - 1;
      if (currentItem.showFullSize) fullSize.href = currentItem.media[activeIndex];
      groupButtons.forEach((button, index) => {
        const start = currentItem.groups[index].index;
        const end = currentItem.groups[index + 1]?.index ?? total;
        button.setAttribute('aria-pressed', String(activeIndex >= start && activeIndex < end));
      });
    };

    const select = (index) => {
      const nextIndex = Math.max(0, Math.min(index, currentItem.media.length - 1));
      if (nextIndex === activeIndex) return;
      activeIndex = nextIndex;
      render();
    };

    const setOverview = (open) => {
      if (open) stage.querySelector('video')?.pause();
      sheet.hidden = !open;
      gallery.hidden = open;
      groupList.hidden = open || !groupButtons.length;
      fullSize.hidden = open || !currentItem.showFullSize;
      browse.setAttribute('aria-expanded', String(open));
      browse.textContent = open ? 'К слайду' : `Все ${currentItem.media.length}`;
      dialog.scrollTop = 0;
    };

    browse.addEventListener('click', () => {
      if (!sheet.childElementCount) {
        currentItem.media.forEach((source, index) => {
          const group = currentItem.groups.find((entry) => entry.index === index);
          if (group) {
            const heading = document.createElement('h3');
            heading.textContent = group.label;
            sheet.append(heading);
          }
          const button = document.createElement('button');
          button.type = 'button';
          const image = new Image();
          image.alt = '';
          image.loading = 'lazy';
          image.src = source.endsWith('.mp4') ? currentItem.videoPoster : source;
          button.append(image, currentItem.captions[index]);
          button.addEventListener('click', () => {
            setOverview(false);
            select(index);
            browse.focus({ preventScroll: true });
          });
          sheet.append(button);
        });
      }
      setOverview(sheet.hidden);
    });

    arrows.forEach((button) => {
      button.addEventListener('click', () => select(activeIndex + Number(button.dataset.direction)));
    });
    range.addEventListener('input', () => {
      if (rangeFrame) return;
      rangeFrame = window.requestAnimationFrame(() => {
        rangeFrame = 0;
        select(Number(range.value) - 1);
      });
    });
    dialog.querySelector('.project-viewer-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog && pointerStart?.backdrop) dialog.close();
    });
    dialog.addEventListener('pointerdown', (event) => {
      pointerStart = { x: event.clientX, y: event.clientY, backdrop: event.target === dialog };
    });
    dialog.addEventListener('keydown', (event) => {
      if (!sheet.hidden || event.target.matches('input, video')) return;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        select(activeIndex + (event.key === 'ArrowLeft' ? -1 : 1));
      } else if (event.key === 'Home' || event.key === 'End') {
        event.preventDefault();
        select(event.key === 'Home' ? 0 : currentItem.media.length - 1);
      }
    });
    stage.addEventListener('pointerdown', (event) => {
      if (event.target.closest('video') || (event.pointerType === 'mouse' && event.button !== 0)) return;
      stage.setPointerCapture(event.pointerId);
    });
    stage.addEventListener('pointerup', (event) => {
      if (!stage.hasPointerCapture(event.pointerId)) return;
      stage.releasePointerCapture(event.pointerId);
      if (!pointerStart) return;
      const dx = event.clientX - pointerStart.x;
      const dy = event.clientY - pointerStart.y;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        suppressClick = true;
        select(activeIndex + (dx < 0 ? 1 : -1));
        window.setTimeout(() => { suppressClick = false; }, 0);
      } else if (Math.abs(dx) < 10 && Math.abs(dy) < 10) {
        const slide = document.elementFromPoint(event.clientX, event.clientY)?.closest('.project-viewer-slide');
        if (slide) select(Number(slide.dataset.index));
      }
    });
    stage.addEventListener('click', (event) => {
      if (suppressClick) {
        event.preventDefault();
        event.stopPropagation();
      }
    });
    gallery.addEventListener('wheel', (event) => {
      if (event.ctrlKey || currentItem.media.length < 2) return;
      event.preventDefault();
      const now = performance.now();
      if (now - lastWheelEvent > 160) wheelDistance = 0;
      lastWheelEvent = now;
      if (now - lastWheel < 280) return;
      wheelDistance += (Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY)
        * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? stage.clientHeight : 1);
      if (Math.abs(wheelDistance) < 35) return;
      select(activeIndex + Math.sign(wheelDistance));
      lastWheel = now;
      wheelDistance = 0;
    }, { passive: false });
    dialog.addEventListener('close', () => {
      window.cancelAnimationFrame(rangeFrame);
      rangeFrame = 0;
      stage.querySelectorAll('video').forEach((video) => video.pause());
      stage.replaceChildren();
      sheet.replaceChildren();
      slides = [];
      document.documentElement.style.overflow = previousOverflow;
      opener?.focus({ preventScroll: true });
      document.dispatchEvent(new Event('projectviewerchange'));
    });

    return (item, trigger) => {
      currentItem = item;
      opener = trigger;
      activeIndex = Math.max(item.media.indexOf(item.cover), 0);
      pointerStart = null;
      lastWheel = 0;
      lastWheelEvent = 0;
      wheelDistance = 0;
      dialog.querySelector('#project-viewer-title').textContent = item.title;
      const category = dialog.querySelector('.project-viewer-category');
      const description = dialog.querySelector('.project-viewer-description');
      category.textContent = item.description ? item.category : '';
      description.textContent = item.description || '';
      category.hidden = description.hidden = !item.description;
      footer.hidden = !item.href;
      if (item.href) website.href = item.href;
      website.textContent = item.linkLabel || 'Перейти к проекту ↗';
      fullSize.hidden = !item.showFullSize;
      groupButtons = (item.groups ?? []).map(({ index, label }) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = label;
        button.addEventListener('click', () => select(index));
        return button;
      });
      groupList.replaceChildren(...groupButtons);
      dialog.dataset.project = item.slug || '';
      browse.hidden = item !== masterPay;
      setOverview(false);
      range.max = item.media.length;
      range.hidden = item.media.length < 2;
      slides = item.media.map((source, index) => {
        const slide = document.createElement('div');
        slide.className = 'project-viewer-slide';
        slide.dataset.index = index;
        slide.setAttribute('role', 'group');
        slide.setAttribute('aria-roledescription', 'слайд');
        slide.setAttribute('aria-label', `${index + 1} из ${item.media.length}`);
        return slide;
      });
      stage.replaceChildren(...slides);
      render();
      previousOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      dialog.showModal();
      document.dispatchEvent(new Event('projectviewerchange'));
    };
  };

  const createPortfolioCard = (item, openProject) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'client-case-card';
    if (item.slug) card.id = item.slug;
    card.setAttribute('aria-haspopup', 'dialog');
    card.setAttribute('aria-label', `Открыть проект: ${item.title}`);

    const visual = document.createElement('span');
    visual.className = 'client-case-visual';
    const mediaSlot = document.createElement('span');
    mediaSlot.className = 'client-case-media';
    const coverIndex = Math.max(item.media.indexOf(item.cover), 0);
    const source = item.cover || item.media[0];
    const thumbnail = source.replace(/\/([^/]+)\.(?:jpe?g|png|webp)$/i, '/thumbs/$1.webp');
    const media = createMediaElement(thumbnail, item.title, coverIndex + 1, item.media.length);
    if (thumbnail !== source) {
      media.addEventListener('error', () => { media.src = source; }, { once: true });
    }
    if (item.fit) media.style.objectFit = item.fit;
    if (media.tagName === 'VIDEO') media.controls = false;
    mediaSlot.append(media);
    visual.append(mediaSlot);

    const caption = document.createElement('span');
    caption.className = 'client-case-caption';
    const captionText = document.createElement('span');
    captionText.className = 'client-case-text';
    const title = document.createElement('span');
    title.className = 'client-case-title';
    title.textContent = item.title;
    captionText.append(title);
    const hint = document.createElement('span');
    hint.className = 'client-case-open';
    hint.setAttribute('aria-hidden', 'true');
    hint.textContent = '↗';
    caption.append(captionText, hint);
    card.append(visual, caption);
    card.addEventListener('click', () => openProject(item, card));
    return card;
  };

  document.addEventListener('DOMContentLoaded', () => {
    let viewer;
    const openProject = (item, trigger) => {
      viewer ||= createProjectViewer();
      viewer(item, trigger);
    };

    const resaveCard = document.querySelector('[data-resave-gallery]');
    if (resaveCard) {
      const item = { ...resaveProject, href: resaveCard.href };
      resaveCard.setAttribute('aria-haspopup', 'dialog');
      resaveCard.addEventListener('click', (event) => {
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        openProject(item, resaveCard);
      });
    }

    const portfolio = document.querySelector('[data-client-portfolio]');
    const reveal = portfolio?.querySelector('.client-case-reveal');
    const grid = reveal?.querySelector('[data-client-portfolio-grid]');
    const toggle = portfolio?.querySelector('[data-client-portfolio-toggle]');

    if (!portfolio || !reveal || !grid || !toggle) return;

    const count = portfolio.querySelector('.client-portfolio-heading > p');
    if (count) {
      const total = portfolioItems.length;
      const last = total % 10;
      const word = total % 100 >= 11 && total % 100 <= 14 ? 'проектов'
        : last === 1 ? 'проект' : last >= 2 && last <= 4 ? 'проекта' : 'проектов';
      count.textContent = `${total} ${word}`;
    }

    const cards = portfolioItems.slice(0, 6).map((item) => createPortfolioCard(item, openProject));
    grid.replaceChildren(...cards);
    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-case-gallery]');
      if (!trigger) return;
      const item = portfolioItems.find((project) => project.slug === trigger.dataset.caseGallery);
      if (item) openProject(item, trigger);
    });
    const linkedIndex = cards.findIndex((card) => card.id && location.hash === '#' + card.id);
    if (linkedIndex >= 0) openProject(portfolioItems[linkedIndex], cards[linkedIndex]);

    const getCollapsedHeight = () => {
      const lastVisibleCard = cards[Math.min(5, cards.length - 1)];
      return lastVisibleCard.offsetTop + lastVisibleCard.offsetHeight;
    };

    const updateHeight = () => {
      reveal.style.maxHeight = portfolio.classList.contains('is-expanded')
        ? `${grid.scrollHeight}px`
        : `${getCollapsedHeight()}px`;
    };

    const updateCollapsedAccessibility = (expanded) => {
      cards.slice(6).forEach((card) => {
        card.inert = !expanded;
        if (expanded) {
          card.removeAttribute('aria-hidden');
        } else {
          card.setAttribute('aria-hidden', 'true');
        }
      });
    };

    toggle.addEventListener('click', () => {
      const willExpand = !portfolio.classList.contains('is-expanded');

      if (willExpand && cards.length < portfolioItems.length) {
        const remaining = portfolioItems.slice(cards.length).map((item) => createPortfolioCard(item, openProject));
        cards.push(...remaining);
        grid.append(...remaining);
      }

      if (!willExpand) {
        reveal.style.maxHeight = `${grid.scrollHeight}px`;
      }

      window.requestAnimationFrame(() => {
        portfolio.classList.toggle('is-expanded', willExpand);
        updateCollapsedAccessibility(willExpand);
        toggle.setAttribute('aria-expanded', String(willExpand));
        toggle.textContent = willExpand ? 'Свернуть' : 'Показать больше';
        updateHeight();
      });
    });

    let heightFrame = 0;
    const requestHeightUpdate = () => {
      if (heightFrame) return;
      heightFrame = window.requestAnimationFrame(() => {
        heightFrame = 0;
        updateHeight();
      });
    };
    window.addEventListener('resize', requestHeightUpdate, { passive: true });
    document.fonts.ready.then(requestHeightUpdate);
    updateCollapsedAccessibility(false);
    window.requestAnimationFrame(updateHeight);
  });
})();
