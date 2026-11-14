import { EnLine } from "@/components/common/EnLine/EnLine";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson03Part1() {
  return (
    <>
      <h2>УРОК 3. ЧАСТЬ ПЕРВАЯ</h2>
      <Group>
        <p>Новая группа слов. Повторяйте вслух:</p>
        <VocabList
          items={[
            { en: "country", ru: "страна" },
            { en: "town", ru: "город" },
            { en: "table", ru: "стол" },
            { en: "clock", ru: "часы" },
            { en: "day", ru: "день" },
            { en: "girl", ru: "девушка" },
            { en: "time", ru: "время" },
            { en: "afternoon", ru: "полдень" },
            { en: "in the afternoon", ru: "после полудня (днем)" },
            { en: "mother", ru: "мать" },
          ]}
        />
      </Group>
      <Group>
        <p>Повторим слова еще раз, употребляя артикли:</p>
        <VocabList
          items={[
            { en: "the day", ru: "(этот) день" },
            { en: "a table", ru: "стол" },
            { en: "in the afternoon", ru: "после полудня (днем)" },
            { en: "a town", ru: "город" },
            { en: "the mother", ru: "(эта) мать" },
            { en: "the country", ru: "(эта) страна" },
            { en: "the time", ru: "(это) время" },
            { en: "a clock", ru: "часы" },
            { en: "a girl", ru: "девушка" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Употребим новые слова в сочетании с уже известными в коротких предложениях. Прочитайте
          вслух английские предложения и обратите внимание на их русский перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "The boy and the girl.", ru: "(Этот) Мальчик и (эта) девушка." },
            { en: "The clock is on the table.", ru: "(Эти) Часы на (этом) столе." },
            {
              en: "The town is in this country.",
              ru: "(Этот) Город находится в этой стране.",
            },
            {
              en: "The mother sees the boy in the afternoon.",
              ru: "(Эта) Мать видит (этого) мальчика после полудня.",
            },
            {
              en: "The mother looks at the clock.",
              ru: "(Эта) Мать смотрит на (эти) часы.",
            },
            { en: "It is a good day.", ru: "Это хороший день." },
          ]}
        />
      </Group>
      <Group>
        <p>
          И еще несколько примеров для закрепления новых слов. Но прежде обратите внимание на
          следующее:
        </p>
        <p>
          <em>
            Если из контекста ясно, о каком предмете или понятии идет речь, то перед этим словом
            ставится определенный артикль <strong>the</strong>. Проследите это на примерах данного
            урока.
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I have no time to visit you.",
              ru: "У меня нет времени посетить Вас.",
            },
            { en: "There’s a clock in the office.", ru: "В (этом) бюро есть часы." },
            {
              en: "He goes to school in the afternoon.",
              ru: "Он идет в школу после полудня.",
            },
            { en: "It’s a bad country.", ru: "Это плохая страна." },
            { en: "She likes to go to town.", ru: "Она любит ходить в город." },
            { en: "The girl waits for the train.", ru: "Девушка ждет (этот) поезд." },
            { en: "It’s a good day.", ru: "Это хороший день." },
            { en: "Mary has two tables.", ru: "У Мэри есть два стола." },
            {
              en: "The mother sees the boy.",
              ru: "(Эта) Мать видит (этого) мальчика.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Проверим, знаете ли Вы новые слова. Переведите с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "время после полудня", en: "{{the afternoon}}" },
            { ru: "время", en: "{{time}}" },
            { ru: "страна", en: "{{a country}}" },
            { ru: "город", en: "{{a town}}" },
            { ru: "день", en: "{{a day}}" },
            { ru: "часы", en: "{{a clock}}" },
            { ru: "мать", en: "{{a mother}}" },
            { ru: "девушка", en: "{{a girl}}" },
            { ru: "стол", en: "{{a table}}" },
            { ru: "время после полудня", en: "{{the afternoon}}" },
          ]}
        />
      </Group>
      <Group>
        <p>Заполните пропуски в английских предложениях и поработайте над своим произношением.</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Это хороший день для того, чтобы пойти на прогулку.",
              en: "It’s a good {{day}} to go for a walk.",
            },
            { ru: "Нет времени на покупки.", en: "There’s no {{time}} for shopping." },
            {
              ru: "(Эта) Мать ищет (эту) девочку.",
              en: "The {{mother}} looks for the {{girl}}.",
            },
            {
              ru: "Я часто целый день жду в городе.",
              en: "I often wait in {{town}} for a {{day}}.",
            },
            {
              ru: "После обеда мы получаем стол.",
              en: "We get a {{table}} in the {{afternoon}}.",
            },
            {
              ru: "(Эти) Девушки имеют пять часов.",
              en: "The {{girls}} have five {{clocks}}.",
            },
            {
              ru: "(Этот) Мальчик хочет увидеть (эту) страну.",
              en: "The boy wants to see the {{country}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Выполняя последние два упражнения, Вы, вероятно, заметили новое слово <strong>for</strong>
          . Это предлог.
        </p>
        <p>
          Предлог <strong>for</strong> используется в различных оборотах и в различных значениях:
        </p>
        <VocabList
          items={[
            { en: "to wait for", ru: "ждать" },
            { en: "for a day", ru: "целый (весь) день" },
            { en: "to go for a walk", ru: "идти на прогулку" },
            { en: "to look for", ru: "искать" },
          ]}
        />
      </Group>
      <Group>
        <p>Выучим несколько новых слов. Отработайте их произношение, опираясь на транскрипцию:</p>
        <VocabList
          items={[
            { en: "nice", ru: "приятный, милый, красивый" },
            { en: "big", ru: "крупный, большой" },
            { en: "first", ru: "первый" },
            { en: "some", ru: "какой-то, немного, несколько" },
            { en: "there", ru: "там" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Научимся употреблять эти слова в предложениях. Прочитайте английские предложения, следя за
          своим произношением:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "It’s a nice girl.", ru: "Это милая девушка." },
            { en: "He goes first.", ru: "Он идет первым." },
            { en: "It’s a big factory.", ru: "Это большая фабрика." },
            { en: "I know some shops.", ru: "Я знаю несколько магазинов." },
            { en: "She’s there.", ru: "Она там." },
            { en: "It’s nice to see...", ru: "Приятно увидеть..." },
            { en: "The first boy goes...", ru: "Первый мальчик идет..." },
            { en: "She’s a big woman.", ru: "Она (большая) крупная женщина." },
            { en: "Some have a car.", ru: "Некоторые имеют машину." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Прочитайте следующие английские предложения и попробуйте их перевести. Работайте с красным
          фильтром.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I have **some** clocks.", ru: "У меня есть несколько часов." },
            { en: "We have to go **first**.", ru: "Мы должны идти первыми." },
            { en: "He sees a **big** station.", ru: "Он видит большую станцию." },
            {
              en: "**Some** girls go for a day.",
              ru: "Некоторые девушки едут на целый день.",
            },
            { en: "This is the **first** building.", ru: "Это (есть) первое здание." },
            { en: "He drives a **big** car.", ru: "Он ведет большую машину." },
            { en: "Kiev is **nice**.", ru: "Киев прекрасен." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Выполним упражнение со словами, которые мы выучили в этом уроке. Устно переведите на
          английский язык словосочетания и предложения, а затем проверьте правильность перевода и
          произношения с помощью красного фильтра.
        </p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "несколько больших часов", en: "some big clocks" },
            { ru: "милая страна", en: "a nice country" },
            { ru: "два больших стола", en: "two big tables" },
            { ru: "(этот) первый приятный день", en: "the first nice day" },
            { ru: "несколько девушек", en: "some girls" },
            { ru: "Я говорю с (этой) матерью.", en: "I speak to the mother." },
            { ru: "Время идти.", en: "It’s time to go." },
            { ru: "В стране пять городов.", en: "There are five towns in a country." },
            { ru: "Она идет после полудня.", en: "She goes in the afternoon." },
            { ru: "Анна бывает там часто.", en: "Ann is often there." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь самостоятельно составьте предложения с новыми словами. Проверьте себя с помощью
          красного фильтра. Несколько раз прочитайте получившиеся английские предложения, обращая
          особое внимание на произношение:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Мы идем на первую фабрику.", en: "{{We go to the first factory.}}" },
            {
              ru: "Мы посещаем (эту) фабрику после полудня.",
              en: "{{We visit the factory in the afternoon.}}",
            },
            {
              ru: "Милый мальчик открывает (эту) дверь.",
              en: "{{A nice boy opens the door.}}",
            },
            {
              ru: "В (этом) бюро (офисе) есть большой стол.",
              en: "{{There’s a big table in the office.}}",
            },
            {
              ru: "Некоторые комнаты имеют пять окон.",
              en: "{{Some rooms have five windows.}}",
            },
            {
              ru: "Нет времени идти на прогулку.",
              en: "{{There’s no time to go for a walk.}}",
            },
            { ru: "Мать входит в церковь.", en: "{{The mother enters a church.}}" },
            {
              ru: "(Этот) Город находится возле Киева.",
              en: "{{The town is near Kiev.}}",
            },
            {
              ru: "Они смотрят на красивые часы.",
              en: "{{They look at a nice clock.}}",
            },
            { ru: "Она ждет два дня.", en: "{{She waits for two days.}}" },
            {
              ru: "(Эта) Девушка в (этой) стране.",
              en: "{{The girl is in the country.}}",
            },
            {
              ru: "Какие-то мальчики ходят вечером.",
              en: "{{Some boys go in the evening.}}",
            },
            {
              ru: "Алекс ищет тебя в бюро.",
              en: "{{Alex looks for you in the office.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            В 1 и 2 уроках мы уже встречались с глаголом <strong>to be</strong> - быть, находиться,
            являться, и Вы уже знаете, как он употребляется с существительными и местоимениями 3
            лица (he, she, it), их заменяющими:
          </em>
        </p>
        <p>
          <em>Полная форма</em>: he is, she is, it is. <em>Сокращенная форма</em>: he’s, she’s,
          it’s.
        </p>
      </Group>
      <Group>
        <p>
          <em>
            Рассмотрим спряжение (изменение по лицам и числам) глагола <strong>to be</strong> в
            настоящем времени. Для каждого лица укажем сокращенную форму, употребляющуюся в
            разговорной речи.
          </em>
        </p>
        <table>
          <thead>
            <tr>
              <th>Лицо</th>
              <th>единственное число</th>
              <th>множественное число</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1-е</td>
              <td>I am = I’m — я есть</td>
              <td>we are = we’re — мы есть</td>
            </tr>
            <tr>
              <td>2-е</td>
              <td>you are = you’re — ты есть</td>
              <td>you are = you’re — вы есть</td>
            </tr>
            <tr>
              <td>3-е</td>
              <td>he (she, it) is = he’s = she’s = it’s — он (она, оно) есть</td>
              <td>they are = they’re — они есть</td>
            </tr>
          </tbody>
        </table>
      </Group>
      <Group>
        <p>
          Переведите на английский язык. Если у Вас есть сомнения, какую форму глагола быть следует
          употреблять, еще раз вернитесь к таблице.
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Она женщина.", en: "She is (she’s) a woman." },
            { ru: "Мы в (этой) гостинице.", en: "We are (we’re) in the hotel." },
            { ru: "(Эти) Столы красные.", en: "The tables are red." },
            { ru: "Он часто бывает в городе.", en: "He is often in town." },
            {
              ru: "Вечером они бывают в (этом) доме.",
              en: "In the evening they are (they’re) in the house.",
            },
            { ru: "Там есть пять комнат.", en: "There are five rooms there." },
            { ru: "Он должен быть в городе.", en: "He has to be in town." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Пополним наш запас слов несколькими глаголами. Первый из них Вы уже знаете. Произнесите
          вслух:
        </p>
        <VocabList
          items={[
            { en: "to be", ru: "быть, бывать, находиться" },
            { en: "to ask", ru: "спрашивать, просить" },
            { en: "to live", ru: "жить, проживать" },
            { en: "to want", ru: "хотеть" },
            { en: "to think", ru: "думать" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            В транскрипции глагола <strong>to think</strong> Вам встретился незнакомый еще символ{" "}
            <span data-transcription>[θ]</span>. Помните ли Вы о произношении английского th? Если
            это буквосочетание обозначает звонкий звук, мы будем записывать его{" "}
            <span data-transcription>[ð]</span>, если глухой, мы будем обозначать его{" "}
            <span data-transcription>[θ]</span>, как в глаголе <strong>to think</strong>. Поместите
            кончик языка между передними верхними и нижними зубами и постарайтесь произнести{" "}
            <span data-transcription>[s]</span>:
          </em>
        </p>
        <p>
          to think — <EnLine text={"[tə θɪŋk] — [θɪŋk]"} />
        </p>
        <p>
          <em>
            Приложите пальцы к гортани: голосовые связки не дрожат - звук глухой. Таким же способом
            потренируйтесь произносить <span data-transcription>[ð]</span>:
          </em>
        </p>
        <p>
          this — <EnLine text={"[ðɪs]"} />
        </p>
      </Group>
      <Group>
        <p>
          Выполним упражнения с новыми словами. Переведите на английский следующие выражения с
          личными местоимениями, а затем проверьте свое произношение:
        </p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "он (есть)", en: "he is" },
            { ru: "я хочу", en: "I want" },
            { ru: "ты спрашиваешь", en: "you ask" },
            { ru: "мы живем", en: "we live" },
            { ru: "они думают", en: "they think" },
            { ru: "они спрашивают", en: "they ask" },
            { ru: "ты (есть)", en: "you are" },
            { ru: "он живет", en: "he lives" },
            { ru: "мы хотим", en: "we want" },
            { ru: "ты думаешь", en: "you think" },
          ]}
        />
      </Group>
      <Group>
        <p>Запомнили ли Вы новые слова? Заполните пропуски в английских предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Нам тоже нравится (досл.: мы тоже любим) жить в Харькове.",
              en: "We also like to {{live}} in Kharkov.",
            },
            {
              ru: "Я думаю, что он хочет быть первым.",
              en: "I think he {{wants}} to be the first.",
            },
            { ru: "Они должны спросить Марию.", en: "They have to {{ask}} Maria." },
            {
              ru: "Она хочет жить в Париже.",
              en: "She {{wants}} to {{live}} in Paris.",
            },
            { ru: "Мы там всегда.", en: "We {{are}} always there." },
            {
              ru: "Я хочу иметь несколько часов.",
              en: "I {{want}} to have some clocks.",
            },
            {
              ru: "Я думаю, что это плохая школа.",
              en: "I {{think}} it’s a bad school.",
            },
            {
              ru: "Ты часто бываешь в (этой) квартире?",
              en: "{{Are}} you often in the apartment?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В следующем упражнении мы снова поработаем над употреблением новых глаголов. Переведите на
          английский язык и проверьте правильность произношения, используя красный фильтр:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я думаю, что она любит жить в городе.",
              en: "I think she likes to live in town.",
            },
            {
              ru: "Она часто хочет посещать торговую улицу.",
              en: "She often wants to visit the shopping street.",
            },
            {
              ru: "Я знаю первую гостиницу на (этой) улице.",
              en: "I know the first hotel in the street.",
            },
            {
              ru: "Потом он хочет быть в той церкви.",
              en: "Then he wants to be in the church.",
            },
            { ru: "Мы просим у тебя большой стол.", en: "We ask you for a big table." },
          ]}
        />
      </Group>
    </>
  );
}
