import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson14Part1() {
  return (
    <>
      <h2>УРОК 14. ЧАСТЬ ПЕРВАЯ</h2>
      <Group>
        <p>
          Выучим группу новых слов. Читайте их вслух, работая над произношением и стараясь запомнить
          перевод:
        </p>
        <VocabList
          items={[
            { en: "platform", ru: "платформа" },
            { en: "glass", ru: "стекло, стакан" },
            { en: "accident", ru: "случай, авария, происшествие" },
            { en: "beer", ru: "пиво" },
            { en: "hammer", ru: "молоток" },
            { en: "vegetables", ru: "овощи" },
            { en: "key", ru: "ключ" },
            { en: "story", ru: "рассказ, история" },
            { en: "meat", ru: "мясо" },
            { en: "news", ru: "новости, сведения" },
            { en: "wood", ru: "лес, дерево" },
          ]}
        />
      </Group>
      <Group>
        <p>Повторите слова в другой последовательности. Произношение должно быть правильным.</p>
        <VocabList
          items={[
            { en: "vegetables", ru: "овощи" },
            { en: "accident", ru: "случай, авария, происшествие" },
            { en: "news", ru: "новости, сведения" },
            { en: "key", ru: "ключ" },
            { en: "beer", ru: "пиво" },
            { en: "platform", ru: "платформа" },
            { en: "hammer", ru: "молоток" },
            { en: "story", ru: "рассказ, история" },
            { en: "meat", ru: "мясо" },
            { en: "wood", ru: "лес, дерево, древесина" },
            { en: "glass", ru: "стекло, стакан" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Наши примеры познакомят Вас с употреблением новых слов. Продолжайте работать над
          произношением:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "A **hammer** is a tool.", ru: "Молоток - это инструмент." },
            { en: "My **key** is on the table.", ru: "Мой ключ на (этом) столе." },
            { en: "Have you heard **the news**?", ru: "Ты слышал (эти) новости?" },
            {
              en: "There were many people on **the platform**.",
              ru: "На (этой) платформе было много людей.",
            },
            {
              en: "There was **an accident** in the street.",
              ru: "На улице была авария.",
            },
            { en: "Do you eat much **meat**?", ru: "Ты ешь много мяса?" },
            { en: "He drank **a glass** of water.", ru: "Он выпил стакан воды." },
            {
              en: "This ashtray is made of **glass**.",
              ru: "Эта пепельница сделана из стекла.",
            },
            { en: "We sometimes drink **beer**.", ru: "Иногда мы пьем пиво." },
            {
              en: "Who has told you that **story**?",
              ru: "Кто рассказал тебе ту историю?",
            },
            {
              en: "We use **wood** to make a chair.",
              ru: "Для изготовления стула мы используем древесину.",
            },
            { en: "Are all **vegetables** green?", ru: "Все овощи зеленые?" },
            { en: "There are many **woods** in England.", ru: "В Англии много лесов." },
          ]}
        />
      </Group>
      <Group>
        <p>Вы уже запомнили новые слова? Тогда заполните пропуски в английских предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Дай мне еще один *стакан пива*.",
              en: "Give me another {{glass}} of {{beer}}.",
            },
            {
              ru: "(Этот) *Молоток* упал на пол.",
              en: "The {{hammer}} fell on the floor.",
            },
            { ru: "Это длинная *история*.", en: "That is a long {{story}}." },
            {
              ru: "Есть *новости* после *происшествия*?",
              en: "Is there {{news}} after the {{accident}}?",
            },
            {
              ru: "Ее *ключи* под (этим) стулом.",
              en: "Her {{keys}} are under the chair.",
            },
            {
              ru: "Положи (это) *мясо* на свою тарелку.",
              en: "Put the {{meat}} on your plate.",
            },
            { ru: "Они живут возле *леса*.", en: "They live near the {{wood}}." },
            {
              ru: "Ты можешь посмотреть сквозь *стекло*.",
              en: "You can look through the {{glass}}.",
            },
            { ru: "Они хотят купить *древесину*.", en: "They want to buy {{wood}}." },
            {
              ru: "(Этот) Поезд отходит от 1-ой *платформы*.",
              en: "The train leaves from {{platform 1}}.",
            },
            {
              ru: "(Эти) *Овощи* часто дорогие.",
              en: "The {{vegetables}} are often expensive.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "стекло", en: "{{glass}}" },
            { ru: "случай", en: "{{accident}}" },
            { ru: "молоток", en: "{{hammer}}" },
            { ru: "рассказ", en: "{{story}}" },
            { ru: "лес, древесина", en: "{{wood}}" },
            { ru: "стакан", en: "{{glass}}" },
            { ru: "овощи", en: "{{vegetables}}" },
            { ru: "новости", en: "{{news}}" },
            { ru: "пиво", en: "{{beer}}" },
            { ru: "платформа", en: "{{platform}}" },
            { ru: "ключ", en: "{{key}}" },
            { ru: "мясо", en: "{{meat}}" },
            { ru: "новости", en: "{{news}}" },
            { ru: "история", en: "{{story}}" },
            { ru: "лес, древесина", en: "{{wood}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Познакомимся теперь с английским словом <strong>own</strong> -{" "}
            <strong>собственный</strong>. Оно употребляется в двух конструкциях:
          </em>
        </p>
        <p>
          <em>
            1. Если перед существительным, о котором идет речь в предложении, стоит притяжательное
            местоимение, то слово <strong>own</strong> ставится непосредственно перед
            существительным, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He has built __his__ **own** house.",
              ru: "Он построил свой *собственный* дом.",
            },
            {
              en: "She wants __her__ **own** glass.",
              ru: "Она хочет свой *собственный* стакан.",
            },
            {
              en: "They are in __their__ **own** room.",
              ru: "Они в своей *собственной* комнате.",
            },
          ]}
        />
        <p>
          <em>
            2. Если перед существительным, о котором идет речь в предложении, стоит неопределенный
            артикль (<strong>a, an</strong>), то <strong>own</strong> ставится после этого
            существительного в сочетании с притяжательным местоимением и предлогом{" "}
            <strong>of</strong>, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "She has __a__ car **of her own**.",
              ru: "У нее *свой собственный автомобиль*.",
            },
            {
              en: "I have __a__ house **of my own**.",
              ru: "У меня *свой собственный дом*.",
            },
            {
              en: "We have __a__ garden **of our own**.",
              ru: "У нас *свой собственный сад*.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Попробуем правильно употребить слово <strong>own</strong> в обеих конструкциях при
          переводе следующих предложений:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "У тебя есть своя собственная библиотека?",
              en: "{{Have you got a library of your own?}}",
            },
            {
              ru: "У него есть свой собственный самолет.",
              en: "{{He has a plane of his own.}}",
            },
            { ru: "Это твой собственный кот?", en: "{{Is that your own cat?}}" },
            {
              ru: "У нее свое собственное радио.",
              en: "{{She has a radio of her own.}}",
            },
            {
              ru: "Я не чувствую своих собственных пальцев на ногах.",
              en: "{{I can’t feel my own toes.}}",
            },
            {
              ru: "Он ехал на своем собственном автомобиле.",
              en: "{{He drove his own car.}}",
            },
            {
              ru: "У моего брата собственная гостиница.",
              en: "{{My brother has a hotel of his own.}}",
            },
            {
              ru: "У нее есть собственный ребенок?",
              en: "{{Has she got a child of her own?}}",
            },
            {
              ru: "Мы готовим наш собственный завтрак.",
              en: "{{We make our own breakfast.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В этом уроке у нас еще не было новых глаголов. Запомните следующие глаголы в их трех
          основных формах:
        </p>
        <p>
          <em>а) правильные</em>
        </p>
        <table>
          <tbody>
            <tr>
              <td>to help - помогать</td>
              <td>helped</td>
              <td>helped</td>
            </tr>
            <tr>
              <td>to clean - чистить</td>
              <td>cleaned</td>
              <td>cleaned</td>
            </tr>
            <tr>
              <td>to switch on - включать</td>
              <td>switched on</td>
              <td>switched on</td>
            </tr>
            <tr>
              <td>to switch off - выключать</td>
              <td>switched off</td>
              <td>switched off</td>
            </tr>
          </tbody>
        </table>
        <p>
          <em>б) неправильные</em>
        </p>
        <table>
          <tbody>
            <tr>
              <td>to sell - продавать</td>
              <td>sold</td>
              <td>sold</td>
            </tr>
            <tr>
              <td>to find - находить</td>
              <td>found</td>
              <td>found</td>
            </tr>
            <tr>
              <td>to hurt - болеть, причинить боль</td>
              <td>hurt</td>
              <td>hurt</td>
            </tr>
          </tbody>
        </table>
      </Group>
      <Group>
        <p>
          Употребим эти глаголы в предложениях. Читайте вслух и следите за их русским переводом:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "She helped me to write this.", ru: "Она помогла мне это написать." },
            { en: "Have you sold your car?", ru: "Ты продал свою машину?" },
            {
              en: "He cleaned his own shoes.",
              ru: "Он чистил свои собственные туфли.",
            },
            { en: "They have found the tickets.", ru: "Они нашли (эти) билеты." },
            {
              en: "I hurt my knee last night.",
              ru: "Вчера вечером я ударил (свое) колено.",
            },
            { en: "His arm hurts.", ru: "У него болит рука." },
            { en: "Switch on the toaster, please.", ru: "Пожалуйста, включи тостер!" },
            { en: "Has he switched it off?", ru: "Он это выключил?" },
            { en: "I have helped him today.", ru: "Я помогла ему сегодня." },
            {
              en: "They sold potatoes last year.",
              ru: "В прошлом году они продавали картофель.",
            },
            { en: "Have you cleaned your room?", ru: "Ты убрала свою комнату?" },
            { en: "We found money in the street.", ru: "Мы нашли деньги на улице." },
            { en: "She has hurt her back.", ru: "Она ушибла (свою) спину." },
            {
              en: "My elbow has hurt all week.",
              ru: "Всю неделю у меня болел локоть.",
            },
            { en: "He switched on the television set.", ru: "Он включил телевизор." },
            { en: "Switch off the table lamp.", ru: "Выключи (эту) настольную лампу." },
            { en: "I can’t find my keys.", ru: "Я не могу найти свои ключи." },
            { en: "We sell these things cheap.", ru: "Мы продаем эти вещи дешево." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Употребите соответствующую форму глагола на месте пропусков. Продолжайте работать над
          произношением:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Ее сестра часто ей помогала.",
              en: "Her sister often {{helped}} her.",
            },
            {
              ru: "На прошлой неделе я поранил себе запястье.",
              en: "I {{hurt}} my wrist last week.",
            },
            { ru: "Он включил (эту) лампу.", en: "He has {{switched on}} the lamp." },
            { ru: "Ты продал много книг?", en: "Have you {{sold}} many books?" },
            { ru: "Она нашла черную туфлю.", en: "She has {{found}} a black shoe." },
            { ru: "Они вымыли свою машину.", en: "They {{cleaned}} their car." },
            { ru: "Он выключил (это) радио.", en: "He {{switched}} off the radio." },
            {
              ru: "У нее болит спина. (досл.: Ее спина болит.)",
              en: "Her back {{hurts}}.",
            },
            {
              ru: "Вы убрали (почистили) (эту) жилую комнату?",
              en: "Have you {{cleaned}} the living-room?",
            },
            { ru: "Они продавали много рыбы.", en: "They {{sold}} a lot of fish." },
            {
              ru: "Она ушибла (поранила) свои пальцы?",
              en: "Has she {{hurt}} her fingers?",
            },
            {
              ru: "У меня целый день болели пальцы ног.",
              en: "My toes have {{hurt}} all day.",
            },
            { ru: "Ты отключил приборы?", en: "Have you {{switched off}} the tools?" },
            {
              ru: "Мы нашли кота в нашем сарае.",
              en: "We {{found}} a cat in our shed.",
            },
            { ru: "Они включили (эти) лампы.", en: "They {{switched on}} the lamps." },
            { ru: "Мы помогли им.", en: "We have {{helped}} them." },
          ]}
        />
      </Group>
      <Group>
        <p>
          После выполнения этих упражнений Вам, конечно, удастся написать все три формы глаголов.
          Пожалуйста:
        </p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "продавать", en: "{{to sell}}, {{sold}}, {{sold}}" },
            { ru: "ранить, болеть", en: "{{to hurt}}, {{hurt}}, {{hurt}}" },
            { ru: "чистить", en: "{{to clean}}, {{cleaned}}, {{cleaned}}" },
            {
              ru: "включать",
              en: "{{to switch on}}, {{switched on}}, {{switched on}}",
            },
            { ru: "находить", en: "{{to find}}, {{found}}, {{found}}" },
            { ru: "помогать", en: "{{to help}}, {{helped}}, {{helped}}" },
            {
              ru: "выключать",
              en: "{{to switch off}}, {{switched off}}, {{switched off}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Еще ряд новых слов. Читайте старательно и обращайте внимание на их русское значение:</p>
        <VocabList
          items={[
            { en: "old", ru: "старый" },
            { en: "new", ru: "новый" },
            { en: "everything", ru: "всё" },
            { en: "everybody", ru: "все, каждый, всякий" },
            { en: "clean", ru: "чистый" },
            { en: "nobody", ru: "никто" },
            { en: "nothing", ru: "ничего, ничто" },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь в другой последовательности, делая акцент на произношение:</p>
        <VocabList
          items={[
            { en: "everybody", ru: "все, каждый" },
            { en: "clean", ru: "чистый" },
            { en: "nothing", ru: "ничего" },
            { en: "nobody", ru: "никто" },
            { en: "new", ru: "новый" },
            { en: "everything", ru: "всё" },
            { en: "old", ru: "старый" },
          ]}
        />
      </Group>
      <Group>
        <p>Проанализируйте примеры с их употреблением. Читайте вслух:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "Everybody knows her.", ru: "Все знают ее." },
            { en: "There is nothing in the ashtray.", ru: "В пепельнице ничего нет." },
            { en: "This is an old magazine.", ru: "Это старый журнал." },
            { en: "He has forgotten everything.", ru: "Он все забыл." },
            { en: "I have bought a new suit.", ru: "Я купил новый костюм." },
            {
              en: "There was nobody in the room.",
              ru: "В (этой) комнате никого не было.",
            },
            { en: "Are these socks clean?", ru: "Эти носки чистые?" },
          ]}
        />
      </Group>
      <Group>
        <p>Заполните пропуски в английских предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Новые книги дорогие.", en: "{{New}} books are expensive." },
            {
              ru: "(Разве) нет ничего, что я могу сделать?",
              en: "Is there {{nothing}} I can do?",
            },
            { ru: "Кто этот старый человек?", en: "Who is this {{old}} man?" },
            { ru: "Не рассказывай всем и каждому.", en: "Don’t tell {{everybody}}." },
            { ru: "Всё готово.", en: "{{Everything}} is ready." },
            { ru: "Она никого не видела.", en: "She has seen {{nobody}}." },
            { ru: "Я люблю чистый пол.", en: "I like a {{clean}} floor." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Обратите внимание, что в стандартном английском для обычного отрицания не объединяют два отрицательных слова. Поэтому
          употребления отрицательных местоимений <strong>nobody, nothing</strong> достаточно для
          того, чтобы сделать предложение отрицательным. В соответствующих же русских предложениях
          употребляется двойное отрицание.
        </p>
        <p>Сравните:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "There was nobody in the room.", ru: "Никого не было в комнате." },
            { en: "Is there nothing I can do?", ru: "Нет ничего, что можно сделать?" },
          ]}
        />
        <p>(одно отрицание) — (двойное отрицание)</p>
      </Group>
      <Group>
        <p>
          <em>
            В предыдущем уроке мы выучили английскую грамматическую конструкцию (Present Continuous
            Tense), выражающую длительное действие в настоящем:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "They are smoking.", ru: "Они курят." },
            { en: "We are working.", ru: "Мы работаем." },
            { en: "He is cleaning the room.", ru: "Он убирает (эту) комнату." },
          ]}
        />
        <p>
          <em>
            Подобная конструкция служит для выражения действия такого же характера и в прошедшем
            времени. Эта конструкция отличается от предыдущей только тем, что вспомогательный глагол{" "}
            <strong>to be</strong> в его личных формах употребляется в простом прошедшем времени:{" "}
            <strong>was</strong> (I, he, she, it) и <strong>were</strong> (you, we, they). Образуется прошедшее
            длительное время (Past Continuous Tense) следующим образом:
          </em>
        </p>
        <p>
          <strong>to be</strong> в прост. прош. вр. (<strong>was, were</strong>) + основной глагол с
          окончанием <strong>-ing</strong>
        </p>
        <p>
          <em>Например:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "They were working when I entered.",
              ru: "Они работали, когда я вошел.",
            },
            { en: "It was raining an hour ago.", ru: "Час назад шел дождь." },
            {
              en: "She was visiting us last week.",
              ru: "Она находилась у нас (досл.: посещала нас) на прошлой неделе.",
            },
          ]}
        />
        <p>
          <em>
            Если в предложении есть указание на время, в котором происходит описываемое действие
            длительного характера, иногда можно употребить как длительное, так и простое прошедшее время.
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "It was raining / rained all day yesterday.",
              ru: "Весь день вчера шел дождь.",
            },
          ]}
        />
        <p>
          <em>
            Оба предложения одинаково правильны, но конструкция с -ing выразительнее подчеркивает
            продолжительность процесса описываемого действия.
          </em>
        </p>
      </Group>
      <Group>
        <p>
          Рассмотрим теперь несколько примеров с данной конструкцией в прошедшем времени. Читайте
          вслух:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I was reading last night.", ru: "Вчера вечером я читал." },
            {
              en: "He was helping me when it began to rain.",
              ru: "Он мне помогал, когда начал идти дождь.",
            },
            {
              en: "Why were you smiling when I said that?",
              ru: "Почему ты улыбался, когда я это сказал?",
            },
            {
              en: "I was cleaning my room when I heard the news.",
              ru: "Я убирал свою комнату, когда (я) услышал (эту) новость.",
            },
            {
              en: "They were still talking at five o’clock.",
              ru: "В пять часов они еще разговаривали.",
            },
            {
              en: "What were you writing when I entered?",
              ru: "Что ты писала, когда я вошел?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Для усвоения нового материала выполним еще одно упражнение с пропущенными словами.
          Дополните предложения:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Когда я пришел домой, она наливала чай.",
              en: "She {{was pouring}} tea when I came home.",
            },
            {
              ru: "Что ты делал вчера вечером?",
              en: "What {{were}} you {{doing}} last night?",
            },
            {
              ru: "Когда ты уходил, солнце светило?",
              en: "{{Was the sun}} {{shining}} when you left?",
            },
            {
              ru: "Я его видел, когда я выходил (из автобуса).",
              en: "I saw him when I {{was}} getting off.",
            },
            {
              ru: "Что ты искал час назад?",
              en: "What {{were}} you {{looking}} for an hour ago?",
            },
            {
              ru: "Преподавал ли он в два часа?",
              en: "{{Was}} he {{teaching}} at two o’clock?",
            },
            {
              ru: "В автобусе я сидел напротив нее.",
              en: "In the bus I {{was}} sitting opposite her.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Вернемся еще раз к слову уже. Английское слово <strong>already</strong> в вопросе может обозначать
            некоторое удивление говорящего по поводу того, что что-то случилось или произошло так
            рано, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "Has he already come?", ru: "Он уже (так быстро) пришел?" },
            { en: "The room is already clean.", ru: "Комната уже чистая." },
          ]}
        />
        <p>
          <em>
            Но если в вопросе речь идет только о выяснении того, что имело место ранее, то в
            значении уже в английском употребляется слово <strong>yet</strong>, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "Have you read it yet?", ru: "Ты уже это прочитал?" },
            { en: "Has she bought new shoes yet?", ru: "Она уже купила новые туфли?" },
          ]}
        />
        <p>
          <em>
            <strong>Yet</strong> в сочетании с <strong>not</strong> обозначает ещё нет:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[{ en: "I have not yet talked to him.", ru: "Я еще не разговаривал с ним." }]}
        />
        <p>
          <em>
            В конструкциях такого типа <strong>yet</strong> часто стоит в конце предложения,
            например:
          </em>
        </p>
        <p>I have not talked to him yet.</p>
      </Group>
      <Group>
        <p>
          Мы подошли к последнему упражнению этого урока. Его выполнение покажет, как Вы овладели
          грамматикой, представленной в нем. Переведите с русского на английский:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Много людей ждало на (этой) платформе.",
              en: "{{Many people were waiting on the platform.}}",
            },
            { ru: "Ты уже нашел свои ключи?", en: "{{Have you found your keys yet?}}" },
            {
              ru: "Они продали всю (эту) древесину.",
              en: "{{They have sold all the wood.}}",
            },
            {
              ru: "У него есть собственный письменный стол.",
              en: "{{He has a desk of his own.}}",
            },
            {
              ru: "Ты вчера пользовался своими собственными инструментами?",
              en: "{{Were you using your own tools yesterday?}}",
            },
            { ru: "Они все почистили?", en: "{{Have they cleaned everything?}}" },
            {
              ru: "Мы ничего не видели целый день.",
              en: "{{We have seen nothing all day.}}",
            },
            { ru: "У нее уже новая машина.", en: "{{She has a new car already.}}" },
            {
              ru: "Он еще не выключил (это) радио.",
              en: "{{He has not switched off the radio yet.}}",
            },
            {
              ru: "Я поранил себе руку в (этой) аварии.",
              en: "{{I hurt my arm in the accident.}}",
            },
            {
              ru: "Никто не читает старые газеты.",
              en: "{{Nobody reads old newspapers.}}",
            },
            { ru: "Он продал собственное пальто.", en: "{{He sold his own coat.}}" },
            { ru: "Она уже купила мясо?", en: "{{Has she bought meat yet?}}" },
            {
              ru: "Мы нашли (этот) молоток под (этим) книжным шкафом.",
              en: "{{We found the hammer under the bookcase.}}",
            },
            { ru: "Вы пробовали (это) пиво?", en: "{{Have you tasted the beer?}}" },
            {
              ru: "Мы включили это уже в четыре часа.",
              en: "{{We switched it on as early as four.}}",
            },
            { ru: "Эти овощи чистые?", en: "{{Are these vegetables clean?}}" },
            { ru: "Это сделано из дерева.", en: "{{This is made of wood.}}" },
            {
              ru: "Солнце светило, когда дети шли в школу.",
              en: "{{The sun was shining when the children went to school.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>В заключение еще одно упражнение. Читайте выразительно вслух:</p>
        <p>
          hurt — bird — birth — church
          <br />
          clean — been — cheap — seen — green
          <br />
          toaster — go — know — own — toes
          <br />
          find — smile — kind — I — nine.
        </p>
      </Group>
    </>
  );
}
