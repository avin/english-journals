import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson08Part1() {
  return (
    <>
      <h2>УРОК 8. ЧАСТЬ ПЕРВАЯ</h2>
      <Group>
        <p>
          Итак, опять новые слова. Читайте их вслух, обращая внимание на произношение и перевод:
        </p>
        <VocabList
          items={[
            { en: "people", ru: "люди, народ" },
            { en: "East / West", ru: "восток / запад" },
            { en: "date", ru: "дата" },
            { en: "August", ru: "август" },
            { en: "December", ru: "декабрь" },
            { en: "winter", ru: "зима" },
            { en: "leg", ru: "нога, лапа" },
            { en: "shoe", ru: "туфля, ботинок" },
            { en: "barber", ru: "парикмахер" },
            { en: "hair", ru: "волосы" },
            { en: "sun", ru: "солнце" },
            { en: "weather", ru: "погода" },
            { en: "snow", ru: "снег" },
          ]}
        />
      </Group>
      <Group>
        <p>Повторите их в другой последовательности:</p>
        <VocabList
          items={[
            { en: "sun", ru: "солнце" },
            { en: "winter", ru: "зима" },
            { en: "people", ru: "люди, народ" },
            { en: "August", ru: "август" },
            { en: "shoe", ru: "туфля, ботинок" },
            { en: "barber", ru: "парикмахер" },
            { en: "leg", ru: "нога, лапа" },
            { en: "date", ru: "дата" },
            { en: "hair", ru: "волосы" },
            { en: "December", ru: "декабрь" },
            { en: "East / West", ru: "восток/запад" },
            { en: "snow", ru: "снег" },
            { en: "weather", ru: "погода" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь используем новые слова в сочетании с уже знакомыми Вам. Читайте вслух, обращая
          внимание на перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "There is snow in **winter**.", ru: "Зимой есть снег." },
            {
              en: "You have to pay **the barber**.",
              ru: "Ты должен заплатить (этому) парикмахеру.",
            },
            { en: "Is **August** the third month?", ru: "Август - это третий месяц?" },
            { en: "These **shoes** are expensive.", ru: "Эти туфли дорогие." },
            { en: "Have cats four **legs**?", ru: "У котов четыре лапы?" },
            { en: "He goes to **the West**.", ru: "Он едет на Запад." },
            {
              en: "Is the weather nice in **December**?",
              ru: "В декабре хорошая погода?",
            },
            { en: "This **date** is not right.", ru: "Эта дата неправильная." },
            {
              en: "Can you see **the sun** then?",
              ru: "Ты можешь тогда увидеть солнце?",
            },
            {
              en: "He has more **hair** than you.",
              ru: "У него больше волос, чем у тебя.",
            },
            {
              en: "Many **people** do not work in **August**.",
              ru: "Многие люди не работают в августе.",
            },
            {
              en: "Is there a **date** on the letter?",
              ru: "На этом письме есть дата?",
            },
            {
              en: "This year there is less **snow**.",
              ru: "В этом году меньше снега.",
            },
            { en: "I like to walk in **the sun**.", ru: "Я люблю гулять на солнце." },
            { en: "This dog has short **legs**.", ru: "У этой собаки короткие ноги." },
            { en: "Don’t worry about **the weather**.", ru: "Не волнуйся о погоде." },
            {
              en: "Some people do not like **snow**.",
              ru: "Некоторые люди не любят снег.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Вы, конечно, уже запомнили новые слова. Переведите их на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "туфля", en: "{{shoe}}" },
            { ru: "дата", en: "{{date}}" },
            { ru: "волосы", en: "{{hair}}" },
            { ru: "солнце", en: "{{sun}}" },
            { ru: "восток", en: "{{East}}" },
            { ru: "погода", en: "{{weather}}" },
            { ru: "снег", en: "{{snow}}" },
            { ru: "люди", en: "{{people}}" },
            { ru: "парикмахер", en: "{{barber}}" },
            { ru: "декабрь", en: "{{December}}" },
            { ru: "запад", en: "{{West}}" },
            { ru: "нога", en: "{{leg}}" },
            { ru: "август", en: "{{August}}" },
            { ru: "зима", en: "{{winter}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Множественное число имен существительных обычно образуется путем добавления окончания{" "}
            <strong>-s</strong>:
          </em>
        </p>
        <p>
          book - book<u>s</u>　cat - cat<u>s</u>
          <br />
          question - question<u>s</u>　apple - apple<u>s</u>
        </p>
        <p>
          <em>
            Но есть существительные, форма множественного числа которых образуется иначе. Например,
            в словах <strong>man</strong> и <strong>woman</strong> происходит изменение корневой
            гласной. При этом меняется и произношение:
          </em>
        </p>
        <p>
          m<u>a</u>n - m<u>e</u>n<br />
          <em>мужчина - мужчины</em>
          <br />
          wom<u>a</u>n - wom<u>e</u>n<br />
          <em>женщина - женщины</em>
        </p>
        <p>
          <em>Например:</em>
        </p>
        <p>
          one m<u>a</u>n - <em>один мужчина</em>
          <br />
          five m<u>e</u>n - <em>пятеро мужчин</em>
          <br />
          this wom<u>a</u>n - <em>эта женщина</em>
          <br />
          those wom<u>e</u>n - <em>те женщины</em>
        </p>
      </Group>
      <Group>
        <p>Теперь представим Вам группу числительных. Это названия десятков:</p>
        <VocabList
          items={[
            { en: "ten", ru: "десять" },
            { en: "twenty", ru: "двадцать" },
            { en: "thirty", ru: "тридцать" },
            { en: "forty", ru: "сорок" },
            { en: "fifty", ru: "пятьдесят" },
            { en: "sixty", ru: "шестьдесят" },
            { en: "seventy", ru: "семьдесят" },
            { en: "eighty", ru: "восемьдесят" },
            { en: "ninety", ru: "девяносто" },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь в другой последовательности:</p>
        <VocabList
          items={[
            { en: "sixty", ru: "шестьдесят" },
            { en: "twenty", ru: "двадцать" },
            { en: "forty", ru: "сорок" },
            { en: "seventy", ru: "семьдесят" },
            { en: "thirty", ru: "тридцать" },
            { en: "forty", ru: "сорок" },
            { en: "ten", ru: "десять" },
            { en: "fifty", ru: "пятьдесят" },
            { en: "eighty", ru: "восемьдесят" },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь попробуйте самостоятельно перевести на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "десять", en: "{{ten}}" },
            { ru: "тридцать", en: "{{thirty}}" },
            { ru: "пятьдесят", en: "{{fifty}}" },
            { ru: "семьдесят", en: "{{seventy}}" },
            { ru: "девяносто", en: "{{ninety}}" },
            { ru: "двадцать", en: "{{twenty}}" },
            { ru: "сорок", en: "{{forty}}" },
            { ru: "шестьдесят", en: "{{sixty}}" },
            { ru: "восемьдесят", en: "{{eighty}}" },
          ]}
        />
      </Group>
      <Group>
        <p>Вставьте пропущенные слова в английские предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "В августе тридцать дней?", en: "Has August {{thirty}} days?" },
            { ru: "Этот парикмахер - мой брат.", en: "This {{barber}} is my brother." },
            {
              ru: "Некоторые мужчины имеют мало волос.",
              en: "Some {{men}} have little hair.",
            },
            { ru: "Мы живем на Западе.", en: "We live in the {{West}}." },
            {
              ru: "В декабре много яблок?",
              en: "Are there many apples in {{December}}?",
            },
            {
              ru: "Женщины любят короткие волосы?",
              en: "Do {{women}} like short hair?",
            },
            { ru: "В какой день (дата) это было?", en: "What {{date}} was that?" },
            {
              ru: "Это было в день без солнца.",
              en: "It was on a day without {{sun}}.",
            },
            {
              ru: "Мы разговаривали с теми людьми.",
              en: "We talked to those {{people}}.",
            },
            { ru: "В месяце сорок дней?", en: "Are there {{forty}} days in a month?" },
            { ru: "Мы споем десять песен.", en: "We shall sing {{ten}} songs." },
            { ru: "Вы много читаете зимой?", en: "Do you read a lot in {{winter}}?" },
            { ru: "Наши ноги слишком белые.", en: "Our {{legs}} are too white." },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            <strong>Сравнительная и превосходная степень</strong> односложных прилагательных
            образуется, как правило, путем добавления суффикса <strong>-er</strong> в сравнительной
            степени и суффикса <strong>-est</strong> в превосходной степени к прилагательному в
            начальной форме, например:
          </em>
        </p>
        <table>
          <tbody>
            <tr>
              <td>
                big
                <br />
                большой
              </td>
              <td>
                bigger
                <br />
                больше
              </td>
              <td>
                the biggest
                <br />
                самый большой
              </td>
            </tr>
            <tr>
              <td>
                fast
                <br />
                быстрый
              </td>
              <td>
                faster
                <br />
                быстрее
              </td>
              <td>
                the fastest
                <br />
                самый быстрый
              </td>
            </tr>
            <tr>
              <td>
                short
                <br />
                короткий
              </td>
              <td>
                shorter
                <br />
                короче
              </td>
              <td>
                the shortest
                <br />
                самый короткий
              </td>
            </tr>
            <tr>
              <td>
                long
                <br />
                длинный
              </td>
              <td>
                longer
                <br />
                длиннее
              </td>
              <td>
                the longest
                <br />
                самый длинный
              </td>
            </tr>
            <tr>
              <td>
                cheap
                <br />
                дешевый
              </td>
              <td>
                cheaper
                <br />
                дешевле
              </td>
              <td>
                the cheapest
                <br />
                самый дешевый
              </td>
            </tr>
          </tbody>
        </table>
      </Group>
      <Group>
        <p>Перейдем к очередной группе новых слов:</p>
        <VocabList
          items={[
            { en: "brown", ru: "коричневый" },
            { en: "black", ru: "черный" },
            { en: "else", ru: "другой, ещё один" },
            { en: "what else", ru: "что ещё" },
            { en: "almost", ru: "почти" },
            { en: "difficult", ru: "трудный" },
            { en: "soon", ru: "скоро, вскоре" },
            { en: "all", ru: "всё" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Повторим их в другой последовательности. Стремитесь к правильному произношению, обращайте
          внимание на транскрипцию:
        </p>
        <VocabList
          items={[
            { en: "difficult", ru: "трудный" },
            { en: "brown", ru: "коричневый" },
            { en: "soon", ru: "скоро, вскоре" },
            { en: "what else", ru: "что ещё" },
            { en: "black", ru: "черный" },
            { en: "else", ru: "другой, ещё один" },
            { en: "all", ru: "все" },
            { en: "almost", ru: "почти" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Используем новые слова в предложениях. Прочтите их вслух, обращая внимание на перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "She has **black** shoes.", ru: "У нее черные туфли." },
            { en: "Is **brown** hair nice?", ru: "Каштановые волосы красивы?" },
            { en: "English is not **difficult**.", ru: "Английский язык не трудный." },
            { en: "It will **soon** be summer.", ru: "Скоро будет лето." },
            { en: "**What else** do you want?", ru: "Что ты еще хочешь?" },
            { en: "**All** my pens are bad.", ru: "Все мои ручки плохие." },
            { en: "This is something **else**.", ru: "Это что-то другое." },
            { en: "It is **almost** time to go.", ru: "Почти пора идти." },
            {
              en: "The baby has **brown** eyes.",
              ru: "У ребенка (досл.: Этот ребенок имеет) карие глаза.",
            },
            { en: "I shall **soon** be twenty.", ru: "Скоро мне будет двадцать лет." },
            { en: "Is snow white or **black**?", ru: "Снег белый или черный?" },
            {
              en: "This music is too **difficult**.",
              ru: "Эта музыка слишком трудна.",
            },
            {
              en: "**What else** is there on the table?",
              ru: "Что еще на (этом) столе?",
            },
            {
              en: "I worked **almost** all afternoon.",
              ru: "Я работала почти всю вторую половину дня.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вы, конечно, уже запомнили новые слова. Проверим. Переведите на английский язык, обращая
          внимание на произношение:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Черный письменный стол.", en: "{{A black desk.}}" },
            { ru: "Эта трудная книга.", en: "{{This difficult book.}}" },
            { ru: "Я скоро напишу.", en: "{{I shall write soon.}}" },
            { ru: "Он видит коричневое животное.", en: "{{He sees a brown animal.}}" },
            { ru: "Почти вечер.", en: "{{It is almost evening.}}" },
            { ru: "Это все?", en: "{{Is this all?}}" },
            { ru: "Что еще ест кот?", en: "{{What else does a cat eat?}}" },
            { ru: "Скоро мы увидим солнце.", en: "{{We shall soon see the sun.}}" },
            { ru: "Трудно быть богатым?", en: "{{Is it difficult to be rich?}}" },
            {
              ru: "Мы разговаривали почти двадцать минут.",
              en: "{{We talked for almost twenty minutes.}}",
            },
            { ru: "Ты хочешь все книги?", en: "{{Do you want all the books?}}" },
            { ru: "Что еще есть выпить?", en: "{{What else is there to drink?}}" },
          ]}
        />
      </Group>
      <Group>
        <p>Вставьте пропущенные слова, старательно произнося английские предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Многие *люди* могут петь.", en: "Many {{people}} can sing." },
            { ru: "*Уже почти* одиннадцать.", en: "It is {{almost}} eleven o’clock." },
            {
              ru: "У них *самая большая* рыба.",
              en: "They have the {{biggest}} fish.",
            },
            { ru: "Эти *женщины* - сестры.", en: "These {{women}} are sisters." },
            { ru: "Это *самая быстрая* машина.", en: "This is the {{fastest}} car." },
            {
              ru: "Они просили нас прийти *скоро*.",
              en: "They asked us to come {{soon}}.",
            },
            { ru: "Кто те *черные* мужчины?", en: "Who are those {{black}} men?" },
            { ru: "*Что еще* ты можешь спеть?", en: "{{What else}} can you sing?" },
            { ru: "*Все* двери открыты.", en: "{{All}} doors are open." },
            {
              ru: "Может быть *снег* в августе?",
              en: "Can there be {{snow}} in August?",
            },
            {
              ru: "Я люблю послеполуденное *солнце*.",
              en: "I like the afternoon {{sun}}.",
            },
            { ru: "Зимой дни *короче*.", en: "The days are {{shorter}} in winter." },
            {
              ru: "Эти *туфли* слишком дорогие.",
              en: "These {{shoes}} are too expensive.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Выучим несколько неправильных глаголов. Они имеют особую форму прошедшего простого времени
          и причастия совершенного вида. Начнём с двух уже известных Вам глаголов. Читайте вслух,
          обращая внимание на перевод:
        </p>
        <table>
          <thead>
            <tr>
              <th>неопределенная форма</th>
              <th>прошедшее простое время</th>
              <th>причастие совершенного вида</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>to take - брать, взять</td>
              <td>took</td>
              <td>(have, has) taken</td>
            </tr>
            <tr>
              <td>to come - приходить</td>
              <td>came</td>
              <td>(have, has) come</td>
            </tr>
          </tbody>
        </table>
      </Group>
      <Group>
        <p>
          <em>
            Еще раз обратите внимание на форму настоящего завершенного времени.{" "}
            <strong>Present Perfect Tense</strong> образуется с помощью вспомогательного глагола{" "}
            <strong>to have</strong> и смыслового глагола в форме причастия совершенного вида (см.
            с. 11, 12). Настоящее завершенное время выражает действие, которое уже произошло, но
            результаты которого относятся к моменту речи. Подробнее смотрите следующие уроки.
          </em>
        </p>
        <p>Несколько коротких примеров:</p>
        <VocabList
          items={[
            { en: "he takes", ru: "он берёт" },
            { en: "you came", ru: "ты приходил" },
            { en: "you have come", ru: "ты пришел (и ты есть - связь с настоящим)" },
            { en: "we took", ru: "мы брали" },
            { en: "she has taken", ru: "она забрала (теперь у неё есть)" },
            { en: "he comes", ru: "он приходит" },
            { en: "you have taken", ru: "вы забрали (и до сих пор имеете)" },
            { en: "she has come", ru: "она пришла (и находится здесь)" },
            { en: "he took", ru: "он брал" },
          ]}
        />
      </Group>
      <Group>
        <p>Выучим несколько новых глаголов:</p>
        <VocabList
          items={[
            { en: "to put", ru: "помещать, ставить, класть" },
            { en: "to make", ru: "делать, творить" },
            { en: "to cut", ru: "резать, отделять" },
            { en: "to rain", ru: "падать (только о дожде)" },
            { en: "to shine", ru: "светить" },
          ]}
        />
      </Group>
      <Group>
        <p>Четыре из них - неправильные глаголы. Запомните три их основные формы:</p>
        <p>
          to put　put　put
          <br />
          to make　made　made
          <br />
          to cut　cut　cut
          <br />
          to shine　shone　shone
        </p>
      </Group>
      <Group>
        <p>
          <em>
            Вы уже знаете модальный глагол <strong>can</strong>. Познакомимся еще с одним модальным
            глаголом. Это глагол <strong>must</strong> - должен, нужно, надо. Он не изменяется по
            лицам и не имеет форм инфинитива, прошедшего времени и причастия. Инфинитив, стоящий за
            ним, употребляется без частицы <strong>to</strong>.
          </em>
        </p>
        <p>
          Употребим новые глаголы в следующих предложениях. Читайте их вслух, обращая внимание на
          произношение и перевод. Сравните также предложения в простом прошедшем и в настоящем
          завершенном времени:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He **puts** the book on the table.",
              ru: "Он кладет (эту) книгу на (этот) стол.",
            },
            { en: "We **made** a chair.", ru: "Мы сделали стул." },
            {
              en: "It **rained a lot** in August.",
              ru: "В августе было много дождей.",
            },
            { en: "I **cut** my hand yesterday.", ru: "Я вчера порезал (свою) руку." },
            { en: "We **must** go together.", ru: "Мы должны идти вместе." },
            {
              en: "Where **have** you **put** the tea?",
              ru: "Где ты положила чай? (*Где он сейчас находится?*)",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите предложения на английский язык.</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Светило солнце.", en: "{{The sun shone.}}" },
            {
              ru: "Я порезал себе ногу. (*Она у меня порезана.*)",
              en: "{{I have cut my foot.}}",
            },
            {
              ru: "Где она положила (эту) книгу? (*Где книга сейчас?*)",
              en: "{{Where has she put the book?}}",
            },
            { ru: "Вчера вечером шел дождь.", en: "{{It rained last night.}}" },
            { ru: "Он что-то делает.", en: "{{He makes something.}}" },
            {
              ru: "Что ты сделал? (*к настоящему моменту*)",
              en: "{{What have you done?}}",
            },
            {
              ru: "Он положил (эту) книгу на (этот) стол.",
              en: "{{He (has) put the book on the table.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Предложения следующих трех упражнений иллюстрируют все выученные в этом уроке правила.
          Пока Вы не убедитесь в том, что можете без ошибок выполнить эти упражнения, не приступайте
          ко второй части урока.
        </p>
        <p>Переведите на русский язык:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I know these men.", ru: "{{Я знаю этих мужчин.}}" },
            { en: "This plane is bigger.", ru: "{{Этот самолет больше.}}" },
            { en: "What date is it?", ru: "{{Какая дата? Какое число?}}" },
            { en: "It is the first of August.", ru: "{{Первое августа.}}" },
            { en: "She has brown hair.", ru: "{{У неё каштановые волосы.}}" },
            {
              en: "There are more than forty cars.",
              ru: "{{Есть больше, чем сорок машин.}}",
            },
            { en: "We took the apples.", ru: "{{Мы взяли (эти) яблоки.}}" },
            { en: "I shall soon forget it.", ru: "{{Я скоро это забуду.}}" },
            { en: "She likes black cats.", ru: "{{Она любит чёрных котов.}}" },
            { en: "The barber is tall.", ru: "{{(Этот) Парикмахер высокий.}}" },
            { en: "It has not rained much.", ru: "{{Дождь был небольшой.}}" },
            { en: "We must go to school.", ru: "{{Мы должны идти в школу.}}" },
            { en: "My legs are too short.", ru: "{{Мои ноги слишком короткие.}}" },
            {
              en: "The sun shines for all people.",
              ru: "{{Солнце светит для всех людей.}}",
            },
            { en: "This book is difficult.", ru: "{{Эта книга трудная.}}" },
          ]}
        />
        <p>Теперь вставьте в английские предложения пропущенные слова:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мы живем на востоке Украины.",
              en: "We live in the {{East}} of Ukraine.",
            },
            { ru: "Она пришла в декабре.", en: "She {{came}} in December." },
            { ru: "Они порезали свои руки.", en: "They have {{cut}} their hands." },
            {
              ru: "Он поставил свои туфли на письменный стол.",
              en: "He {{put}} his shoes on the desk.",
            },
            { ru: "Что ещё спросить?", en: "{{What else}} is there to ask?" },
            { ru: "Я поблагодарил этих женщин.", en: "I thanked these {{women}}." },
            {
              ru: "Вы ждали в течение сорока дней.",
              en: "You waited for {{forty}} days.",
            },
            { ru: "Кто любит плохую погоду?", en: "Who likes bad {{weather}}?" },
            { ru: "Они шли через снег.", en: "They walked through the {{snow}}." },
            {
              ru: "Он сделал эти часы? (*Они работают сейчас?*)",
              en: "Has he {{made}} this clock?",
            },
            { ru: "Он выше тебя?", en: "Is he {{taller}} than you?" },
            { ru: "Почти лето.", en: "It is {{almost}} summer." },
            {
              ru: "Она взяла (эти) ручки. (*Их у меня нет.*)",
              en: "She has {{taken}} the pens.",
            },
            { ru: "Не все машины быстрые.", en: "Not {{all}} cars are fast." },
            { ru: "Он берёт сигарету.", en: "He {{takes}} a cigarette." },
            {
              ru: "Мы говорили с теми бедными людьми.",
              en: "We talked to those poor {{people}}.",
            },
            {
              ru: "Временами солнце не светит.",
              en: "Sometimes the sun doesn’t {{shine}}.",
            },
            { ru: "Они сделали кресло.", en: "They {{made}} a chair." },
            {
              ru: "Мы пришли вместе. (*Вот мы здесь.*)",
              en: "We have {{come}} together.",
            },
            { ru: "Это трудно?", en: "Is it {{difficult}}?" },
          ]}
        />
        <p>
          Переведите следующие предложения на английский язык. Как всегда, работайте над
          произношением:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Шестьдесят мужчин были в (этой) часовне.",
              en: "{{Sixty men were in the chapel.}}",
            },
            {
              ru: "Вы были в (этом) саду без туфель.",
              en: "{{You were in the garden without shoes.}}",
            },
            { ru: "Заплати мне скорее.", en: "{{Pay me soon!}}" },
            {
              ru: "Мы подождём хорошей погоды.",
              en: "{{We shall wait for nice weather.}}",
            },
            { ru: "Солнце на западе.", en: "{{The sun is in the West.}}" },
            { ru: "Эти женщины пришли вчера.", en: "{{These women came yesterday.}}" },
            { ru: "На твоих волосах снег.", en: "{{There is snow on your hair.}}" },
            { ru: "Не порежь свою руку!", en: "{{Do not cut your hand!}}" },
            { ru: "Почти пора остановиться.", en: "{{It is almost time to stop.}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Следующее задание - группа слов с одинаковыми гласными. Читайте вслух, отрабатывая их
          произношение:
        </p>
        <p>
          r<u>ai</u>n - w<u>ay</u> - d<u>ay</u> - p<u>ay</u> - m<u>a</u>ke;
          <br />l<u>i</u>ttle - s<u>i</u>ster - br<u>i</u>ng - w<u>i</u>ll - dr<u>i</u>nk
          <br />w<u>o</u>man - b<u>oo</u>k - g<u>oo</u>d - p<u>u</u>t<br />y<u>ou</u> - thr
          <u>ough</u> - sch<u>oo</u>l - bl<u>ue</u>
          <br />d<u>oo</u>r - m<u>ore</u> - <u>Au</u>gust
        </p>
      </Group>
    </>
  );
}
