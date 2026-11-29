(function () {
  var body = document.body, PAGE = body.dataset.page, BASE = body.dataset.base || '';
  var PHONES = ['+7 705 350 39 41', '+7 708 002 49 32'];
  var INSTA = 'https://www.instagram.com/aimash_balabaqshasy_';
  var GIS = 'https://2gis.kz/astana/geo/70000001092495564';
  var ORDER = ['kindergarten', 'preschool', 'nanny', 'mektep-plus', 'creative'];
  var WA = '77053503941';                       // application form goes to this WhatsApp
  var GALLERY = [                               // add more: { src: 'img/x.jpg', cap: 'key from g_caps' }
    { src: 'img/group-1.jpg', cap: 'room' },
    { src: 'img/karate.jpg', cap: 'karate' },
    { src: 'img/autumn.jpg', cap: 'autumn' },
    { src: 'img/republic.jpg', cap: 'republic' },
    { src: 'img/girls.jpg', cap: 'girls' },
    { src: 'img/flags.jpg', cap: 'flags' }
  ];
  var BOOKS = [
    { key: 0, cover: 'img/book-zhuldyzsha.jpg', file: 'ebooks/Akbota_zhane_Zhuldyzsha_boyau_kitapshasy.pdf' },
    { key: 1, cover: 'img/book-bultsha.jpg',    file: 'ebooks/Akbota_zhane_Bultsha_boyau_kitapshasy.pdf' }
  ];

  /* ---- Prices: [label key or time, price KZT, unit]; wa = WhatsApp number for the "sign up" button ---- */
  var S = {
    'kindergarten': { photos: ['karate', 'room'], wa: '77080024932', head: 'tariff', rows: [['std', 100000, 'mo'], ['voucher', 80000, 'mo']] },
    'preschool':    { wa: '77053503941', head: 'time',   rows: [['08:00–13:00', 50000, 'mo'], ['08:00–18:00', 75000, 'mo']] },
    'nanny':        { wa: '77053503941', head: 'tariff', rows: [['one', 1500, 'hr'], ['two', 1200, 'hr'], ['large', 1000, 'hr'], ['own', 1000, 'hr']] },
    'mektep-plus':  { wa: '77053503941', head: 'time',   rows: [['08:00–13:30', 70000, 'mo'], ['10:00–19:00', 75000, 'mo']] },
    'creative':     { soon: true }
  };

  /* ---- Texts. Program lists go into `prog` (shown on the service page only when filled) ---- */
  var T = {
    kk: {
      nav: ['Басты бет', 'Қызметтер', 'Online-Өнім', 'Байланыс'],
      h_title: 'Бал татитын балалық шақ',
      h_sub: 'Балалардың қауіпсіз, жайлы ортада білім алып, шығармашылық қабілеттерін дамытуына арналған заманауи балабақша.',
      cta1: 'Қызметтермен танысу', cta2: 'Өтінім беру',
      about_t: 'Балабақша жайлы',
      about_p: '«АЙМАШ» балабақшасы — балалардың қауіпсіз, жайлы ортада білім алып, шығармашылық қабілеттерін дамытуына бағытталған заманауи балабақша. Біз әр баланың жеке ерекшелігіне көңіл бөліп, ойын арқылы оқыту, шығармашылық және дамытушы әдістемелерді қолданамыз.',
      svc_t: 'Қызметтер', svc_all: 'Барлық қызметтер', svc_lead: 'Балаңызға сай қызметті таңдаңыз. Әр қызметтің бетінде толық сипаттама мен бағасы көрсетілген.',
      more: 'Толығырақ',
      sv: {
        'kindergarten': ['Толық күндік балабақша', 'Күні бойы қамқорлық, тамақтану және күндізгі демалыс.', 'Балаңыз күні бойы қауіпсіз, жайлы ортада болады: білім алады, ойнайды және дамиды. Тәжірибелі тәрбиешілердің қадағалауымен, толыққанды тамақтану мен күндізгі демалыс қамтамасыз етіледі.'],
        'preschool': ['Мектепалды даярлық', 'Мектепке жан-жақты дайындық.', 'Балаңызды мектепке жан-жақты дайындаймыз: сауат ашу, санау, тілдік дағдылар және мектеп өміріне бейімделу дағдыларын дамытамыз.'],
        'nanny': ['Няня на час', 'Сағаттап қарайтын сенімді нянялар.', 'Балаңызды сағаттап қарауға сенімді, тәжірибелі няняларды ұсынамыз: қажет кезде, ыңғайлы уақытта.'],
        'mektep-plus': ['MEKTEP+', 'Бастауыш сынып оқушыларына сабақтан кейінгі қолдау.', 'Бастауыш сынып оқушыларына арналған сабақтан кейінгі қолдау бағдарламасы: үй тапсырмасын орындауға көмек, дамыту сабақтары және қауіпсіз қадағалау.'],
        'creative': ['Шығармашылық үйірмелер', 'Дайындалу үстінде.', 'Бұл қызмет әзірге дайындалу үстінде. Жақында толық ақпаратпен ораламыз!']
      },
      th: { tariff: ['Тариф', 'Баға'], time: ['Уақыт', 'Баға'] },
      rows: { std: 'Негізгі баға', voucher: 'Ваучермен', one: '1 бала', two: 'Бір үйден 2–3 бала', large: 'Көпбалалы отбасыларға', own: 'АЙМАШ балаларына' },
      prog_t: 'Бағдарлама', prog: {
        'kindergarten': ['2–6 жас аралығындағы балаларға арналған', 'Жұмыс уақыты: 8:00–18:00', '5 рет тамақтандыру', 'Логопед-дефектологпен жұмыс', 'Тұзды шахта', 'Каратэ, спорттық ойындар мен жаттығулар', 'Музыка және хореография', 'Арт-терапия', 'Моториканы дамытуға бағытталған ойындар мен тапсырмалар'],
        'preschool': ['Мектепке даярлық бағдарламасы', 'Математика', 'Сауат ашу', 'Әліппе және тіл дамыту', 'Интеллектум', 'Арт-терапия', 'Балалар кинотеатры', 'Қолөнер және шығармашылық мастер-кластар', 'Пицца жасау', 'Каратэ', 'Музыка', 'Ай сайын ата-аналармен бірге Activity', '08:00–13:00 бағдарламасы: 2 мезгіл тамақтану', '08:00–18:00 бағдарламасы: 5 мезгіл тамақтану, балабақша атынан авторлық сыйлық-бокс және брендтік кружка'],
        'nanny': ['2–10 жас аралығындағы балаларды сағаттық қарауға қабылдаймыз', 'Жұмыс күндері: сенбі және жексенбі, 09:00–23:00', 'Мейірімді нянялар', 'Дамытушы ойындар', 'Балалар кинотеатры', 'Батут және спорттық ойындар', 'Арт-терапия', 'Тұз бөлмесі — 15 минут', 'Далада серуендеу', 'Ұйықтауға арналған орын']
      },
      wa_btn: 'WhatsApp арқылы жазылу', back: '← Барлық қызметтер', soon: 'Жақында',
      on_t: 'Online-Өнім',
      on_p: 'Автордың балабақша жасындағы балаларға арналған электронды кітапшалары (e-book). Кітапшаны басып шығарып, балаңызбен бірге бояуға болады.',
      c_t: 'Байланыс', c_addr: 'Мекенжай', addr: 'Ахмет Байтұрсынұлы көшесі, 43/4, Астана, Сарайшық ауданы',
      c_ph: 'Телефон / WhatsApp', gis: '2GIS-тен қарау',
      g_t: 'Біздің орта', g_lead: 'Балаларымыз білім алатын, ойнайтын және дамитын жайлы бөлме.', g_alt: 'АЙМАШ балабақшасындағы топ бөлмесі',
      g_caps: { room: 'Топ бөлмесі', karate: 'Каратэ және спорттық жаттығулар', autumn: '«Алтын күз» мерекесі', republic: '25 Қазан — Республика күні', girls: 'Республика күніне арналған мереке', flags: 'Республика күні: ту ұстаған балалар' },
      ap_t: 'Өтінім беру', ap_lead: 'Деректеріңізді қалдырыңыз: форма WhatsApp-та дайын хабарлама ашады, сіз тек «жіберу» батырмасын басасыз.',
      f_name: 'Ата-анасының аты', f_phone: 'Телефон', f_age: 'Баланың жасы', f_svc: 'Қызмет', f_msg: 'Хабарлама (міндетті емес)', f_send: 'WhatsApp-қа жіберу',
      e_name: 'Атыңызды жазыңыз.', e_phone: 'Телефон нөмірін жазыңыз.',
      wa_hello: 'Сәлеметсіз бе! АЙМАШ балабақшасына өтінім.', w_name: 'Аты', w_phone: 'Телефон', w_age: 'Баланың жасы', w_svc: 'Қызмет', w_msg: 'Хабарлама',
      bk: [['Ақбота және Жұлдызша', 'Түнгі орманға түсіп кеткен жұлдызға үйіне қайтуға көмектескен қоянша Ақбота мен достары туралы бояу кітапшасы.'], ['Ақбота және Бұлтша', 'Кішкентай Бұлтшаға жаңбыр жаудыруға сенім берген достар туралы бояу кітапшасы.']],
      bk_author: 'Автор: Жандарбек Дариға Тілеужанқызы. Балабақша жасындағы балаларға арналған.', bk_dl: 'PDF ашу',
      bk_note: 'PDF файлдары құпиясөзбен қорғалған. Құпиясөзді алу үшін бізге жазыңыз:',
      mo: function (p) { return p + ' ₸/ай'; }, hr: function (p) { return p + ' ₸/сағат'; }, from: function (s) { return s + ' бастап'; }
    },
    ru: {
      nav: ['Главная', 'Услуги', 'Online-продукт', 'Контакты'],
      h_title: 'Детство со вкусом мёда',
      h_sub: 'Современный детский сад, где дети учатся в безопасной и уютной среде и развивают творческие способности.',
      cta1: 'Познакомиться с услугами', cta2: 'Подать заявку',
      about_t: 'О детском саде',
      about_p: 'Детский сад «АЙМАШ» — современный детский сад, где дети учатся в безопасной и уютной среде и развивают творческие способности. Мы внимательны к особенностям каждого ребёнка и используем обучение через игру, творческие и развивающие методики.',
      svc_t: 'Услуги', svc_all: 'Все услуги', svc_lead: 'Выберите услугу для вашего ребёнка. На странице каждой услуги указаны подробное описание и цены.',
      more: 'Подробнее',
      sv: {
        'kindergarten': ['Детский сад полного дня', 'Забота весь день, питание и дневной сон.', 'Ребёнок проводит весь день в безопасной и уютной среде: учится, играет и развивается. Под присмотром опытных воспитателей обеспечены полноценное питание и дневной сон.'],
        'preschool': ['Подготовка к школе', 'Всесторонняя подготовка к школе.', 'Мы всесторонне готовим ребёнка к школе: обучаем грамоте и счёту, развиваем речевые навыки и умение адаптироваться к школьной жизни.'],
        'nanny': ['Няня на час', 'Надёжные няни с почасовой оплатой.', 'Предлагаем надёжных, опытных нянь для присмотра за ребёнком по часам: когда нужно и в удобное время.'],
        'mektep-plus': ['MEKTEP+', 'Поддержка после уроков для учеников начальной школы.', 'Программа поддержки после уроков для учеников начальной школы: помощь с домашними заданиями, развивающие занятия и безопасный присмотр.'],
        'creative': ['Творческие кружки', 'В разработке.', 'Эта услуга пока в разработке. Скоро вернёмся с полной информацией!']
      },
      th: { tariff: ['Тариф', 'Цена'], time: ['Время', 'Цена'] },
      rows: { std: 'Основная цена', voucher: 'По ваучеру', one: '1 ребёнок', two: '2–3 ребёнка из одной семьи', large: 'Многодетным семьям', own: 'Детям АЙМАШ' },
      prog_t: 'Программа', prog: {
        'kindergarten': ['Для детей 2–6 лет', 'Время работы: 8:00–18:00', '5-разовое питание', 'Занятия с логопедом-дефектологом', 'Соляная шахта', 'Каратэ, спортивные игры и упражнения', 'Музыка и хореография', 'Арт-терапия', 'Игры и задания для развития моторики'],
        'preschool': ['Программа подготовки к школе', 'Математика', 'Обучение грамоте', 'Азбука и развитие речи', 'Интеллектум', 'Арт-терапия', 'Детский кинотеатр', 'Мастер-классы по рукоделию и творчеству', 'Приготовление пиццы', 'Каратэ', 'Музыка', 'Ежемесячный Activity вместе с родителями', 'Программа 08:00–13:00: 2-разовое питание', 'Программа 08:00–18:00: 5-разовое питание, авторский подарочный бокс от детского сада и фирменная кружка'],
        'nanny': ['Принимаем детей 2–10 лет на почасовой присмотр', 'Дни работы: суббота и воскресенье, 09:00–23:00', 'Добрые няни', 'Развивающие игры', 'Детский кинотеатр', 'Батут и спортивные игры', 'Арт-терапия', 'Соляная комната — 15 минут', 'Прогулки на свежем воздухе', 'Место для сна']
      },
      wa_btn: 'Записаться в WhatsApp', back: '← Все услуги', soon: 'Скоро',
      on_t: 'Online-продукт',
      on_p: 'Электронные книги (e-book) автора для детей дошкольного возраста. Книжку-раскраску можно распечатать и раскрашивать вместе с ребёнком.',
      c_t: 'Контакты', c_addr: 'Адрес', addr: 'ул. Ахмета Байтурсынулы, 43/4, Астана, район Сарайшык',
      c_ph: 'Телефон / WhatsApp', gis: 'Посмотреть в 2GIS',
      g_t: 'Наша среда', g_lead: 'Уютная комната, где дети учатся, играют и развиваются.', g_alt: 'Групповая комната детского сада АЙМАШ',
      g_caps: { room: 'Групповая комната', karate: 'Каратэ и спортивные занятия', autumn: 'Праздник «Золотая осень»', republic: '25 октября — День Республики', girls: 'Праздник ко Дню Республики', flags: 'День Республики: дети с флажками' },
      ap_t: 'Подать заявку', ap_lead: 'Оставьте данные: форма откроет в WhatsApp готовое сообщение, вам останется нажать «отправить».',
      f_name: 'Имя родителя', f_phone: 'Телефон', f_age: 'Возраст ребёнка', f_svc: 'Услуга', f_msg: 'Сообщение (необязательно)', f_send: 'Отправить в WhatsApp',
      e_name: 'Укажите имя.', e_phone: 'Укажите номер телефона.',
      wa_hello: 'Здравствуйте! Заявка в детский сад АЙМАШ.', w_name: 'Имя', w_phone: 'Телефон', w_age: 'Возраст ребёнка', w_svc: 'Услуга', w_msg: 'Сообщение',
      bk: [['Акбота и Звёздочка', 'Раскраска о зайчонке Акботе и его друзьях, которые помогли упавшей в ночной лес звёздочке вернуться домой.'], ['Акбота и Облачко', 'Раскраска о друзьях, которые поверили в маленькое Облачко и помогли ему пролить дождь.']],
      bk_author: 'Автор: Жандарбек Дарига Тилеужанкызы. Для детей дошкольного возраста.', bk_dl: 'Открыть PDF',
      bk_note: 'PDF-файлы защищены паролем. Чтобы получить пароль, напишите нам:',
      mo: function (p) { return p + ' ₸/мес'; }, hr: function (p) { return p + ' ₸/час'; }, from: function (s) { return 'от ' + s; }
    },
    en: {
      nav: ['Home', 'Services', 'Online product', 'Contact'],
      h_title: 'A childhood as sweet as honey',
      h_sub: 'A modern kindergarten where children learn in a safe, cozy environment and develop their creative abilities.',
      cta1: 'See our services', cta2: 'Apply',
      about_t: 'About the kindergarten',
      about_p: 'AIMASH is a modern kindergarten where children learn in a safe, cozy environment and develop their creative abilities. We pay attention to every child’s individuality and use learning through play along with creative and developmental methods.',
      svc_t: 'Services', svc_all: 'All services', svc_lead: 'Choose what suits your child. Each service page has a full description and prices.',
      more: 'Learn more',
      sv: {
        'kindergarten': ['Full-day kindergarten', 'All-day care, meals and a daytime rest.', 'Your child spends the whole day in a safe, cozy environment: learning, playing and growing. Experienced teachers supervise, with full meals and a daytime rest included.'],
        'preschool': ['School preparation', 'All-round preparation for school.', 'We prepare your child for school in every way: literacy, counting, language skills and adapting to school life.'],
        'nanny': ['Hourly nanny', 'Reliable nannies, paid by the hour.', 'We offer reliable, experienced nannies to look after your child by the hour: when you need it, at a convenient time.'],
        'mektep-plus': ['MEKTEP+', 'After-school support for primary school pupils.', 'An after-school support program for primary school pupils: homework help, developmental activities and safe supervision.'],
        'creative': ['Creative clubs', 'In preparation.', 'This service is still in preparation. We will be back soon with full details!']
      },
      th: { tariff: ['Plan', 'Price'], time: ['Time', 'Price'] },
      rows: { std: 'Standard price', voucher: 'With voucher', one: '1 child', two: '2–3 children from one family', large: 'Large families', own: 'AIMASH children' },
      prog_t: 'Program', prog: {
        'kindergarten': ['For children aged 2–6', 'Open 8:00–18:00', '5 meals a day', 'Sessions with a speech therapist', 'Salt mine room', 'Karate, sports games and exercises', 'Music and choreography', 'Art therapy', 'Games and tasks for motor skills'],
        'preschool': ['School readiness program', 'Mathematics', 'Literacy', 'Alphabet and speech development', 'Intellectum', 'Art therapy', 'Kids’ cinema', 'Craft and creative master classes', 'Pizza making', 'Karate', 'Music', 'Monthly Activity day with parents', '08:00–13:00 plan: 2 meals a day', '08:00–18:00 plan: 5 meals a day, a branded gift box from the kindergarten and a branded mug'],
        'nanny': ['Children aged 2–10 accepted for hourly care', 'Open Saturday and Sunday, 09:00–23:00', 'Kind nannies', 'Educational games', 'Kids’ cinema', 'Trampoline and sports games', 'Art therapy', 'Salt room — 15 minutes', 'Walks outdoors', 'A place to sleep']
      },
      wa_btn: 'Sign up via WhatsApp', back: '← All services', soon: 'Coming soon',
      on_t: 'Online product',
      on_p: 'The author’s e-books for preschool-age children. You can print a coloring book and color it together with your child.',
      c_t: 'Contact', c_addr: 'Address', addr: '43/4 Akhmet Baitursynuly St, Astana, Saraishyq district',
      c_ph: 'Phone / WhatsApp', gis: 'View on 2GIS',
      g_t: 'Our space', g_lead: 'A cozy room where our children learn, play and grow.', g_alt: 'A group room at AIMASH kindergarten',
      g_caps: { room: 'Group room', karate: 'Karate and sports', autumn: 'Golden Autumn party', republic: 'Republic Day, 25 October', girls: 'Republic Day celebration', flags: 'Republic Day: children with flags' },
      ap_t: 'Apply', ap_lead: 'Leave your details: the form opens a ready message in WhatsApp, you only need to press send.',
      f_name: 'Parent’s name', f_phone: 'Phone', f_age: 'Child’s age', f_svc: 'Service', f_msg: 'Message (optional)', f_send: 'Send via WhatsApp',
      e_name: 'Please enter your name.', e_phone: 'Please enter a phone number.',
      wa_hello: 'Hello! Application to AIMASH kindergarten.', w_name: 'Name', w_phone: 'Phone', w_age: 'Child’s age', w_svc: 'Service', w_msg: 'Message',
      bk: [['Akbota and the Little Star', 'A coloring book about bunny Akbota and her friends, who help a fallen star find its way home.'], ['Akbota and the Little Cloud', 'A coloring book about friends who believe in a tiny cloud and help it make rain.']],
      bk_author: 'Author: Zhandarbek Dariga Tileuzhankyzy. For preschool-age children.', bk_dl: 'Open PDF',
      bk_note: 'The PDF files are password-protected. Message us to get the password:',
      mo: function (p) { return p + ' ₸/month'; }, hr: function (p) { return p + ' ₸/hour'; }, from: function (s) { return 'from ' + s; }
    }
  };
  var LANGS = { kk: 'ҚАЗ', ru: 'РУС', en: 'ENG' };
  var lang = 'kk';
  try { var sv = localStorage.getItem('lang'); if (T[sv]) lang = sv; } catch (e) {}

  var fmt = function (n) { return n.toLocaleString('ru-RU').replace(/\u00a0/g, ' '); };
  var price = function (t, r) { return t[r[2]](fmt(r[1])); };
  var minRow = function (s) { return s.rows.reduce(function (a, b) { return b[1] < a[1] ? b : a; }); };
  var href = function (id) { return BASE + 'services/' + id + '.html'; };

  var BEE = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="bee" viewBox="0 0 64 64">' +
    '<ellipse cx="30" cy="19" rx="11" ry="7" transform="rotate(-28 30 19)" fill="#fff" fill-opacity=".9" stroke="#1B1A17" stroke-width="2"/>' +
    '<ellipse cx="42" cy="19" rx="11" ry="7" transform="rotate(20 42 19)" fill="#fff" fill-opacity=".9" stroke="#1B1A17" stroke-width="2"/>' +
    '<ellipse cx="34" cy="38" rx="19" ry="14" fill="#FFB800" stroke="#1B1A17" stroke-width="3"/>' +
    '<path d="M27 27v22M35 25v26M43 29v18" stroke="#1B1A17" stroke-width="5"/>' +
    '<circle cx="13" cy="38" r="8" fill="#1B1A17"/>' +
    '<path d="M9 31L5 24M16 30l2-8M53 38h7" stroke="#1B1A17" stroke-width="2.5" stroke-linecap="round"/></symbol></svg>';

  function header(t) {
    var cur = PAGE === 'home' ? 0 : PAGE === 'online' ? 2 : 1;
    var links = [BASE + 'index.html', BASE + 'services.html', BASE + 'online-product.html', BASE + 'index.html#contact'];
    var nav = t.nav.map(function (n, i) { return '<a href="' + links[i] + '"' + (i === cur ? ' class="cur"' : '') + '>' + n + '</a>'; }).join('');
    var lg = Object.keys(LANGS).map(function (k) { return '<button type="button" data-l="' + k + '" aria-pressed="' + (k === lang) + '">' + LANGS[k] + '</button>'; }).join('');
    return '<header><div class="wrap bar"><a class="brand" href="' + BASE + 'index.html"><svg class="bee"><use href="#bee"/></svg>АЙМАШ</a><nav aria-label="Menu">' + nav + '</nav><div class="lang">' + lg + '</div></div></header>';
  }

  function cards(t) {
    return '<div class="svc">' + ORDER.map(function (id) {
      var s = S[id], p = s.soon ? '<span class="tag">' + t.soon + '</span>' : '<div class="price">' + t.from(price(t, minRow(s))) + '</div>';
      return '<a class="card" href="' + href(id) + '"><h3>' + t.sv[id][0] + '</h3><p>' + t.sv[id][1] + '</p>' + p + '<span class="more">' + t.more + '</span></a>';
    }).join('') + '</div>';
  }

  function contact(t) {
    return '<section class="contact" id="contact"><div class="wrap info"><h2>' + t.c_t + '</h2>' +
      '<p><b>' + t.c_addr + '</b>' + t.addr + '</p>' +
      '<p><b>' + t.c_ph + '</b>' + PHONES.map(function (p) { return '<a href="tel:' + p.replace(/\s/g, '') + '">' + p + '</a>'; }).join(' &nbsp;·&nbsp; ') + '</p>' +
      '<div class="links"><a href="' + GIS + '" target="_blank" rel="noopener">' + t.gis + '</a><a href="' + INSTA + '" target="_blank" rel="noopener">Instagram</a></div></div></section>';
  }

  function figs(t, keys) {
    return GALLERY.filter(function (g) { return !keys || keys.indexOf(g.cap) > -1; }).map(function (g) {
      var c = t.g_caps[g.cap];
      return '<figure><img src="' + BASE + g.src + '" alt="' + c + '" loading="lazy"><figcaption>' + c + '</figcaption></figure>';
    }).join('');
  }

  function gallery(t) {
    if (!GALLERY.length) return '';
    return '<section class="soft" id="gallery"><div class="wrap"><h2>' + t.g_t + '</h2><p class="lead">' + t.g_lead + '</p>' +
      '<div class="gal">' + figs(t) + '</div></div></section>';
  }

  function apply(t) {
    var opts = ORDER.filter(function (id) { return !S[id].soon; }).map(function (id) {
      return '<option value="' + id + '">' + t.sv[id][0] + '</option>'; }).join('');
    return '<section id="apply"><div class="wrap ap"><div><h2>' + t.ap_t + '</h2><p class="lead">' + t.ap_lead + '</p></div>' +
      '<form id="form" novalidate>' +
      '<label><span>' + t.f_name + '</span><input id="f_name" autocomplete="name"></label>' +
      '<label><span>' + t.f_phone + '</span><input id="f_phone" type="tel" autocomplete="tel"></label>' +
      '<label><span>' + t.f_age + '</span><input id="f_age"></label>' +
      '<label><span>' + t.f_svc + '</span><select id="f_svc">' + opts + '</select></label>' +
      '<label><span>' + t.f_msg + '</span><textarea id="f_msg"></textarea></label>' +
      '<div class="err" id="err" role="alert"></div><button class="btn" type="submit">' + t.f_send + '</button></form></div></section>';
  }

  function books(t) {
    return '<div class="books">' + BOOKS.map(function (b) {
      var k = t.bk[b.key];
      return '<article class="book"><img src="' + BASE + b.cover + '" alt="' + k[0] + '" loading="lazy"><div><h3>' + k[0] + '</h3><p>' + k[1] + '</p>' +
        '<p class="small">' + t.bk_author + '</p><a class="btn" href="' + BASE + b.file + '" target="_blank" rel="noopener">🔒 ' + t.bk_dl + '</a></div></article>';
    }).join('') + '</div><p class="note">' + t.bk_note + ' <a href="https://wa.me/' + WA + '" target="_blank" rel="noopener">WhatsApp</a></p>';
  }

  function main(t) {
    if (PAGE === 'home') {
      return '<div class="hero"><div class="wrap"><div><h1>' + t.h_title + '</h1><p>' + t.h_sub + '</p>' +
        '<a class="btn" href="' + BASE + 'services.html">' + t.cta1 + '</a><a class="btn ghost" href="#apply">' + t.cta2 + '</a></div>' +
        '<div class="hexart" aria-hidden="true"><div class="hex s2"></div><div class="hex s1"></div><div class="hex big"><span>🐝</span></div></div></div></div>' +
        '<section class="soft"><div class="wrap"><h2>' + t.about_t + '</h2><p class="lead" style="margin:0">' + t.about_p + '</p></div></section>' +
        '<section><div class="wrap"><h2>' + t.svc_t + '</h2><p class="lead">' + t.svc_lead + '</p>' + cards(t) + '</div></section>' + gallery(t) + apply(t) +
        '<section class="soft"><div class="wrap"><h2>' + t.on_t + '</h2><p class="lead">' + t.on_p + '</p><a class="btn" href="' + BASE + 'online-product.html">' + t.more + '</a></div></section>' +
        contact(t);
    }
    if (PAGE === 'services') {
      return '<div class="page"><div class="wrap"><h1>' + t.svc_all + '</h1><p class="desc">' + t.svc_lead + '</p>' + cards(t) + '</div></div>';
    }
    if (PAGE === 'online') {
      return '<div class="page"><div class="wrap"><h1>' + t.on_t + '</h1><p class="desc">' + t.on_p + '</p>' + books(t) + '</div></div>';
    }
    var id = PAGE.split(':')[1], s = S[id], n = t.sv[id];
    var h = '<div class="page"><div class="wrap"><a class="back" href="' + BASE + 'services.html">' + t.back + '</a><h1>' + n[0] + '</h1><p class="desc">' + n[2] + '</p>';
    if (s.soon) return h + '<span class="tag">' + t.soon + '</span></div></div>';
    h += '<table><tr><th>' + t.th[s.head][0] + '</th><th>' + t.th[s.head][1] + '</th></tr>' +
      s.rows.map(function (r) { return '<tr><td>' + (t.rows[r[0]] || r[0]) + '</td><td>' + price(t, r) + '</td></tr>'; }).join('') + '</table>';
    if (t.prog[id] && t.prog[id].length) h += '<h2>' + t.prog_t + '</h2><ul class="prog">' + t.prog[id].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
    if (s.photos) h += '<div class="gal" style="margin-bottom:28px">' + figs(t, s.photos) + '</div>';
    return h + '<a class="btn" href="https://wa.me/' + s.wa + '" target="_blank" rel="noopener">' + t.wa_btn + '</a></div></div>';
  }

  function render() {
    var t = T[lang];
    document.documentElement.lang = lang;
    var id = PAGE.indexOf('svc:') === 0 ? PAGE.split(':')[1] : null;
    document.title = id ? t.sv[id][0] + ' — АЙМАШ' : PAGE === 'home' ? 'АЙМАШ — Астана' : (PAGE === 'online' ? t.on_t : t.svc_all) + ' — АЙМАШ';
    body.innerHTML = BEE + header(t) + '<main>' + main(t) + '</main>' +
      '<footer><div class="wrap"><span>© ' + new Date().getFullYear() + ' АЙМАШ</span><span>' + t.addr + '</span></div></footer>';
    var form = document.getElementById('form');
    if (form) form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = function (id) { return document.getElementById(id).value.trim(); };
      var err = document.getElementById('err');
      if (!v('f_name')) { err.textContent = t.e_name; document.getElementById('f_name').focus(); return; }
      if (v('f_phone').replace(/\D/g, '').length < 10) { err.textContent = t.e_phone; document.getElementById('f_phone').focus(); return; }
      err.textContent = '';
      var text = [t.wa_hello, t.w_name + ': ' + v('f_name'), t.w_phone + ': ' + v('f_phone'),
        v('f_age') ? t.w_age + ': ' + v('f_age') : '', t.w_svc + ': ' + t.sv[v('f_svc')][0],
        v('f_msg') ? t.w_msg + ': ' + v('f_msg') : ''].filter(Boolean).join('\n');
      window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
    Array.prototype.forEach.call(document.querySelectorAll('.lang button'), function (b) {
      b.onclick = function () { lang = b.dataset.l; try { localStorage.setItem('lang', lang); } catch (e) {} render(); };
    });
  }
  render();
  if (location.hash) {
    var target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  }
})();
