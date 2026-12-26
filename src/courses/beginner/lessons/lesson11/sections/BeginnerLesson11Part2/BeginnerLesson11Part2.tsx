import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson11Part2() {
  return (
    <>
      <h2>УРОК 11. ЧАСТЬ ВТОРАЯ</h2>
      <Group>
        <p>
          Новые слова, с которых начинается эта часть урока, употребляются каждый день, и Вы вскоре
          их усвоите:
        </p>
        <VocabList
          items={[
            { en: "stamp", ru: "почтовая марка" },
            { en: "ticket", ru: "билет" },
            { en: "novel", ru: "роман" },
            { en: "telephone", ru: "телефон" },
            { en: "tram", ru: "трамвай" },
            { en: "tram stop", ru: "трамвайная остановка" },
            { en: "bus stop", ru: "автобусная остановка" },
            { en: "flower", ru: "цветок" },
            { en: "bank", ru: "банк" },
            { en: "calendar", ru: "календарь" },
            { en: "secretary", ru: "секретарь" },
            { en: "purse", ru: "кошелек, сумочка" },
          ]}
        />
      </Group>
      <Group>
        <p>Повторим их в другой последовательности. Старайтесь хорошо произносить:</p>
        <VocabList
          items={[
            { en: "tram", ru: "трамвай" },
            { en: "bank", ru: "банк" },
            { en: "ticket", ru: "билет" },
            { en: "purse", ru: "кошелек, сумочка" },
            { en: "stamp", ru: "почтовая марка" },
            { en: "novel", ru: "роман" },
            { en: "flower", ru: "цветок" },
            { en: "bus stop", ru: "автобусная остановка" },
            { en: "calendar", ru: "календарь" },
            { en: "tram stop", ru: "трамвайная остановка" },
            { en: "secretary", ru: "секретарь" },
            { en: "telephone", ru: "телефон" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Употребим новые слова в предложениях. Читайте, пожалуйста, вслух и следите за
          произношением:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "She buys **stamps**.", ru: "Она покупает почтовые марки." },
            {
              en: "We have **tickets** for the bus.",
              ru: "У нас есть билеты на (этот) автобус.",
            },
            {
              en: "There are **telephones** in the office.",
              ru: "В (этом) офисе есть телефоны.",
            },
            { en: "Do you read **novels**?", ru: "Ты читаешь романы?" },
            { en: "She is a **secretary**.", ru: "Она секретарь." },
            { en: "We will go by **tram**.", ru: "Мы поедем трамваем." },
            {
              en: "The **bus stop** is at the corner.",
              ru: "(Эта) Автобусная остановка на углу.",
            },
            { en: "These are nice **flowers**.", ru: "Это красивые цветы." },
            {
              en: "There are many **bus stops**.",
              ru: "Есть много автобусных остановок.",
            },
            {
              en: "There is a **calendar** in the kitchen.",
              ru: "В (этой) кухне есть календарь.",
            },
            { en: "I have to go to the **bank**.", ru: "Я должен идти в (этот) банк." },
            { en: "Have you seen my **purse**?", ru: "Вы видели мой кошелек?" },
          ]}
        />
      </Group>
      <Group>
        <p>Дополним упражнение отсутствующими словами. Читайте вслух и четко:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Ее дочь - секретарь.", en: "Her daughter is a {{secretary}}." },
            { ru: "Мы поедем трамваем?", en: "Shall we go by {{tram}}?" },
            { ru: "Подожди на автобусной остановке!", en: "Wait at the {{bus}} stop!" },
            { ru: "Это длинный роман.", en: "This is a long {{novel}}." },
            { ru: "Это их календарь?", en: "Is this their {{calendar}}?" },
            {
              ru: "В моем кошельке мало денег.",
              en: "There is little money in my {{purse}}.",
            },
            {
              ru: "На площади есть трамвайная остановка.",
              en: "There is a {{tram}} stop in the square.",
            },
            { ru: "Этот телефон не работает.", en: "This {{telephone}} doesn’t work." },
            { ru: "Этот билет годится?", en: "Is this {{ticket}} all right?" },
            {
              ru: "Положи эти почтовые марки на (это) письмо.",
              en: "Put these {{stamps}} on the letter.",
            },
            {
              ru: "(Этот) Банк напротив (этой) гостиницы.",
              en: "The {{bank}} is opposite the hotel.",
            },
            {
              ru: "Поставь (эти) цветы на ее письменный стол.",
              en: "Put the {{flowers}} on her desk.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вы уже, наверное, настолько усвоили новые слова, что сможете без труда перевести их с
          русского на английский. Попробуем:
        </p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "телефон", en: "{{telephone}}" },
            { ru: "трамвайная остановка", en: "{{tram stop}}" },
            { ru: "автобусная остановка", en: "{{bus stop}}" },
            { ru: "роман", en: "{{novel}}" },
            { ru: "кошелек", en: "{{purse}}" },
            { ru: "трамвай", en: "{{tram}}" },
            { ru: "почтовая марка", en: "{{stamp}}" },
            { ru: "календарь", en: "{{calendar}}" },
            { ru: "банк", en: "{{bank}}" },
            { ru: "билет", en: "{{ticket}}" },
            { ru: "цветок", en: "{{flower}}" },
            { ru: "секретарь", en: "{{secretary}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Очевидно, Вы уже обратили внимание на то, что в кратком ответе на вопрос часто
            повторяется глагол и местоимение, упомянутые в вопросе. Проследим это на следующих
            примерах:
          </em>
        </p>
        <ol>
          <li>
            <strong>Is he</strong> a policeman? - Yes, <strong>he is</strong>.
          </li>
          <li>
            <strong>Are they</strong> at home? - Yes, <strong>they are</strong>.
          </li>
          <li>
            <strong>Do you</strong> smoke? - No, <strong>I don’t</strong>.
          </li>
          <li>
            <strong>Are they</strong> your parents? - Yes, <strong>they are</strong>.
          </li>
          <li>
            <strong>Is he</strong> your brother? - No, <strong>he isn’t</strong>.
          </li>
          <li>
            <strong>Do you</strong> have a sister? - Yes, <strong>I do</strong>.
          </li>
          <li>
            <strong>Does he</strong> have many books? - Yes, <strong>he does</strong>.
          </li>
          <li>
            <strong>Do you</strong> drive a car? - No, <strong>I don’t</strong>.
          </li>
          <li>
            <strong>Have you</strong> heard that song? - Yes, <strong>I have</strong>.
          </li>
          <li>
            <strong>Has she</strong> seen the car? - No, <strong>she hasn’t</strong>.
          </li>
          <li>
            <strong>Can you</strong> see it? - Yes, <strong>I can</strong>.
          </li>
          <li>
            <strong>Will they</strong> come? - Yes, <strong>they will</strong>.
          </li>
        </ol>
        <p>
          <em>Повторяемым глаголом может быть:</em>
        </p>
        <p>
          <em>
            1) глагол <strong>to be</strong> (примеры 1, 2, 4, 5) или вспомогательный глагол{" "}
            <strong>to have</strong> (примеры 9, 10);
            <br />
            2) вспомогательный глагол <strong>to do</strong> (примеры 3, 6, 7, 8);
            <br />
            3) другие вспомогательные глаголы (примеры 11, 12).
          </em>
        </p>
      </Group>
      <Group>
        <p>Переходим к новой группе слов. Обратите внимание на их русский перевод:</p>
        <VocabList
          items={[
            { en: "next to", ru: "рядом, возле" },
            { en: "early", ru: "рано, ранний" },
            { en: "late", ru: "поздно, поздний" },
            { en: "to get on", ru: "входить (в транспорт)" },
            { en: "to get off", ru: "слезать, выходить (из транспорта)" },
            { en: "now", ru: "сейчас" },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь еще раз повторите их, работая над произношением:</p>
        <VocabList
          items={[
            { en: "now", ru: "сейчас" },
            { en: "late", ru: "поздно, поздний" },
            { en: "to get off", ru: "слезать, выходить" },
            { en: "early", ru: "рано, ранний" },
            { en: "to get on", ru: "входить (в транспорт)" },
            { en: "next to", ru: "рядом, возле" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь употребим новые слова в предложениях. Читайте четко вслух и следите за русским
          переводом:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "It is still **early**.", ru: "Все еще рано." },
            { en: "I **get on** the bus at six.", ru: "Я сажусь в автобус в шесть." },
            {
              en: "Our house is **next** to the bank.",
              ru: "Наш дом возле (этого) банка.",
            },
            { en: "What time is it **now**?", ru: "Который сейчас час?" },
            {
              en: "I **get off** at the tram stop.",
              ru: "Я выхожу на трамвайной остановке.",
            },
            { en: "It was **late** in the evening.", ru: "Это было поздно вечером." },
          ]}
        />
      </Group>
      <Group>
        <p>Добавьте новые слова в английские предложения. Помните о произношении!</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Я хочу выйти здесь.", en: "I want to {{get off}} here." },
            { ru: "Вы сегодня рано.", en: "You are {{early}} today." },
            { ru: "Он хочет иметь это сейчас.", en: "He wants to have it {{now}}." },
            {
              ru: "Она на сидении возле тебя.",
              en: "She is on the seat {{next}} to you.",
            },
            { ru: "Это было в конце мая.", en: "It was {{late}} in May." },
            {
              ru: "Я сел в автобус после него.",
              en: "I {{got}} on the bus after him.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вы, вероятно, уже запомнили новые слова, и теперь без особого труда сможете перевести их с
          русского на английский:
        </p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "входить (в транспорт)", en: "{{to get on}}" },
            { ru: "поздно", en: "{{late}}" },
            { ru: "сейчас", en: "{{now}}" },
            { ru: "рядом, возле", en: "{{next to}}" },
            { ru: "выходить (из транспорта)", en: "{{to get off}}" },
            { ru: "рано", en: "{{early}}" },
          ]}
        />
      </Group>
      <Group>
        <p>А это три формы уже известных Вам неправильных глаголов:</p>
        <table>
          <tbody>
            <tr>
              <td>to sit - сидеть</td>
              <td>sat</td>
              <td>sat</td>
            </tr>
            <tr>
              <td>to show - показывать</td>
              <td>showed</td>
              <td>shown</td>
            </tr>
            <tr>
              <td>to buy - покупать</td>
              <td>bought</td>
              <td>bought</td>
            </tr>
            <tr>
              <td>to sing - петь</td>
              <td>sang</td>
              <td>sung</td>
            </tr>
            <tr>
              <td>to drink - пить</td>
              <td>drank</td>
              <td>drunk</td>
            </tr>
            <tr>
              <td>to forget - забыть о чем-либо</td>
              <td>forgot</td>
              <td>forgotten</td>
            </tr>
          </tbody>
        </table>
      </Group>
      <Group>
        <p>
          Используем в примерах эти формы глаголов. Прочитайте вслух, следя за русским переводом:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "He **sat** on that chair.", ru: "Он сидел на том стуле." },
            { en: "I have **shown** my ticket.", ru: "Я показал свой билет." },
            { en: "She **bought** many apples.", ru: "Она купила много яблок." },
            { en: "We have **sung** a song.", ru: "Мы спели песню." },
            {
              en: "They **drank** much last night.",
              ru: "Они много пили прошлой ночью.",
            },
            { en: "You have **forgotten** the date.", ru: "Ты забыл (эту) дату." },
            {
              en: "We have **sat** here all day.",
              ru: "Мы просидели здесь весь день.",
            },
            { en: "She **showed** her coat.", ru: "Она показала свое пальто." },
            { en: "What have you **bought**?", ru: "Что ты купил?" },
            { en: "They **sang** together.", ru: "Они пели вместе." },
            { en: "Have you **drunk** your tea?", ru: "Ты выпила свой чай?" },
            { en: "I **forgot** to thank him.", ru: "Я забыл его поблагодарить." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Употребите соответствующие формы глаголов в английских предложениях. Английский текст
          произносите вслух:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Ты забыл взять свою ручку? (*наст. заверш. вр.*)",
              en: "{{Have}} you {{forgotten}} to take your pen?",
            },
            {
              ru: "Мы пели это на прошлой неделе. (*прост. прош. вр.*)",
              en: "We {{sang}} this last week.",
            },
            {
              ru: "Я показал ему свой автомобиль. (*наст. заверш. вр.*)",
              en: "I {{have shown}} him my car.",
            },
            {
              ru: "Он сидел на моем письменном столе. (*прост. прош. вр.*)",
              en: "He {{sat}} on my desk.",
            },
            {
              ru: "Она купила цветы. (*наст. заверш. вр.*)",
              en: "She {{has bought}} flowers.",
            },
            {
              ru: "Он пил воду за завтраком. (*прост. прош. вр.*)",
              en: "He {{drank}} water at breakfast.",
            },
            {
              ru: "Я забыл, что он тоже был там. (*прост. прош. вр.*)",
              en: "I {{forgot}} he was there too.",
            },
            {
              ru: "Мы спели много песен. (*наст. заверш. вр.*)",
              en: "We {{have sung}} many songs.",
            },
            {
              ru: "Они показали свой дом. (*прост. прош. вр.*)",
              en: "They {{showed}} their house.",
            },
            {
              ru: "Я часто там сидел. (*прост. прош. вр.*)",
              en: "I often {{sat}} there.",
            },
            {
              ru: "Я купил билет. (*наст. заверш. вр.*)",
              en: "I {{have bought}} a ticket.",
            },
            {
              ru: "Мы выпили чашку кофе. (*наст. заверш. вр.*)",
              en: "We {{have drunk}} a cup of coffee.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Выражение <strong>слишком поздно</strong> по-английски <strong>too late</strong>, а{" "}
            <strong>опоздавший</strong> - <strong>late</strong>. Приведем примеры:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "The bus was **late**.", ru: "Автобус *опоздал (был опоздавшим)*." },
            {
              en: "I got to the bank **too late**.",
              ru: "Я добрался до банка *слишком поздно*.",
            },
            { en: "He was **late** for breakfast.", ru: "Он *опоздал* на завтрак." },
            {
              en: "He was **too late** for breakfast.",
              ru: "Он пришел на завтрак *слишком поздно*.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Следующее упражнение покажет, насколько Вы усвоили материал второй части этого урока.
          Сначала перевод с английского на русский:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I got on the bus early.", ru: "{{Я села в автобус рано.}}" },
            {
              en: "Have you ever bought a novel?",
              ru: "{{Ты когда-либо покупал роман?}}",
            },
            {
              en: "Don’t forget to go to the bank.",
              ru: "{{Не забудь пойти в банк.}}",
            },
            {
              en: "She sat next to the telephone.",
              ru: "{{Она сидела возле телефона.}}",
            },
            {
              en: "Are there flowers in late September?",
              ru: "{{Есть ли цветы в конце сентября?}}",
            },
            {
              en: "The secretary buys stamps.",
              ru: "{{(Эта) Секретарь покупает почтовые марки.}}",
            },
            {
              en: "We got off at the bus stop.",
              ru: "{{Мы вышли на (этой) автобусной остановке.}}",
            },
            {
              en: "It is too late to work.",
              ru: "{{Слишком поздно, чтобы работать.}}",
            },
            { en: "Is the office open now?", ru: "{{(Этот) Офис сейчас открыт?}}" },
            { en: "She has an expensive purse.", ru: "{{У нее дорогой кошелек.}}" },
            {
              en: "Is there a tram stop in this street?",
              ru: "{{На этой улице есть трамвайная остановка?}}",
            },
            {
              en: "Write it on the calendar.",
              ru: "{{Напиши это на (этом) календаре.}}",
            },
          ]}
        />
        <p>Обратный перевод. Английские предложения читайте вслух:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "(Эта) Автобусная остановка возле (этой) фабрики.",
              en: "{{The bus stop is next to the factory.}}",
            },
            { ru: "Я хочу сейчас выйти.", en: "{{I want to get off now.}}" },
            {
              ru: "Он забыл купить билет.",
              en: "{{He has forgotten to buy a ticket.}}",
            },
            {
              ru: "(Эта) Секретарь села в (этот) автобус.",
              en: "{{The secretary has got on the bus.}}",
            },
            { ru: "Он пил много воды.", en: "{{He drank much water.}}" },
            {
              ru: "Он показал мне свои инструменты.",
              en: "{{He showed me his tools.}}",
            },
            { ru: "Я читаю романы зимой.", en: "{{I read novels in winter.}}" },
            { ru: "Он пьет чай в 5.", en: "{{He drinks tea at five.}}" },
            {
              ru: "(Эти) Деньги в моем кошельке.",
              en: "{{The money is in my purse.}}",
            },
            {
              ru: "Вы купили эти почтовые марки?",
              en: "{{Have you bought these stamps?}}",
            },
            {
              ru: "Я забыла (этот) телефон.",
              en: "{{I have forgotten the telephone.}}",
            },
            { ru: "Трамвай опоздал.", en: "{{The tram was late.}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Перед тем как приступить к выполнению домашнего задания, сделаем еще два упражнения на
          грамматику 1 урока. В случае затруднений в работе, вернитесь к соответствующей части
          изученного материала. Переведите на английский:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я купила эти сапоги. (*наст. заверш. вр.*)",
              en: "{{I have bought these boots.}}",
            },
            {
              ru: "Они ели картофель. (*прост. прош. вр.*)",
              en: "{{They ate potatoes.}}",
            },
            {
              ru: "Он держал когда-нибудь животных? (*наст. заверш. вр.*)",
              en: "{{Has he ever kept animals?}}",
            },
            {
              ru: "Мы пили (свой) чай на улице. (*прост. прош. вр.*)",
              en: "{{We drank our tea outside.}}",
            },
            {
              ru: "Ты слышал прогноз погоды? (*наст. заверш. вр.*)",
              en: "{{Have you heard the weather forecast?}}",
            },
            {
              ru: "Ей нравится одеваться в красное.",
              en: "{{She likes to dress in red.}}",
            },
            { ru: "Небо было облачным.", en: "{{The sky was cloudy.}}" },
            {
              ru: "Но температура была высокой.",
              en: "{{But the temperature was high.}}",
            },
            {
              ru: "(Эти) Секретари на работе.",
              en: "{{The secretaries are at work.}}",
            },
            { ru: "Этот день туманный? -Да.", en: "{{Is this a foggy day? -Yes, it is.}}" },
            { ru: "Суббота была ветреным днем.", en: "{{Saturday was a windy day.}}" },
            { ru: "Кто научил тебя этому?", en: "{{Who has taught you this?}}" },
          ]}
        />
        <p>Заполните пропуски в английских предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Мой друг - врач.", en: "My friend is {{a doctor}}." },
            { ru: "Он вышел в Полтаве?", en: "Did he {{get}} off in Poltava?" },
            { ru: "Мы завтракаем рано.", en: "We have breakfast {{early}}." },
            { ru: "Она съела пять помидоров.", en: "She {{ate}} five tomatoes." },
            {
              ru: "В (этом) офисе есть телефон?",
              en: "Is there a {{telephone}} in the office?",
            },
            {
              ru: "Он может заплатить (эти) деньги? -Да.",
              en: "Can he pay the money? -{{Yes}}, he can.",
            },
            {
              ru: "Она привезла это на велосипеде.",
              en: "She {{brought}} it by bicycle.",
            },
            {
              ru: "Твой кошелек возле твоей ручки.",
              en: "Your {{purse}} is {{next}} to your pen.",
            },
            { ru: "Ты купил билеты?", en: "Have you {{bought}} {{tickets}}?" },
            {
              ru: "(Эти) Почтовые марки в моем пальто.",
              en: "The {{stamps}} are in my {{coat}}.",
            },
            { ru: "Я забыла его имя.", en: "I have {{forgotten}} his name." },
            {
              ru: "Этот холод плох для младенцев.",
              en: "This {{cold}} is bad for babies.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Читайте выразительно вслух:</p>
        <p>
          l<u>ow</u> - ag<u>o</u> - sh<u>ow</u> - n<u>o</u> - c<u>oa</u>t<br />b<u>e</u>st - W
          <u>e</u>
          st - s<u>e</u>ven - t<u>e</u>n - g<u>e</u>t<br />
          <u>ea</u>t - k<u>ee</u>p - t<u>ea</u>ch - h<u>ea</u>t - f<u>ee</u>t<br />b<u>uy</u> - sk
          <u>y</u> - h<u>igh</u> - <u>I</u> - t<u>ie</u>
        </p>
      </Group>
    </>
  );
}
