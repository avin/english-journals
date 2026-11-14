import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson18Part1() {
  return (
    <>
      <h2>УРОК 18. ЧАСТЬ ПЕРВАЯ</h2>
      <Group>
        <p>
          Выучим новые слова, необходимые нам в домашнем хозяйстве. Читайте их вслух, обращая
          внимание произношение:
        </p>
        <VocabList
          items={[
            { en: "towel", ru: "полотенце" },
            { en: "bucket", ru: "ведро" },
            { en: "fridge", ru: "холодильник" },
            { en: "mop", ru: "швабра" },
            { en: "sink", ru: "раковина" },
            { en: "tile", ru: "кафель" },
            { en: "gas-cooker", ru: "газовая плита" },
            { en: "tap", ru: "кран" },
            { en: "cupboard", ru: "буфет, шкаф для посуды" },
            { en: "rubbish-bin", ru: "корзина для мусора" },
            { en: "saucepan", ru: "кастрюля" },
            { en: "oven", ru: "духовка" },
            { en: "wire", ru: "проволока, провод" },
          ]}
        />
      </Group>
      <Group>
        <p>Проследим за значением слов в другой последовательности:</p>
        <VocabList
          items={[
            { en: "tap", ru: "кран" },
            { en: "oven", ru: "духовка" },
            { en: "fridge", ru: "холодильник" },
            { en: "tile", ru: "кафель" },
            { en: "gas-cooker", ru: "газовая плита" },
            { en: "saucepan", ru: "кастрюля" },
            { en: "sink", ru: "раковина" },
            { en: "bucket", ru: "ведро" },
            { en: "cupboard", ru: "буфет, шкаф для посуды" },
            { en: "towel", ru: "полотенце" },
            { en: "rubbish-bin", ru: "корзина для мусора" },
            { en: "mop", ru: "швабра" },
            { en: "wire", ru: "проволока, провод" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Приведём примеры употребления этих слов. Просим читать вслух и следить за русским
          переводом:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "Are these towels clean?", ru: "Эти полотенца чистые?" },
            {
              en: "We keep meat in the fridge.",
              ru: "Мы храним (держим) мясо в холодильнике.",
            },
            { en: "All the cupboards are full.", ru: "Все буфеты заполнены." },
            { en: "I’m looking for the saucepan.", ru: "Я ищу кастрюлю." },
            { en: "Where have you left the mop?", ru: "Где ты оставила швабру?" },
            { en: "Put those cups into the sink.", ru: "Положи чашки в раковину." },
            {
              en: "Do they stock gas-cookers?",
              ru: "У них есть на складе газовые плиты?",
            },
            { en: "Put them in the oven.", ru: "Положи их в духовку." },
            { en: "Bring me a bucket, please.", ru: "Пожалуйста, принеси мне ведро!" },
            { en: "Water comes out of the tap.", ru: "Вода течёт из крана." },
            { en: "Is the rubbish-bin empty?", ru: "Корзина для мусора пустая?" },
            { en: "We want tiles on the walls.", ru: "Мы хотим кафель на стенах." },
            {
              en: "I need a wire to switch on a radio.",
              ru: "Мне нужен провод, чтобы включить радио.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Заполните пропуски в английских предложениях, употребив новые слова:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Мы моем пол шваброй.", en: "We clean the floor with a {{mop}}." },
            {
              ru: "Корзина для мусора была упакована.",
              en: "The {{rubbish-bin}} was wrapped up.",
            },
            { ru: "У них два крана.", en: "They have two {{taps}}." },
            {
              ru: "В том ведре что-то есть?",
              en: "Is there anything in that {{bucket}}?",
            },
            { ru: "Холодильник очень полезен.", en: "A {{fridge}} is very useful." },
            { ru: "Газовая плита тяжёлая.", en: "The {{gas-cooker}} is heavy." },
            { ru: "Тарелки в раковине.", en: "The plates are in the {{sink}}." },
            { ru: "Мне нравится коричневый кафель.", en: "I like brown {{tiles}}." },
            {
              ru: "Кастрюля недостаточно большая.",
              en: "The {{saucepan}} is not large enough.",
            },
            {
              ru: "Ты смотрела в шкафах для посуды?",
              en: "Have you looked in the {{cupboards}}?",
            },
            { ru: "Дай мне несколько полотенец.", en: "Give me some {{towels}}." },
            {
              ru: "Пекарь кладет хлеб в духовку.",
              en: "The baker puts the bread into the {{oven}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Вы уже усвоили новые слова? Переведите с русского языка на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "корзина для мусора", en: "{{rubbish-bin}}" },
            { ru: "духовка", en: "{{oven}}" },
            { ru: "полотенце", en: "{{towel}}" },
            { ru: "швабра", en: "{{mop}}" },
            { ru: "буфет", en: "{{cupboard}}" },
            { ru: "газовая плита", en: "{{gas-cooker}}" },
            { ru: "кастрюля", en: "{{saucepan}}" },
            { ru: "кран", en: "{{tap}}" },
            { ru: "раковина", en: "{{sink}}" },
            { ru: "кафель", en: "{{tile}}" },
            { ru: "ведро", en: "{{bucket}}" },
            { ru: "холодильник", en: "{{fridge}}" },
            { ru: "проволока, провод", en: "{{wire}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Вернемся к теме наречий. Определенная группа наречий в английском языке имеет такую же
            форму, что и прилагательные с тем же значением. Сравните:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            { en: "a monthly visit", ru: "ежемесячное посещение" },
            {
              en: "She visits me monthly.",
              ru: "Она навещает меня каждый месяц. (досл.: ежемесячно)",
            },
            { en: "a late bus", ru: "поздний автобус" },
            { en: "She came late.", ru: "Она пришла поздно." },
            { en: "a wide street", ru: "широкая улица" },
            { en: "The door was wide open.", ru: "Дверь была широко открыта." },
            { en: "the early afternoon", ru: "раннее послеполуденное время" },
            { en: "She left early.", ru: "Она вышла рано." },
            { en: "a hard job", ru: "тяжелый труд" },
            { en: "We work hard.", ru: "Мы тяжело работаем." },
          ]}
        />
        <p>
          <em>
            Наречия <strong>cheap</strong> и <strong>wide</strong> могут также иметь форму с
            окончанием -ly: <strong>cheaply</strong> и <strong>widely</strong>.
          </em>
        </p>
      </Group>
      <Group>
        <p>Еще ряд новых слов:</p>
        <VocabList
          items={[
            { en: "insulated", ru: "изолированный" },
            { en: "to let", ru: "сдавать внаём" },
            { en: "for sale", ru: "на продажу" },
            { en: "usually", ru: "обычно" },
            { en: "out of order", ru: "испорченный" },
            { en: "greasy", ru: "жирный (сальный)" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь проследите за употреблением этих слов на примерах, одновременно уделяя внимание
          произношению:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "Is this wire insulated?", ru: "Этот провод изолированный?" },
            {
              en: "My sister’s house is for sale.",
              ru: "Дом моей сестры выставлен на продажу.",
            },
            { en: "The fridge is out of order.", ru: "Холодильник испорчен." },
            {
              en: "The greasy plates are cleaned.",
              ru: "Жирные тарелки вымыты. (досл.: почищены)",
            },
            { en: "There are few rooms to let.", ru: "Мало комнат сдается внаём." },
            { en: "He usually leaves early.", ru: "Он обычно уходит рано." },
          ]}
        />
      </Group>
      <Group>
        <p>
          И вновь самостоятельно поработайте с новыми словами. Заполните пропуски в английских
          предложениях:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Вряд ли есть дома для продажи.",
              en: "There are hardly any houses {{for sale}}.",
            },
            { ru: "Их тостер испорчен.", en: "Their toaster is {{out of order}}." },
            { ru: "Духовка очень жирная.", en: "The oven is very {{greasy}}." },
            {
              ru: "Сдаются ли какие-то дома внаём?",
              en: "Are there any houses {{to let}}?",
            },
            { ru: "Это обычно доставляется.", en: "It is {{usually}} delivered." },
            {
              ru: "Изолированные провода дороже.",
              en: "{{Insulated}} wires are more expensive.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Новых слов было не так много. Вы, конечно, их помните. Просим перевести на английский:
        </p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "сдавать внаём", en: "{{to let}}" },
            { ru: "изолированный", en: "{{insulated}}" },
            { ru: "жирный", en: "{{greasy}}" },
            { ru: "обычно", en: "{{usually}}" },
            { ru: "испорченный", en: "{{out of order}}" },
            { ru: "на продажу", en: "{{for sale}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Неопределенное наречие <strong>somewhere</strong> - где-то обычно употребляется в
            утвердительных предложениях, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[{ en: "I have left it somewhere.", ru: "Я это где-то оставил." }]}
        />
        <p>
          <em>
            В вопросительных и отрицательных предложениях обычно употребляется{" "}
            <strong>anywhere</strong> — где-нибудь, куда-нибудь; никуда, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "Have you seen it anywhere?", ru: "Ты где-нибудь это видел?" },
            { en: "I can’t find it anywhere.", ru: "Я нигде не могу это найти." },
          ]}
        />
        <p>
          <em>
            Как и в предыдущих примерах такого типа, <strong>not anywhere</strong> означает нигде,
            никуда, и часто заменяется словом <strong>nowhere</strong>, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[{ en: "I can find it nowhere.", ru: "Я нигде не могу это найти." }]}
        />
      </Group>
      <Group>
        <p>Добавим еще ряд глаголов в трех основных формах:</p>
        <table>
          <tbody>
            <tr>
              <td>to mop — вытирать</td>
              <td>mopped</td>
              <td>mopped</td>
            </tr>
            <tr>
              <td>to iron — гладить</td>
              <td>ironed</td>
              <td>ironed</td>
            </tr>
            <tr>
              <td>to dust — вытирать пыль</td>
              <td>dusted</td>
              <td>dusted</td>
            </tr>
            <tr>
              <td>to peel — (по)чистить (фрукты, овощи)</td>
              <td>peeled</td>
              <td>peeled</td>
            </tr>
            <tr>
              <td>to empty — опорожнять, опустошать, вытряхивать</td>
              <td>emptied</td>
              <td>emptied</td>
            </tr>
            <tr>
              <td>to turn off — выключать, закручивать (кран)</td>
              <td>turned</td>
              <td>turned</td>
            </tr>
            <tr>
              <td>to turn on — включать, откручивать (кран)</td>
              <td>turned</td>
              <td>turned</td>
            </tr>
          </tbody>
        </table>
      </Group>
      <Group>
        <p>
          Проследите за их употреблением в предложениях. Не забывайте о произношении. Читайте вслух:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "They mopped the kitchen floor.", ru: "Они вытерли пол в кухне." },
            { en: "Have you ironed the shirts?", ru: "Ты погладил сорочки?" },
            { en: "We dusted the chairs.", ru: "Мы вытерли стулья от пыли." },
            { en: "He has peeled potatoes.", ru: "Он почистил картофель." },
            { en: "She emptied the ashtrays.", ru: "Она вытряхнула пепельницы." },
            { en: "I have turned off the radio.", ru: "Я выключил радио." },
            { en: "He has turned on the television.", ru: "Он включил телевизор." },
            { en: "Have you mopped it?", ru: "Ты это протёрла?" },
            { en: "We ironed fewer shirts.", ru: "Мы погладили меньше сорочек." },
            { en: "Have you dusted everything?", ru: "Ты все протер от пыли?" },
            {
              en: "He has emptied the rubbish-bin.",
              ru: "Он опорожнил корзину для мусора.",
            },
            { en: "Turn it off, please.", ru: "Выключи это, пожалуйста." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь самостоятельно поработайте над новыми словами. Вставьте пропущенные слова в
          английские предложения в соответствующей форме:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Пол был плохо протёрт.", en: "The floor {{was mopped}} badly." },
            { ru: "Кто чистит картофель?", en: "Who {{is peeling}} the potatoes?" },
            {
              ru: "Она вытерла пыль в книжном шкафу.",
              en: "She {{has dusted}} the bookcase.",
            },
            { ru: "Сорочки поглажены?", en: "{{Have}} the shirts {{been}} ironed?" },
            {
              ru: "Мусорную корзину опорожняют каждый день.",
              en: "The rubbish-bin {{is emptied}} daily.",
            },
            { ru: "Я это включу.", en: "{{I’ll turn}} it {{on}}." },
            {
              ru: "Они всё протирали от пыли.",
              en: "They {{were dusting}} everything.",
            },
            {
              ru: "Ведро не было опустошено.",
              en: "The bucket {{was}} not {{emptied}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите по памяти выученные глаголы в их трех формах:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "выключать", en: "{{to turn off}}, {{turned off}}, {{turned off}}" },
            { ru: "вытирать", en: "{{to mop}}, {{mopped}}, {{mopped}}" },
            { ru: "гладить", en: "{{to iron}}, {{ironed}}, {{ironed}}" },
            { ru: "очищать, чистить", en: "{{to peel}}, {{peeled}}, {{peeled}}" },
            { ru: "включать", en: "{{to turn on}}, {{turned on}}, {{turned on}}" },
            { ru: "опустошать", en: "{{to empty}}, {{emptied}}, {{emptied}}" },
            { ru: "чистить от пыли", en: "{{to dust}}, {{dusted}}, {{dusted}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Многие наречия (главным образом, отвечающие на вопрос как?) могут иметь степени
            сравнения, которые образуются так же, как и степени сравнения прилагательных.
          </em>
        </p>
        <p>
          <em>
            а) односложные наречия, а также наречие <strong>early</strong> рано и{" "}
            <strong>often</strong> часто образуют сравнительную степень путем прибавления суффикса
            -er, а превосходную степень — с помощью суффикса -est.
          </em>
        </p>
        <p>
          <em>
            Перед превосходной степенью наречий определенный артикль <strong>the</strong> не
            употребляется (в отличие от превосходной степени прилагательных):
          </em>
          <br />
          fast — faster — fastest
          <br />
          быстро — быстрее — быстрее всего (всех)
        </p>
        <p>Рассмотрим примеры:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "She left earlier.", ru: "Она вышла раньше." },
            { en: "We have waited longest.", ru: "Мы ждали дольше всего." },
            { en: "It happened more often then.", ru: "Это тогда случалось чаще." },
            { en: "You work hardest.", ru: "Ты работаешь упорнее всего." },
            { en: "He came later.", ru: "Он пришел позже." },
            { en: "They opened the door wider.", ru: "Они открыли дверь шире." },
            { en: "I bought it most cheaply.", ru: "Я это купила дешевле всего." },
            {
              en: "She sang higher than her sister.",
              ru: "Она пела выше, чем ее сестра.",
            },
            { en: "They walked faster.", ru: "Они шли быстрее." },
          ]}
        />
        <p>
          <em>
            б) почти все остальные наречия образуют сравнительную степень при помощи слова{" "}
            <strong>more</strong>, а превосходную -при помощи слова <strong>most</strong>, например:
          </em>
        </p>
        <p>
          clearly — more clearly — most clearly
          <br />
          ясно — яснее, более ясно — яснее всего (всех)
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "You can do it more easily.", ru: "Ты можешь это сделать легче." },
            { en: "She sang more beautifully.", ru: "Она пела красивее." },
          ]}
        />
        <p>
          <em>
            в) следующие наречия, как и соответствующие им прилагательные, образуют степени
            сравнения не по правилам:
          </em>
        </p>
        <p>
          well — better — best
          <br />
          хорошо — лучше — лучше всего
          <br />
          badly — worse — worst
          <br />
          плохо — хуже — хуже всего
          <br />
          much — more — most
          <br />
          много — больше — больше всего
          <br />
          little — less — least
          <br />
          мало — меньше — меньше всего
          <br />
          far — farther — farthest
          <br />
          далеко — дальше — дальше всего
        </p>
      </Group>
      <Group>
        <p>
          Наречие <em>хорошо</em> по-английски <strong>well</strong>:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "He does his job well.", ru: "Он выполняет свою работу хорошо." },
            { en: "You sing well.", ru: "Вы хорошо поёте." },
            { en: "I know them well.", ru: "Я знаю их хорошо." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Поскольку образование степеней сравнения наречий происходит подобно образованию степеней
          сравнения прилагательных, Вам нетрудно будет выполнить следующее упражнение. Заполните
          пропуски в английских предложениях наречиями в соответствующей форме:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Сорочки были хорошо выглажены.",
              en: "The shirts were ironed {{well}}.",
            },
            { ru: "Он может это сделать лучше?", en: "Can he do it {{better}}?" },
            {
              ru: "Они сделали домашнюю работу хуже всего.",
              en: "They did their homework {{worst}}.",
            },
            {
              ru: "Ты можешь шире открыть дверь?",
              en: "Can you open the door {{wider}}?",
            },
            { ru: "Они шли быстрее всех.", en: "They walked {{fastest}}." },
            { ru: "Мы приходили чаще всего.", en: "We came {{most often}}." },
            { ru: "Кто ушел раньше всех?", en: "Who left {{earliest}}?" },
            { ru: "Они пели лучше всех.", en: "They sang {{best}}." },
            {
              ru: "Он может быстрее всех почистить картофель.",
              en: "He can peel potatoes {{fastest}}.",
            },
            {
              ru: "То окно было открыто шире всего.",
              en: "That window was open {{widest}}.",
            },
            { ru: "Она понимает его лучше всех.", en: "She understands him {{best}}." },
            { ru: "Мы не можем ждать дольше.", en: "We cannot wait {{longer}}." },
            { ru: "Ты работал упорнее?", en: "Have you worked {{harder}}?" },
            { ru: "Он это запаковал хуже.", en: "He has wrapped it up {{worse}}." },
            {
              ru: "Она обычно идёт до офиса пешком.",
              en: "She {{usually}} walks to the office.",
            },
            {
              ru: "Я получил плохо написанное письмо.",
              en: "I got a {{badly}}-written letter.",
            },
            { ru: "Она пишет красиво.", en: "She writes {{beautifully}}." },
            {
              ru: "Я охотно сделаю эту работу.",
              en: "I shall {{gladly}} do this job.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В 17 уроке мы закончили объяснение образования страдательного залога информацией о том,
          что прямое дополнение предложения действительного залога в страдательном залоге становится
          подлежащим, например:
        </p>
        <p>He opened the door. — The door was opened by him.</p>
        <p>
          <em>В предложении может быть не один объект действия, а два, например:</em>
        </p>
        <p>He (Сд) — gave (⇒) — the English book (Од-1) — to John (Од-2).</p>
        <p>
          <em>
            Од-2 называется в грамматике косвенным дополнением (т. е. присоединяемым не в
            именительном падеже, а с помощью предлога), а Од-1 - прямым (т. е. беспредложным)
            дополнением. Предложения с двумя Од имеют два варианта страдательных конструкций:
          </em>
        </p>
        <p>
          1. John was given <strong>the English book</strong>.<br />
          2. The English book was given <strong>to John</strong>.
        </p>
        <p>
          <em>
            Разница между предложениями (1) и (2) заключается в следующем. В предложении (1)
            говорящий стремится подчеркнуть элемент <strong>the English book</strong>, а в
            предложении (2) - <strong>to John</strong>. Такие элементы обычно размещаются в конце
            предложения. Это характерно и для русского языка, поэтому предложения (1) и (2) будут
            переводиться на русский язык по-разному:
          </em>
        </p>
        <p>
          1. Джону дали <em>английскую книгу</em>.<br />
          2. Английскую книгу дали <em>Джону</em>.
        </p>
      </Group>
      <Group>
        <p>Запомните ещё несколько новых правильных глаголов, относящихся к этой же группе:</p>
        <table>
          <tbody>
            <tr>
              <td>to offer — предлагать, пытаться, жертвовать</td>
              <td>offered</td>
              <td>offered</td>
            </tr>
            <tr>
              <td>to permit — позволять</td>
              <td>permitted</td>
              <td>permitted</td>
            </tr>
            <tr>
              <td>to promise — обещать</td>
              <td>promised</td>
              <td>promised</td>
            </tr>
            <tr>
              <td>to refuse — отказывать, отвергать</td>
              <td>refused</td>
              <td>refused</td>
            </tr>
            <tr>
              <td>to allow — позволять</td>
              <td>allowed</td>
              <td>allowed</td>
            </tr>
          </tbody>
        </table>
        <p>
          <em>
            Все перечисленные глаголы являются переходными, то есть, помимо беспредложного
            косвенного дополнения, они обязательно требуют употребления прямого дополнения (отвечает
            на вопрос кого? что?), например: ask <strong>him</strong>, to give{" "}
            <strong>a book</strong>, to leave <strong>the town</strong> и т.д.
          </em>
        </p>
        <p>
          <em>
            Поэтому предложение действительного залога с такими глаголами может иметь в английском
            языке в страдательном залоге два параллельных варианта: один - с подлежащим,
            соответствующим беспредложному косвенному дополнению в действительном залоге, а другой -
            с подлежащим, соответствующим прямому дополнению в действительном залоге. Второй вариант
            предложений является более употребительным:
          </em>
        </p>
        <p>
          действительный залог: My brother gave <strong>me a new dictionary</strong>.<br />
          страдательный залог: 1) I was given a new dictionary.
          <br />
          2) <strong>A new dictionary</strong> was given to me.
        </p>
      </Group>
      <Group>
        <p>
          Вот примеры предложений страдательного залога с подлежащим, соответствующим косвенному
          дополнению предложения действительного залога:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "They gave him some apples.", ru: "Они дали ему несколько яблок." },
            { en: "He was given some apples.", ru: "Ему дали несколько яблок." },
            {
              en: "His parents have permitted him to go.",
              ru: "Его родители разрешили ему идти.",
            },
            { en: "He has been permitted to go.", ru: "Ему разрешили идти." },
            {
              en: "The management has promised them good wages.",
              ru: "Руководство пообещало им хорошую заработную плату.",
            },
            {
              en: "They have been promised good wages.",
              ru: "Им была обещана хорошая заработная плата.",
            },
            {
              en: "Her mother refused her the money for the earrings.",
              ru: "Её мать отказалась дать ей деньги (досл.: отказала ей в деньгах) на серьги.",
            },
            {
              en: "She was refused the money for the earrings.",
              ru: "Ей было отказано в деньгах на серьги.",
            },
            {
              en: "They have allowed us a long break.",
              ru: "Они позволили нам сделать долгий перерыв.",
            },
            {
              en: "We have been allowed a long break.",
              ru: "Нам позволили сделать долгий перерыв.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Последнее упражнение закрепляет понятие страдательного залога и одновременно является
          проверкой того, насколько усвоен Вами материал 18 урока. Переведите с русского на
          английский:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Этот провод изолирован лучше. (досл.: полнее)",
              en: "{{This wire is more fully insulated.}}",
            },
            {
              ru: "Ей был показан более быстрый автомобиль.",
              en: "{{She was shown a faster car.}}",
            },
            {
              ru: "Ты должен опустошить корзины для мусора раньше.",
              en: "{{You have to empty the rubbish-bins earlier.}}",
            },
            {
              ru: "Нам была выплачена более высокая зарплата.",
              en: "{{We were paid higher wages.}}",
            },
            {
              ru: "Я нигде не могу найти ведро.",
              en: "{{I can’t find the bucket anywhere.}} {{I can find the bucket nowhere.}}",
            },
            {
              ru: "Ему было разрешено (делать) больше перерывов.",
              en: "{{He was allowed more breaks.}}",
            },
            {
              ru: "Холодильник был продан дёшево.",
              en: "{{The fridge was sold cheap.}}",
            },
            { ru: "Они работали даже тяжелее.", en: "{{They worked even harder.}}" },
            {
              ru: "Ей была предложена большая скидка.",
              en: "{{She was offered a large discount.}}",
            },
            {
              ru: "Ты где-нибудь видела полотенце?",
              en: "{{Have you seen the towel anywhere?}}",
            },
            { ru: "Мы работали дольше.", en: "{{We worked longer.}}" },
            {
              ru: "Пол должен вытираться чаще.",
              en: "{{The floor has to be mopped more often.}}",
            },
            {
              ru: "Тебе была рассказана (эта) новость.",
              en: "{{You have been told the news.}}",
            },
            {
              ru: "Я могу очистить картофель лучше тебя.",
              en: "{{I can peel the potatoes better than you.}}",
            },
            {
              ru: "Он обычно водит машину лучше всех.",
              en: "{{He usually drives best.}}",
            },
            {
              ru: "Почисти эту жирную газовую плиту.",
              en: "{{Clean this greasy gas-cooker.}}",
            },
            { ru: "Холодильник включили?", en: "{{Has the fridge been turned on?}}" },
            { ru: "Радио неисправно.", en: "{{The radio is out of order.}}" },
            { ru: "Нам было обещано повышение.", en: "{{We were promised a raise.}}" },
            {
              ru: "Меня просили ещё не уходить.",
              en: "{{I was asked not to leave yet.}}",
            },
            { ru: "Он может петь выше?", en: "{{Can he sing higher?}}" },
            {
              ru: "Письма посылаются ежемесячно.",
              en: "{{The letters are sent monthly.}}",
            },
            { ru: "Окна широко открыты.", en: "{{The windows are wide open.}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Заключительное упражнение отрабатывает произношение одинаковых звуков. Читайте построчно
          вслух.
        </p>
        <p>
          peel — seen — leave — green
          <br />
          dust — bucket — but — sun — begun
          <br />
          iron — tiles — wide — drive — smile
          <br />
          sale — make — late — date — pay.
        </p>
      </Group>
    </>
  );
}
