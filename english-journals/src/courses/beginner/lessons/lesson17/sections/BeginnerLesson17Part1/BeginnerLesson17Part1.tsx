import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson17Part1() {
  return (
    <>
      <h2>УРОК 17. ЧАСТЬ ПЕРВАЯ</h2>
      <Group>
        <p>
          Начнём с новых существительных. Читайте их вслух и старайтесь запомнить их русское
          значение:
        </p>
        <VocabList
          items={[
            { en: "job", ru: "работа" },
            { en: "wages", ru: "зарплата, заработок" },
            { en: "raise", ru: "подъём, повышение" },
            { en: "labourer", ru: "рабочий (неквалифицированный)" },
            { en: "unemployment", ru: "безработица" },
            { en: "colleague", ru: "коллега" },
            { en: "trade union", ru: "профсоюз" },
            { en: "member", ru: "член" },
            { en: "negotiation(s)", ru: "переговоры, обсуждение условий" },
            { en: "employee", ru: "служащий" },
            { en: "strike", ru: "забастовка" },
            { en: "management", ru: "дирекция" },
          ]}
        />
      </Group>
      <Group>
        <p>Прочитайте эти слова в другой последовательности:</p>
        <VocabList
          items={[
            { en: "strike", ru: "забастовка" },
            { en: "member", ru: "член" },
            { en: "raise", ru: "подъём, повышение" },
            { en: "unemployment", ru: "безработица" },
            { en: "wages", ru: "зарплата, заработок" },
            { en: "job", ru: "работа" },
            { en: "management", ru: "дирекция" },
            { en: "trade union", ru: "профсоюз" },
            { en: "employee", ru: "служащий" },
            { en: "labourer", ru: "рабочий (неквалифицированный)" },
            { en: "negotiation(s)", ru: "переговоры, обсуждение условий" },
            { en: "colleague", ru: "коллега" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Рассмотрим примеры употребления новых слов в предложении. Читайте их, как всегда, вслух и
          следите за их русским значением:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I have many colleagues.", ru: "У меня много коллег." },
            { en: "There will be negotiations.", ru: "Состоятся переговоры." },
            { en: "We are waiting for the management.", ru: "Мы ждём дирекцию." },
            { en: "He has lost his job.", ru: "Он потерял (свою) работу." },
            { en: "The employees want to talk.", ru: "Служащие хотят поговорить." },
            { en: "Have you got a raise?", ru: "Ты получил повышение?" },
            { en: "Many members have already left.", ru: "Многие члены уже вышли." },
            {
              en: "Unemployment has become worse.",
              ru: "Безработица возросла. (досл.: ухудшилась)",
            },
            {
              en: "What will happen to the labourers?",
              ru: "Что произойдёт с рабочими?",
            },
            { en: "There will be a strike.", ru: "Будет забастовка." },
            {
              en: "We will talk about our wages.",
              ru: "Мы будем говорить о наших заработках.",
            },
            {
              en: "He will write to his trade union.",
              ru: "Он напишет в свой профсоюз.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Заполните пропуски в предложениях необходимыми английскими словами. Не забывайте о
          произношении!
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Есть сведения о забастовке?",
              en: "Is there news about the {{strike}}?",
            },
            {
              ru: "Переговоры остановились.",
              en: "The {{negotiations}} have stopped.",
            },
            { ru: "Какая у тебя работа?", en: "What kind of {{job}} have you got?" },
            { ru: "У нас меньше членов.", en: "We have fewer {{members}}." },
            {
              ru: "Они каждый год получают повышение.",
              en: "They get a {{raise}} every year.",
            },
            { ru: "Мои коллеги помогают мне.", en: "My {{colleagues}} help me." },
            { ru: "Большая безработица?", en: "Is there much {{unemployment}}?" },
            {
              ru: "У нас хорошие заработки. (досл.: Наши заработки хорошие.)",
              en: "Our {{wages}} are good.",
            },
            {
              ru: "Дирекция соберется сегодня вечером.",
              en: "The {{management}} will meet tonight.",
            },
            {
              ru: "Сейчас собираются рабочие.",
              en: "The {{labourers}} are meeting now.",
            },
            {
              ru: "Служащие волнуются долгое время.",
              en: "The {{employees}} have worried for a long time.",
            },
            {
              ru: "Профсоюзы много работают.",
              en: "The {{trade unions}} do a lot of work.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Запомнили ли Вы новые слова? Переведите их с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "работа", en: "{{job}}" },
            { ru: "коллеги", en: "{{colleagues}}" },
            { ru: "служащий", en: "{{employee}}" },
            { ru: "зарплата", en: "{{wages}}" },
            { ru: "дирекция", en: "{{management}}" },
            { ru: "член", en: "{{member}}" },
            { ru: "рабочий", en: "{{labourer}}" },
            { ru: "безработица", en: "{{unemployment}}" },
            { ru: "профсоюз", en: "{{trade union}}" },
            { ru: "заработки", en: "{{wages}}" },
            { ru: "переговоры", en: "{{negotiation(s)}}" },
            { ru: "забастовка", en: "{{strike}}" },
            { ru: "дирекция", en: "{{management}}" },
            { ru: "повышение, подъём", en: "{{raise}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            В следующем предложении можно выделить: <strong>действие</strong> (сказуемое) (⇒);{" "}
            <strong>тот, кто выполняет действие</strong>, то есть <strong>субъект действия</strong>{" "}
            (подлежащее) (Сд), и <strong>то, на что направлено действие</strong>, то есть{" "}
            <strong>объект действия</strong> (прямое дополнение) (Од).
          </em>
        </p>
        <p>Например:</p>
        <p>
          The boy (Сд, подлежащее) — opened (⇒, сказуемое) — the window (Од, прямое дополнение).
          <br />
          Мальчик — открыл — окно.
        </p>
      </Group>
      <Group>
        <p>
          <em>
            Если в предложении Сд является подлежащим, то такое предложение относят к
            действительному (активному) залогу, то есть в таких предложениях подлежащее ”действует”.
            Предложение может быть также в страдательном (пассивном) залоге. В таком случае на месте
            подлежащего находится прямое дополнение (Од), и подлежащее не ”действует”, а ”страдает”
            от действия, направленного на него. Например:
          </em>
        </p>
        <p>
          The window (Од) — was opened (⇐) — by the boy (Сд).
          <br />
          Окно — было открыто — мальчиком.
        </p>
      </Group>
      <Group>
        <p>
          <em>
            Как следует из примера, приведенного выше, конструкция страдательного (пассивного)
            залога выглядит так:
          </em>
        </p>
        <p>
          форма <strong>to be</strong> +{" "}
          <strong>причастие прошедшего времени основного глагола</strong>
        </p>
        <p>
          <em>
            С формой причастия совершенного вида Вы уже встречались, рассматривая завершенное время.
          </em>
        </p>
      </Group>
      <Group>
        <p>Проанализируйте несколько примеров предложений в страдательном залоге:</p>
        <p>
          <em>настоящее время</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "The door is opened.", ru: "Дверь открыта." },
            { en: "We are visited.", ru: "Нас посещают." },
            { en: "The letter is written.", ru: "Письмо пишется." },
            { en: "The book is returned.", ru: "Книга возвращается." },
            { en: "The newspaper is read.", ru: "Газета читается." },
          ]}
        />
        <p>
          <em>прошедшее время</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "The bread was eaten.", ru: "Хлеб был съеден." },
            { en: "The money was paid.", ru: "Деньги были уплачены." },
            { en: "The car was shown.", ru: "Машина была показана." },
            { en: "The songs were sung.", ru: "Песни были спеты." },
            { en: "The chairs were made.", ru: "Стулья были сделаны." },
          ]}
        />
        <p>
          Обратите внимание на то, что в настоящем времени в предложениях страдательного залога
          глагол <strong>to be</strong> (<em>есть</em>) на русский язык не переводится.
        </p>
      </Group>
      <Group>
        <p>
          <em>Употребление времён в страдательном залоге такое же, как и в действительном.</em>
        </p>
        <p>
          <em>Вот пример страдательного залога в завершенном времени:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[{ en: "The book has been returned.", ru: "Книга была возвращена." }]}
        />
      </Group>
      <Group>
        <p>
          Объект действия (<em>прямое дополнение</em>) в действительном залоге становится{" "}
          <em>подлежащим</em> в страдательном залоге, например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "He opened the door.", ru: "Он открыл дверь." },
            { en: "The door was opened by him.", ru: "Дверь была открыта им." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Объединим упражнение на образование страдательного залога с изучением новых глаголов (все
          они правильные). Вот они в трёх основных формах:
        </p>
        <table>
          <tbody>
            <tr>
              <td>to negotiate — вести переговоры</td>
              <td>negotiated</td>
              <td>negotiated</td>
            </tr>
            <tr>
              <td>to raise — поднимать, повышать</td>
              <td>raised</td>
              <td>raised</td>
            </tr>
            <tr>
              <td>to fire — уволить</td>
              <td>fired</td>
              <td>fired</td>
            </tr>
            <tr>
              <td>to apply for — обращаться</td>
              <td>applied</td>
              <td>applied</td>
            </tr>
            <tr>
              <td>to earn — заслужить, заработать</td>
              <td>earned</td>
              <td>earned</td>
            </tr>
            <tr>
              <td>to reduce — сократить, уменьшить</td>
              <td>reduced</td>
              <td>reduced</td>
            </tr>
          </tbody>
        </table>
      </Group>
      <Group>
        <p>
          Вот примеры их употребления. Читайте их вслух, обращая особое внимание на форму и перевод
          предложений в страдательном залоге. В русском языке в таких случаях часто употребляется
          безличная конструкция типа «сделано», «уволено» и т.д.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We negotiated for five hours.",
              ru: "Мы вели переговоры пять часов.",
            },
            { en: "Our wages were raised.", ru: "Наши заработки были повышены." },
            { en: "Two employees were fired.", ru: "Двух служащих уволили с работы." },
            { en: "I have applied for that job.", ru: "Я обратился за той работой." },
            { en: "Do they earn less?", ru: "Они зарабатывают меньше?" },
            {
              en: "Unemployment was reduced last year.",
              ru: "Безработица уменьшилась (досл.: была сокращена) в прошлом году.",
            },
            {
              en: "They have negotiated all afternoon.",
              ru: "Они вели переговоры всю вторую половину дня.",
            },
            { en: "Wages have been raised.", ru: "Заработки были повышены." },
            { en: "I have been fired.", ru: "Меня уволили (с работы)." },
            {
              en: "Two men applied for a job.",
              ru: "Двое мужчин обратились за работой.",
            },
            {
              en: "I have always earned enough.",
              ru: "Я всегда зарабатывал достаточно.",
            },
            {
              en: "They have reduced (cut) our wages.",
              ru: "Они сократили (срезали) наши заработки.",
            },
            {
              en: "The trade union negotiated for us.",
              ru: "Профсоюз вёл переговоры от нашего имени.",
            },
            {
              en: "What job have you applied for?",
              ru: "За какой работой Вы обратились?",
            },
            { en: "All labourers have been fired.", ru: "Всех рабочих уволили." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Выполнив следующее упражнение, Вы закрепите понятие страдательного залога. Вставьте
          необходимую (временную) форму глагола <strong>to be</strong> на место пропусков в
          английских предложениях:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Деньги были заработаны за один день.",
              en: "The money {{was earned}} in one day.",
            },
            { ru: "Машина управлялась ею.", en: "The car {{was driven}} by her." },
            {
              ru: "Сколько велосипедов было продано?",
              en: "How many bicycles {{were sold}}?",
            },
            { ru: "Книга была дана мне.", en: "The book {{was given}} to me." },
            { ru: "Кухня убрана.", en: "The kitchen {{is cleaned}}." },
            {
              ru: "Их уволили с работы на прошлой неделе.",
              en: "They {{were fired}} last week.",
            },
            {
              ru: "На эти рабочие места претендентов не было.",
              en: "These jobs {{were not applied}} for.",
            },
            { ru: "Письмо было отправлено.", en: "The letter {{has been sent}}." },
            {
              ru: "(Эта) Комната используется нами.",
              en: "This room {{is used}} by us.",
            },
            {
              ru: "(Эта) Одежда носится всеми.",
              en: "These clothes {{are worn}} by everybody.",
            },
            {
              ru: "(Эта) Гостиница была открыта в прошлом месяце.",
              en: "The hotel {{was opened}} last month.",
            },
            { ru: "Он был замечен нами.", en: "He {{was seen}} by us." },
            {
              ru: "Нам были повышены заработки.",
              en: "Our wages {{have been}} raised.",
            },
            { ru: "Продаётся мало костюмов.", en: "Few suits {{are sold}}." },
            { ru: "Работа делается в спешке.", en: "The work {{is done}} in a hurry." },
            {
              ru: "Вода была выпита животными.",
              en: "The water {{has been drunk}} by the animals.",
            },
            {
              ru: "Деньги были уплачены слишком поздно.",
              en: "The money {{has been paid}} too late.",
            },
            {
              ru: "Детей привозят на машине.",
              en: "The children {{are brought}} by car.",
            },
            {
              ru: "Нас поблагодарила дирекция. (досл.: Мы были отблагодарены дирекцией.)",
              en: "We {{were thanked}} by the management.",
            },
            {
              ru: "Это было понятно всем (досл.: понято всеми).",
              en: "It {{was understood}} by everybody.",
            },
            { ru: "Это было забыто.", en: "It {{has been forgotten}}." },
            { ru: "Музыка была услышана ими.", en: "The music {{was heard}} by them." },
            { ru: "Тебя уволили с работы?", en: "{{Have}} you {{been fired}}?" },
            { ru: "Пальто было надето ею.", en: "The coat {{was put on}} by her." },
            { ru: "Кофе разлит нами.", en: "The coffee {{is poured out}} by us." },
            { ru: "Дверь была захлопнута мной.", en: "The door {{was shut}} by me." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вы уже обратили внимание на то, что слово <strong>wages</strong> в наших примерах
          употребляется исключительно во множественном числе и требует после себя глагола во
          множественном числе.
        </p>
        <p>
          <em>
            Слов, которые обычно или исключительно употребляются во множественном, а не в
            единственном числе, в английском языке довольно много.
          </em>
        </p>
        <p>
          <em>Вот некоторые из них:</em>
        </p>
        <VocabList
          items={[
            { en: "contents", ru: "содержимое" },
            { en: "oats", ru: "овёс" },
            { en: "savings", ru: "сбережения" },
            { en: "proceeds", ru: "доход (только во мн. числе)" },
            { en: "riches", ru: "богатство (только во мн. числе)" },
            { en: "thanks", ru: "благодарность (только во мн. числе)" },
            { en: "surroundings", ru: "окрестности (только во мн. числе)" },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Содержимое дорого.", en: "{{The contents are expensive.}}" },
            {
              ru: "Лошади едят овес. (досл.: Овёс поедается лошадьми.)",
              en: "{{Oats are eaten by horses.}}",
            },
            {
              ru: "Какой доход с этого магазина?",
              en: "{{What are the proceeds from this shop?}}",
            },
            {
              ru: "Всем нам известно о его богатстве.",
              en: "{{His riches are known to all of us.}}",
            },
            {
              ru: "Я поблагодарил их. (досл.: Я дал им свою благодарность)",
              en: "{{I gave them my thanks.}}",
            },
            { ru: "Это милые окрестности.", en: "{{These are nice surroundings.}}" },
            {
              ru: "Его сбережения были использованы.",
              en: "{{His savings have been used.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Рассмотрим употребление неопределённых местоимений <strong>some</strong> и{" "}
            <strong>any</strong>. Неопределенное местоимение <strong>some</strong> - кое-что,
            кое-какой, какой-то, какой-нибудь, некоторый, несколько употребляется главным образом в
            утвердительных предложениях:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "There are some tools in the shed.",
              ru: "В сарае есть кое-какие инструменты.",
            },
          ]}
        />
        <p>
          <em>
            В вопросительных и отрицательных предложениях чаще используется местоимение{" "}
            <strong>any</strong> - какой-нибудь, никакой:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Are there any tools in the shed?",
              ru: "В сарае есть какие-нибудь инструменты?",
            },
            {
              en: "There are not any tools in the shed.",
              ru: "В сарае нет никаких инструментов.",
            },
          ]}
        />
        <p>
          <em>
            Как видите, сочетание <strong>not any</strong> означает никакой и в английском
            предложении чаще заменяется на <strong>no</strong> - нет:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "There are no tools in the shed.",
              ru: "В сарае нет никаких инструментов.",
            },
          ]}
        />
      </Group>
    </>
  );
}
