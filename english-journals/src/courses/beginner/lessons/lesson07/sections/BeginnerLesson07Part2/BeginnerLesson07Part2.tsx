import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson07Part2() {
  return (
    <>
      <h2>УРОК 7. ЧАСТЬ ВТОРАЯ</h2>
      <Group>
        <p>
          Начнем с нескольких предложений с новыми словами. Читайте предложения вслух, обращая
          внимание на произношение и перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Her mother is a **poor** woman.",
              ru: "Её мать - *бедная* женщина.",
            },
            { en: "My sister is **rich**.", ru: "Моя сестра *богата*." },
            { en: "I was in Kiev **long ago**.", ru: "Я *давно* был в Киеве." },
            { en: "Is a **cat** a nice animal?", ru: "*Кот* милое животное?" },
            {
              en: "We shall visit her **tonight**.",
              ru: "Мы посетим её *сегодня вечером*.",
            },
            {
              en: "What did you read **last night**?",
              ru: "Что ты читал *прошлым вечером*?",
            },
            {
              en: "Can you **drink** out of that cup?",
              ru: "Ты можешь *выпить* из той чашки?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>А это наши новые слова по порядку:</p>
        <VocabList
          items={[
            { en: "poor", ru: "бедный" },
            { en: "rich", ru: "богатый" },
            { en: "long ago", ru: "давно" },
            { en: "cat", ru: "кот" },
            { en: "tonight", ru: "сегодня вечером" },
            { en: "last night", ru: "прошлым вечером (вчера вечером)" },
            { en: "to drink", ru: "пить" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Читайте вслух английские предложения, вставляя недостающие слова и отчетливо произнося их:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Я приду *сегодня вечером*.", en: "I shall come {{tonight}}." },
            {
              ru: "Она *давно* была на почте.",
              en: "She was at the post office {{long ago}}.",
            },
            {
              ru: "Твой сын *беден*, а твоя дочь *богата*?",
              en: "Is your son {{poor}} and your daughter {{rich}}?",
            },
            {
              ru: "Ты видел (этот) корабль *вчера вечером*?",
              en: "Did you see the ship {{last night}}?",
            },
            { ru: "Ты *пьёшь* в этом бюро?", en: "Do you {{drink}} at the office?" },
            { ru: "У них есть большой *кот*.", en: "They have a big {{cat}}." },
          ]}
        />
      </Group>
      <Group>
        <p>
          И снова новые слова. Повторите их несколько раз, стараясь запомнить, что они означают:
        </p>
        <VocabList
          items={[
            { en: "summer", ru: "лето" },
            { en: "park", ru: "парк" },
            { en: "tree", ru: "дерево" },
            { en: "Saturday", ru: "суббота" },
            { en: "apple", ru: "яблоко" },
            { en: "tea", ru: "чай" },
            { en: "water", ru: "вода" },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь в другой последовательности:</p>
        <VocabList
          items={[
            { en: "tea", ru: "чай" },
            { en: "park", ru: "парк" },
            { en: "water", ru: "вода" },
            { en: "summer", ru: "лето" },
            { en: "tree", ru: "дерево" },
            { en: "Saturday", ru: "суббота" },
            { en: "apple", ru: "яблоко" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Введем новые слова в предложения с уже известными словами. Читайте английские предложения
          вслух и следите за их переводом:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "There are trees in the **park**.",
              ru: "В (этом) парке есть деревья.",
            },
            { en: "Do you want a cup of **tea**?", ru: "Хочешь чашку чая?" },
            { en: "Will she come on **Saturday**?", ru: "Она придет в субботу?" },
            { en: "He likes **summer**.", ru: "Он любит лето." },
            {
              en: "Give me that **apple**, please.",
              ru: "Дай мне, пожалуйста, то яблоко.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Внимание! В английском языке для указания на завершенность действия существует форма
            завершенного времени (по английски: <strong>Perfect</strong>). Эта форма образуется
            путем прибавления к глаголу <strong>to have</strong> причастия прошедшего времени
            (совершенного вида) (в русск.: <strong>сделанный, написанный</strong>). Заметьте, что у
            правильных английских глаголов форма причастия совершенного вида и форма простого
            прошедшего времени образуется одинаково: путем прибавления к глаголу в неопределенной
            форме окончания <strong>-ed</strong>.
          </em>
        </p>
        <p>Проследите это на таблице:</p>
        <table>
          <thead>
            <tr>
              <th>Неопределенная форма (что делать?)</th>
              <th>Простое прошедшее время</th>
              <th>Причастие совершенного вида</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>to visit - посещать</td>
              <td>visited</td>
              <td>visited</td>
            </tr>
            <tr>
              <td>to enter - входить</td>
              <td>entered</td>
              <td>entered</td>
            </tr>
            <tr>
              <td>to walk - ходить, идти</td>
              <td>walked</td>
              <td>walked</td>
            </tr>
            <tr>
              <td>to look - смотреть</td>
              <td>looked</td>
              <td>looked</td>
            </tr>
            <tr>
              <td>to wait - ждать</td>
              <td>waited</td>
              <td>waited</td>
            </tr>
            <tr>
              <td>to like - любить</td>
              <td>liked</td>
              <td>liked</td>
            </tr>
            <tr>
              <td>to live - жить, проживать</td>
              <td>lived</td>
              <td>lived</td>
            </tr>
          </tbody>
        </table>
      </Group>
      <Group>
        <p>
          В следующем упражнении употребим эти формы. Прочитайте, пожалуйста, вслух и переведите:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I often **walked** in the park.",
              ru: "{{Я часто гуляла в парке.}}",
            },
            { en: "We **have looked** at him.", ru: "{{Мы посмотрели на него.}}" },
            { en: "She **entered** the building.", ru: "{{Она вошла в здание.}}" },
            {
              en: "They always **lived** in Kiev.",
              ru: "{{Они всегда жили в Киеве.}}",
            },
            {
              en: "I **visited** your mother last night.",
              ru: "{{Я вчера вечером навещала твою мать.}}",
            },
            {
              en: "**Have** you **walked** through that street?",
              ru: "{{Ты уже ходила по той улице?}}",
            },
            { en: "They **waited** for us.", ru: "{{Они ждали нас.}}" },
            { en: "I **liked** their kitchen.", ru: "{{Мне понравилась их кухня.}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Некоторые глаголы образуют форму прошедшего простого времени и, соответственно,
            причастия прошедшего времени не по правилам, поэтому они называются неправильными.
          </em>
        </p>
        <VocabList
          items={[
            { en: "I see", ru: "я вижу" },
            { en: "I saw", ru: "я видел" },
            { en: "I know", ru: "я знаю" },
            { en: "I knew", ru: "я знал" },
          ]}
        />

        <p>Прочтите вслух, обращая внимание на произношение:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "We see the factory.", ru: "Мы *видим* (эту) фабрику." },
            { en: "They **saw** your sister.", ru: "Они *видели* твою сестру." },
            { en: "You **know** this book.", ru: "Вы *знаете* эту книгу." },
            { en: "She **knew** it was time.", ru: "Она *знала*, что было пора." },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>Слово большой можно по-разному перевести на английский язык.</em>
        </p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "*большой* сад", en: "a **large** garden" },
            { ru: "*большой* самолет", en: "a **big** plane" },
            { ru: "*большая* башня", en: "a **tall** tower" },
          ]}
        />

        <p>
          <em>А вот точное значение этих слов:</em>
        </p>
        <VocabList
          items={[
            { en: "tall", ru: "высокий" },
            { en: "large", ru: "большой по площади" },
            { en: "big", ru: "большой по объёму, большой по размерам" },
          ]}
        />

        <p>
          Слово <strong>great</strong> означает <em>большой</em>. В разговорной речи -{" "}
          <em>замечательный, отличный, классный</em>:
        </p>
        <VocabList
          items={[
            { en: "a great friend", ru: "большой друг" },
            { en: "a great car", ru: "замечательная машина" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            В повествовательных (утвердительных) предложениях, в которых нет знакомых Вам глаголов{" "}
            <strong>to be, shall, will, can</strong>, для образования вопросительных и отрицательных
            форм используется вспомогательный глагол <strong>to do</strong> (<strong>does</strong>{" "}
            для 3 лица ед. ч.). В отрицательных предложениях к <strong>do</strong> или{" "}
            <strong>does</strong> прибавляется частица <strong>not</strong>:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "We **do not keep** animals.", ru: "Мы *не держим* животных." },
            {
              en: "She **does not want** to fly. (*3 лицо ед. ч.*)",
              ru: "Она *не хочет* лететь.",
            },
            { en: "You **do not hear** the train.", ru: "Ты *не слышишь* поезд." },
            {
              en: "They **do not understand** the song.",
              ru: "Они *не понимают* песню.",
            },
            { en: "He **does not thank** her.", ru: "Он её *не благодарит*." },
            { en: "I **do not smoke**.", ru: "Я *не курю*." },
            {
              en: "It **does not take** long. (*3 лицо ед. ч.*)",
              ru: "Это *не требует* много времени.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Выучим ещё несколько новых слов. Просим произносить их четко, обращая внимание на перевод:
        </p>
        <VocabList
          items={[
            { en: "cannot", ru: "не мочь, не быть в состоянии" },
            { en: "to forget", ru: "забывать, забыть" },
            { en: "to stop", ru: "прекратить, остановить(ся)" },
            { en: "to listen", ru: "слушать" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Вопросительная и отрицательная форма предложений с <strong>can</strong> образуется без
            вспомогательного глагола <strong>to do</strong>, причем в вопросе <strong>can</strong>{" "}
            ставится перед подлежащим. Инфинитив, стоящий за глаголом <strong>can</strong>,
            употребляется без частицы <strong>to</strong>. В разговорной речи для отрицательных
            предложений употребляется сокращение <strong>can’t</strong> (полная форма -{" "}
            <strong>cannot</strong>).
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Can** you **__come__** tomorrow?",
              ru: "Ты *можешь прийти* завтра?",
            },
            {
              en: "I **cannot (can’t) come** tomorrow.",
              ru: "Я *не могу прийти* завтра.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В следующем упражнении закрепим новый материал. Тщательно отрабатывайте произношение. Вы
          должны легко сделать русский перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I do not listen to the radio.", ru: "{{Я не слушаю радио.}}" },
            {
              en: "The tall building is in the square.",
              ru: "{{(Этот) Высокий дом стоит на (этой) площади.}}",
            },
            { en: "He cannot stop here.", ru: "{{Он не может остановиться здесь.}}" },
            { en: "Can we open the door?", ru: "{{Мы можем открыть (эту) дверь?}}" },
            {
              en: "I shall not forget this great song.",
              ru: "{{Я не забуду эту замечательную песню.}}",
            },
            {
              en: "You knew that it was our cat.",
              ru: "{{Ты знал, что это был наш кот.}}",
            },
            {
              en: "Is there a large park in Paris?",
              ru: "{{В Париже есть большой парк?}}",
            },
            { en: "I do not drive this car.", ru: "{{Я не вожу эту машину.}}" },
            { en: "Does she live here?", ru: "{{Разве она здесь живет?}}" },
            {
              en: "Last year I smoked a lot.",
              ru: "{{В прошлом году я много курил.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите вслух английские предложения и вставьте пропущенные слова:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Эта рыба не *большая*.", en: "This fish is not {{big}}." },
            {
              ru: "Я *не могу* слышать (этот) самолёт.",
              en: "I {{cannot}} hear the plane.",
            },
            {
              ru: "Она всегда *забывает* поесть.",
              en: "She always {{forgets}} to eat.",
            },
            { ru: "Мы *не хотим* приходить.", en: "We {{do not want}} to come." },
            {
              ru: "Они *видели* там мой велосипед.",
              en: "They {{saw}} my bicycle there.",
            },
            {
              ru: "Они *вошли* в (этот) ресторан?",
              en: "Did they {{enter}} the restaurant?",
            },
            {
              ru: "Я *не вижу* (этого) *большого* окна.",
              en: "I {{do not see}} the {{large}} window.",
            },
            {
              ru: "Они *работали* во второй половине дня.",
              en: "They {{worked}} in the afternoon.",
            },
            {
              ru: "Она *не платит* (этих) денег.",
              en: "She {{does not pay}} the money.",
            },
            {
              ru: "Ты *можешь* почитать эту книгу.",
              en: "You {{can}} read this book.",
            },
            { ru: "Это было в *летний* день.", en: "It was on a {{summer}} day." },
          ]}
        />
      </Group>
      <Group>
        <p>И еще одна группа новых слов. Обратите внимание на их произношение и русский перевод:</p>
        <VocabList
          items={[
            { en: "without", ru: "без" },
            { en: "something", ru: "что-то, кое-что" },
            { en: "too", ru: "слишком" },
            { en: "ever", ru: "когда-то, когда-нибудь" },
            { en: "forever", ru: "навсегда, без конца" },
            { en: "between", ru: "между" },
            { en: "or", ru: "или (при выборе)" },
            { en: "Good night!", ru: "Спокойной ночи!" },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь в другой последовательности. Поупражняйтесь, пожалуйста, в произношении:</p>
        <VocabList
          items={[
            { en: "between", ru: "между" },
            { en: "something", ru: "что-то" },
            { en: "too", ru: "слишком" },
            { en: "Good night!", ru: "Спокойной ночи!" },
            { en: "without", ru: "без" },
            { en: "or", ru: "или (при выборе)" },
            { en: "ever", ru: "когда-то, когда-нибудь" },
            { en: "forever", ru: "навсегда" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Употребим эти новые слова в простых предложениях. Читайте вслух и следите за переводом:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Between** the desk and the table.",
              ru: "Между письменным и обеденным столами.",
            },
            {
              en: "This chair is **too** expensive.",
              ru: "Этот стул слишком дорогой.",
            },
            { en: "A garden **without** trees.", ru: "Сад без деревьев." },
            {
              en: "Did you **ever** visit Kharkov?",
              ru: "Вы посещали когда-нибудь Харьков?",
            },
            { en: "I see **something** in the water.", ru: "Я вижу что-то в воде." },
            { en: "I cannot wait **forever**!", ru: "Я не могу ждать без конца." },
            {
              en: "**Good night**, I have to go home.",
              ru: "Спокойной ночи, я должен идти домой.",
            },
            {
              en: "Which do you want, a book **or** a pen?",
              ru: "Что ты хочешь, книгу или ручку?",
            },
            { en: "Do you want tea **or** water?", ru: "Ты хочешь чаю или воды?" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Мы подошли к заключительному упражнению. Заполните пропуски в английских предложениях и
          проверьте правильность своего произношения:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Их сад *большой*.", en: "Their garden is {{large}}." },
            { ru: "Я *знаю* твою сестру.", en: "I {{know}} your sister." },
            { ru: "Он *разговаривал* со мной.", en: "He {{talked}} to me." },
            {
              ru: "Она *бедная* или *богатая*?",
              en: "Is she {{poor}} {{or}} {{rich}}?",
            },
            { ru: "Это - *яблоня*.", en: "This is an {{apple}} {{tree}}." },
            { ru: "Мужчина *без* сына.", en: "A man {{without}} a son." },
            {
              ru: "(Этот) *Кот* на (этом) *дереве*.",
              en: "The {{cat}} is in the {{tree}}.",
            },
            {
              ru: "Вы *гуляли* в (этом) *парке*.",
              en: "You {{walked}} in the {{park}}.",
            },
            { ru: "Ты любишь *лето*?", en: "Do you like {{summer}}?" },
            {
              ru: "Мы *видели что-то* на письменном столе.",
              en: "We {{saw}} {{something}} on the desk.",
            },
            {
              ru: "Она *когда-нибудь* пьёт воду?",
              en: "Does she {{ever}} drink water?",
            },
            { ru: "Мы *не можем* прийти.", en: "We {{cannot}} come." },
            { ru: "Я любил её *давно*.", en: "I loved her {{long ago}}." },
            {
              ru: "Я не *забуду* твоего письма.",
              en: "I shall not {{forget}} your letter.",
            },
            { ru: "Ты его не *слушаешь*.", en: "You don’t {{listen}} to him." },
            {
              ru: "Она пьёт меньше, чем *чашку*.",
              en: "She drinks less than a {{cup}}.",
            },
            { ru: "Ты *можешь (умеешь)* летать?", en: "{{Can}} you fly?" },
            { ru: "Лошадь *не пьет* чай.", en: "A horse {{doesn’t drink}} tea." },
            { ru: "Я его *не ждала*.", en: "I {{did not wait}} for him." },
            { ru: "Это здание *высокое*.", en: "This building is {{tall}}." },
            {
              ru: "Она *не пьёт дешёвый кофе*.",
              en: "She {{doesn’t}} drink {{cheap}} {{coffee}}.",
            },
            {
              ru: "В котором часу ты *остановился*?",
              en: "What time {{did}} you {{stop}}?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Выполнить следующее упражнение Вы сможете, твердо зная все слова и выражения, изученные в
          этом уроке. Если вы сделаете упражнение без ошибок, можете считать, что материал Вами
          хорошо усвоен и Вы готовы к выполнению домашнего задания.
        </p>
        <p>Переведите с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Брат моего друга.", en: "{{My friend’s brother.}}" },
            {
              ru: "Она показывает мне (этого) коня.",
              en: "{{She shows me the horse.}}",
            },
            {
              ru: "Что лучше, чай или кофе?",
              en: "{{Which is better, tea or coffee?}}",
            },
            {
              ru: "Между (этой) площадью и (этим) парком.",
              en: "{{Between the square and the park.}}",
            },
            { ru: "Ты слишком много куришь.", en: "{{You smoke too much.}}" },
            { ru: "Она когда-нибудь поёт?", en: "{{Does she ever sing?}}" },
            { ru: "Мы видели его вчера вечером.", en: "{{We saw him last night.}}" },
            { ru: "Они слушали музыку.", en: "{{They listened to the music.}}" },
            { ru: "Почему ты останавливаешься?", en: "{{Why do you stop?}}" },
            { ru: "Она беспокоится о нас.", en: "{{She worries about us.}}" },
            { ru: "Это большая семья.", en: "{{It is a large family.}}" },
            { ru: "Я знал её давно.", en: "{{I knew her long ago.}}" },
            { ru: "Мы не можем идти без тебя.", en: "{{We cannot go without you.}}" },
            { ru: "Я забыл свои сигареты?", en: "{{Did I forget my cigarettes?}}" },
            {
              ru: "Некоторые из этих радиоприёмников.",
              en: "{{Some of these radios.}}",
            },
            { ru: "Они хотят что-то купить.", en: "{{They want to buy something.}}" },
            { ru: "Этот конь быстрый?", en: "{{Is this horse fast?}}" },
            {
              ru: "(Это) Яблоко между моими ступнями.",
              en: "{{The apple is between my feet.}}",
            },
            { ru: "Мы говорим о прошлом годе.", en: "{{We talk about last year.}}" },
            { ru: "Хочешь чашку чая?", en: "{{Do you want a cup of tea?}}" },
            { ru: "Я знаю, что он богат.", en: "{{I know that he is rich.}}" },
            {
              ru: "(Это) Четвертое дерево слишком высокое.",
              en: "{{The fourth tree is too tall.}}",
            },
            {
              ru: "Меньше воды, чем вчера.",
              en: "{{There is less water than yesterday.}}",
            },
            { ru: "Эта музыка лучше?", en: "{{Is this music better?}}" },
            { ru: "Ты не можешь работать всегда.", en: "{{You cannot work forever.}}" },
            { ru: "Ты должен меня слушать.", en: "{{You have to listen to me.}}" },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь поработайте над произношением:</p>
        <p>
          h<u>ear</u> - n<u>ear</u> - y<u>ear</u>;<br />t<u>al</u>k - w<u>al</u>k - d<u>augh</u>ter;
          <br />r<u>i</u>ch - s<u>i</u>t - l<u>i</u>sten - f<u>i</u>sh - k<u>i</u>tchen;
          <br />
          ag<u>o</u> - kn<u>ow</u> - sh<u>ow</u> - <u>o</u>pen;
          <br />h<u>a</u>ve - c<u>a</u>t - c<u>a</u>nnot;
          <br />S<u>a</u>turday - c<u>a</u>n
        </p>
      </Group>
    </>
  );
}
