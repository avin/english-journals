import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson29Part2() {
  return (
    <>
      <h2>УРОК 29. ЧАСТЬ ВТОРАЯ</h2>
      <Group>
        <p>
          По традиции начинаем урок с новых слов. Читайте их вслух, запоминая их русское значение:
        </p>
        <VocabList
          items={[
            { en: "holidays", ru: "отпуск" },
            { en: "trip", ru: "путешествие" },
            { en: "number", ru: "количество, число" },
            { en: "display", ru: "экран" },
            { en: "second-hand", ru: "секундная стрелка" },
            { en: "delay", ru: "опоздание" },
            { en: "occasion", ru: "случай" },
            { en: "birthday", ru: "день рождения" },
            { en: "word", ru: "слово" },
            { en: "opportunity", ru: "возможность, шанс" },
            { en: "patience", ru: "терпение" },
            { en: "absence", ru: "отсутствие" },
            { en: "presence", ru: "присутствие" },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь попробуем в иной последовательности:</p>
        <VocabList
          items={[
            { en: "patience", ru: "терпение" },
            { en: "second-hand", ru: "секундная стрелка" },
            { en: "holidays", ru: "отпуск" },
            { en: "delay", ru: "опоздание" },
            { en: "presence", ru: "присутствие" },
            { en: "occasion", ru: "случай" },
            { en: "trip", ru: "путешествие" },
            { en: "birthday", ru: "день рождения" },
            { en: "opportunity", ru: "способность, шанс" },
            { en: "display", ru: "экран" },
            { en: "word", ru: "слово" },
            { en: "number", ru: "количество, число" },
            { en: "absence", ru: "отсутствие" },
          ]}
        />
      </Group>
      <Group>
        <p>Употребим новые слова в предложениях. Читайте их вслух, обращая внимание на перевод:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "When are your **holidays**?", ru: "Когда твой отпуск?" },
            { en: "It was a nice **trip**.", ru: "Это было приятное путешествие." },
            {
              en: "There is a large **number** of hotels in that town.",
              ru: "В том городе большое число (много) гостиниц.",
            },
            { en: "My watch has a **display**.", ru: "На моих часах есть табло." },
            {
              en: "This clock has a **second-hand**.",
              ru: "У этих часов есть секундная стрелка.",
            },
            { en: "Can I have a **word** with you?", ru: "Я могу с Вами поговорить?" },
            {
              en: "The train had a two-hour **delay**.",
              ru: "Поезд опоздал на два часа.",
            },
            {
              en: "I met her on the **occasion** of your birthday.",
              ru: "Я встретился с ней по случаю твоего дня рождения.",
            },
            {
              en: "Today is her twenty-second **birthday**.",
              ru: "Сегодня её двадцать второй день рождения.",
            },
            { en: "He is waiting for an **opportunity**.", ru: "Он ждёт шанса." },
            { en: "Have a little **patience**!", ru: "Имей немного терпения!" },
            {
              en: "I shall do it during their **absence**.",
              ru: "Я сделаю это во время их отсутствия.",
            },
            {
              en: "You cannot say that in her **presence**.",
              ru: "Ты не можешь это сказать в её присутствии.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Заполните пропуски в английских предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Она дала это по случаю нашей свадьбы.",
              en: "She gave it on the {{occasion}} of our wedding.",
            },
            {
              ru: "Позднее у меня был ещё один шанс.",
              en: "I had another {{opportunity}} later.",
            },
            {
              ru: "Их отсутствие было тревожным.",
              en: "Their {{absence}} was alarming.",
            },
            {
              ru: "Секундная стрелка длиннее, чем другие.",
              en: "The {{second-hand}} is longer than the others.",
            },
            { ru: "Он не сказал ни слова.", en: "He didn’t say a {{word}}." },
            {
              ru: "Несколько человек было уволено с работы.",
              en: "A {{number}} of people were fired.",
            },
            {
              ru: "Во время его отпуска была жара.",
              en: "There was a heat-wave during his {{holidays}}.",
            },
            {
              ru: "Наше путешествие было недолгим.",
              en: "Our {{trip}} was only a short one.",
            },
            { ru: "Экран показывает числа.", en: "The {{display}} shows the numbers." },
            {
              ru: "Не было никаких других опозданий.",
              en: "There were no other {{delays}}",
            },
            {
              ru: "Мой день рождения девятого.",
              en: "My {{birthday}} is on the ninth.",
            },
            {
              ru: "У неё мало терпения по отношению к своим детям.",
              en: "She has little {{patience}} with her children.",
            },
            {
              ru: "Я напишу письмо в твоём присутствии.",
              en: "I’ll write the letter in your {{presence}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Очевидно, Вам теперь удастся перевести с русского на английский новые слова:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "отсутствие", en: "{{absence}}" },
            { ru: "отпуск", en: "{{holidays}}" },
            { ru: "день рождения", en: "{{birthday}}" },
            { ru: "терпение", en: "{{patience}}" },
            { ru: "опоздание", en: "{{delay}}" },
            { ru: "присутствие", en: "{{presence}}" },
            { ru: "слово", en: "{{word}}" },
            { ru: "шанс, способность", en: "{{opportunity}}" },
            { ru: "путешествие", en: "{{trip}}" },
            { ru: "экран", en: "{{display}}" },
            { ru: "секундная стрелка", en: "{{second-hand}}" },
            { ru: "число, количество", en: "{{number}}" },
            { ru: "случай", en: "{{occasion}}" },
          ]}
        />
      </Group>
      <Group>
        <p>Вернёмся к грамматическим правилам.</p>
        <p>
          <em>
            <strong>Причастный оборот</strong> может также заменять придаточное предложение,
            предшествующее главному в составе сложного предложения, например:
          </em>
        </p>
        <p>
          (<strong>While we left the house</strong>), we forgot to close the door behind us.
          <br />(<strong>Когда мы выходили из дому</strong>), мы забыли закрыть за собой дверь.
        </p>
        <p>
          <em>Придаточное предложение взято в скобки. Заменим его причастным оборотом.</em>
        </p>
        <p>
          [<strong>Leaving the house</strong>], we forgot to close the door behind us.
          <br />[<strong>Выходя из дому</strong>], мы забыли закрыть за собой дверь.
        </p>
      </Group>
      <Group>
        <p>Выполните упражнение на употребление конструкций этого типа:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Переходя через улицу, мы не видели, что все на нас смотрели.",
              en: "{{Crossing the street}}, we didn’t see that everybody was looking at us.",
            },
            {
              ru: "Слушая новости, он пытался закончить письмо.",
              en: "{{Listening to the news}}, he tried to finish the letter.",
            },
            {
              ru: "Во время поездки по сельским дорогам она увидела, что пришла весна.",
              en: "{{Driving along the country lanes}}, she saw that spring had come.",
            },
            {
              ru: "Быстро соображая, я искал способ уйти.",
              en: "{{Thinking fast}}, I was looking for an opportunity to leave.",
            },
            {
              ru: "Убирая свою комнату, я нашёл ручку, которую не видел долгое время.",
              en: "{{Cleaning the room}}, I found the pen that I hadn’t seen for a long time.",
            },
            {
              ru: "Вставая со стула, он сказал, что пора остановиться.",
              en: "{{Rising from his chair}}, he said it was time to stop.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>И снова новые слова и выражения:</p>
        <VocabList
          items={[
            { en: "second-hand", ru: "из вторых рук (бывший в употреблении), подержанный" },
            { en: "occasionally", ru: "случайно; время от времени" },
            { en: "sharp", ru: "острый; пунктуальный" },
            { en: "digital", ru: "кварцевый, цифровой" },
            { en: "to be fast", ru: "спешить (о часах)" },
            { en: "to be slow", ru: "отставать (о часах)" },
          ]}
        />

        <p>Проследите за употреблением этих слов в английских предложениях:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He has got a **second-hand** car.",
              ru: "У него подержанный автомобиль.",
            },
            {
              en: "They visit us **occasionally**.",
              ru: "Они посещают нас время от времени.",
            },
            {
              en: "These knives are not **sharp** enough.",
              ru: "Эти ножи недостаточно остры.",
            },
            {
              en: "The meeting will start at ten o’clock **sharp**.",
              ru: "Собрание начнётся ровно в 10.",
            },
            {
              en: "A **digital** watch has a small display.",
              ru: "Кварцевые часы имеют небольшое табло.",
            },
            {
              en: "I see that our clock is **fast**.",
              ru: "Я вижу, что наши часы спешат.",
            },
            { en: "Your watch is **slow**.", ru: "Твои часы отстают." },
          ]}
        />
      </Group>
      <Group>
        <p>Заполните пропуски в английских предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Тебе нужен будет для этого острый нож.",
              en: "You’ll need a {{sharp}} knife for this.",
            },
            {
              ru: "Время от времени мы вынуждены снимать деньги (со счета).",
              en: "We have to withdraw money {{occasionally}}.",
            },
            {
              ru: "Она не любит покупать вещи, бывшие в употреблении.",
              en: "She doesn’t like buying {{second-hand}} things.",
            },
            { ru: "Часы опять отстают.", en: "The clock {{is slow}} again." },
            {
              ru: "Кварцевые часы уже недорогие.",
              en: "{{Digital}} watches are no longer expensive.",
            },
            {
              ru: "Их часы вряд ли когда-нибудь спешат.",
              en: "Their clock {{is hardly}} ever {{fast}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Попробуем самостоятельно перевести новые слова на английский язык:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "отставать", en: "{{to be slow}}" },
            { ru: "из вторых рук (бывший в употреблении)", en: "{{second-hand}}" },
            { ru: "время от времени, случайно", en: "{{occasionally}}" },
            { ru: "кварцевый", en: "{{digital}}" },
            { ru: "спешить", en: "{{to be fast}}" },
            { ru: "острый, пунктуальный", en: "{{sharp}}" },
          ]}
        />
      </Group>
      <Group>
        <p>Вернёмся ещё раз к грамматической теме, затронутой в этом уроке:</p>
        <p>
          <em>
            Конструкция с причастием настоящего времени в английском языке часто используется в
            ситуациях, для которых в русском языке мы употребляем предложения с одним подлежащим и
            несколькими однородными сказуемыми.
          </em>
        </p>
        <p>Проследим это на примере:</p>
        <p>
          <strong>Putting on his coat</strong>, he left without saying a word.
          <br />
          Он надел плащ и вышел, не сказав ни слова.
        </p>
      </Group>
      <Group>
        <p>И снова упражнение на употребление конструкций такого типа:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Она отложила ручку и сказала, что теперь имеет достаточно информации.",
              en: "{{Putting down her pen}}, she said she had enough information now.",
            },
            {
              ru: "Он поблагодарил нас и сказал, что очень доволен.",
              en: "{{Thanking us}}, he said he was very satisfied.",
            },
            {
              ru: "Девушка закрыла книгу и встала, чтобы выйти из комнаты.",
              en: "{{Closing the book}}, the girl rose to leave the room.",
            },
            {
              ru: "Он взял сигарету и спросил, не хочу ли я того же.",
              en: "{{Taking a cigarette}}, he asked if I wanted one.",
            },
            {
              ru: "Она налила кофе и села, чтобы послушать мой рассказ.",
              en: "{{Pouring out the coffee}}, she sat down to listen to my story.",
            },
            {
              ru: "Он включил радио и продолжал писать.",
              en: "{{Switching on the radio}}, he continued writing.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Перед заключительным упражнением урока несколько новых глаголов. Проследите за их
          значением и тремя основными формами:
        </p>
        <p>
          <em>а) правильные:</em>
        </p>
        <VocabList
          items={[
            { en: "to sound — sounded — sounded", ru: "звучать, раздаваться" },
            { en: "to mend — mended — mended", ru: "чинить, ремонтировать" },
            { en: "to fix — fixed — fixed", ru: "назначать" },
            { en: "to dial — dialled — dialled", ru: "набирать номер (по телефону)" },
          ]}
        />
        <p>
          <em>б) неправильные:</em>
        </p>
        <VocabList
          items={[
            { en: "to ring — rang — rung", ru: "звонить" },
            { en: "to strike — struck — struck", ru: "бить (о часах)" },
          ]}
        />

        <p>А вот примеры их употребления в предложениях. Читайте вслух:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Her words **sounded** very strange.",
              ru: "Её слова прозвучали очень странно.",
            },
            {
              en: "My watch **will be mended** tomorrow.",
              ru: "Мои часы будут починены завтра.",
            },
            { en: "The clock **struck** twelve.", ru: "Часы пробили двенадцать." },
            { en: "Have you **fixed** a date?", ru: "Ты назначил дату?" },
            { en: "I **dialled** Ann’s number.", ru: "Я набрал номер Анны." },
            {
              en: "The telephone **has been ringing** all afternoon.",
              ru: "Телефон звонил всю вторую половину дня.",
            },
            {
              en: "His words **have** always **sounded** gloomy to me.",
              ru: "Его слова всегда звучали для меня уныло.",
            },
            { en: "He **mended** his socks himself.", ru: "Он сам чинил свои носки." },
            {
              en: "Wait till the clock **has struck** two.",
              ru: "Подожди, пока часы пробьют два.",
            },
            { en: "They **fixed** a date together.", ru: "Они вместе назначили дату." },
            {
              en: "What number **have** you **dialled**?",
              ru: "Какой номер ты набрал?",
            },
            {
              en: "They **rang** us too late.",
              ru: "Они позвонили нам слишком поздно.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Заполните пропуски в английских предложениях соответствующими формами глаголов:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Часы били четыре, когда мы пришли домой.",
              en: "The clock {{was striking}} four when we came home.",
            },
            { ru: "Кто починил твои часы?", en: "Who {{has mended}} your watch?" },
            { ru: "Это кажется трудным.", en: "It {{sounds}} difficult." },
            {
              ru: "Они назначили дату бракосочетания.",
              en: "They {{have fixed}} a date for the wedding.",
            },
            {
              ru: "Она набрала правильный номер?",
              en: "{{Has}} she {{dialled}} the right number?",
            },
            { ru: "Ты уже звонил им?", en: "{{Have}} you {{rung}} them yet?" },
            {
              ru: "Они обычно звонили вечером.",
              en: "They usually {{rang}} in the evening.",
            },
            {
              ru: "Кто первым набрал тот номер?",
              en: "Who {{dialled}} that number first?",
            },
            {
              ru: "Мы установили ставку процента.",
              en: "We {{fixed}} a rate of interest.",
            },
            {
              ru: "Их рассказы всегда звучали неправдоподобно.",
              en: "Their stories {{have}} always {{sounded}} incredible.",
            },
            {
              ru: "Он мог легко починить мои часы.",
              en: "He could easily {{mend}} my watch.",
            },
            {
              ru: "Часы спешили и уже били пять.",
              en: "Being fast, the clock {{was striking}} five already.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Переходим к итоговому упражнению. К домашнему заданию приступайте лишь тогда, когда Вы без
          ошибок выполните следующее упражнение:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Идя в офис, я видел серьёзную аварию.",
              en: "{{Walking to my office, I saw a serious accident.}}",
            },
            {
              ru: "Слушая (досл.: слыша) его слова, я не могла сдержать улыбку.",
              en: "{{Hearing his words, I couldn’t help smiling.}}",
            },
            {
              ru: "Живя в деревне, она никогда не видела современного аэропорта.",
              en: "{{Living in the country, she had never seen a modern airport.}}",
            },
            {
              ru: "Зарабатывая мало денег, он не мог много купить.",
              en: "{{Earning little money, he couldn’t buy much.}}",
            },
            {
              ru: "Наслаждаясь солнцем, мы в тот день выкопали весь картофель.",
              en: "{{Enjoying the sun, we dug all the potatoes that day.}}",
            },
            {
              ru: "Дрожа от холода, мы уехали рано утром.",
              en: "{{Shivering with cold, we departed early in the morning.}}",
            },
            { ru: "Он закрыл дверь и сел.", en: "{{Shutting the door, he sat down.}}" },
            {
              ru: "Она перешла через улицу и скрылась в универмаге.",
              en: "{{Crossing the street, she disappeared into the department store.}}",
            },
            {
              ru: "Мебель доставлена недавно.",
              en: "{{The furniture was recently delivered.}}",
            },
            {
              ru: "Однажды он дождался своего часа.",
              en: "{{One day he got his opportunity.}}",
            },
            {
              ru: "В будущем у меня не хватит на них терпения.",
              en: "{{In future I shall not have much patience with them.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Завершаем урок очередным упражнением на произношение:</p>
        <p>
          leap — season — appear — seen — green
          <br />
          noon — soon — moon — food — spoon
          <br />
          fix — ring — bring — sing — digital
          <br />
          display — patience — occasion — day — raise
        </p>
      </Group>
    </>
  );
}
