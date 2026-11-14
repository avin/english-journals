import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson07Part1() {
  return (
    <>
      <h2>УРОК 7. ЧАСТЬ ПЕРВАЯ</h2>
      <Group>
        <p>Начнем с новых слов. Читайте громко и вслух:</p>
        <VocabList
          items={[
            { en: "brother", ru: "брат" },
            { en: "friend", ru: "друг" },
            { en: "horse", ru: "конь, лошадь" },
            { en: "ship", ru: "корабль" },
            { en: "cigarette", ru: "сигарета" },
            { en: "fourth", ru: "четвертый" },
            { en: "year", ru: "год" },
            { en: "foot/feet", ru: "нога (стопа); ноги" },
            { en: "radio", ru: "радио" },
            { en: "song", ru: "песня" },
            { en: "music", ru: "музыка" },
            { en: "family", ru: "семья" },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь в другой последовательности:</p>
        <VocabList
          items={[
            { en: "a year", ru: "год" },
            { en: "the ship", ru: "(этот) корабль" },
            { en: "the family", ru: "(эта) семья" },
            { en: "a horse", ru: "конь, лошадь" },
            { en: "a friend", ru: "друг" },
            { en: "the radio", ru: "(это) радио" },
            { en: "the music", ru: "(эта) музыка" },
            { en: "a brother", ru: "брат" },
            { en: "the cigarette", ru: "(эта) сигарета" },
            { en: "a song", ru: "песня" },
            { en: "the fourth", ru: "четвертый" },
            { en: "a foot", ru: "нога (ступня)" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Употребим эти слова в сочетании с теми, которые мы уже знаем. Читайте, пожалуйста, вслух и
          следите за русским переводом:
        </p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            {
              en: "the **music** on the **radio**",
              ru: "(эта) музыка по (этому) радио",
            },
            { en: "a big **horse**", ru: "большой конь, лошадь" },
            { en: "the **fourth** window", ru: "четвертое окно" },
            { en: "my **feet**", ru: "мои ноги" },
            { en: "many **years**", ru: "много лет" },
            { en: "a blue **ship**", ru: "голубой корабль" },
          ]}
        />
      </Group>
      <Group>
        <p>
          А теперь введем новые слова в предложения. Понаблюдайте за их переводом в более широком
          контексте:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "My brother looks at the **horse**.",
              ru: "Мой брат смотрит на (этого) коня.",
            },
            {
              en: "Is this your **fourth** cigarette?",
              ru: "Это твоя четвертая сигарета?",
            },
            { en: "I hear a song on the **radio**.", ru: "Я слышу песню по радио." },
            { en: "Does a man have four **feet**?", ru: "У человека четыре ноги?" },
            { en: "It is a bad **year**.", ru: "Это плохой год." },
            {
              en: "Our **family** is in the square.",
              ru: "Наша семья на (этой) площади.",
            },
            { en: "She has many **friends**.", ru: "У нее много друзей." },
          ]}
        />
      </Group>
      <Group>
        <p>Вы уже запомнили новые слова? Переведите на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "(этот) корабль", en: "{{the ship}}" },
            { ru: "сигарета", en: "{{a cigarette}}" },
            { ru: "мои ноги", en: "{{my feet}}" },
            { ru: "(этот) конь", en: "{{the horse}}" },
            { ru: "радио", en: "{{a radio}}" },
            { ru: "брат", en: "{{a brother}}" },
            { ru: "друг", en: "{{a friend}}" },
            { ru: "(эта) музыка", en: "{{the music}}" },
            { ru: "(этот) год", en: "{{the year}}" },
            { ru: "четвертый", en: "{{fourth}}" },
            { ru: "(эта) семья", en: "{{the family}}" },
            { ru: "песня", en: "{{a song}}" },
          ]}
        />
      </Group>
      <Group>
        <p>В следующем упражнении вставьте пропущенные английские слова:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "На этой фабрике есть радио?",
              en: "Is there a {{radio}} at the factory?",
            },
            {
              ru: "Я вижу за (этим) окном лошадь.",
              en: "I see a {{horse}} through the window.",
            },
            { ru: "Мы были там год.", en: "We were there for a {{year}}." },
            {
              ru: "Их сигареты на (этом) столе.",
              en: "Their {{cigarettes}} are on the desk.",
            },
            { ru: "Он любит поезда и корабли.", en: "He likes trains and {{ships}}." },
            {
              ru: "(Этот) Четвертый мужчина - мой брат.",
              en: "The {{fourth}} man is my {{brother}}.",
            },
            {
              ru: "Я улыбаюсь, когда слушаю музыку.",
              en: "I smile when I hear {{music}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Обратите внимание на употребление предлога <strong>of</strong> в следующих конструкциях.
            Часто этот предлог передает в английском языке значение русского родительного падежа
            (отвечает на вопросы кого? чего?):
          </em>
        </p>
        <VocabList
          items={[
            { en: "a cup of coffee", ru: "чашка кофе" },
            { en: "a lot of cars", ru: "много машин" },
            { en: "a piece of paper", ru: "кусок бумаги" },
            { en: "the town of Paris", ru: "город Париж" },
            { en: "the month of March", ru: "месяц март" },
            { en: "some of my friends", ru: "некоторые из моих друзей" },
          ]}
        />
      </Group>
      <Group>
        <p>Выучите новые слова, обращая внимание на произношение:</p>
        <VocabList
          items={[
            { en: "cup", ru: "чашка" },
            { en: "coffee", ru: "кофе" },
            { en: "a lot", ru: "много" },
            { en: "piece", ru: "кусок, обрывок" },
            { en: "paper", ru: "бумага" },
            { en: "March", ru: "март" },
          ]}
        />
      </Group>
      <Group>
        <p>
          И снова новые слова. Повторите их, как обычно, несколько раз, обращая особое внимание на
          произношение:
        </p>
        <VocabList
          items={[
            { en: "less than", ru: "меньше, чем" },
            { en: "around", ru: "вокруг" },
            { en: "fast", ru: "быстро" },
            { en: "easy", ru: "легко" },
            { en: "about", ru: "о" },
            { en: "What about ...?", ru: "Что слышно ...? Как насчет ...?" },
          ]}
        />
      </Group>
      <Group>
        <p>Используем эти слова в простых предложениях. Читайте вслух, отрабатывая произношение:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Эти корабли быстрые.", en: "These ships are **fast**." },
            {
              ru: "Стулья (стоят) вокруг стола.",
              en: "The chairs are **around** the table.",
            },
            {
              ru: "По-английски говорить легко.",
              en: "It’s **easy** to speak English.",
            },
            {
              ru: "У меня меньше времени, чем у тебя.",
              en: "I have **less** time **than** you.",
            },
            { ru: "Мы слышим песню о России.", en: "We hear a song **about** Russia." },
            { ru: "Что с моими деньгами?", en: "**What about** my money?" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Прочтите английские предложения вслух, отрабатывая произношение, и переведите их на
          русский язык. Проверьте правильность перевода с помощью красного фильтра.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I like books about cars.", ru: "{{Я люблю книги о машинах.}}" },
            {
              en: "I see a lot of dogs in the garden.",
              ru: "{{Я вижу много собак в (этом) саду.}}",
            },
            { en: "Is this an easy song?", ru: "{{Это легкая песня?}}" },
            { en: "What about this chair?", ru: "{{Как насчет этого стула?}}" },
            {
              en: "Here are some of her family.",
              ru: "{{Здесь некоторые члены ее семьи.}}",
            },
            {
              en: "She will do this in less than a day.",
              ru: "{{Она сделает это меньше, чем за день.}}",
            },
            {
              en: "This car is cheap and fast.",
              ru: "{{Эта машина дешевая и быстрая.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Познакомьтесь с группой новых глаголов. Произносите их вслух и четко:</p>
        <VocabList
          items={[
            { en: "to sit", ru: "сидеть" },
            { en: "to smoke", ru: "курить" },
            { en: "to worry", ru: "волноваться, беспокоиться" },
            { en: "to show", ru: "показывать, демонстрировать" },
            { en: "to buy", ru: "покупать" },
            { en: "to sing", ru: "петь" },
            { en: "can", ru: "мочь, уметь" },
          ]}
        />
        <p>
          <em>
            Обратите внимание на то, что ни перед, ни после глагола <strong>can</strong> частица{" "}
            <strong>to</strong> не ставится, поскольку он относится к группе модальных глаголов.
          </em>
        </p>
      </Group>
      <Group>
        <p>
          Употребим новые глаголы в предложениях. Читайте вслух и попробуйте самостоятельно
          перевести:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "She **worries** about her brother.",
              ru: "{{Она беспокоится о своем брате.}}",
            },
            { en: "He **smokes** five cigarettes.", ru: "{{Он курит пять сигарет.}}" },
            {
              en: "**Can** you sit here for a short time?",
              ru: "{{Ты можешь посидеть здесь недолго?}}",
            },
            {
              en: "He shows his clocks to me.",
              ru: "{{Он показывает мне свои часы.}}",
            },
            {
              en: "They want to buy an expensive radio.",
              ru: "{{Они хотят купить дорогой радиоприемник.}}",
            },
            {
              en: "Can you sing a song for my daughter?",
              ru: "{{Ты можешь спеть песню для моей дочери?}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Отношение собственности (принадлежности) выражается добавлением окончания{" "}
            <strong>
              <u>-’s</u>
            </strong>{" "}
            к существительному, называющему владельца:
          </em>
        </p>
        <VocabList
          items={[
            { en: "father’s office", ru: "бюро (чье?) отца" },
            { en: "Igor’s bicycle", ru: "велосипед (чей?) Игоря" },
            { en: "my sister’s dog", ru: "собака (чья?) моей сестры" },
          ]}
        />

        <p>
          <em>
            Если существительное само оканчивается на <strong>-s</strong>, то к нему прибавляется
            только апостроф «’»:
          </em>
        </p>
        <VocabList items={[{ en: "Charles’ friend", ru: "друг Чарльза" }]} />

        <p>
          <em>
            То же значение принадлежности можно выразить описательно - при помощи предлога{" "}
            <strong>of</strong>:
          </em>
        </p>
        <p>
          the office <strong>of</strong> my father
          <br />
          the dog <strong>of</strong> my sister
          <br />
          the bicycle <strong>of</strong> Igor
          <br />
          the friend <strong>of</strong> Charles
        </p>
      </Group>
      <Group>
        <p>Теперь выучим два новых слова:</p>
        <VocabList
          items={[
            { en: "why", ru: "почему" },
            { en: "which", ru: "который, какой" },
          ]}
        />

        <p>
          Оба слова чаще всего употребляются в вопросительных предложениях. Как Вы помните, в них мы
          часто встречались со вспомогательным глаголом <strong>to do</strong>. Этот глагол в{" "}
          <em>простом прошедшем времени</em> имеет форму <strong>did</strong>.
        </p>

        <p>
          Рассмотрим примеры употребления <strong>which</strong> и <strong>why</strong> в
          предложениях:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Why did** he pay so much money?",
              ru: "Почему он заплатил так много денег?",
            },
            { en: "**Which** book **do** you want?", ru: "Какую книгу ты хочешь?" },
            { en: "**Did** he visit this factory?", ru: "Он посещал эту фабрику?" },
            { en: "**Why does** she never smoke?", ru: "Почему она никогда не курит?" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Личные местоимения, отвечающие на вопросы кому? чему? и кого? что?, выполняют роль
            дополнения. От личных местоимений образуются притяжательные. Они выражают
            принадлежность, отвечают на вопрос <strong>whose?</strong> чей? и в предложении являются
            определениями, то есть определяют существительные. Представим эти группы местоимений в
            таблице.
          </em>
        </p>
        <table>
          <thead>
            <tr>
              <th>
                Личные местоимения в роли подлежащего
                <br />
                (кто? что?)
              </th>
              <th>
                Притяжательные местоимения
                <br />
                (чей? чья? чьё?)
              </th>
              <th>
                Личные местоимения в роли дополнения
                <br />
                (кому? чему? кого? чего?)
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th colSpan={3}>Единственное число</th>
            </tr>
            <tr>
              <td>I — я</td>
              <td>my — мой</td>
              <td>me — меня, мне</td>
            </tr>
            <tr>
              <td>you — ты</td>
              <td>your — твой</td>
              <td>you — тебя</td>
            </tr>
            <tr>
              <td>he — он</td>
              <td>his — его</td>
              <td>him — ему</td>
            </tr>
            <tr>
              <td>she — она</td>
              <td>her — её</td>
              <td>her — ей</td>
            </tr>
            <tr>
              <td>it — оно, он, она</td>
              <td>its — его</td>
              <td>it — его</td>
            </tr>
            <tr>
              <th colSpan={3}>Множественное число</th>
            </tr>
            <tr>
              <td>we — мы</td>
              <td>our — наш</td>
              <td>us — нам</td>
            </tr>
            <tr>
              <td>you — вы</td>
              <td>your — ваш</td>
              <td>you — вам (вас)</td>
            </tr>
            <tr>
              <td>they — они</td>
              <td>their — их</td>
              <td>them — им (их)</td>
            </tr>
          </tbody>
        </table>

        <p>А вот примеры употребления этих местоимений:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "**It** is a bad suit.", ru: "*Это* плохой костюм." },
            {
              en: "**We** see the building and its entrance.",
              ru: "*Мы* видим (это) здание и его вход.",
            },
            { en: "**She** often visits **him**.", ru: "*Она* часто посещает *его*." },
            {
              en: "**You** will speak to **them**.",
              ru: "*Ты* будешь разговаривать *с ними*.",
            },
            { en: "**Her** eyes are blue.", ru: "*Её* глаза голубые." },
            { en: "**Our** car is not fast.", ru: "*Наша* машина не быстрая." },
            { en: "**He** will wait for **you**.", ru: "*Он* подождёт *тебя*." },
            {
              en: "**They** think that they know **us**.",
              ru: "*Они* думают, что знают *нас*.",
            },
            {
              en: "My sister often works on Sunday.",
              ru: "*Моя* сестра часто работает по воскресеньям.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Образуем степени сравнения прилагательного <strong>good</strong> <em>хороший</em>:
        </p>
        <VocabList
          items={[
            { en: "good", ru: "хороший (нач. форма)" },
            { en: "better", ru: "лучше (сравн. степень)" },
            { en: "the best", ru: "наилучший, самый лучший (превосх. степень)" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Переведите на английский язык, обращая, как всегда, внимание на правильность произношения:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "*Хороший* друг тебя понимает.",
              en: "{{A good friend understands you.}}",
            },
            {
              ru: "Гостиница *лучше*, чем дом?",
              en: "{{Is a hotel better than a house?}}",
            },
            {
              ru: "*Самый лучший* ресторан на этой улице.",
              en: "{{The best restaurant is in this street.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь заполните пропуски в английских предложениях недостающими словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Ты вчера курил?", en: "Did you {{smoke}} yesterday?" },
            {
              ru: "(Этот) Корабль за (этой) фабрикой.",
              en: "The {{ship}} is behind the factory.",
            },
            { ru: "Я покажу тебе мои книги.", en: "I will {{show}} you my books." },
            {
              ru: "Хочешь спеть эту песню о Лондоне?",
              en: "Do you want to {{sing}} this song about London?",
            },
            {
              ru: "Она беспокоится о своей семье.",
              en: "She {{worries}} about her family.",
            },
            {
              ru: "Какое время самое лучшее для чтения?",
              en: "What is the {{best}} time to read?",
            },
            {
              ru: "Сигареты для них не хороши.",
              en: "Cigarettes are not good for {{them}}.",
            },
            {
              ru: "(Эта) Почта близко от дома Джона.",
              en: "The post office is near {{John’s}} house.",
            },
            {
              ru: "Уличное движение меньше, чем во вторник?",
              en: "Is there {{less}} traffic {{than}} on Tuesday?",
            },
            { ru: "Те вопросы нелегки.", en: "Those questions are not {{easy}}." },
            {
              ru: "На (этой) кухне много рыбы.",
              en: "There is {{a lot}} of fish in the kitchen.",
            },
            { ru: "Какую машину он купил?", en: "What car {{did}} he {{buy}}?" },
            {
              ru: "Вокруг (этого) дома много животных.",
              en: "There are {{a lot}} of animals {{around}} the house.",
            },
          ]}
        />
      </Group>
    </>
  );
}
