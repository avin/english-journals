import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson13Part1() {
  return (
    <>
      <h2>УРОК 13. ЧАСТЬ ПЕРВАЯ</h2>
      <Group>
        <p>
          Сегодня мы приглашаем Вас на завтрак. Этой тематики будут касаться новые слова этой части
          урока:
        </p>
        <VocabList
          items={[
            { en: "plate", ru: "тарелка" },
            { en: "fork", ru: "вилка" },
            { en: "spoon", ru: "ложка" },
            { en: "salt", ru: "соль" },
            { en: "salt-pot", ru: "солонка" },
            { en: "butter", ru: "масло" },
            { en: "egg", ru: "яйцо" },
            { en: "saucer", ru: "блюдце" },
            { en: "cheese", ru: "сыр" },
            { en: "napkin", ru: "салфетка" },
            { en: "toaster", ru: "тостер (устройство для приготовления гренков)" },
            { en: "egg-cup", ru: "подставка для яиц" },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь в другой последовательности:</p>
        <VocabList
          items={[
            { en: "butter", ru: "масло" },
            { en: "salt", ru: "соль" },
            { en: "fork", ru: "вилка" },
            { en: "egg-cup", ru: "подставка для яиц" },
            { en: "napkin", ru: "салфетка" },
            { en: "saucer", ru: "блюдце" },
            { en: "egg", ru: "яйцо" },
            { en: "salt-pot", ru: "солонка" },
            { en: "spoon", ru: "ложка" },
            { en: "plate", ru: "тарелка" },
            { en: "toaster", ru: "тостер" },
            { en: "cheese", ru: "сыр" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Употребим наши новые слова в коротких предложениях. Читайте английские предложения вслух,
          отрабатывая произношение:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "We have large **plates**.", ru: "У нас большие тарелки." },
            { en: "Here is your **fork**.", ru: "Вот твоя вилка." },
            { en: "Where is the other **spoon**?", ru: "Где другая ложка?" },
            { en: "This is a nice **salt-pot**.", ru: "Это хорошая солонка." },
            { en: "We have to buy **salt**.", ru: "Мы должны купить соль." },
            {
              en: "I put butter on my **bread**.",
              ru: "Я кладу масло на (свой) хлеб.",
            },
            { en: "Do you like **eggs**?", ru: "Ты любишь яйца?" },
            { en: "A cup without a **saucer**.", ru: "Чашка без блюдца." },
            { en: "This **cheese** is white.", ru: "Этот сыр белый." },
            {
              en: "Give me this **napkin**, please.",
              ru: "Дай мне, пожалуйста, эту салфетку.",
            },
            { en: "Put the bread in the **toaster**.", ru: "Положи хлеб в тостер." },
            {
              en: "These are cheap **egg-cups**.",
              ru: "Это дешёвые подставки для яиц.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вставьте пропущенные слова в английские предложения. Не забывайте о правильном
          произношении:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Поставь (этот) тостер на стол.",
              en: "Put the {{toaster}} on the table.",
            },
            { ru: "Есть шесть тарелок?", en: "Are there six {{plates}}?" },
            {
              ru: "Эти ложки слишком короткие.",
              en: "These {{spoons}} are too short.",
            },
            { ru: "Соль дорогая.", en: "{{Salt}} is expensive." },
            { ru: "Я съедаю яйцо каждый день.", en: "I eat an {{egg}} every day." },
            { ru: "Он не любит сыр.", en: "He doesn’t like {{cheese}}." },
            {
              ru: "(Эти) Подставки для яиц из Англии.",
              en: "The {{egg-cups}} are from England.",
            },
            { ru: "(Эта) Вилка на моей тарелке.", en: "The {{fork}} is on my plate." },
            { ru: "(Эта) Солонка полная.", en: "The {{salt-pot}} is full." },
            { ru: "Я никогда не ем масла.", en: "I never eat {{butter}}." },
            { ru: "(Эти) Блюдца в кухне.", en: "The {{saucers}} are in the kitchen." },
            {
              ru: "(Эта) Салфетка под твоим стулом.",
              en: "The {{napkin}} is under your chair.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Конечно, Вам удастся без труда перевести новые слова с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "масло", en: "{{butter}}" },
            { ru: "ложка", en: "{{spoon}}" },
            { ru: "подставка для яиц", en: "{{egg-cup}}" },
            { ru: "сыр", en: "{{cheese}}" },
            { ru: "соль", en: "{{salt}}" },
            { ru: "вилка", en: "{{fork}}" },
            { ru: "тостер", en: "{{toaster}}" },
            { ru: "блюдце", en: "{{saucer}}" },
            { ru: "солонка", en: "{{salt-pot}}" },
            { ru: "тарелка", en: "{{plate}}" },
            { ru: "салфетка", en: "{{napkin}}" },
            { ru: "яйцо", en: "{{egg}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>Простое настоящее время</strong> (Present Indefinite Tense), примеры использования
          которого мы повторили в предыдущей части урока, употребляется главным образом в четырёх
          случаях:
        </p>
        <p>
          1. Когда мы описываем привычное, регулярно происходящее действие в настоящем, на что могут
          указывать слова: <strong>often, always, usually, sometimes, every day, on Mondays</strong>{" "}
          и т.д.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He **goes** to church on Sundays.",
              ru: "Он *ходит* в церковь по воскресеньям.",
            },
            {
              en: "We always **have breakfast** at eight.",
              ru: "Мы всегда *завтракаем* в восемь.",
            },
            {
              en: "I **go** to work every day.",
              ru: "Я *хожу* на работу каждый день.",
            },
          ]}
        />
        <p>2. Когда мы констатируем факт:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "They **live** in Kharkov.", ru: "Они *живут* в Харькове." },
            { en: "I **like** music.", ru: "Я *люблю* музыку." },
            { en: "Snow **is** white.", ru: "Снег *(есть)* белый." },
          ]}
        />
        <p>
          3. Когда говорим о чём-то, что происходит в данную минуту, если это касается глаголов,
          выражающих чувственное восприятие, эмоциональное состояние или работу мысли, например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I **hear** the radio.", ru: "Я *слышу* радио." },
            { en: "He **loves** your sister.", ru: "Он *любит* твою сестру." },
            { en: "He **thinks** you are a doctor.", ru: "Он *думает*, что ты врач." },
          ]}
        />
        <p>
          4. Когда мы описываем действие, которое будет происходить в ближайшем будущем и чаще всего
          запланировано заранее, например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The boys **start** school on Monday.",
              ru: "Мальчики *пойдут* в школу в понедельник.",
            },
            {
              en: "I **go** to Berlin tonight.",
              ru: "Сегодня вечером я *еду* в Берлин.",
            },
            { en: "Your train **leaves** at 9.30.", ru: "Ваш поезд *отходит* в 9.30." },
          ]}
        />
        <p>
          В таких предложениях в основном используются глаголы, обозначающие движение:{" "}
          <strong>to go, to come, to leave, to start, to finish...</strong>
        </p>
      </Group>
      <Group>
        <p>
          Добавим к нашему запасу слов ещё семь. Обратили ли Вы внимание на то, что в относительно
          короткий срок Вы без особого труда выучили и усвоили употребление многих слов?
        </p>
        <p>Прочтите новые слова вслух и запомните их русское значение:</p>
        <VocabList
          items={[
            { en: "already", ru: "уже" },
            { en: "empty", ru: "пустой" },
            { en: "delicious", ru: "вкусный, прелестный" },
            { en: "fried", ru: "жареный" },
            { en: "fat", ru: "жирный, жир, толстый" },
            { en: "in a hurry", ru: "в спешке" },
            { en: "while", ru: "в то время как; пока" },
          ]}
        />
      </Group>
      <Group>
        <p>И ещё раз в другой последовательности:</p>
        <VocabList
          items={[
            { en: "delicious", ru: "вкусный, прелестный" },
            { en: "already", ru: "уже" },
            { en: "in a hurry", ru: "в спешке" },
            { en: "fried", ru: "жареный" },
            { en: "empty", ru: "пустой" },
            { en: "while", ru: "в то время как; пока" },
            { en: "fat", ru: "жирный, жир, толстый" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Рассмотрим их употребление в предложениях. Как всегда, просим Вас следить за русским
          переводом и произношением:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "These tomatoes are **delicious**.", ru: "Эти помидоры вкусные." },
            { en: "Are they **here** already?", ru: "Они уже здесь?" },
            { en: "Don’t eat **in a hurry**.", ru: "Не ешь в спешке." },
            { en: "He likes **fried** potatoes.", ru: "Он любит жареный картофель." },
            { en: "Your cup is **empty**.", ru: "Твоя чашка пуста." },
            { en: "She smoked **while** I ate.", ru: "Она курила, пока я ел." },
            { en: "Too much **fat** is not good.", ru: "Слишком много жира нехорошо." },
            { en: "Who is that **fat** boy?", ru: "Кто тот толстый парень?" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Самостоятельно употребите новые слова, дополнив английские предложения соответствующими
          выражениями, а затем прочитайте эти предложения вслух:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Тот толстый мужчина слишком много ест.",
              en: "That {{fat}} man eats too much.",
            },
            {
              ru: "Не гуляй во дворе, когда идёт дождь.",
              en: "Don’t walk outside {{while}} it rains.",
            },
            { ru: "Её тарелка пустая?", en: "Is her plate {{empty}}?" },
            { ru: "Я люблю жареную рыбу.", en: "I like {{fried}} fish." },
            { ru: "Ты спешишь? (досл.: Ты в спешке?)", en: "Are you {{in a hurry}}?" },
            { ru: "Она уже встала.", en: "She has {{already}} got up." },
            { ru: "(Этот) Сыр вкусный.", en: "The cheese is {{delicious}}." },
            { ru: "В нём (сыре) много жира?", en: "Is there much {{fat}} in it?" },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите новые выражения с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "в спешке", en: "{{in a hurry}}" },
            { ru: "пустой", en: "{{empty}}" },
            { ru: "вкусный, прелестный", en: "{{delicious}}" },
            { ru: "жареный", en: "{{fried}}" },
            { ru: "в то время как; пока", en: "{{while}}" },
            { ru: "жирный, жир, толстый", en: "{{fat}}" },
            { ru: "уже", en: "{{already}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Как Вы уже не раз могли убедиться, притяжательное местоимение обычно стоит перед
            существительным, например:
          </em>
        </p>
        <p>
          <strong>my</strong> car　 <strong>his</strong> house　 <strong>its</strong> windows　{" "}
          <strong>your</strong> pens
          <br />
          <strong>your</strong> parents　 <strong>her</strong> books　 <strong>our</strong> office　{" "}
          <strong>their</strong> socks
        </p>
        <p>
          <em>
            Однако притяжательное местоимение в предложении может употребляться и самостоятельно
            (например, после одной из форм глагола <strong>to be</strong>).
          </em>
        </p>
        <p>
          В этой самостоятельной функции притяжательные местоимения (за исключением одного) имеют
          особую форму:
        </p>
        <VocabList
          items={[
            { en: "mine", ru: "мой, моя, моё, мои" },
            { en: "yours", ru: "твой, твоя, твоё, твои" },
            { en: "his", ru: "его" },
            { en: "hers", ru: "её" },
            { en: "ours", ru: "наш, наша, наше, наши" },
            { en: "yours", ru: "ваш, ваша, ваше, ваши" },
            { en: "theirs", ru: "их" },
          ]}
        />
        <p>
          Обратите внимание, что <strong>its</strong> не образует самостоятельной формы такого типа.
        </p>
        <p>
          This is <strong>my</strong> car.　The car <u>is</u> <strong>mine</strong>.<br />
          It is <strong>our</strong> office.　The office <u>is</u> <strong>ours</strong>.
        </p>
      </Group>
      <Group>
        <p>Запомните произношение этих местоимений:</p>
        <p>mine　yours　hers　ours　theirs</p>
      </Group>
      <Group>
        <p>
          А вот примеры употребления самостоятельных притяжательных местоимений. Будьте внимательны
          к переводу и не забывайте о работе над произношением:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "This bicycle is **mine**.", ru: "Этот велосипед *мой*." },
            { en: "Is that book **yours**?", ru: "Та книга *твоя*?" },
            { en: "Those pens are **his**.", ru: "Те ручки *его*." },
            { en: "That coat is **hers**.", ru: "То пальто *её*." },
            { en: "(The) apples are **ours**.", ru: "Эти яблоки *наши*." },
            { en: "Are these cigarettes **yours**?", ru: "Эти сигареты *Ваши*?" },
            { en: "They are **theirs**.", ru: "Они *их*." },
          ]}
        />
      </Group>
      <Group>
        <p>Дополните английские предложения соответствующими притяжательными местоимениями:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Эти часы *его*.", en: "This clock is {{his}}." },
            { ru: "Тот автомобиль *её*?", en: "Is that car {{hers}}?" },
            { ru: "Те чашки *Ваши*.", en: "Those cups are {{yours}}." },
            { ru: "Эти письменные столы *их*.", en: "These desks are {{theirs}}." },
            { ru: "Эти деньги *мои*.", en: "This money is {{mine}}." },
            { ru: "Те коты *наши*.", en: "Those cats are {{ours}}." },
            { ru: "Эти туфли *твои*.", en: "These shoes are {{yours}}" },
          ]}
        />
      </Group>
      <Group>
        <p>В конце этой части урока ещё несколько новых глаголов в их трех основных формах:</p>
        <p>
          <em>а) правильные</em>
        </p>
        <table>
          <tbody>
            <tr>
              <td>to boil - кипеть, кипятить, варить</td>
              <td>boiled</td>
              <td>boiled</td>
            </tr>
            <tr>
              <td>to use - использовать, пользоваться</td>
              <td>used</td>
              <td>used</td>
            </tr>
            <tr>
              <td>to pour - наливать, вливать</td>
              <td>poured</td>
              <td>poured</td>
            </tr>
            <tr>
              <td>to pass - подавать, передавать</td>
              <td>passed</td>
              <td>passed</td>
            </tr>
          </tbody>
        </table>
        <p>
          <em>б) неправильные</em>
        </p>
        <table>
          <tbody>
            <tr>
              <td>to say - сообщать, сказать, говорить</td>
              <td>said</td>
              <td>said</td>
            </tr>
            <tr>
              <td>to tell - рассказывать, говорить</td>
              <td>told</td>
              <td>told</td>
            </tr>
            <tr>
              <td>to send - высылать, отправлять</td>
              <td>sent</td>
              <td>sent</td>
            </tr>
            <tr>
              <td>to leave - уезжать, отходить, выходить, покидать</td>
              <td>left</td>
              <td>left</td>
            </tr>
          </tbody>
        </table>
      </Group>
      <Group>
        <p>Рассмотрим примеры их употребления. Читайте вслух:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "They have **left**.", ru: "Они *уехали*." },
            { en: "She **boiled** eggs.", ru: "Она *варила* (готовила) яйца." },
            { en: "Have you **sent** a letter?", ru: "Ты *отправила* письмо?" },
            { en: "I **sent** it yesterday.", ru: "Я *послала* его вчера." },
            { en: "We have **used** it.", ru: "Мы это *использовали*." },
            { en: "He **poured** out the coffee.", ru: "Он *разлил* (этот) кофе." },
            { en: "**Pass** the sugar, please.", ru: "*Передай*, пожалуйста, сахар." },
            {
              en: "She **said** it was too late. (*согласование времён*)",
              ru: "Она *сказала*, что слишком поздно.",
            },
            { en: "Have you **told** your father?", ru: "Ты *рассказал* своему отцу?" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Заполните пропуски в английских предложениях соответствующими глаголами. Вы помните о
          постоянном чтении вслух? Это улучшит Ваше произношение!
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Ты *разлил* чай?", en: "Have you {{poured}} out the tea?" },
            {
              ru: "Они *пользовались* плохими ручками.",
              en: "They {{used}} bad pens.",
            },
            { ru: "Она *передала* соль?", en: "Has she {{passed}} the salt?" },
            { ru: "Я *вышел* в восемь.", en: "I {{left}} at eight (o’clock)." },
            { ru: "Он *покинул* её.", en: "He has {{left}} her." },
            { ru: "Я этого *не говорила*.", en: "I didn’t {{say}} that." },
            {
              ru: "Она давно *выслала* деньги.",
              en: "She {{sent}} the money long ago.",
            },
            {
              ru: "Он *рассказал* нам всё, что знал.",
              en: "He {{told}} us all he knew.",
            },
            { ru: "Я *сварил* их.", en: "I have {{boiled}} them." },
            { ru: "Мы *выслали* цветы.", en: "We have {{sent}} flowers." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Предложения этого упражнения помогут Вам закрепить все изученные правила этой части урока.
          Переведите с русского на английский:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Вы использовали слишком много соли.",
              en: "{{You used too much salt.}}",
            },
            { ru: "Она сказала это в спешке.", en: "{{She said it in a hurry.}}" },
            { ru: "Они уже вышли?", en: "{{Have they left already?}}" },
            {
              ru: "Они послали нам несколько писем.",
              en: "{{They have sent us a few letters.}}",
            },
            { ru: "(Эта) Солонка пуста.", en: "{{The salt-pot is empty.}}" },
            {
              ru: "Она наливала чай, пока я варил яйцо.",
              en: "{{She poured the tea while I boiled an egg.}}",
            },
            {
              ru: "Разве эта жареная рыба не вкусная?",
              en: "{{Isn’t this fried fish delicious?}}",
            },
            {
              ru: "Говорила ли я тебе, что ты слишком толстый?",
              en: "{{Have I told you you are too fat?}}",
            },
            {
              ru: "Мы выслали (эти) книги в прошлом месяце.",
              en: "{{We sent the books last month.}}",
            },
            {
              ru: "Они едят на завтрак сыр.",
              en: "{{They eat cheese for breakfast.}}",
            },
            {
              ru: "Твоя салфетка на (твоей) тарелке.",
              en: "{{Your napkin is on your plate.}}",
            },
            { ru: "Эти вилки наши?", en: "{{Are these forks ours?}}" },
          ]}
        />
      </Group>
    </>
  );
}
