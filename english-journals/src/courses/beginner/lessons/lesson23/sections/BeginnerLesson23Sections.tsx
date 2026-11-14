import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson23Part1() {
  return (
    <>
      <h2>УРОК 23. ЧАСТЬ ПЕРВАЯ</h2>
      <Group>
        <p>
          Вы давно были на уроке географии? А на уроке географии по-английски, наверное, не были
          никогда. Приглашаем Вас:
        </p>
        <VocabList
          items={[
            { en: "earth, Earth", ru: "земля, Земля (планета)" },
            { en: "continent", ru: "континент" },
            { en: "land", ru: "страна, суша" },
            { en: "valley", ru: "долина" },
            { en: "mountain", ru: "гора" },
            { en: "region", ru: "регион, область, местность" },
            { en: "source", ru: "источник, исток" },
            { en: "canal", ru: "канал" },
            { en: "Europe", ru: "Европа" },
            { en: "lake", ru: "озеро" },
            { en: "ocean", ru: "океан" },
            { en: "sea", ru: "море" },
            { en: "harbour", ru: "порт, гавань" },
            { en: "the Thames", ru: "Темза (река в Англии)" },
          ]}
        />
      </Group>
      <Group>
        <p>Повторите слова в другой последовательности и запомните их значение по-русски:</p>
        <VocabList
          items={[
            { en: "mountain", ru: "гора" },
            { en: "sea", ru: "море" },
            { en: "earth, Earth", ru: "земля, Земля (планета)" },
            { en: "region", ru: "регион, область, местность" },
            { en: "lake", ru: "озеро" },
            { en: "the Thames", ru: "Темза (река в Англии)" },
            { en: "continent", ru: "континент" },
            { en: "valley", ru: "долина" },
            { en: "Europe", ru: "Европа" },
            { en: "canal", ru: "канал" },
            { en: "land", ru: "страна, суша" },
            { en: "harbour", ru: "порт, гавань" },
            { en: "source", ru: "источник, исток" },
            { en: "ocean", ru: "океан" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Используем новые слова в предложениях. Старательно произносите их и следите за русским
          переводом:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "There are seven **continents** on the Earth.",
              ru: "На Земле семь континентов.",
            },
            { en: "There is little **land**.", ru: "Суши мало." },
            { en: "Our town is in a **valley**.", ru: "Наш город в долине." },
            {
              en: "Are there many **mountains** in Europe?",
              ru: "В Европе много гор?",
            },
            {
              en: "What is the name of this **region**?",
              ru: "Как называется этот регион (район)?",
            },
            {
              en: "We want to find the **source** of the Dnieper.",
              ru: "Мы хотим найти исток Днепра.",
            },
            { en: "How wide is this **canal**?", ru: "Какова ширина этого канала?" },
            {
              en: "We live next to a beautiful **lake**.",
              ru: "Мы живём около красивого озера.",
            },
            { en: "What **oceans** do you know?", ru: "Какие ты знаешь океаны?" },
            { en: "I have never seen the **sea**.", ru: "Я никогда не видела моря." },
            { en: "Has London a **harbour**?", ru: "В Лондоне есть порт?" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Заполните пропуски в английских предложениях новыми словами. Не забывайте о произношении:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Океаны очень большие.", en: "The {{oceans}} are very large." },
            { ru: "Существует много источников.", en: "There are many {{sources}}." },
            {
              ru: "В Украине есть современные порты?",
              en: "Has Ukraine modern {{harbours}}?",
            },
            {
              ru: "Это животное живёт (обитает) на суше.",
              en: "This animal lives on {{land}}.",
            },
            {
              ru: "Мы провели неделю в этом регионе (районе).",
              en: "We spent a week in that {{region}}.",
            },
            { ru: "Земля очень большая?", en: "Is the {{Earth}} very big?" },
            { ru: "Многим животным нужно море.", en: "Many animals need the {{sea}}." },
            {
              ru: "В этой стране мало гор.",
              en: "There are few {{mountains}} in this country.",
            },
            { ru: "Это узкий канал.", en: "This is a narrow {{canal}}." },
            {
              ru: "Весной долина Темзы полна цветов.",
              en: "In spring the {{valley}} of the Thames is full of flowers.",
            },
            { ru: "Мы живем в Европе.", en: "We live in {{Europe}}." },
            {
              ru: "Они ехали на озеро автобусом.",
              en: "They travelled to the {{lake}} by bus.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вы уже запомнили новые слова? Если нет, повторите их еще раз. Проверьте себя с помощью
          красного фильтра:
        </p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            { en: "region", ru: "{{регион, область, местность}}" },
            { en: "ocean", ru: "{{океан}}" },
            { en: "the Thames", ru: "{{Темза}}" },
            { en: "source", ru: "{{источник, исток}}" },
            { en: "land", ru: "{{страна, суша}}" },
            { en: "valley", ru: "{{долина}}" },
            { en: "earth, Earth", ru: "{{земля, Земля (планета)}}" },
            { en: "continent", ru: "{{континент}}" },
            { en: "Europe", ru: "{{Европа}}" },
            { en: "lake", ru: "{{озеро}}" },
            { en: "sea", ru: "{{море}}" },
            { en: "canal", ru: "{{канал}}" },
            { en: "harbour", ru: "{{порт, гавань}}" },
            { en: "mountain", ru: "{{гора}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>Запомните глаголы, после которых употребляется герундий:</em>
        </p>
        <p>
          <em>а) правильные:</em>
        </p>
        <VocabList
          items={[
            { en: "to hate — hated — hated", ru: "ненавидеть" },
            { en: "to go on — went on — gone on", ru: "идти дальше, продолжать" },
            { en: "to finish — finished — finished", ru: "кончить, закончить" },
            { en: "to prefer — preferred — preferred", ru: "предпочитать" },
            { en: "to continue — continued — continued", ru: "продолжать" },
          ]}
        />
        <p>
          <em>б) неправильные:</em>
        </p>
        <VocabList
          items={[
            { en: "to give up — gave up — given up", ru: "бросить, прекратить (делать что-либо)" },
          ]}
        />

        <p>
          Рассмотрим примеры употребления герундия после этих глаголов. Читайте выразительно вслух,
          работая над произношением, и следите за русским переводом:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Many children __hate__ **going** to bed.",
              ru: "Многие дети *ненавидят укладывание* в постель.",
            },
            { en: "They __went__ on **working**.", ru: "Они *продолжали работать.*" },
            { en: "Have you __finished__ **reading**?", ru: "Ты *окончила чтение?*" },
            {
              en: "He __prefers__ **leaving** early.",
              ru: "Он *предпочитает выходить* раньше.",
            },
            { en: "They __continued__ **waiting**.", ru: "Они *продолжали ждать.*" },
            { en: "I have __given up__ **smoking**.", ru: "Я *бросил курить.*" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Самостоятельно заполните пропуски в английских предложениях сочетанием{" "}
          <strong>
            <em>«глагол + герундий».</em>
          </strong>{" "}
          Продолжайте работать над произношением.
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Она *предпочитает ездить* поездом.",
              en: "She {{prefers going}} by train.",
            },
            {
              ru: "Они часами *не прекращали курения* (досл.: продолжали курить).",
              en: "They {{went on smoking}} for hours.",
            },
            { ru: "Я *ненавижу вставать* рано.", en: "I {{hate getting up}} early." },
            {
              ru: "Он *продолжал прогулку* (хождение) долгое время.",
              en: "He {{continued walking}} for a long time.",
            },
            {
              ru: "Ты *закончила уборку* пола?",
              en: "Have you {{finished mopping}} the floor?",
            },
            {
              ru: "Я не могу *бросить пение* сейчас.",
              en: "I can't {{give up singing}} now.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Перейдём к следующей группе новых слов. Это прилагательные, тоже связанные с
          географической тематикой.
        </p>
        <VocabList
          items={[
            { en: "main", ru: "главный" },
            { en: "shallow", ru: "мелкий" },
            { en: "mountainous", ru: "гористый" },
            { en: "deep", ru: "глубокий" },
            { en: "vast", ru: "обширный, громадный" },
            { en: "flat", ru: "плоский, гладкий, равнинный" },
            { en: "small", ru: "небольшой, маленький" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Проанализируйте их употребление в английских предложениях. Читайте вслух и следите за
          русским переводом:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The lake is our main **source** of water.",
              ru: "Озеро - наш главный источник воды.",
            },
            {
              en: "That sea is very small and **shallow**.",
              ru: "То море очень маленькое и мелкое.",
            },
            {
              en: "We live in a **mountainous** region.",
              ru: "Мы живём в гористой местности.",
            },
            {
              en: "These ships need **deep** canals.",
              ru: "Этим судам нужны глубокие каналы.",
            },
            {
              en: "They travelled across a **vast** continent.",
              ru: "Они путешествовали по громадному континенту.",
            },
            {
              en: "Is your country as **flat** as ours?",
              ru: "Ваша страна такая же равнинная, как и наша?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Поработайте над употреблением новых прилагательных самостоятельно, вставив их в английские
          предложения.
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Океаны не *мелкие.*", en: "The oceans are not {{shallow}}." },
            {
              ru: "На Земле *громадные* континенты.",
              en: "The Earth has {{vast}} continents.",
            },
            {
              ru: "Мы живём в *равнинном* регионе.",
              en: "We live in a {{flat}} region.",
            },
            {
              ru: "Андорра - очень *маленькая* страна.",
              en: "Andorra is a very {{small}} country.",
            },
            { ru: "Это - *главный* канал.", en: "This is a {{main}} canal." },
            {
              ru: "Порты должны быть *глубокими.*",
              en: "Harbours have to be {{deep}}.",
            },
            {
              ru: "Англия *гористая* страна?",
              en: "Is England a {{mountainous}} country (land)?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Работу над новыми словами завершим переводом с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "мелкий", en: "{{shallow}}" },
            { ru: "огромный, громадный", en: "{{vast}}" },
            { ru: "плоский, гладкий, равнинный", en: "{{flat}}" },
            { ru: "главный", en: "{{main}}" },
            { ru: "гористый", en: "{{mountainous}}" },
            { ru: "небольшой, маленький", en: "{{small}}" },
            { ru: "глубокий", en: "{{deep}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            В английском языке часто употребляется словосочетание <strong>have got</strong> вместо{" "}
            <strong>have</strong> в основном значении этого глагола, то есть{" "}
            <strong>иметь, располагать.</strong> Здесь мы имеем дело с формой завершённого времени.
            Употребление этой формы характерно для тех случаев, когда речь идёт о результатах
            совершившегося в прошлом действия, ощутимых в настоящем.
          </em>
        </p>
        <p>
          <strong>I have got</strong>{" "}
          <em>
            означает дословно <strong>я получил</strong>, то есть получил в прошлом и имею сейчас,
            например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "She **has got** many books.", ru: "У неё много книг." },
            {
              en: "**Have** you **got** a pen for me?",
              ru: "У тебя есть ручка для меня?",
            },
            { en: "He **has got** a fast car.", ru: "У него быстрая машина." },
          ]}
        />
      </Group>
      <Group>
        <p>Запомните несколько новых неправильных глаголов. Они даны в их трёх основных формах:</p>
        <VocabList
          items={[
            { en: "to lie — lay — lain", ru: "лежать" },
            { en: "to steal — stole — stolen", ru: "красть" },
            { en: "to cost — cost — cost", ru: "стоить" },
            { en: "to mean — meant — meant", ru: "значить, иметь в виду" },
            { en: "to swim — swam — swum", ru: "плавать" },
            { en: "to throw — threw — thrown", ru: "бросать" },
          ]}
        />

        <p>Проследите за примерами употребления этих глаголов. Читайте вслух:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "The book **lay** on the floor.", ru: "Книга лежала на полу." },
            { en: "His car has been **stolen**.", ru: "Его машина была украдена." },
            {
              en: "It **cost** me nothing to get this.",
              ru: "Мне ничего не стоило достать это.",
            },
            {
              en: "It has always **meant** the same thing.",
              ru: "Это всегда означало то же самое.",
            },
            { en: "They **swam** across the canal.", ru: "Они переплыли через канал." },
            {
              en: "Who has **thrown** this in our garden?",
              ru: "Кто бросил это в наш сад?",
            },
            {
              en: "It has **lain** there for hours.",
              ru: "Это лежало там несколько часов.",
            },
            {
              en: "Somebody **stole** her bicycle yesterday.",
              ru: "Вчера кто-то украл её велосипед.",
            },
            {
              en: "What has it **cost** to clean up that lake?",
              ru: "Сколько стоила очистка того озера?",
            },
            {
              en: "They **meant** that there was no money for us.",
              ru: "Они имели в виду, что для нас не было денег.",
            },
            { en: "She has **swum** fastest.", ru: "Она приплыла быстрее всех." },
            {
              en: "He threw the hammer out of the window.",
              ru: "Он выбросил молоток из окна.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Заполните пропуски в английских предложениях соответствующей формой глагола:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Сколько это тебе *стоило?*", en: "What has it {{cost}} you?" },
            {
              ru: "Они *украли* все мои инструменты.",
              en: "They {{stole}} all my tools.",
            },
            {
              ru: "Почему это *пролежало* тут всё время?",
              en: "Why has it {{lain}} here all the time?",
            },
            {
              ru: "Это *означало*, что всё было потеряно.",
              en: "It {{meant}} that all was lost.",
            },
            {
              ru: "Вы часто *плавали* в озере?",
              en: "Have you often {{swum}} in the lake?",
            },
            {
              ru: "Она *бросила* ключи в море.",
              en: "She {{threw}} the keys into the sea.",
            },
            {
              ru: "Несколько минут назад это *лежало* там.",
              en: "It {{lay}} there a few minutes ago.",
            },
            {
              ru: "Пять картин было *украдено.*",
              en: "Five pictures have been {{stolen}}.",
            },
            {
              ru: "У них *ушло* немного времени на одевание.",
              en: "It {{cost}} them little time to dress.",
            },
            {
              ru: "Я *выбросила* те старые газеты.",
              en: "I have {{thrown}} those old newspapers away.",
            },
            {
              ru: "Они *плавали* летом каждый день.",
              en: "They {{swam}} every day in summer.",
            },
            {
              ru: "Он *имел в виду* что-то другое.",
              en: "He has {{meant}} something else.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Еще раз восстановите в памяти все формы наших новых неправильных глаголов:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "стоить", en: "{{to cost}} — {{cost}} — {{cost}}" },
            { ru: "плыть, плавать", en: "{{to swim}} — {{swam}} — {{swum}}" },
            { ru: "значить, иметь в виду", en: "{{to mean}} — {{meant}} — {{meant}}" },
            { ru: "лежать", en: "{{to lie}} — {{lay}} — {{lain}}" },
            { ru: "красть", en: "{{to steal}} — {{stole}} — {{stolen}}" },
            { ru: "бросать", en: "{{to throw}} — {{threw}} — {{thrown}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Запомните несколько новых выражений, с которыми употребляется <strong>герундий.</strong>
          </em>
        </p>
        <VocabList
          items={[
            { en: "Do you mind...", ru: "Ты что-нибудь имеешь против... . Ты не возражаешь... ." },
            { en: "I don't mind...", ru: "Я ничего не имею против... ." },
            { en: "I can't help...", ru: "Я не могу (быть полезен)... . Я не могу не... ." },
            { en: "There is no...", ru: "Трудно... ." },
            { en: "This is like...", ru: "Это похоже на... ." },
            { en: "It's no good...", ru: "Бесполезно... . Ни к чему... ." },
          ]}
        />

        <p>
          Для лучшего понимания значения этих выражений употребим их в предложениях. Не забывайте о
          произношении:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Do you mind** __driving__?",
              ru: "Не возражаешь, если ты поведешь машину?",
            },
            {
              en: "**I don't mind** __writing__ this letter.",
              ru: "Я ничего не имею против написания этого письма.",
            },
            {
              en: "**I can't help** __spending__ so much money.",
              ru: "Я не могу удержаться, чтобы не потратить так много денег.",
            },
            {
              en: "**There is no** __saying__ what he will do.",
              ru: "Трудно сказать, что он сделает.",
            },
            {
              en: "**This is like** __walking__ on water.",
              ru: "Это похоже на хождение по воде.",
            },
            {
              en: "**It's no good** __trying__ to give it up.",
              ru: "Бесполезно пытаться покончить с этим.",
            },
          ]}
        />
      </Group>
    </>
  );
}
