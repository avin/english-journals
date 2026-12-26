import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson11Part1() {
  return (
    <>
      <h2>УРОК 11. ЧАСТЬ ПЕРВАЯ</h2>
      <Group>
        <p>
          Новые слова, с которых мы начинаем этот урок, касаются погоды, постоянной темы наших
          каждодневных разговоров. Повторяйте слова вслух и следите за их русским переводом:
        </p>
        <VocabList
          items={[
            { en: "cold", ru: "холод, холодный" },
            { en: "sky", ru: "небо" },
            { en: "cloud", ru: "туча, облако" },
            { en: "fog", ru: "туман" },
            { en: "wind", ru: "ветер" },
            { en: "heat", ru: "жара" },
            { en: "temperature", ru: "температура" },
            { en: "weather forecast", ru: "прогноз погоды" },
            { en: "shawl", ru: "шаль" },
            { en: "coat", ru: "плащ" },
            { en: "boots", ru: "ботинки, сапоги" },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь в другой последовательности:</p>
        <VocabList
          items={[
            { en: "heat", ru: "жара" },
            { en: "coat", ru: "плащ" },
            { en: "sky", ru: "небо" },
            { en: "fog", ru: "туман" },
            { en: "cold", ru: "холод, холодный" },
            { en: "shawl", ru: "шаль" },
            { en: "cloud", ru: "туча, облако" },
            { en: "weather forecast", ru: "прогноз погоды" },
            { en: "temperature", ru: "температура" },
            { en: "boots", ru: "ботинки, сапоги" },
            { en: "wind", ru: "ветер" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Используем эти слова в кратких предложениях. Поупражняйтесь в произношении и проследите за
          переводом на русский язык:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I don’t like this **cold**.", ru: "Мне не нравится этот холод." },
            { en: "Put on your **coat**.", ru: "Надень свое пальто." },
            {
              en: "There is much **wind**.",
              ru: "Сильный ветер. (досл.: Много ветра.)",
            },
            { en: "Do you like this **heat**?", ru: "Тебе нравится эта жара?" },
            {
              en: "We listen to the **weather forecast**.",
              ru: "Мы слушаем прогноз погоды.",
            },
            { en: "He sees the **clouds**.", ru: "Он видит тучи." },
            { en: "This is my best **shawl**.", ru: "Это моя лучшая шаль." },
            { en: "Is this a nice **temperature**?", ru: "Это приятная температура?" },
            { en: "There is **fog** in winter.", ru: "Зимой туман." },
            { en: "Is the sun in the **sky**?", ru: "Солнце на небе?" },
            { en: "It is a day without **wind**.", ru: "Это день без ветра." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Заполните пропуски в английских предложениях. Не забывайте о чтении вслух для отработки
          произношения:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я не могу видеть ее в тумане.",
              en: "I cannot see her in the {{fog}}.",
            },
            {
              ru: "Какая температура в мае?",
              en: "What is the {{temperature}} in May?",
            },
            { ru: "Сегодня небо голубое.", en: "The {{sky}} is blue today." },
            { ru: "Это его пальто?", en: "Is this his {{coat}}?" },
            { ru: "Им нравится эта жара.", en: "They like this {{heat}}." },
            { ru: "Луна за тучами.", en: "The moon is behind the {{clouds}}." },
            {
              ru: "Прогноз погоды в (этой) газете.",
              en: "The {{weather forecast}} is in the newspaper.",
            },
            { ru: "Те ботинки дорогие?", en: "Are those {{boots}} expensive?" },
            { ru: "Она хочет купить шаль.", en: "She wants to buy a {{shawl}}." },
            {
              ru: "Ветер врывается в (досл.: входит через) окно.",
              en: "The {{wind}} enters through the window.",
            },
            {
              ru: "Я должен работать на холоде.",
              en: "I have to work in the {{cold}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Мы достаточно времени посвятили новым словам. У Вас должен получиться перевод с русского
          на английский:
        </p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "шаль", en: "{{shawl}}" },
            { ru: "небо", en: "{{sky}}" },
            { ru: "жара", en: "{{heat}}" },
            { ru: "температура", en: "{{temperature}}" },
            { ru: "сапоги, ботинки", en: "{{boots}}" },
            { ru: "холодно", en: "{{cold}}" },
            { ru: "прогноз погоды", en: "{{weather forecast}}" },
            { ru: "ветер", en: "{{wind}}" },
            { ru: "плащ", en: "{{coat}}" },
            { ru: "туча", en: "{{cloud}}" },
            { ru: "туман", en: "{{fog}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Неопределенный артикль <strong>a</strong> обычно ставится перед исчисляемыми
            существительными, обозначающими название профессий или вероисповедание, если в
            предложении указывается профессия (вероисповедание) конкретного человека:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "She is **a typist**.", ru: "Она машинистка." },
            { en: "My brother is **a doctor**.", ru: "Мой брат - врач." },
            { en: "Olga is **a nurse**.", ru: "Ольга - медсестра." },
            { en: "He is **a baker**.", ru: "Он пекарь." },
            { en: "Is this man **a barber**?", ru: "Этот мужчина парикмахер?" },
            { en: "I am **a Roman Catholic**.", ru: "Я римский католик." },
          ]}
        />
        <p>
          Этот артикль часто пропускается в случае, когда речь идет о положении, которое может
          занимать только одна личность:
        </p>
        <TransExercise
          direction="en-ru"
          items={[{ en: "Who is **president** of the USA?", ru: "Кто *президент* США?" }]}
        />
      </Group>
      <Group>
        <p>Представляем Вам следующие семь новых слов, которые связаны с темой погоды:</p>
        <VocabList
          items={[
            { en: "outside", ru: "во дворе, извне, на улице" },
            { en: "foggy", ru: "туманный, мглистый" },
            { en: "high", ru: "высокий" },
            { en: "sunny", ru: "солнечный" },
            { en: "low", ru: "низкий" },
            { en: "windy", ru: "ветреный" },
            { en: "cloudy", ru: "хмурый, облачный" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Поменяем их порядок. Запоминая английские слова, не забывайте их старательно произносить:
        </p>
        <VocabList
          items={[
            { en: "windy", ru: "ветреный" },
            { en: "low", ru: "низкий" },
            { en: "sunny", ru: "солнечный" },
            { en: "outside", ru: "во дворе, извне" },
            { en: "high", ru: "высокий" },
            { en: "cloudy", ru: "хмурый, облачный" },
            { en: "foggy", ru: "туманный, мглистый" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Используем новые слова в кратких предложениях. Прочитайте их вслух, обращая внимание на
          русский перевод.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "Yesterday was a **windy** day.", ru: "Вчера был ветреный день." },
            {
              en: "In January the temperature is **low**.",
              ru: "В январе температура низкая.",
            },
            { en: "It was a **sunny** afternoon.", ru: "Вторая половина дня была солнечной." },
            { en: "The children are **outside**.", ru: "(Эти) Дети на улице." },
            { en: "I like **high** temperatures.", ru: "Мне нравятся высокие температуры." },
            { en: "The sky is **cloudy**.", ru: "Небо облачное." },
            { en: "November is often **foggy**.", ru: "Ноябрь часто туманный." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вставьте пропущенные слова в английские предложения. Помните ли Вы о том, что английский
          текст надо читать вслух? Данное упражнение улучшит Ваше произношение.
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мы были на ветреной площади.",
              en: "We were in a {{windy}} square.",
            },
            { ru: "Это туманный вечер.", en: "It is a {{foggy}} evening." },
            { ru: "Мы будем есть на улице?", en: "Shall we eat {{outside}}?" },
            {
              ru: "Июнь всегда солнечный месяц?",
              en: "Is June always a {{sunny}} month?",
            },
            {
              ru: "Вчера температура была низкая.",
              en: "Yesterday the {{temperature}} was {{low}}.",
            },
            { ru: "Небо голубое или облачное?", en: "Is the sky blue or {{cloudy}}?" },
            {
              ru: "Температура выше, чем на прошлой неделе.",
              en: "The temperature is {{higher}} than last week.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь переведите новые слова с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "во дворе", en: "{{outside}}" },
            { ru: "облачный", en: "{{cloudy}}" },
            { ru: "ветреный", en: "{{windy}}" },
            { ru: "солнечный", en: "{{sunny}}" },
            { ru: "высокий", en: "{{high}}" },
            { ru: "туманный", en: "{{foggy}}" },
            { ru: "низкий", en: "{{low}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            В примерах ниже артикль <strong>the</strong> обычно опускается. В выражениях{" "}
            <strong>at the table</strong> и <strong>go to the market</strong> он сохраняется.
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "She was dressed __in white__.", ru: "Она была одета *в белое*." },
            { en: "We went __by car__.", ru: "Мы поехали *на машине*." },
            { en: "He will go __by bicycle__.", ru: "Он поедет *на велосипеде*." },
            { en: "They are still __at work__.", ru: "Они еще *на работе*." },
            { en: "We will __drive East__.", ru: "Мы поедем *на восток*." },
            {
              en: "They were __at the table__ when we entered.",
              ru: "Они были *за столом*, когда мы вошли.",
            },
            {
              en: "He will be in town __on Tuesday__.",
              ru: "Он будет *во вторник* в городе.",
            },
            {
              en: "She lives __in Oxford Street__.",
              ru: "Она живет *на Оксфордской улице*.",
            },
            {
              en: "We __go to the market__ every Friday.",
              ru: "Мы *ходим на рынок* каждую пятницу.",
            },
            {
              en: "Translate this __into English__.",
              ru: "Переведи это *на английский*.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Познакомьтесь с тремя основными формами шести неправильных глаголов, которые Вы уже
          знаете.
        </p>
        <table>
          <tbody>
            <tr>
              <td>to bring - приносить</td>
              <td>brought</td>
              <td>brought</td>
            </tr>
            <tr>
              <td>to eat - есть</td>
              <td>ate</td>
              <td>eaten</td>
            </tr>
            <tr>
              <td>to keep - держать</td>
              <td>kept</td>
              <td>kept</td>
            </tr>
            <tr>
              <td>to teach - учить</td>
              <td>taught</td>
              <td>taught</td>
            </tr>
            <tr>
              <td>to hear - слышать</td>
              <td>heard</td>
              <td>heard</td>
            </tr>
            <tr>
              <td>to pay - платить</td>
              <td>paid</td>
              <td>paid</td>
            </tr>
          </tbody>
        </table>
      </Group>
      <Group>
        <p>
          Употребим эти формы в коротких предложениях. Читайте, пожалуйста, вслух и следите за
          русским переводом:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "She **brought** it to me.", ru: "Она принесла это мне." },
            { en: "Have you **eaten** the apple?", ru: "Ты съел (это) яблоко?" },
            { en: "They **kept** many animals.", ru: "Они держали много животных." },
            { en: "You have **taught** me this.", ru: "Ты научил меня этому." },
            { en: "He **heard** the traffic.", ru: "Он слышал уличное движение." },
            { en: "We have **paid** the money.", ru: "Мы заплатили (эти) деньги." },
            { en: "Have you **brought** the book?", ru: "Ты принес (эту) книгу?" },
            { en: "They **ate** much that day.", ru: "Они много ели в тот день." },
            {
              en: "Have you **kept** your cigarettes?",
              ru: "Ты сохранил свои сигареты?",
            },
            { en: "She **taught** me that song.", ru: "Она научила меня той песне." },
            { en: "I have **heard** you.", ru: "Я услышал тебя." },
          ]}
        />
      </Group>
      <Group>
        <p>
          В следующем упражнении вставьте пропущенные в английских предложениях слова. Читайте
          предложения вслух.
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Ее дочь съела (эту) рыбу. (*наст. заверш. вр.*)",
              en: "Her daughter {{has eaten}} the fish.",
            },
            {
              ru: "Они принесли это к моему столу. (*прост. прош. вр.*)",
              en: "They {{brought}} it to my desk.",
            },
            {
              ru: "Они заплатили вовремя? (*наст. заверш. вр.*)",
              en: "{{Have}} they {{paid}} in time?",
            },
            {
              ru: "Она слышала радио. (*прост. прош. вр.*)",
              en: "She {{heard}} the radio.",
            },
            {
              ru: "Я научила его этому. (*наст. заверш. вр.*)",
              en: "I {{have taught}} it to him.",
            },
            {
              ru: "Вы держали много овец. (*прост. прош. вр.*)",
              en: "You {{kept}} many sheep.",
            },
            {
              ru: "Прошлой ночью мы съели две буханки. (*прост. прош. вр.*)",
              en: "We {{ate}} two loaves last night.",
            },
            {
              ru: "Они принесли инструменты? (*наст. заверш. вр.*)",
              en: "{{Have}} they {{brought}} the tools?",
            },
            {
              ru: "Он заплатил много денег. (*прост. прош. вр.*)",
              en: "He {{paid}} a lot of money.",
            },
            {
              ru: "Я услышал это по радио. (*наст. заверш. вр.*)",
              en: "I {{have heard}} it on the radio.",
            },
            {
              ru: "Они учили меня читать в школе. (*прост. прош. вр.*)",
              en: "They {{taught}} me to read at school.",
            },
            {
              ru: "Я сохранил все свои книги. (*наст. заверш. вр.*)",
              en: "I {{have kept}} all my books.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          А теперь обобщающее упражнение. Оно содержит грамматический материал и слова первой части
          нашего урока.
        </p>
        <p>Переведите с английского на русский, проверяя себя по скрытым ответам:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Their son wants to be a doctor.",
              ru: "{{Их сын хочет быть врачом.}}",
            },
            {
              en: "Will they go to the market by bus?",
              ru: "{{Они поедут на рынок автобусом?}}",
            },
            {
              en: "We go outside when it is sunny.",
              ru: "{{Мы выходим на улицу, когда солнечно.}}",
            },
            { en: "Is this a cheap coat?", ru: "{{Это дешевое пальто?}}" },
            {
              en: "You cannot work in this heat.",
              ru: "{{Вы не можете работать в такую жару.}}",
            },
            { en: "I put my boots on in winter.", ru: "{{Я надеваю свои ботинки зимой.}}" },
            {
              en: "Have you heard the weather forecast?",
              ru: "{{Ты слышал прогноз погоды?}}",
            },
            {
              en: "There is less rain than last year.",
              ru: "{{Дождей меньше, чем в прошлом году.}}",
            },
            { en: "He has brought his cat.", ru: "{{Он принёс своего кота.}}" },
            { en: "My shawl is red and blue.", ru: "{{Моя шаль красная и голубая.}}" },
            {
              en: "I can’t see that car in the fog.",
              ru: "{{Я не вижу (не могу видеть) в тумане ту машину.}}",
            },
            {
              en: "Can you go by bicycle in such wind?",
              ru: "{{Ты можешь ехать на велосипеде в такой ветер?}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Следующее упражнение - перевод на английский:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Она оденется в красное.", en: "{{She will dress in red.}}" },
            {
              ru: "(Эта) Медсестра еще на работе.",
              en: "{{The nurse is still at work.}}",
            },
            { ru: "Я слышу ветер на улице.", en: "{{I hear the wind outside.}}" },
            { ru: "Ты съел свой завтрак?", en: "{{Have you eaten your breakfast?}}" },
            {
              ru: "На небе нет ни облачка.",
              en: "{{There isn’t a cloud in the sky.}}",
            },
            { ru: "Я принес (эту) газету.", en: "{{I have brought the newspaper.}}" },
            { ru: "Апрель солнечный месяц?", en: "{{Is April a sunny month?}}" },
            {
              ru: "Она держала кофе в кухне.",
              en: "{{She kept coffee in the kitchen.}}",
            },
            { ru: "Оленям нравится жара?", en: "{{Do deer like heat?}}" },
            {
              ru: "Сегодня вечером температура низкая.",
              en: "{{The temperature is low tonight.}}",
            },
            {
              ru: "Мы пошли на запад в тот туманный день.",
              en: "{{We went West on that foggy day.}}",
            },
            { ru: "Этот мужчина римский католик?", en: "{{Is this man a Roman Catholic?}}" },
          ]}
        />
      </Group>
    </>
  );
}
