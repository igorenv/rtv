/* Parts that repeat on every page: header, menus, social bar, sidebar widgets, footer.
   Edit them here once and all pages change. Pages mark the places with
   <div data-part="header"></div> and similar. */
(function () {
  var img = function (id, ext) { return 'assets/img/' + id + '.' + (ext || 'jpg'); };
  var icon = function (n) { return '<i data-icon="' + n + '"></i>'; };

  /* ---------- Content ---------- */

  // [parent] or [parent, [children]]; each inner array is one column of the menu
  var MENU = {
    'Вести': [[['Све вести'], ['Војводина', ['Срем', 'Банат', 'Бачка', 'Нови Сад']]], [['Политика'], ['Председнички избори 2026.'], ['Друштво']], [['Економија', ['Актуелно', 'Глобус', 'Балкан', 'Финансије', 'Пољопривреда']]], [['Хроника'], ['Свет'], ['Европа'], ['Регион']]],
    'Економија': [[['Актуелно'], ['Глобус']], [['Балкан'], ['Финансије']], [['Пољопривреда']]],
    'Спорт': [[['Фудбал', ['Суперлига', 'Прва лига Србије', 'Српска лига Војводина', 'Лига Шампиона', 'Лига Европе', 'Лиге петице', 'Репрезентација']]], [['Кошарка', ['АБА лига', 'Кошаркашка лига Србије', 'НБА лига', 'Евролига', 'Еврокуп', 'Репрезентација']]], [['Екипни', ['Рукомет', 'Одбојка', 'Ватерполо', 'Остали екипни спортови']], ['Индивидуални']], [['Ауто мото', ['Формула 1', 'Аутомобилизам', 'Мото']], ['Тенис'], ['Спортска Војводина']]],
    'Култура': [[['Музика'], ['Филм']], [['Позориште'], ['Књижевност']], [['Изложбе']]],
    'Магазин': [[['Поглед са Мишелука']], [['Женски кутак', ['Фитнес', 'Мода', 'Шминка', 'Она & он']]], [['Породица', ['Кувајте са РТВ', 'Путовања', 'Дечије ћоше', 'Дом', 'Кућни љубимац']]], [['Наука и технологија'], ['Здравље'], ['Занимљивост']]],
    'Млади': [[['Актуелно'], ['Конкурси', ['Обуке и тренинзи', 'Пројекти', 'Стипендије', 'Остали конкурси']]], [['Запошљавање', ['Новости о запошљавању', 'Берза послова', 'Студентске задруге']]], [['Образовање', ['Школе', 'Факултети', 'Неформално образовање']]], [['Где отићи?'], ['Активизам', ['Удружења младих', 'Омладинска политика']]]],
    'Сервиси': [[['E-mail вести']], [['RSS']], [['ЧИТАЈ МИ!']], [['Podcast']]],
    'РТВ': [[['Управни одбор'], ['Програмски савет'], ['Организација и Колективни уговор']], [['Пословање'], ['Конкурси'], ['Јавне набавке'], ['Стање људских ресурса']], [['Издаваштво'], ['Информатор о раду'], ['Такса']], [['Славуј Хаџић - награда'], ['Обрада података о личности'], ['Логотип']]]
  };
  var LANGS = ['Ћир', 'Lat', 'Hu', 'Ro', 'Rsn', 'Sk', 'Hr', 'Eng'];
  var WEATHER = [['Нови Сад', 'НС', 14, 'sun'], ['Суботица', 'СУ', 12, 'cloud-fog'], ['Зрењанин', 'ЗР', 13, 'cloud-snow'], ['Сремска Митровица', 'СМ', 14, 'rainbow-cloud'], ['Панчево', 'ПА', 14, 'wind']];
  var SOCIAL = [['Facebook', 'facebook'], ['X', null], ['YouTube', 'youtube'], ['Instagram', 'instagram'], ['TikTok', 'tiktok'], ['RSS', 'rss']];
  var GUIDE = [['19:00', 'Помери се с места, играна серија'], ['19:30', 'ТВ дневник (РТС 1)'], ['20:05', 'Без аранжмана - Француска и Шпанија', 1], ['20:30', 'Равница памти, документарни програм'], ['21:00', 'Позовите бабицу, играна серија'], ['22:00', 'Војвођански дневник']];
  var NEWS = ['Безбедност на психијатрији - свакодневни изазови лекара у Новом Саду', 'Завршен историјски тројни састанак у Шенжену - Русија позвала европске представнике у Москву ради разговора о Украјини', '"Коалиција вољних" заседала у Берлину, Мерц: Украјини пружамо подршку, нећемо дозволити да велике силе поделе Европу', 'РХМЗ: Олујни удари ветра током вечери у Београду, Војводини, западној и централној Србији', 'Директор новосадске фирме ГАТ у бекству, расписана потрага'];
  var MOST_READ = [4, 0, 3, 1, 2]; // the design only shows "Најновије"; same stories, sample order
  var CALENDAR = [['06. новембар', 'Православни', 'orthodox'], ['07. новембар', 'Католички', 'cross'], ['08. новембар', 'Јеврејски', 'star-of-david'], ['09. новембар', 'Муслимански', 'star-and-crescent']];
  var WAVE = [5, 18, 13, 9, 18, 15, 12, 17, 9, 12, 18, 8, 14, 11, 7, 13, 12, 7, 12, 7, 10, 18, 11, 12, 11, 7, 17, 21, 5, 14, 8, 11, 21, 15, 10, 7, 9, 12, 18, 8, 14, 11];
  var FOOTER = [['РТВ', ['Управни одбор', 'Програмски савет', 'Организација и Колективни уговор', 'Пословање', 'Конкурси', 'Јавне набавке', 'Стање људских ресурса', 'Информатор о раду', 'Издаваштво', 'Такса', 'Славуј Хаџић - награда', 'Обрада података о личности', 'Логотип', 'Импресум', 'Контакт']], ['Радио', ['Радио први програм', 'Радио други програм', 'Радио трећи програм', 'Орадио']], ['Телевизија', ['ТВ први програм', 'ТВ други програм']], ['Пројекти', ['ТактоНС']], ['Маркетинг', ['Контакти и ценовник']]];

  /* ---------- Templates ---------- */

  function link(text) {
    var to = text === 'ТВ први програм' ? 'prvi-program.html' : '#';
    return '<a href="' + to + '">' + text + '</a>';
  }
  function logo(name, alt, href, cls) {
    return '<a href="' + (href || '#') + '"><img' + (cls ? ' class="' + cls + '"' : '') + ' src="assets/logo/' + name + '.svg" alt="' + alt + '"></a>';
  }
  function socialLinks() {
    return SOCIAL.map(function (s) {
      var pic = s[1] === null ? icon('x-social')
        : s[1] === 'tiktok' ? '<img class="light-only" src="assets/logo/tiktok.svg" alt=""><img class="dark-only" src="assets/logo/tiktok-dark.svg" alt="">'
        : '<img src="assets/logo/' + s[1] + '.svg" alt="">';
      return '<a href="#" aria-label="' + s[0] + '">' + pic + '</a>';
    }).join('');
  }
  var rtvLogo = '<img class="light-only" src="assets/logo/rtv.svg" alt="РТВ" width="125" height="52"><img class="dark-only" src="assets/logo/rtv-dark.svg" alt="РТВ" width="125" height="52">';

  function bars() {
    return '<div class="pill bar"><span>ТВ:</span>' + logo('tv1', 'РТВ 1', 'prvi-program.html') + logo('tv2', 'RTV 2') + '</div>' +
      '<div class="pill bar"><span>Радио:</span>' + logo('rns1', 'РНС 1') + logo('rns2', 'ÚR 2') + logo('rns3', 'РНС 3') + logo('oradio', 'Oradio', '', 'oradio') + '</div>' +
      '<div class="pill bar links3"><a href="index.html#tv">Одложено гледање</a><a href="index.html#radio">Одложено слушање</a><a class="live" href="prvi-program.html">Програм уживо</a></div>';
  }
  function weather() {
    return '<div class="weather"><button class="pill" type="button" aria-expanded="false" aria-label="Временска прогноза, избор града"><i data-icon="sun"></i>' +
      '<span class="now"><small>НС</small><span>14°C</span></span>' + icon('caret-down') + '</button>' +
      '<div class="drop" hidden>' + WEATHER.map(function (w, i) {
        return '<button type="button" data-city="' + i + '"' + (i ? '' : ' aria-current="true"') + '>' + icon(w[3]) + '<span>' + w[0] + ' ' + w[2] + '°C</span></button>';
      }).join('') + '<a class="all" href="vreme.html">Сви градови</a></div></div>';
  }
  var theme = '<div class="theme"><button type="button" data-theme-set="light" aria-label="Светла тема">' + icon('sun') + '</button><button type="button" data-theme-set="dark" aria-label="Тамна тема">' + icon('moon') + '</button></div>';
  function langs(cls) {
    return '<div class="langs ' + cls + '">' + LANGS.map(function (l) {
      return '<button type="button" data-lang="' + l + '" data-keep>' + l + '</button>';
    }).join('') + '</div>';
  }
  function mobileMenu() {
    return '<ul class="acc">' + Object.keys(MENU).map(function (k) {
      var items = [].concat.apply([], MENU[k]);
      return '<li><button type="button" aria-expanded="false">' + k + icon('caret-down') + '</button><ul>' + items.map(function (it) {
        return it[1] ? '<li><button type="button" aria-expanded="false">' + it[0] + icon('caret-down') + '</button><ul>' + it[1].map(function (c) { return '<li>' + link(c) + '</li>'; }).join('') + '</ul></li>'
          : '<li>' + link(it[0]) + '</li>';
      }).join('') + '</ul></li>';
    }).join('') + '</ul>';
  }

  var PARTS = {
    header: function () {
      var active = document.body.dataset.section;
      return '<header class="header"><div class="wrap">' +
        '<div class="row"><span class="pill owner">ЈМУ Радио-телевизија Војводине</span>' + bars() + weather() + theme + '</div>' +
        '<div class="row main"><a class="logo" href="index.html" aria-label="Почетна">' + rtvLogo + '</a>' +
        '<nav class="nav" aria-label="Главна навигација">' + Object.keys(MENU).map(function (k) {
          return '<button type="button" aria-expanded="false" data-menu="' + k + '"' + (k === active ? ' class="active"' : '') + '>' + k + '</button>';
        }).join('') + '</nav>' + langs('desk') +
        '<button type="button" class="round" data-soon="Претрага још није део прототипа" aria-label="Претрага">' + icon('magnifying-glass') + '</button>' +
        '<button type="button" class="round menu-btn" aria-label="Мени" aria-expanded="false">' + icon('list') + '</button></div>' +
        '<div class="mobile">' + bars() + mobileMenu() + '<div class="box">' + langs('') + '<div class="bottom">' + weather() + theme + '</div></div></div>' +
        '</div><div class="wrap mega" hidden></div></header><div class="scrim" hidden></div>';
    },
    social: function () {
      return '<aside class="side-social" aria-label="Друштвене мреже"><div class="social">' + socialLinks() + '<button type="button" class="hide" aria-label="Сакриј друштвене мреже" aria-expanded="true">' + icon('caret-left') + '<span class="tip" aria-hidden="true"><span>Сакриј</span></span></button></div><button type="button" class="show" aria-label="Прикажи друштвене мреже" aria-expanded="false">' + icon('caret-right') + '<span class="tip" aria-hidden="true"><span>Прикажи</span></span></button></aside>';
    },
    footer: function () {
      return '<div class="wrap phone-social"><div class="social">' + socialLinks() + '</div></div>' +
        '<footer class="wrap" style="padding-bottom:40px"><div class="card footer"><div class="foot-cols">' + FOOTER.map(function (c) {
          return '<div><h3><button type="button">' + c[0] + icon('caret-down') + '</button></h3><ul>' + c[1].map(function (l) { return '<li>' + link(l) + '</li>'; }).join('') + '</ul></div>';
        }).join('') + '</div><div class="foot-more"><div><a href="index.html" aria-label="Почетна">' + rtvLogo + '</a></div>' +
        '<div><h3>Преузми</h3><div class="stores"><a href="#"><img src="' + img('60d72d07', 'png') + '" alt="Download on the App Store"></a><a href="#"><img src="' + img('7dd8c4ce', 'png') + '" alt="Набавите на Google Play-у"></a></div></div>' +
        '<div><h3>Партнери</h3><p>Партнер Центра за компетентност за јавне медијске сервисе на западном Балкану</p><a href="#"><img class="dw" src="' + img('48da7d37', 'png') + '" alt="DW Akademie"></a></div>' +
        '<div><h3>Контактирај нас</h3><p>Јавна медијска установа<br>Радио-телевизија Војводине<br>Каменички пут 45,<br>21132 Нови Сад - Петроварадин,<br>Србија</p><p>Централа: +381 21 290 24 02</p><p>Имејл: <a class="mail" data-keep href="mailto:pisarnicaradija@rtv.rs">pisarnicaradija@rtv.rs</a></p></div></div>' +
        '<div class="foot-more"><div><h3>Прати нас</h3><div class="social">' + socialLinks() + '</div></div></div>' +
        '<div class="legal"><span><a href="#">Услови преузимања</a><a href="#">Политика приватности</a><a data-keep href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">Orthodox Cross: CC BY-SA 3.0</a></span><span>© 2006-2026. Радио-телевизија Војводине - Сва права задржана</span></div></div></footer>' +
        '<button type="button" class="to-top" aria-label="Врати се на врх стране">' + icon('arrow-up') + '</button>';
    },

    guide: function () {
      return '<section class="card widget"><h2 class="h24">Програмска шема</h2><p class="sub">19.11.2026.</p><div class="tabs" role="tablist" data-tabs="guide">' +
        ['ТВ 1', 'ТВ 2', 'РНС1', 'РНС2', 'РНС3'].map(function (t, i) { return '<button type="button" role="tab" aria-selected="' + !i + '">' + t + '</button>'; }).join('') +
        '</div><div data-panel="guide">' + guideRows(0) + '</div><div><a class="btn" href="satnica.html">Цела програмска шема</a></div></section>';
    },
    latest: function () {
      return '<section class="card widget" data-reader><div class="tabs two" role="tablist" data-tabs="latest"><button type="button" role="tab" aria-selected="true">Најновије</button><button type="button" role="tab" aria-selected="false">Најчитаније</button></div>' +
        '<ol class="rank" data-panel="latest">' + rankRows(0) + '</ol>' +
        '<div class="player-slot"><div class="player" id="player"><button type="button" class="go" aria-label="Пусти">' + icon('play') + '</button><div><p class="info"><span class="now-playing">Слушај вест</span><span class="clock">0:00 / 2:58</span></p><div class="wave" aria-hidden="true">' +
        WAVE.map(function (h) { return '<s style="height:' + h + 'px"></s>'; }).join('') + '</div></div>' +
        '<div class="tools"><button type="button" data-vol="-10" aria-label="Тише">' + icon('speaker-low') + '</button><button type="button" data-vol="10" aria-label="Гласније">' + icon('speaker-high') + '</button><button type="button" class="speed" aria-label="Брзина">1×</button></div></div></div></section>';
    },
    people: function () {
      return '<section class="card widget"><h2 class="h24">Људи за људе</h2><p class="sub">Добра дела и људи који нас инспиришу.</p><div class="people">' +
        [['hand-heart', 'Будимо хумани', 'Хуманитарне акције и приче о солидарности у нашој заједници.'], ['users', 'Њима се дичимо', 'Људи чији успеси и добра дела заслужују да се о њима чује.']].map(function (p) {
          return '<a href="#">' + icon(p[0]) + '<span class="h16">' + p[1] + '</span>' + icon('arrow-right') + '<p>' + p[2] + '</p></a>';
        }).join('') + '</div></section>';
    },
    instagram: function () { return nine('РТВ на Инстаграму', 'Објава на Инстаграму'); },
    photo: function () { return nine('Фотопрогноза', 'Фотографија'); },
    calendar: function () {
      return '<section class="card widget"><h2 class="h24">Верски календар</h2><p class="sub">Новембар</p><ul class="rows cal">' + CALENDAR.map(function (c) {
        return '<li>' + icon(c[2]) + '<div><p class="h16">' + c[0] + '</p><p>' + c[1] + '</p></div></li>';
      }).join('') + '</ul></section>';
    },
    weather: function () {
      return '<section class="card widget"><h2 class="h24">Време у Војводини</h2><ul class="rows">' + WEATHER.map(function (w) {
        return '<li>' + icon(w[3]) + '<span>' + w[0] + ' ' + w[2] + '°C</span></li>';
      }).join('') + '</ul><div><a class="btn" href="vreme.html">Сви градови</a></div></section>';
    }
  };

  // nine placeholder pictures
  function nine(title, alt) {
    return '<section class="card widget"><h2 class="h24">' + title + '</h2><div class="nine">' + Array.from({ length: 9 }, function (_, i) {
      return '<a href="#"><img loading="lazy" src="' + img('placeholder', 'svg') + '" alt="' + alt + ' ' + (i + 1) + '"></a>';
    }).join('') + '</div></section>';
  }
  function guideRows(tab) {
    if (tab) return '<p class="empty">Шема за овај канал још није унета у прототип.</p>';
    return '<ul class="guide">' + GUIDE.map(function (g) {
      return '<li' + (g[2] ? ' class="on"' : '') + '><a href="#"><time>' + g[0] + '</time><span>' + g[1] + '</span>' + icon('caret-right') + '</a></li>';
    }).join('') + '</ul>';
  }
  function rankRows(tab) {
    return NEWS.map(function (_, i) { return NEWS[tab ? MOST_READ[i] : i]; }).map(function (n, i) {
      return '<li><b>' + (i + 1) + '</b><a href="#">' + n + '</a><button type="button" data-read aria-label="Слушај вест">' + icon('speaker-high') + '</button></li>';
    }).join('');
  }
  function mega(key) {
    return '<div class="panel" role="region" aria-label="' + key + '"><header><h2 class="h32">' + key + '</h2><button type="button" class="close">' + icon('x') + 'Затвори</button></header><div class="cols">' + MENU[key].map(function (col) {
      return '<div>' + col.map(function (it) {
        return link(it[0]) + (it[1] ? '<ul>' + it[1].map(function (c) { return '<li>' + link(c) + '</li>'; }).join('') + '</ul>' : '');
      }).join('') + '</div>';
    }).join('') + '</div></div>';
  }

  document.querySelectorAll('[data-part]').forEach(function (el) { el.outerHTML = PARTS[el.dataset.part](); });
  rtvIcons(document);

  window.RTV = { weather: WEATHER, guideRows: guideRows, rankRows: rankRows, mega: mega };
})();
