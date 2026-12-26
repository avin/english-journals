import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson13Part2() {
  return (
    <>
      <h2>УРОК 13. ЧАСТЬ ВТОРАЯ</h2>
      <Group>
        <p>Как всегда, очередную часть урока начнем с изучения новых слов.</p>
        <p>Читайте их вслух и запомните русское значение:</p>
        <VocabList
          items={[
            { en: "arm", ru: "рука" },
            { en: "knee", ru: "колено" },
            { en: "toe", ru: "палец на ноге" },
            { en: "nail", ru: "ноготь" },
            { en: "finger", ru: "палец на руке" },
            { en: "belly", ru: "живот" },
            { en: "chest", ru: "грудная клетка, грудь" },
            { en: "elbow", ru: "локоть" },
            { en: "wrist", ru: "запястье" },
            { en: "wrist-watch", ru: "наручные часы" },
            { en: "back", ru: "спина" },
            { en: "shoulders", ru: "плечи" },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь в другой последовательности:</p>
        <VocabList
          items={[
            { en: "wrist-watch", ru: "наручные часы" },
            { en: "elbow", ru: "локоть" },
            { en: "finger", ru: "палец на руке" },
            { en: "knee", ru: "колено" },
            { en: "shoulders", ru: "плечи" },
            { en: "wrist", ru: "запястье" },
            { en: "chest", ru: "грудная клетка, грудь" },
            { en: "nail", ru: "ноготь" },
            { en: "arm", ru: "рука" },
            { en: "back", ru: "спина" },
            { en: "toe", ru: "палец на ноге" },
            { en: "belly", ru: "живот" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Рассмотрите использование новых слов в предложениях. Проследите за их русским значением и
          не забывайте о произношении:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "You have long **arms**.", ru: "У тебя длинные руки." },
            {
              en: "She was on her **knees**.",
              ru: "Она стояла (досл.: была) на коленях.",
            },
            { en: "We have ten **toes**.", ru: "У нас десять пальцев (на ногах)." },
            {
              en: "He has to cut his **nails**.",
              ru: "Он должен обрезать свои ногти.",
            },
            {
              en: "I can’t use this **finger**.",
              ru: "Я не могу пользоваться этим пальцем.",
            },
            {
              en: "I put my hand on my **belly**.",
              ru: "Я кладу (свою) руку на (свой) живот.",
            },
            {
              en: "There is much hair on his **chest**.",
              ru: "На его грудной клетке много волос.",
            },
            { en: "Show me your **elbow**.", ru: "Покажи мне (досл.: твой) локоть." },
            { en: "I have cut my **wrist**.", ru: "Я порезал своё запястье." },
            { en: "This **wrist-watch** is hers.", ru: "Эти наручные часы её." },
            { en: "Your **back** is white.", ru: "Твоя спина белая." },
            {
              en: "Put the chair on my **shoulders**.",
              ru: "Поставь мне на плечи (этот) стул.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Заполните пропуски в английских предложениях и поупражняйтесь в произношении:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Она положила свои *локти* на стол.",
              en: "She put her {{elbows}} on the table.",
            },
            {
              ru: "Солнце светит на мой *живот*.",
              en: "The sun shines on my {{belly}}.",
            },
            { ru: "Содержи свои *ногти* короткими.", en: "Keep your {{nails}} short." },
            {
              ru: "(Этот) Кот был на моих *коленях*.",
              en: "The cat was on my {{knees}}.",
            },
            {
              ru: "Она беспокоится о его *руке*.",
              en: "She worries about his {{arm}}.",
            },
            {
              ru: "Она лежала (была) на (своей) *спине*.",
              en: "She was on her {{back}}.",
            },
            { ru: "Используй свои *плечи*.", en: "Use your {{shoulders}}." },
            {
              ru: "Это дешёвые *наручные часы*.",
              en: "This is a cheap {{wrist-watch}}.",
            },
            { ru: "Твоя *грудь* коричневая.", en: "Your {{chest}} is brown." },
            {
              ru: "Ты можешь это сделать своими *пальцами*?",
              en: "Can you do it with your {{fingers}}?",
            },
            {
              ru: "Я хочу увидеть твоё *запястье*.",
              en: "I want to see your {{wrist}}.",
            },
            {
              ru: "У собаки тоже есть *пальцы на ногах*?",
              en: "Does a dog have {{toes}} too?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Наверное, Вы уже запомнили новые слова? Переведите с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "палец на руке", en: "{{finger}}" },
            { ru: "колено", en: "{{knee}}" },
            { ru: "запястье", en: "{{wrist}}" },
            { ru: "локоть", en: "{{elbow}}" },
            { ru: "рука", en: "{{arm}}" },
            { ru: "палец на ноге", en: "{{toe}}" },
            { ru: "грудная клетка", en: "{{chest}}" },
            { ru: "наручные часы", en: "{{wrist-watch}}" },
            { ru: "спина", en: "{{back}}" },
            { ru: "плечи", en: "{{shoulders}}" },
            { ru: "ноготь", en: "{{nail}}" },
            { ru: "живот", en: "{{belly}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>Добавим к уже знакомым вопросительным местоимениям ещё одно:</em>
        </p>
        <p>
          <strong>Whose</strong> - чей
        </p>
        <p>
          <em>Познакомимся с его употреблением:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "**Whose** money is this?", ru: "Чьи это деньги?" },
            { en: "**Whose** friends have you seen?", ru: "Чьих друзей ты видел?" },
            { en: "**Whose** car is cheap?", ru: "Чей автомобиль дешёвый?" },
            { en: "**Whose** dog is this?", ru: "Чья это собака?" },
            { en: "**Whose** books are these?", ru: "Чьи это книги?" },
            { en: "**Whose** office have you visited?", ru: "Чей офис ты посетил?" },
            { en: "**Whose** son is a doctor?", ru: "Чей сын врач?" },
          ]}
        />
        <p>
          <strong>Whose</strong> - <em>чей, чья, чьё, чьи</em> - это притяжательная форма
          вопросительного местоимения <strong>who</strong> <em>кто?</em>
        </p>
      </Group>
      <Group>
        <p>А вот пять новых часто употребляемых слов. Прочтите их вслух и запомните значение:</p>
        <VocabList
          items={[
            { en: "because", ru: "потому что; так как" },
            { en: "electric", ru: "электрический" },
            { en: "tired", ru: "усталый, уставший" },
            { en: "sweet", ru: "сладкий" },
            { en: "only", ru: "только, единственный" },
          ]}
        />
      </Group>
      <Group>
        <p>Употребим новые слова в коротких предложениях. Читайте вслух!</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I open the door **because** I want to go out.",
              ru: "Я открываю дверь, *потому что* хочу выйти.",
            },
            {
              en: "Do they have **electric** tools?",
              ru: "У них есть *электрические* инструменты?",
            },
            { en: "I am **tired**.", ru: "Я *устал(а)*." },
            { en: "Sugar is **sweet**.", ru: "Сахар *сладкий*." },
            { en: "You have **only** one apple.", ru: "У тебя *только* одно яблоко." },
            { en: "This is her **only** brother.", ru: "Это её *единственный* брат." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Поработайте с новыми словами самостоятельно: заполните пропуски в английских предложениях
          соответствующими словами. Вы помните о произношении?
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Эти яблоки *сладкие*?", en: "Are these apples {{sweet}}?" },
            {
              ru: "У нас есть *электрический* тостер.",
              en: "We have an {{electric}} toaster.",
            },
            { ru: "Это моя *единственная* ручка.", en: "This is my {{only}} pen." },
            {
              ru: "Почему он вчера был *уставшим*?",
              en: "Why was he {{tired}} yesterday?",
            },
            {
              ru: "*Потому что* поезд опоздал.",
              en: "{{Because}} the train was late.",
            },
            { ru: "Есть *только* две овцы.", en: "There are {{only}} two sheep." },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь переведите новые слова на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "электрический", en: "{{electric}}" },
            { ru: "усталый, уставший", en: "{{tired}}" },
            { ru: "потому что; так как", en: "{{because}}" },
            { ru: "сладкий", en: "{{sweet}}" },
            { ru: "только, единственный", en: "{{only}}" },
          ]}
        />
      </Group>
      <Group>
        <p>Запомните еще несколько новых глаголов в их трёх основных формах:</p>
        <p>
          <em>а) правильные</em>
        </p>
        <table>
          <tbody>
            <tr>
              <td>to taste - отведать (на вкус), пробовать</td>
              <td>tasted</td>
              <td>tasted</td>
            </tr>
          </tbody>
        </table>
        <p>
          <em>б) неправильные</em>
        </p>
        <table>
          <tbody>
            <tr>
              <td>to feel - чувствовать</td>
              <td>felt</td>
              <td>felt</td>
            </tr>
            <tr>
              <td>to begin - начинать</td>
              <td>began</td>
              <td>begun</td>
            </tr>
            <tr>
              <td>to build - строить</td>
              <td>built</td>
              <td>built</td>
            </tr>
            <tr>
              <td>to catch - ловить</td>
              <td>caught</td>
              <td>caught</td>
            </tr>
            <tr>
              <td>to fall - падать</td>
              <td>fell</td>
              <td>fallen</td>
            </tr>
          </tbody>
        </table>
      </Group>
      <Group>
        <p>А вот примеры их употребления. Читайте вслух и следите за их русским переводом:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "Have you **tasted** this?", ru: "Ты это пробовал?" },
            { en: "It **tastes** sweet.", ru: "Это - сладкое на вкус." },
            { en: "How do you **feel**?", ru: "Как ты себя чувствуешь?" },
            { en: "We **began** to smile.", ru: "Мы начали улыбаться." },
            { en: "Who **has built** this house?", ru: "Кто построил этот дом?" },
            {
              en: "I **can’t feel** my toes.",
              ru: "Я не чувствую (досл.: не могу чувствовать) пальцев ног.",
            },
            { en: "They **caught** five birds.", ru: "Они поймали пять птиц." },
            {
              en: "He **has caught** the bus.",
              ru: "Он успел (досл.: поймал) на автобус.",
            },
            {
              en: "The ashtray **fell** from the table.",
              ru: "(Эта) Пепельница упала со стола.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь выберите соответствующие формы глаголов для следующих предложений. Дополненные ими
          предложения читайте вслух:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Он *построил* этот офис.", en: "He {{built}} this office." },
            {
              ru: "Я никогда не *чувствовал* себя лучше.",
              en: "I have never {{felt}} better.",
            },
            { ru: "(Этот) Ребёнок *упал*.", en: "The child has {{fallen}}." },
            { ru: "Эта вода сладкая *на вкус*.", en: "This water {{tastes}} sweet." },
            { ru: "Она *начала*.", en: "She has {{begun}}." },
            {
              ru: "Прошлой ночью мы *успели* на трамвай.",
              en: "We {{caught}} a tram last night.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Выучим два английских выражения:</p>
        <p>
          <strong>to be hungry</strong>
          <br />
          <strong>to be thirsty</strong>
        </p>
        <p>
          Первое из них означает <em>быть голодным</em>, второе -{" "}
          <em>быть жаждущим, испытывать жажду, хотеть пить</em>.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "He is hungry.", ru: "Он голоден." },
            { en: "We are thirsty.", ru: "Нам хочется пить. (Мы испытываем жажду.)" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Английское слово <strong>another</strong> имеет два значения: <em>другой</em> и{" "}
          <em>ещё один</em>, например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We work at **another** office.",
              ru: "Мы работаем в *другом* офисе.",
            },
            {
              en: "Do you want **another** cup of tea?",
              ru: "Хочешь *ещё одну* чашку чая?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Мы уже знаем, что <strong>простое настоящее</strong> (Present Simple) время выражает с
            глаголами чувственного восприятия действие, которое происходит в данный момент, в
            настоящее время, например:
          </em>
        </p>
        <p>
          We <strong>see</strong> him through the window.
        </p>
        <p>
          <em>
            Но, если мы хотим описать действие, происходящее в данный момент (<strong>now</strong>),
            и подчеркнуть, что это действие протекает в момент речи, часто используется настоящее
            длительное время - <strong>Present Continuous Tense</strong>.
          </em>
        </p>
        <p>
          Настоящее длительное время образуется при помощи вспомогательного глагола{" "}
          <strong>to be</strong> в настоящем времени (<strong>am, is, are</strong>) и основного
          смыслового глагола с окончанием <strong>-ing</strong>.
        </p>
        <p>
          <em>
            При произношении этого окончания <strong>g</strong> исчезает, а согласный{" "}
            <strong>n</strong> произносится «в нос» (аналогично тому, как произносятся{" "}
            <strong>sing, bring, thing</strong> и др.).
          </em>
        </p>
        <p>А вот примеры:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "We **are working**.", ru: "Мы *работаем*." },
            { en: "She **is walking**.", ru: "Она *гуляет*." },
            { en: "They **are waiting**.", ru: "Они *ждут*." },
            { en: "What **are** you **doing**?", ru: "Что ты *делаешь*?" },
            { en: "I **am reading**.", ru: "Я *читаю*." },
            { en: "He **is smoking**.", ru: "Он *курит*." },
            { en: "She **is writing**.", ru: "Она *пишет*." },
            { en: "They **are talking**.", ru: "Они *разговаривают*." },
            { en: "He **is eating**.", ru: "Он *ест*." },
            { en: "What **are** you **making**?", ru: "Что ты *делаешь*?" },
            { en: "She **is parking** the car.", ru: "Она *паркует* машину." },
          ]}
        />
        <p>
          Это время может употребляться не во всех случаях и не со всеми глаголами. Об этом мы
          поговорим в следующих уроках.
        </p>
      </Group>
      <Group>
        <p>Употребите глаголы в длительном времени. Это совсем несложно!</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Они *строят* офис.", en: "They {{are building}} an office." },
            { ru: "Она *наливает* чай.", en: "She {{is pouring}} tea." },
            { ru: "Мы *сидим* на полу.", en: "We {{are sitting}} on the floor." },
            { ru: "Она *поёт* песню.", en: "She {{is singing}} a song." },
            { ru: "Ты *пьёшь* воду?", en: "{{Are}} you {{drinking}} water?" },
            { ru: "Она *показывает* свои туфли.", en: "She {{is showing}} her shoes." },
            { ru: "Мы *слушаем* музыку.", en: "We {{are listening}} to the music." },
            { ru: "Он меня *ищет*.", en: "He {{is looking}} for me." },
            { ru: "Солнце *светит*.", en: "The sun {{is shining}}." },
            { ru: "Дождь *не идёт*.", en: "It {{isn’t raining}}." },
            { ru: "Он *ведёт* машину.", en: "He {{is driving}} a car." },
            { ru: "Они *встают*.", en: "They {{are getting}} up." },
            { ru: "Мы *уходим*.", en: "We {{are leaving}}." },
            { ru: "Я *пользуюсь* его инструментами.", en: "I {{am using}} his tools." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Работая с примерами предыдущего упражнения, Вы, вероятно, заметили, что при добавлении{" "}
          <strong>-ing</strong> в основном смысловом глаголе происходят изменения на письме:
        </p>
        <p>
          1. В односложных глаголах с одной конечной согласной после одной ударной гласной эта
          согласная обычно удваивается (кроме w, x и y), например:
        </p>
        <p>
          set - setting　stop - stopping
          <br />
          get - getting　cut - cutting.
        </p>
        <p>
          2. В большинстве глаголов, оканчивающихся на немую <strong>-e</strong>, перед{" "}
          <strong>-ing</strong> она выпадает, например:
        </p>
        <p>
          smoke - smoking　make - making
          <br />
          write - writing　leave - leaving.
        </p>
      </Group>
      <Group>
        <p>
          И снова, как обычно, в конце урока обобщающее упражнение. Оно позволит Вам оценить степень
          усвоения материала перед тем, как приступать к домашнему заданию.
        </p>
        <p>Переведите с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Им нравится сыр.", en: "{{They like cheese.}}" },
            { ru: "Это масло слишком жирное.", en: "{{This butter is too fatty.}}" },
            {
              ru: "Мы всегда пользуемся этими ложками.",
              en: "{{We always use these spoons.}}",
            },
            { ru: "Те тарелки Ваши?", en: "{{Are those plates yours?}}" },
            { ru: "(Эта) Пустая чашка моя.", en: "{{The empty cup is mine.}}" },
            { ru: "Тебе нравятся варёные яйца?", en: "{{Do you like boiled eggs?}}" },
            {
              ru: "Он покинул (этот) дом в спешке.",
              en: "{{He left the house in a hurry.}}",
            },
            {
              ru: "Эти жареные картофелины приятны на вкус.",
              en: "{{These fried potatoes taste good.}}",
            },
            { ru: "Он обрезает (свои) ногти.", en: "{{He is cutting his nails.}}" },
            { ru: "Она голодна.", en: "{{She is hungry.}}" },
            {
              ru: "Сделай это, пока я наливаю кофе.",
              en: "{{Do it while I pour the coffee.}}",
            },
            {
              ru: "Ты можешь подождать ещё год?",
              en: "{{Can you wait another year?}}",
            },
            {
              ru: "Твои наручные часы упали на пол.",
              en: "{{Your wrist-watch has fallen to the floor.}}",
            },
            { ru: "Он теперь чувствует себя лучше.", en: "{{He feels better now.}}" },
            { ru: "У Вас жажда? (Вы хотите пить?)", en: "{{Are you thirsty?}}" },
            { ru: "Эти помидоры вкусные.", en: "{{These tomatoes are delicious.}}" },
            { ru: "Они ждут нас?", en: "{{Are they waiting for us?}}" },
            {
              ru: "Почему ты не пользуешься салфеткой?",
              en: "{{Why don’t you use a napkin?}}",
            },
            {
              ru: "Не клади (свои) локти на стол.",
              en: "{{Don’t put your elbows on the table.}}",
            },
            {
              ru: "Он сказал, что устал. (*согласование времен*)",
              en: "{{He said he was tired.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>И наконец, поупражняемся в произношении одинаковых звуков в разных английских словах.</p>
        <p>Читайте построчно вслух:</p>
        <p>
          b<u>oo</u>k - l<u>oo</u>k - p<u>u</u>t - g<u>oo</u>d<br />t<u>a</u>ste - pl<u>a</u>
          te - l<u>a</u>te - d<u>a</u>te - <u>eigh</u>t<br />p<u>our</u> - <u>or</u> - f<u>or</u>k -
          fl
          <u>oo</u>r - d<u>oo</u>r<br />b<u>oi</u>l - b<u>oy</u>
          <br />
          wh<u>i</u>le - fr<u>ie</u>d - t<u>i</u>red - wh<u>y</u> - sk<u>y</u>
        </p>
      </Group>
    </>
  );
}
