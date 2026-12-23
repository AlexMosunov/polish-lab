// The key is the original Polish text from the worksheet. Keep translations and
// alternative answers separate so an added language never changes card history.
(() => {
  const tasks = Object.create(null);

  function add(topic, polish, en, uk, alternatives, forbidden = [], requiredGroups = []) {
    tasks[polish] = { en, uk, alternatives, rules: { forbidden, requiredGroups }, topic };
  }

  add(
    "route",
    "Jak dojść z dworca do przychodni, jeśli chcę przejść przez park?",
    "How do I walk from the station to the clinic if I want to go through the park?",
    "Як мені дійти від вокзалу до поліклініки, якщо я хочу пройти через парк?",
    [
      "Jak mam dojść z dworca do przychodni, jeśli chcę przejść przez park?",
      "Jak dojść z dworca do przychodni przez park?",
      "Jak dostać się pieszo z dworca do przychodni przez park?",
      "Jak mogę dojść z dworca do przychodni, jeśli chcę iść przez park?",
      "Jak dojść z dworca do przychodni, jeżeli chcę przejść przez park?",
      "Jeśli chcę przejść przez park, jak dojść z dworca do przychodni?",
    ],
    ["z przychodni na dworzec", "ominąć park"],
    // Alternative stems for the origin, destination and route, without marks.
    [["dworc", "dworz", "stacj"], ["przychodn", "klinik", "poliklin", "poradn"], ["park"]],
  );

  add(
    "route",
    "Otwórz Mapy Google i wyznacz trasę pieszą z hotelu do apteki.",
    "Open Google Maps and get walking directions from the hotel to the pharmacy.",
    "Відкрий Карти Google і проклади пішохідний маршрут від готелю до аптеки.",
    [
      "Otwórz Google Maps i wyznacz trasę pieszą z hotelu do apteki.",
      "Otwórz Mapy Google i wyznacz pieszą trasę z hotelu do apteki.",
    ],
    ["z apteki do hotelu"],
  );

  add(
    "route",
    "Idź prosto aż do świateł, a potem przejdź przez ulicę po przejściu dla pieszych.",
    "Walk straight to the traffic lights, then cross the street at the pedestrian crossing.",
    "Іди прямо до світлофора, а потім перейди вулицю пішохідним переходом.",
    [
      "Idź prosto do świateł, a potem przejdź przez ulicę po przejściu dla pieszych.",
      "Idź prosto aż do świateł, a potem przejdź przez ulicę po pasach.",
      "Idź prosto do świateł, a potem przejdź przez ulicę po pasach.",
      "Idź prosto do świateł, potem przejdź przez ulicę po pasach.",
      "Idź prosto do świateł, następnie przejdź przez ulicę po przejściu dla pieszych.",
      "Idź prosto do sygnalizacji świetlnej, a następnie przejdź przez ulicę po pasach.",
    ],
    ["skręć w prawo", "skręć w lewo"],
  );

  add(
    "route",
    "Na drugim skrzyżowaniu skręć w lewo. Po prawej stronie będziesz mijać piekarnię.",
    "Turn left at the second intersection. You'll pass a bakery on your right.",
    "На другому перехресті поверни ліворуч. Праворуч дорогою побачиш пекарню.",
    [
      "Skręć w lewo na drugim skrzyżowaniu. Po prawej stronie będziesz mijać piekarnię.",
      "Na drugim skrzyżowaniu skręć w lewo. Po prawej stronie miniesz piekarnię.",
      "Na drugim skrzyżowaniu skręć w lewo. Po prawej stronie zobaczysz piekarnię.",
      "Na drugim skrzyżowaniu skręć w lewo. Po prawej miniesz piekarnię.",
      "Na drugim skrzyżowaniu skręć w lewo. Po prawej będziesz mijać piekarnię.",
      "Skręć w lewo na drugim skrzyżowaniu. Po prawej miniesz piekarnię.",
    ],
    [
      "w prawo",
      "po lewej",
      "na pierwszym skrzyżowaniu",
      "na trzecim skrzyżowaniu",
    ],
  );

  add(
    "route",
    "Jeśli zobaczysz ogromnego bałwana, to znaczy, że minąłeś już właściwy zakręt.",
    "If you see a huge snowman, you've already gone past your turn.",
    "Якщо побачиш величезного сніговика, значить, ти вже минув потрібний поворот.",
    [
      "Jeśli zobaczysz ogromnego bałwana, to znaczy, że minęłaś już właściwy zakręt.",
      "Jeśli zobaczysz ogromnego bałwana, to znaczy, że już minąłeś właściwy zakręt.",
      "Jeśli zobaczysz ogromnego bałwana, to znaczy, że już minęłaś właściwy zakręt.",
      "Jeżeli zobaczysz ogromnego bałwana, to znaczy, że minąłeś już właściwy zakręt.",
      "Jeżeli zobaczysz ogromnego bałwana, to znaczy, że minęłaś już właściwy zakręt.",
      "Jeśli zobaczysz wielkiego bałwana, to znaczy, że minąłeś już właściwy zakręt.",
      "Jeśli zobaczysz wielkiego bałwana, to znaczy, że minęłaś już właściwy zakręt.",
    ],
  );

  add(
    "route",
    "Nawigacja zaprowadziła nas w ślepą uliczkę i musieliśmy zawrócić.",
    "The navigation app led us down a dead end and we had to turn back.",
    "Навігатор завів нас у глухий кут, і нам довелося розвернутися.",
    [
      "Nawigacja zaprowadziła nas w ślepą uliczkę i musiałyśmy zawrócić.",
      "Nawigacja doprowadziła nas do ślepej uliczki i musieliśmy zawrócić.",
    ],
  );

  add(
    "route",
    "Na rondzie proszę zjechać drugim zjazdem, a potem zaparkować na wprost wejścia.",
    "At the roundabout, please take the second exit and then park opposite the entrance.",
    "На кільці скористайтеся другим з’їздом, а потім припаркуйтеся навпроти входу.",
    [
      "Na rondzie proszę zjechać drugim zjazdem, a następnie zaparkować naprzeciwko wejścia.",
      "Na rondzie zjedźcie drugim zjazdem, a potem zaparkujcie na wprost wejścia.",
    ],
    ["pierwszym zjazdem", "trzecim zjazdem"],
  );

  add(
    "route",
    "Chciałem iść na skróty przez park, a w końcu nadłożyłem drogi.",
    "I wanted to take a shortcut through the park but ended up going the long way around.",
    "Я хотів скоротити шлях через парк, а зрештою довелося йти в обхід.",
    [
      "Chciałam iść na skróty przez park, a w końcu nadłożyłam drogi.",
      "Chciałem iść na skróty przez park, a ostatecznie nadłożyłem drogi.",
      "Chciałam iść na skróty przez park, a ostatecznie nadłożyłam drogi.",
    ],
  );

  add(
    "weather",
    "Według prognozy po południu wystąpią przelotne opady deszczu i przejaśnienia.",
    "The forecast says there will be scattered showers and sunny spells this afternoon.",
    "За прогнозом, по обіді очікуються короткочасні дощі та прояснення.",
    [
      "Według prognozy po południu wystąpią przelotne deszcze i przejaśnienia.",
      "Według prognozy po południu będą przelotne opady deszczu i przejaśnienia.",
      "Po południu według prognozy wystąpią przelotne opady deszczu i przejaśnienia.",
      "Według prognozy pogody po południu wystąpią przelotne opady deszczu i przejaśnienia.",
      "Według prognozy po południu będą przelotne deszcze i przejaśnienia.",
    ],
    ["przed południem", "rano"],
  );

  add(
    "weather",
    "Prognoza zapowiadała lekką mżawkę, a ja w pięć minut przemokłem do suchej nitki.",
    "The forecast said there would be a light drizzle, but I was soaked to the skin in five minutes.",
    "За прогнозом мала бути легка мряка, а я за п’ять хвилин промок до нитки.",
    [
      "Prognoza zapowiadała lekką mżawkę, a ja w pięć minut przemokłam do suchej nitki.",
      "Prognoza zapowiadała lekką mżawkę, a ja przemokłem do suchej nitki w pięć minut.",
      "Prognoza zapowiadała lekką mżawkę, a ja przemokłam do suchej nitki w pięć minut.",
    ],
  );

  add(
    "weather",
    "Zanosi się na burzę. Może przeczekamy ją w piekarni?",
    "It looks like a storm is coming. Shall we wait it out in the bakery?",
    "Схоже, насувається гроза. Може, перечекаємо її в пекарні?",
    [
      "Zanosi się na burzę. Może ją przeczekamy w piekarni?",
      "Zanosi się na burzę. Może przeczekamy burzę w piekarni?",
      "Wygląda na to, że będzie burza. Może przeczekamy ją w piekarni?",
      "Chyba będzie burza. Może przeczekamy ją w piekarni?",
      "Idzie burza. Może przeczekamy ją w piekarni?",
    ],
  );

  add(
    "weather",
    "Jeśli jutro się rozpogodzi, pojedziemy na wycieczkę rowerową.",
    "If it clears up tomorrow, we'll go for a bike ride.",
    "Якщо завтра розпогодиться, поїдемо кататися на велосипедах.",
    [
      "Jeśli jutro się rozpogodzi, pojedziemy na rowery.",
      "Jeżeli jutro się rozpogodzi, pojedziemy na wycieczkę rowerową.",
      "Jak jutro się rozpogodzi, pojedziemy na rowery.",
      "Pojedziemy na wycieczkę rowerową, jeśli jutro się rozpogodzi.",
      "Jeśli jutro się rozpogodzi, pojedziemy pojeździć na rowerach.",
    ],
    ["dzisiaj", "dziś", "wczoraj"],
  );

  add(
    "weather",
    "W nocy może wystąpić gołoledź, więc rano lepiej pójść pieszo.",
    "There may be black ice overnight, so it's better to walk in the morning.",
    "Уночі можлива ожеледиця, тож уранці краще піти пішки.",
    ["W nocy może być gołoledź, więc rano lepiej iść pieszo."],
  );

  add(
    "weather",
    "Z powodu porywistego wiatru na morzu pojawiły się białe bałwany.",
    "The gusty wind whipped up whitecaps on the sea.",
    "Через поривчастий вітер на морі з’явилися білі гребені хвиль.",
    ["Przez porywisty wiatr na morzu pojawiły się białe bałwany."],
  );

  add(
    "weather",
    "Po odwilży z naszego bałwana została tylko marchewka.",
    "After the thaw, all that was left of our snowman was a carrot.",
    "Після відлиги від нашого сніговика залишилася тільки морквина.",
    ["Po odwilży z naszego bałwana została jedynie marchewka."],
  );

  add(
    "health",
    "Chciałbym umówić się na wizytę u laryngologa. Czy jest wolny termin na dziś?",
    "I'd like to make an appointment with an ENT specialist. Are there any openings today?",
    "Я хотів би записатися на прийом до отоларинголога. Чи є вільний час на сьогодні?",
    [
      "Chciałabym umówić się na wizytę u laryngologa. Czy jest wolny termin na dziś?",
      "Chciałbym się umówić na wizytę u laryngologa. Czy jest wolny termin na dziś?",
      "Chciałabym się umówić na wizytę u laryngologa. Czy jest wolny termin na dziś?",
      "Chciałbym umówić się na wizytę u laryngologa. Czy jest wolny termin na dzisiaj?",
      "Chciałabym umówić się na wizytę u laryngologa. Czy jest wolny termin na dzisiaj?",
      "Chciałbym się zapisać do laryngologa. Czy jest wolny termin na dziś?",
      "Chciałabym się zapisać do laryngologa. Czy jest wolny termin na dziś?",
    ],
    ["na jutro", "na wczoraj"],
  );

  add(
    "health",
    "Panie doktorze, od trzech dni mam zatkane prawe ucho.",
    "Doctor, my right ear has been blocked for three days.",
    "Лікарю, у мене вже три дні закладене праве вухо.",
    [
      "Panie doktorze, mam zatkane prawe ucho od trzech dni.",
      "Pani doktor, od trzech dni mam zatkane prawe ucho.",
      "Pani doktor, mam zatkane prawe ucho od trzech dni.",
      "Panie doktorze, od trzech dni mam zatkane ucho po prawej stronie.",
      "Panie doktorze, już od trzech dni mam zatkane prawe ucho.",
      "Panie doktorze, od 3 dni mam zatkane prawe ucho.",
      "Pani doktor, od 3 dni mam zatkane prawe ucho.",
    ],
    ["lewe ucho", "po lewej stronie"],
  );

  add(
    "health",
    "Na początku miałem tylko katar, a teraz boli mnie przy przełykaniu.",
    "At first I only had a runny nose, but now it hurts to swallow.",
    "Спочатку в мене був лише нежить, а тепер мені боляче ковтати.",
    [
      "Na początku miałam tylko katar, a teraz boli mnie przy przełykaniu.",
      "Najpierw miałem tylko katar, a teraz boli mnie przy przełykaniu.",
      "Najpierw miałam tylko katar, a teraz boli mnie przy przełykaniu.",
    ],
  );

  add(
    "health",
    "W nocy budziłem się sześć razy, bo coś spływało mi z nosa do gardła.",
    "I woke up six times during the night because something was dripping from my nose into my throat.",
    "Уночі я прокидався шість разів, бо щось стікало з носа в горло.",
    [
      "W nocy budziłam się sześć razy, bo coś spływało mi z nosa do gardła.",
      "W nocy budziłem się 6 razy, bo coś spływało mi z nosa do gardła.",
      "W nocy budziłam się 6 razy, bo coś spływało mi z nosa do gardła.",
    ],
  );

  add(
    "health",
    "Rano odkrztuszam żółtawą flegmę, a wieczorem drapie mnie w gardle.",
    "In the morning I cough up yellowish phlegm, and in the evening my throat feels scratchy.",
    "Уранці я відкашлюю жовтувате мокротиння, а ввечері в мене дере в горлі.",
    ["Rano odkrztuszam żółtawą flegmę, a wieczorem czuję drapanie w gardle."],
  );

  add(
    "health",
    "Czy mógłby pan sprawdzić, czy mam powiększone węzły chłonne?",
    "Could you check whether my lymph nodes are swollen?",
    "Чи могли б ви перевірити, чи збільшені в мене лімфатичні вузли?",
    [
      "Czy mogłaby pani sprawdzić, czy mam powiększone węzły chłonne?",
      "Czy mógłby pan sprawdzić, czy moje węzły chłonne są powiększone?",
      "Czy mogłaby pani sprawdzić, czy moje węzły chłonne są powiększone?",
      "Czy może pan sprawdzić, czy mam powiększone węzły chłonne?",
      "Czy może pani sprawdzić, czy mam powiększone węzły chłonne?",
      "Czy można sprawdzić, czy mam powiększone węzły chłonne?",
      "Proszę sprawdzić, czy mam powiększone węzły chłonne.",
    ],
  );

  add(
    "health",
    "Wczoraj rozmawiałem z doktorem, a dziś pokażę mu wyniki badania.",
    "Yesterday I spoke to the doctor, and today I'll show him my test results.",
    "Учора я розмовляв із лікарем, а сьогодні покажу йому результати обстеження.",
    [
      "Wczoraj rozmawiałam z doktorem, a dziś pokażę mu wyniki badania.",
      "Wczoraj rozmawiałem z lekarzem, a dzisiaj pokażę mu wyniki badania.",
      "Wczoraj rozmawiałam z lekarzem, a dzisiaj pokażę mu wyniki badania.",
    ],
  );

  add(
    "fitness",
    "Kiedy jestem przeziębiony, rezygnuję z ćwiczeń aerobowych.",
    "When I have a cold, I skip aerobic exercise.",
    "Коли я застуджений, то пропускаю аеробні вправи.",
    [
      "Kiedy jestem przeziębiona, rezygnuję z ćwiczeń aerobowych.",
      "Gdy jestem przeziębiony, rezygnuję z ćwiczeń aerobowych.",
      "Gdy jestem przeziębiona, rezygnuję z ćwiczeń aerobowych.",
    ],
  );

  add(
    "fitness",
    "Po długiej przerwie zauważyłem, że tracę masę mięśniową.",
    "After a long break I noticed that I was losing muscle mass.",
    "Після тривалої перерви я помітив, що втрачаю м’язову масу.",
    ["Po długiej przerwie zauważyłam, że tracę masę mięśniową."],
  );

  add(
    "fitness",
    "Pokaż mi zestaw ćwiczeń na mięśnie pleców i szyi.",
    "Show me a set of exercises for my back and neck muscles.",
    "Покажи мені комплекс вправ для м’язів спини та шиї.",
    ["Pokaż mi zestaw ćwiczeń na mięśnie pleców oraz szyi."],
  );

  add(
    "everyday",
    "Rozmawialiśmy o designie menu, a ja myślałem tylko o toście z roztopionym serem.",
    "We were talking about the menu design, and all I could think about was toast with melted cheese.",
    "Ми говорили про дизайн меню, а я думав лише про тост із розплавленим сиром.",
    [
      "Rozmawialiśmy o designie menu, a ja myślałam tylko o toście z roztopionym serem.",
      "Rozmawiałyśmy o designie menu, a ja myślałam tylko o toście z roztopionym serem.",
    ],
  );

  globalThis.WritingTasks = tasks;
})();
