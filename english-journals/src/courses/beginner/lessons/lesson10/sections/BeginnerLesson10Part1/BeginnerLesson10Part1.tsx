import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson10Part1() {
  return (
    <>
      <h2>УРОК 10. ЧАСТЬ ПЕРВАЯ</h2>
      <Group>
        <p>Перед Вами снова новые слова. Запомните их произношение и русское значение:</p>
        <VocabList
          items={[
            { en: "nurse", ru: "медсестра" },
            { en: "football", ru: "футбол" },
            { en: "match", ru: "матч" },
            { en: "magazine", ru: "журнал" },
            { en: "spring", ru: "весна" },
            { en: "autumn", ru: "осень" },
            { en: "typist", ru: "машинистка" },
            { en: "newspaper", ru: "газета" },
            { en: "tools", ru: "инструменты" },
            { en: "baker", ru: "пекарь" },
            { en: "milk", ru: "молоко" },
            { en: "sugar", ru: "сахар" },
          ]}
        />
      </Group>
      <Group>
        <p>
          А теперь повторите их в другой последовательности. Правильно произносите слова, стараясь
          запомнить их перевод:
        </p>
        <VocabList
          items={[
            { en: "tools", ru: "инструменты" },
            { en: "football", ru: "футбол" },
            { en: "typist", ru: "машинистка" },
            { en: "magazine", ru: "журнал" },
            { en: "sugar", ru: "сахар" },
            { en: "newspaper", ru: "газета" },
            { en: "nurse", ru: "медсестра" },
            { en: "autumn", ru: "осень" },
            { en: "baker", ru: "пекарь" },
            { en: "spring", ru: "весна" },
            { en: "milk", ru: "молоко" },
            { en: "match", ru: "матч" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Употребите их в коротких предложениях. Тщательно работайте над произношением, будьте
          внимательны к переводу:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "She reads a **newspaper**.", ru: "Она читает газету." },
            { en: "Is it still **spring**?", ru: "Ещё весна?" },
            { en: "We have **tools** in the shed.", ru: "У нас инструменты в сарае." },
            { en: "Do you like **sugar**?", ru: "Ты любишь сахар?" },
            { en: "This **magazine** is in the car.", ru: "Этот журнал в машине." },
            {
              en: "The **nurse** works in the hospital.",
              ru: "Медсестра работает в больнице.",
            },
            { en: "His sister is a **typist**.", ru: "Его сестра - машинистка." },
            { en: "Is there a **match** tonight?", ru: "Сегодня вечером есть матч?" },
            { en: "They don’t like **football**.", ru: "Они не любят футбол." },
            { en: "Children often drink **milk**.", ru: "Дети часто пьют молоко." },
            { en: "**Autumn** comes after summer.", ru: "Осень приходит после лета." },
            { en: "My friend is a **baker**.", ru: "Мой друг - пекарь." },
          ]}
        />
      </Group>
      <Group>
        <p>
          А теперь другое упражнение. Заполните пропуски в английских предложениях, а затем прочтите
          предложения вслух:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Инструменты дорогие.", en: "{{Tools}} are expensive." },
            { ru: "Весной деревья зелёные.", en: "The trees are green in {{spring}}." },
            { ru: "Машинистки заняты.", en: "The {{typists}} are busy." },
            { ru: "Дай мне молока или воды.", en: "Give me {{milk}} or water." },
            { ru: "Тот матч был плохой.", en: "That {{match}} was bad." },
            { ru: "Сахар всегда белый?", en: "Is {{sugar}} always white?" },
            {
              ru: "(Этот) Пекарь работает в подвале.",
              en: "The {{baker}} works in a cellar.",
            },
            {
              ru: "(Эта) Медсестра пошла вниз по лестнице.",
              en: "The {{nurse}} went downstairs.",
            },
            {
              ru: "Все ли дети любят футбол?",
              en: "Do all children like {{football}}?",
            },
            {
              ru: "Осенью листья коричневые.",
              en: "The leaves are brown in {{autumn}}.",
            },
            { ru: "Это в этом журнале.", en: "It is in this {{magazine}}." },
            { ru: "Газета на том стуле.", en: "The {{newspaper}} is on that chair." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь убедитесь, пожалуйста, в своих успехах. Вы уже в состоянии перевести без ошибок на
          английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "медсестра", en: "{{nurse}}" },
            { ru: "молоко", en: "{{milk}}" },
            { ru: "весна", en: "{{spring}}" },
            { ru: "сахар", en: "{{sugar}}" },
            { ru: "инструменты", en: "{{tools}}" },
            { ru: "журнал", en: "{{magazine}}" },
            { ru: "футбол", en: "{{football}}" },
            { ru: "осень", en: "{{autumn}}" },
            { ru: "матч", en: "{{match}}" },
            { ru: "машинистка", en: "{{typist}}" },
            { ru: "пекарь", en: "{{baker}}" },
            { ru: "газета", en: "{{newspaper}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Выучим три основные формы уже известных нам неправильных глаголов. Повторим, пользуясь
            случаем, названия этих форм:
          </em>
        </p>
        <table>
          <thead>
            <tr>
              <th>неопределённая форма</th>
              <th>простое прошедшее время</th>
              <th>причастие прошедшего времени</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>to be - быть</td>
              <td>was (ед. число), were (мн. число)</td>
              <td>been</td>
            </tr>
            <tr>
              <td>to do - делать</td>
              <td>did</td>
              <td>done</td>
            </tr>
            <tr>
              <td>to think - думать</td>
              <td>thought</td>
              <td>thought</td>
            </tr>
            <tr>
              <td>to fly - летать</td>
              <td>flew</td>
              <td>flown</td>
            </tr>
            <tr>
              <td>to give - давать</td>
              <td>gave</td>
              <td>given</td>
            </tr>
            <tr>
              <td>to understand - понимать</td>
              <td>understood</td>
              <td>understood</td>
            </tr>
            <tr>
              <td>to read - читать</td>
              <td>read</td>
              <td>read</td>
            </tr>
            <tr>
              <td>to write - писать</td>
              <td>wrote</td>
              <td>written</td>
            </tr>
          </tbody>
        </table>

        <p>
          А вот примеры их употребления в предложениях. Читайте старательно и следите за русским
          переводом:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We have often **been** to Russia.",
              ru: "Мы часто бывали в России.",
            },
            { en: "What **did** you eat yesterday?", ru: "Что ты ел вчера?" },
            { en: "I **thought** he was here.", ru: "Я думала, что он здесь." },
            {
              en: "The plane **flew** to the West.",
              ru: "(Этот) Самолёт летел на запад.",
            },
            { en: "Have you **given** the money?", ru: "Ты отдал деньги?" },
            { en: "We **understood** the question.", ru: "Мы поняли вопрос." },
            { en: "Have you **read** the book?", ru: "Ты прочитал книгу?" },
            {
              en: "I **wrote** the letter last month.",
              ru: "В прошлом месяце я написал письмо.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переходя к грамматике, рассмотрим несколько новых правил.</p>
        <p>
          <em>
            Первое из них о так называемом <strong>согласовании времен</strong>. Сравните:
          </em>
        </p>
        <p>
          <em>по-русски:</em> «Я думала, что он здесь.»
          <br />
          <em>по-английски:</em> «I thought he was here.»
        </p>
        <p>
          <em>
            В русском варианте с прошедшим временем <strong>я думала</strong> соседствует настоящее
            время <strong>он (есть) здесь</strong>.
          </em>
        </p>
        <p>
          <em>
            Такое сочетание не соответствует правилам английской грамматики. Прошедшее время в
            главном предложении <strong>I thought</strong> требует изменения времени глагола в
            придаточном предложении. В этом случае - на простое прошедшее время{" "}
            <strong>he was here</strong>. В следующих уроках мы вернёмся к этому правилу.
          </em>
        </p>
      </Group>
      <p>
        <em>
          Другое дело - выяснение разницы между простым прошедшим (
          <strong>Past Indefinite Tense</strong>) временем и настоящим завершенным (
          <strong>Present Perfect Tense</strong>).
        </em>
      </p>
      <Group>
        <p>
          <em>
            <strong>Простое прошедшее время</strong> показывает, что и действие, и период времени, в
            котором оно происходило (произошло), уже завершились. На это зачастую указывают
            обстоятельства времени типа: <strong>yesterday, last month</strong>, и т. д.
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I **read** a book **yesterday**.",
              ru: "Я *читала* эту книгу *вчера*.",
            },
            {
              en: "He **was** in Kiev **last month**.",
              ru: "Он *был* в Киеве *в прошлом месяце*.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            <strong>Настоящее завершённое время</strong> выражает действие, которое началось в
            прошлом и могло закончиться в прошлом, однако период времени, в котором это происходило,
            еще не закончился.
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I **have read** this book **this week**.",
              ru: "Я прочитала эту книгу *на этой неделе (неделя еще длится)*.",
            },
            {
              en: "He **has been** to Kiev **this month**.",
              ru: "Он был в Киеве в этом месяце *(месяц еще продолжается)*.",
            },
          ]}
        />
        <p>
          <em>
            На это могут указывать и обстоятельства времени (<strong>this week, this month</strong>
            ), показывающие, что период времени, в котором состоялось действие, еще не завершился.
          </em>
        </p>
      </Group>
      <p>
        <em>
          Зачастую эти времена могут быть взаимозаменяемы. Употребление той или иной временной формы
          обычно определяется достаточно широким контекстом, недостаток которого мы на первых порах
          будем восполнять «подсказками» в конце предложения.
        </em>
      </p>
      <Group>
        <p>
          Употребите нужную форму глагола (время глагола указано в скобках) в английских
          предложениях. Читайте выразительно вслух.
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Он был в подвале. (*прост. прош.*)",
              en: "He {{was}} in the cellar.",
            },
            {
              ru: "Что ты сделал? (*наст. заверш.*)",
              en: "What {{have}} you {{done}}?",
            },
            {
              ru: "Я много думал. (*наст. заверш.*)",
              en: "I {{have}} {{thought}} a lot.",
            },
            {
              ru: "Ты когда-нибудь летал? (*наст. заверш.*)",
              en: "{{Have}} you ever {{flown}}?",
            },
            {
              ru: "Мы дали много помидоров. (*прост. прош.*)",
              en: "We {{gave}} many tomatoes.",
            },
            {
              ru: "Ты его понял? (*наст. заверш.*)",
              en: "{{Have}} you {{understood}} him?",
            },
            {
              ru: "Я читала (эту) книгу в августе. (*прост. прош.*)",
              en: "I {{read}} the book in August.",
            },
            {
              ru: "Она написала длинное письмо. (*прост. прош.*)",
              en: "She {{wrote}} a long letter.",
            },
            {
              ru: "Ты была когда-нибудь в Англии? (*наст. заверш.*)",
              en: "{{Have}} you ever {{been}} to England?",
            },
            {
              ru: "Что ты делала вчера? (*прост. прош.*)",
              en: "What {{did}} you do yesterday?",
            },
            {
              ru: "Я думала, что знаю её. (*согласование времен*)",
              en: "I {{thought}} I {{knew}} her.",
            },
            { ru: "Мы летели в Париж. (*прост. прош.*)", en: "We {{flew}} to Paris." },
            {
              ru: "Она дала мне туфли. (*наст. заверш.*)",
              en: "She has {{given}} me shoes.",
            },
            {
              ru: "Она поняла, что я хочу кофе. (*согласование времен*)",
              en: "She {{understood}} I wanted coffee.",
            },
            {
              ru: "Я прочитала ту газету. (*наст. заверш.*)",
              en: "I {{have}} {{read}} that newspaper.",
            },
            {
              ru: "Ты это написал? (*наст. заверш.*)",
              en: "Have you {{written}} this?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Вместо названий предметов и животных употребляется личное местоимение{" "}
            <strong>it</strong>:
          </em>
        </p>
        <p>
          <strong>The table</strong> is in the living-room.　<strong>It</strong> is in the
          living-room.
          <br />
          <strong>The cat</strong> is in the garden.　<strong>It</strong> is in the garden.
          <br />
          <strong>The coffee</strong> is in the kitchen.　<strong>It</strong> is in the kitchen.
          <br />
          <strong>The hotel</strong> is opposite the office.　<strong>It</strong> is opposite the
          office.
          <br />
          This is my <strong>car</strong>.　<strong>It</strong> is fast.
          <br />I shall not buy this <strong>lamp</strong>.　<strong>It</strong> is expensive.
        </p>
      </Group>
      <Group>
        <p>Прочтите вслух новые английские слова и запомните их русский перевод:</p>
        <VocabList
          items={[
            { en: "but", ru: "но, кроме, помимо" },
            { en: "till", ru: "до" },
            { en: "with", ru: "с, вместе с..." },
            { en: "other", ru: "другой, иной" },
            { en: "ready", ru: "готовый" },
            { en: "full", ru: "полный" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Повторим ещё раз. Будьте особенно внимательны к произношению, старайтесь запомнить
          перевод.
        </p>
        <VocabList
          items={[
            { en: "ready", ru: "готовый" },
            { en: "other", ru: "другой, иной" },
            { en: "but", ru: "но, кроме, помимо" },
            { en: "full", ru: "полный" },
            { en: "till", ru: "до" },
            { en: "with", ru: "с, вместе с..." },
          ]}
        />
      </Group>
      <Group>
        <p>Употребим новые слова в коротких предложениях. Читайте английские предложения вслух:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "Are you **ready**?", ru: "Ты готова?" },
            { en: "I want **other** pens.", ru: "Я хочу другие ручки." },
            { en: "Not water, **but** tea.", ru: "Не вода, а чай." },
            { en: "This cup is **full**.", ru: "Эта чашка полная." },
            { en: "We work **till** five.", ru: "Мы работаем до пяти." },
            { en: "I shall go **with** him.", ru: "Я пойду с ним." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Давайте попробуем перевести на английский. Может быть, это удастся полностью или частично
          без ошибок:
        </p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "но", en: "{{but}}" },
            { ru: "с", en: "{{with}}" },
            { ru: "готовый", en: "{{ready}}" },
            { ru: "до", en: "{{till}}" },
            { ru: "иной", en: "{{other}}" },
            { ru: "полный", en: "{{full}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вы уже обратили внимание, что в вежливых формах английским аналогом слова{" "}
          <em>
            <strong>пожалуйста</strong>
          </em>{" "}
          является <strong>please</strong>, например:
        </p>
        <p>
          <strong>Please</strong> give him that apple.　Listen to me, <strong>please</strong>.
        </p>
        <p>
          В русском языке слово <strong>пожалуйста</strong> используется также в случае вручения
          кому-либо чего-нибудь. В английском же языке в таких случаях используется оборот:{" "}
          <strong>Here you are.</strong> - Вот, пожалуйста!
        </p>

        <p>Например:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Give me that book, **please**.",
              ru: "Дай мне ту книгу, *пожалуйста*.",
            },
            { en: "**Here you are.**", ru: "*Вот она.*" },
            { en: "Thank you.", ru: "Спасибо." },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Английские выражения <strong>all kinds of</strong> или <strong>all sorts of</strong>{" "}
            переводятся как <strong>разные, разнообразные, разного рода, вида</strong>. Слова{" "}
            <strong>kind</strong> и <strong>sort</strong> имеют близкие значения:{" "}
            <strong>род, вид</strong>. Проследите это на примерах:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We have **all kinds of** plants in the garden.",
              ru: "У нас в саду есть *все виды* растений.",
            },
            {
              en: "They saw **all sorts of** animals there.",
              ru: "Они видели там *различных* животных.",
            },
            {
              en: "We visited **all kinds of** shops.",
              ru: "Мы посетили *разные* магазины.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            <strong>Смотреть</strong> по-английски <strong>to look at</strong>:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "They **looked at** us.", ru: "Они *посмотрели на* нас." },
            {
              en: "She **looked at** her friend.",
              ru: "Она *посмотрела на* своего друга.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            В значении <strong>наблюдать, смотреть со вниманием</strong> используется другой глагол:{" "}
            <strong>to watch</strong>, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Children like **to watch** television.",
              ru: "Детям нравится *смотреть* телевизор.",
            },
            {
              en: "I often **watch** a football match.",
              ru: "Я часто *смотрю* футбольный матч.",
            },
          ]}
        />
        <p>
          <em>
            (Помните ли Вы о правилах произношения мягких согласных, описанных в фонетике, таких как{" "}
            <span data-transcription>[tʃ]</span> или <span data-transcription>[ʃ]</span>. В этом
            случае мы произносим <span data-transcription>[wɒtʃ]</span>).
          </em>
        </p>
      </Group>
      <Group>
        <p>
          <em>
            Выражения <strong>Как ты себя чувствуешь? Как Вы себя чувствуете?</strong> по-английски
            звучат <strong>How are you?</strong>
          </em>
        </p>
        <p>
          <em>Употребим этот оборот в разных лицах:</em>
        </p>
        <VocabList
          items={[
            { en: "How is she?", ru: "Как у неё дела?" },
            { en: "How are they?", ru: "Как у них дела?" },
            { en: "How is your brother?", ru: "Как дела у твоего брата?" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Мы уже знаем названия некоторых месяцев по-английски. А вот их полный список. Следите за
          правильностью произношения:
        </p>
        <VocabList
          items={[
            { en: "January", ru: "январь" },
            { en: "February", ru: "февраль" },
            { en: "March", ru: "март" },
            { en: "April", ru: "апрель" },
            { en: "May", ru: "май" },
            { en: "June", ru: "июнь" },
            { en: "Jule", ru: "июль" },
            { en: "August", ru: "август" },
            { en: "September", ru: "сентябрь" },
            { en: "October", ru: "октябрь" },
            { en: "November", ru: "ноябрь" },
            { en: "December", ru: "декабрь" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Наши следующие упражнения контролируют усвоение грамматического материала, изученного в
          этом уроке. Вставьте, пожалуйста, пропущенные слова в английские предложения. Работайте
          внимательно, уделяя одновременно внимание правильности произношения:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Март - весенний месяц.", en: "March is a {{spring}} month." },
            { ru: "Идем со мной!", en: "Come {{with}} me." },
            {
              ru: "Он читает разные газеты.",
              en: "He reads {{all kinds of}} newspapers.",
            },
            { ru: "Пей молоко! Это полезно.", en: "Drink {{milk}}. {{It}} is good." },
            { ru: "Как у него дела?", en: "{{How}} is he?" },
            { ru: "Он писал в журнале.", en: "He wrote in a {{magazine}}." },
            { ru: "Она сделала (эту) работу.", en: "She has {{done}} the work." },
            { ru: "Пекарь дал мне буханку.", en: "The {{baker}} {{gave}} me a loaf." },
            { ru: "Мы останемся до апреля.", en: "We shall stay {{till}} April." },
            { ru: "Я смотрю за детьми.", en: "I {{watch}} the children." },
            {
              ru: "Она летала в июне в Лондон.",
              en: "She {{flew}} to London in June.",
            },
            { ru: "Он хочет другие туфли.", en: "He wants {{other}} shoes." },
            { ru: "Машинистка меня поняла.", en: "The {{typist}} understood me." },
            { ru: "Подвал полон воды.", en: "The cellar is {{full}} of water." },
            { ru: "Июль - летом.", en: "{{July}} is in summer." },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите предложения на русский язык. Читайте выразительно вслух:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "March is the third month.", ru: "{{Март - третий месяц.}}" },
            {
              en: "I have books but no tools.",
              ru: "{{У меня есть книги, но нет инструментов.}}",
            },
            { en: "How are your parents?", ru: "{{Как дела у твоих родителей?}}" },
            { en: "I like tea with sugar.", ru: "{{Я люблю чай с сахаром.}}" },
            { en: "The baker works till seven.", ru: "{{Пекарь работает до семи.}}" },
            {
              en: "Can the nurse drive a car?",
              ru: "{{(Эта) Медсестра может водить машину?}}",
            },
            {
              en: "There are all kinds of trees there.",
              ru: "{{Там растут всякие деревья.}}",
            },
            { en: "Do all cats like milk?", ru: "{{Все кошки любят молоко?}}" },
            { en: "The match was in the evening.", ru: "{{(Этот) Матч был вечером.}}" },
            {
              en: "I knew the room was full.",
              ru: "{{Я знал, что комната заполнена.}}",
            },
            {
              en: "She often watches the birds.",
              ru: "{{Она часто наблюдает за птицами.}}",
            },
            {
              en: "I have a magazine for you.",
              ru: "{{У меня есть для тебя журнал.}}",
            },
            { en: "Here you are!", ru: "{{Вот, пожалуйста!}}" },
            {
              en: "His other sister is not here.",
              ru: "{{Другой его сестры здесь нет.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Следующие предложения переведите на английский. Выполнив упражнения, Вы увидите, что
          овладели уже многими выражениями:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Когда будет готов завтрак?",
              en: "{{When will breakfast be ready?}}",
            },
            { ru: "Она пошла в школу со мной.", en: "{{She went to school with me.}}" },
            { ru: "Он увидел другую машинистку.", en: "{{He saw the other typist.}}" },
            { ru: "Она ещё медсестра?", en: "{{Is she still a nurse?}}" },
            { ru: "Они когда-либо летали?", en: "{{Have they ever flown?}}" },
            { ru: "Мы не любим осень.", en: "{{We don’t like autumn.}}" },
            { ru: "Сегодня вечером матч.", en: "{{There’s a match tonight.}}" },
            { ru: "Он читает разные книги.", en: "{{He reads all sorts of books.}}" },
            {
              ru: "Инструменты в (этом) углу.",
              en: "{{The tools are in the corner.}}",
            },
            {
              ru: "(Этот) Кинотеатр был полон народа.",
              en: "{{The cinema was full of people.}}",
            },
            { ru: "Но что она ещё хочет?", en: "{{But what else does she want?}}" },
            { ru: "Молоко и сахар белые.", en: "{{Milk and sugar are white.}}" },
            {
              ru: "Ты часто смотришь телевизор?",
              en: "{{Do you often watch television?}}",
            },
            { ru: "Февраль - короткий месяц.", en: "{{February is a short month.}}" },
            { ru: "Ты прочитал письмо?", en: "{{Have you read the letter?}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Последнее упражнение этой части урока обобщает материал урока 10, а также содержит
          изученное в предыдущих уроках. Переведите на английский:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Он будет ждать (эту) медсестру.",
              en: "{{He will wait for the nurse.}}",
            },
            {
              ru: "Я был в этом городе прошлой осенью.",
              en: "{{I was in this town last autumn.}}",
            },
            { ru: "Посмотри на того зверя!", en: "{{Look at that animal.}}" },
            { ru: "Это - гусь.", en: "{{It is a goose.}}" },
            {
              ru: "(Эти) Инструменты - в (этом) сарае.",
              en: "{{The tools are in the shed.}}",
            },
            {
              ru: "Его жена любит тот журнал.",
              en: "{{His wife likes that magazine.}}",
            },
            { ru: "(Эта) Машинистка готова?", en: "{{Is the typist ready?}}" },
            {
              ru: "Мы видели всякие книжные шкафы.",
              en: "{{We saw all sorts of bookcases.}}",
            },
            { ru: "Как дела у твоей дочери?", en: "{{How is your daughter?}}" },
            { ru: "Он любит матчи по футболу.", en: "{{He likes football matches.}}" },
            {
              ru: "Наш пекарь не может сегодня прийти.",
              en: "{{Our baker cannot come today.}}",
            },
            {
              ru: "На (этом) письменном столе - газета.",
              en: "{{There is a newspaper on the desk.}}",
            },
            {
              ru: "Поставь (эту) лампу на (этот) телевизор.",
              en: "{{Put the lamp on the television set.}}",
            },
            { ru: "Пожалуйста, кофе с сахаром.", en: "{{Coffee with sugar, please.}}" },
            { ru: "Вот, пожалуйста!", en: "{{Here you are.}}" },
            {
              ru: "Она дала мне другой галстук.",
              en: "{{She gave me the other tie.}}",
            },
            { ru: "Я сделаю это после шести.", en: "{{I shall do it after six.}}" },
            { ru: "Эта чашка слишком полная.", en: "{{This cup is too full.}}" },
            {
              ru: "Вчера парикмахер подстриг тебе волосы.",
              en: "{{The barber cut your hair yesterday.}}",
            },
            { ru: "У них было десять буханок.", en: "{{They had ten loaves.}}" },
            {
              ru: "Дождь шёл до четверти третьего.",
              en: "{{It rained till a quarter past two.}}",
            },
            {
              ru: "Вчера вечером он видел Луну.",
              en: "{{He saw the Moon last night.}}",
            },
            { ru: "Это картофель?", en: "{{Is it a potato?}}" },
            {
              ru: "Она водила быстроходный автомобиль.",
              en: "{{She drove a fast car.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В заключение поработаем над произношением одинаковых английских звуков. Читайте,
          пожалуйста, вслух и четко:
        </p>
        <p>
          br<u>ow</u>n - t<u>ow</u>n - <u>our</u> - h<u>our</u> - t<u>ow</u>er
          <br />
          sh<u>oe</u> - t<u>oo</u> - r<u>oo</u>m - d<u>o</u> - tw<u>o</u>
          <br />
          sm<u>o</u>ke - n<u>o</u> - s<u>o</u> - g<u>o</u> - kn<u>ow</u>
          <br />t<u>a</u>ble - t<u>a</u>ke - w<u>ai</u>t - d<u>ay</u> - pl<u>a</u>ne.
        </p>
      </Group>
    </>
  );
}
