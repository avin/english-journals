import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function IntermediateLesson17Part1() {
  return (
    <>
      <h2>УРОК 17. ЧАСТЬ ПЕРВАЯ</h2>
      <p>Начнем наш урок с повторения уже известных Вам слов.</p>
      <ExerciseSection title="A.">
        <Group>
          <p>
            Дополните английские предложения одним из следующих слов: 1. jobs　2. wages　3.
            raise　4. labourers　5. unemployment　6. colleagues　7. members　8. trade-union　9.
            employees　10. strike　11. management　12. negotiations
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Что мы можем предпринять против растущей безработицы?",
                en: "What can we do against growing {{unemployment}}?",
              },
              {
                ru: "Он передал (досл.: оставил) управление своим предприятием своим сыновьям.",
                en: "He has left the {{management}} of his business to his sons.",
              },
              {
                ru: "Будет ли повышение для всех нас?",
                en: "Will there be a {{raise}} for all of us?",
              },
              {
                ru: "Существует много опасных занятий.",
                en: "There are many dangerous {{jobs}}.",
              },
              {
                ru: "Что думают об этом твои коллеги?",
                en: "What do your {{colleagues}} think of it?",
              },
              {
                ru: "Сколько служащих на этом предприятии?",
                en: "How many {{employees}} does that business have?",
              },
              {
                ru: "Все члены организации участвовали в собрании на прошлой неделе.",
                en: "All the {{members}} attended last week’s meeting.",
              },
              {
                ru: "Они хорошо зарабатывают. (досл.: Они зарабатывают хорошую зарплату.)",
                en: "They earn good {{wages}}.",
              },
              {
                ru: "Вам следовало бы проинформировать ваш профсоюз.",
                en: "You should inform your {{trade-union}}.",
              },
              {
                ru: "Только забастовка поможет нам получить то, что мы хотим.",
                en: "Only a {{strike}} can help us to get what we want.",
              },
              {
                ru: "Фабрике требуется значительно больше работников.",
                en: "The factory needs many more {{labourers}}.",
              },
              {
                ru: "Вчерашние переговоры не были успешными.",
                en: "Yesterday’s {{negotiations}} were not successful.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>
            В следующем упражнении заполните пропуски в английских предложениях соответствующими
            словами:
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Продвижения вперед почти не было.",
                en: "There has been {{hardly}} any progress.",
              },
              {
                ru: "Почему ты не обратился за этим?",
                en: "Why haven’t you {{applied}} for it?",
              },
              {
                ru: "Важно постоянно пробовать.",
                en: "It’s {{important}} to keep trying.",
              },
              {
                ru: "Пособия снова уменьшили.",
                en: "Benefits have been {{reduced}} again.",
              },
              {
                ru: "То, что говорит дирекция, - неправда.",
                en: "What management say is not {{true}}.",
              },
              {
                ru: "Они всё ещё ведут переговоры.",
                en: "They are still {{negotiating}}.",
              },
              { ru: "Они даже не спросили.", en: "They didn’t {{even}} ask." },
              {
                ru: "Вероятно, его уволят с работы. (досл.: Он, вероятно, будет уволен.)",
                en: "He will probably be {{fired}}.",
              },
              {
                ru: "Мы всё ещё не удовлетворены.",
                en: "We are not {{satisfied}} yet.",
              },
              { ru: "Зарплата будет повышена.", en: "Wages will be {{raised}}." },
              {
                ru: "Ежегодно повторяются те же трудности.",
                en: "The {{same}} difficulties return every year.",
              },
              {
                ru: "Сколько она будет зарабатывать теперь?",
                en: "How much will she {{earn}} now?",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          В этом грамматическом упражнении мы повторим некоторые неправильные глаголы. Поставьте
          глаголы в английских предложениях в нужной временной форме:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Кто тебе это дал?", en: "Who {{gave}} you that?" },
            { ru: "Куда они ушли?", en: "Where {{have}} they {{gone}}?" },
            {
              ru: "Мы не написали им ещё.",
              en: "We {{have}} not {{written}} to them yet.",
            },
            {
              ru: "Он медленно проехал мимо (того) дома.",
              en: "He {{drove}} slowly past the house.",
            },
            {
              ru: "Ты взял больше, чем тебе позволили.",
              en: "You {{took}} more than you were allowed to.",
            },
            {
              ru: "Она знала, как далеко она может идти.",
              en: "She {{knew}} how far she could go.",
            },
            {
              ru: "Почему ты не сделал этого?",
              en: "Why {{didn’t}} you {{do}} it?",
            },
            { ru: "Я ещё не говорил с ними.", en: "I haven’t {{spoken}} to them yet." },
            { ru: "Это было невозможно.", en: "It {{was}} impossible." },
            {
              ru: "Вы видели её когда-нибудь?",
              en: "{{Have}} you ever {{seen}} her?",
            },
            {
              ru: "Они думали, что мы не знаем.",
              en: "They {{thought}} we didn’t know.",
            },
            {
              ru: "Все они говорили по-испански.",
              en: "All of them {{spoke}} Spanish.",
            },
            {
              ru: "Ничего не ладилось в тот день. (досл.: Всё шло плохо... .)",
              en: "Everything {{went}} wrong that day.",
            },
            {
              ru: "Мы знаем это давно (много лет).",
              en: "We {{have known}} that for years.",
            },
            {
              ru: "Что ты сделал с этим?",
              en: "What {{have}} you {{done}} with it?",
            },
            {
              ru: "Я отнёс (досл.: взял) это на почту.",
              en: "I {{have taken}} it to the post-office.",
            },
            {
              ru: "Он никогда не водил такую большую машину.",
              en: "He {{has}} never {{driven}} such a big car.",
            },
            {
              ru: "Тогда (досл.: В те дни) она писала романы.",
              en: "She {{wrote}} novels in those days.",
            },
            {
              ru: "Я был здесь всю вторую половину дня.",
              en: "I {{have been}} here all afternoon.",
            },
            {
              ru: "Кому ты дал билеты?",
              en: "Whom {{have}} you {{given}} the tickets to?",
            },
            { ru: "Мы понимали друг друга.", en: "We {{understood}} each other." },
            {
              ru: "Они приехали поездом?",
              en: "{{Have}} they {{come}} by train?",
            },
            { ru: "Он читал мне (это) письмо.", en: "He {{read}} the letter to me." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Новые слова обоих уроков относятся к теме литературы и искусства. Прочитайте вслух,
          отчётливо произнося слова, первую группу новых существительных:
        </p>
        <VocabList
          items={[
            { en: "art", ru: "искусство" },
            { en: "artist", ru: "художник" },
            { en: "talent", ru: "талант, способность" },
            { en: "sculptor", ru: "скульптор" },
            { en: "photograph", ru: "фотография, снимок" },
            { en: "work of art", ru: "произведение искусства" },
            { en: "photographer", ru: "фотограф" },
            { en: "exhibition", ru: "выставка" },
            { en: "art gallery", ru: "художественная галерея" },
            { en: "expert", ru: "эксперт, знаток" },
            { en: "landscape", ru: "пейзаж" },
            { en: "painting", ru: "картина; живопись" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь повторите их в другой последовательности, обращая особое внимание на правильное
          произношение:
        </p>
        <VocabList
          items={[
            { en: "landscape", ru: "пейзаж" },
            { en: "photograph", ru: "фотография, снимок" },
            { en: "talent", ru: "талант, способность" },
            { en: "painting", ru: "картина; живопись" },
            { en: "sculptor", ru: "скульптор" },
            { en: "exhibition", ru: "выставка" },
            { en: "artist", ru: "художник" },
            { en: "expert", ru: "эксперт, знаток" },
            { en: "photographer", ru: "фотограф" },
            { en: "art", ru: "искусство" },
            { en: "art gallery", ru: "художественная галерея" },
            { en: "work of art", ru: "произведение искусства" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Внимательно прочитайте английские предложения, в которых использованы новые
          существительные. Ознакомьтесь с их переводом на русский язык:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He earns a living as an **artist**.",
              ru: "Он зарабатывает на жизнь живописью (досл.: как художник).",
            },
            {
              en: "There will be an **exhibition** of her works.",
              ru: "Будет выставка её работ.",
            },
            {
              en: "Remember that I am not an **expert**.",
              ru: "Помни, что я не знаток.",
            },
            {
              en: "It is difficult to say what **art** is.",
              ru: "Трудно сказать, что такое искусство.",
            },
            {
              en: "He doesn’t consider this a **work of art**.",
              ru: "Он не считает это произведением искусства.",
            },
            {
              en: "I don’t care much for **paintings**.",
              ru: "Я не очень интересуюсь живописью.",
            },
            {
              en: "Who are the people in this **photograph**?",
              ru: "Кто эти люди на этой фотографии?",
            },
            {
              en: "**Talent** is not the only thing you need.",
              ru: "Талант - не единственная вещь, которая необходима.",
            },
            {
              en: "His **landscapes** are famous.",
              ru: "Он известен своими пейзажами. (досл.: Его пейзажи знамениты.)",
            },
            {
              en: "Do you ever go to an **art gallery**?",
              ru: "Ты когда-нибудь ходишь в картинную галерею?",
            },
            {
              en: "Have you heard of that **sculptor**?",
              ru: "Вы слышали об этом скульпторе?",
            },
            {
              en: "The works of that **photographer** have appeared in many magazines.",
              ru: "Работы этого фотографа появились во многих журналах.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вы, наверное, уже выучили новые слова наизусть, и поэтому выполнить следующее упражнение,
          в котором надо вставить в английские предложения подходящие по смыслу новые слова, Вам
          будет не очень трудно:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Роден - один из самых знаменитых скульпторов.",
              en: "Rodin is one of the most famous {{sculptors}}.",
            },
            {
              ru: "Он преимущественно пишет пейзажи.",
              en: "He mainly paints {{landscapes}}.",
            },
            {
              ru: "Существуют (досл.: есть) ли профсоюзы художников?",
              en: "Are there trade-unions for {{artists}}?",
            },
            {
              ru: "Что думают об этом эксперты?",
              en: "What do the {{experts}} think of it?",
            },
            {
              ru: "Я думаю, у него нет особого (досл.: много) таланта.",
              en: "He hasn’t much {{talent}}, I think.",
            },
            {
              ru: "Некоторые произведения искусства стоят очень дорого (досл.: огромные деньги).",
              en: "Some {{works of art}} cost an enormous amount of money.",
            },
            {
              ru: "(Эта) Выставка закроется пятого сентября.",
              en: "The {{exhibition}} will close on September the fifth.",
            },
            {
              ru: "Она много читала об искусстве.",
              en: "She has read much about {{art}}.",
            },
            {
              ru: "Я застрахую (эту) картину.",
              en: "I will have the {{painting}} insured.",
            },
            {
              ru: "Он делает только чёрно-белые фотографии.",
              en: "He takes only black-and-white {{photographs}}.",
            },
            {
              ru: "В твоём городе есть художественная галерея?",
              en: "Is there an {{art gallery}} in your town?",
            },
            {
              ru: "В 1960 году она вышла замуж за фотографа.",
              en: "She married a {{photographer}} in 1960.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь несколько новых глаголов и прилагательных. Выразительно прочитайте их вслух,
          обращая внимание на произношение и перевод на русский язык:
        </p>
        <VocabList
          items={[
            { en: "talented", ru: "талантливый, одарённый" },
            { en: "artistic", ru: "художественный, артистический" },
            { en: "to adorn", ru: "украшать" },
            { en: "prominent", ru: "выдающийся, известный" },
            { en: "to inspire", ru: "вдохновлять" },
            { en: "picturesque", ru: "живописный" },
            { en: "to develop", ru: "развивать(ся), проявлять" },
            { en: "contemporary", ru: "современный" },
            { en: "to enlarge", ru: "увеличивать, укрупнять, расширять" },
            { en: "imaginary", ru: "воображаемый, нереальный, выдуманный" },
            { en: "to exhibit", ru: "1) экспонироваться на выставке, 2) проявлять, показывать" },
          ]}
        />
      </Group>
      <Group>
        <p>А сейчас прочитайте вслух предложения с новыми словами. Обратите внимание на перевод:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Paintings** adorn the walls of his living-room.",
              ru: "Картины украшают стены его гостиной.",
            },
            {
              en: "The book is about an **imaginary** world.",
              ru: "(Эта) Книга о воображаемом мире.",
            },
            {
              en: "His works **are exhibited** in Kiev now.",
              ru: "Его работы сейчас экспонируются в Киеве.",
            },
            {
              en: "She studies **contemporary art**.",
              ru: "Она изучает современное искусство.",
            },
            {
              en: "We will have it **enlarged**.",
              ru: "Мы попросим это увеличить.",
            },
            {
              en: "She is a **talented** writer.",
              ru: "Она талантливая писательница.",
            },
            {
              en: "You **should develop** your talents.",
              ru: "Вам следует развивать ваши способности.",
            },
            {
              en: "Has it any **artistic** value?",
              ru: "Это имеет какую-нибудь художественную ценность?",
            },
            {
              en: "They **were inspired** by the war.",
              ru: "Их вдохновила война. (досл.: Они были вдохновлены войной.)",
            },
            {
              en: "Those old houses are very **picturesque**.",
              ru: "Те старые здания очень живописны.",
            },
            {
              en: "He is one of the most **prominent** painters of his country.",
              ru: "Он является одним из наиболее выдающихся художников своей страны.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Пожалуй, Вы уже сумеете самостоятельно дополнить английские предложения новыми словами. И
          не забывайте читать по-английски вслух.
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Эту плёнку уже проявили? (досл.: Эта плёнка проявлена?)",
              en: "Has this film been {{developed}}?",
            },
            {
              ru: "Не бойся: животные в этом фильме ненастоящие (досл.: выдуманные).",
              en: "Don’t be afraid; the animals in this film are {{imaginary}}.",
            },
            {
              ru: "Она была очень терпелива (досл.: проявила много терпения).",
              en: "She {{exhibited}} much patience.",
            },
            { ru: "Они артистическая семья.", en: "They are an {{artistic}} family." },
            { ru: "Цветы украшают её комнату.", en: "Flowers {{adorn}} her room." },
            {
              ru: "Все говорят, что он одарённый молодой человек.",
              en: "Everybody says he is a {{talented}} young man.",
            },
            {
              ru: "Ты сможешь сам увеличить (эту) фотографию?",
              en: "Can you {{enlarge}} the photograph yourself?",
            },
            {
              ru: "Существует программа, посвященная современному роману.",
              en: "There is a programme about the {{contemporary}} novel.",
            },
            {
              ru: "Что Вас вдохновило больше всего?",
              en: "What {{inspired}} you most of all?",
            },
            {
              ru: "Она известный фотограф.",
              en: "She is a {{prominent}} photographer.",
            },
            {
              ru: "Недалеко от нашего дома есть живописное озеро.",
              en: "There is a {{picturesque}} lake not far from our house.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Переходим к грамматике. Вы помните, что вспомогательный глагол <strong>would</strong>{" "}
            употребляется в условных предложениях и косвенной речи, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He **would buy** the tickets on his way home.",
              ru: "Он *купил бы* (эти) билеты по дороге домой.",
            },
            {
              en: "She said she **would not read** it.",
              ru: "Она сказала, что (она) *не будет это читать*.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            <strong>Would</strong> также используется для выражения:
          </em>
        </p>
        <p>
          <em>1) чьей-то воли или желания, например:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I asked her to wait, but she **wouldn’t**.",
              ru: "Я просил её подождать, но она *не захотела*.",
            },
            {
              en: "She **would do** it, no matter what I said.",
              ru: "Она *сделала бы* это, что бы я ни говорил.",
            },
          ]}
        />
        <p>
          <em>2) привычного действия, относящегося к прошлому, например:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He **would** stand there for at least half an hour every day.",
              ru: "Он там *стоял* по меньшей мере по полчаса ежедневно.",
            },
            {
              en: "I **would** have everything ready by the time they arrived.",
              ru: "У меня (обычно) всё *было* готово к их приезду (досл.: ко времени, когда они приезжали).",
            },
          ]}
        />
        <p>
          <em>
            При переводе на русский язык в предложениях этого типа, как правило, употребляются
            наречия времени: <strong>всегда, обычно, часто</strong> и др. Подобное значение имеет
            уже известная Вам конструкция <strong>used to</strong>, которая чаще, чем{" "}
            <strong>would</strong>, используется в разговорной речи. Употребление глагола{" "}
            <strong>would</strong> в этом значении требует более широкого контекста, и потому данный
            глагол чаще всего встречается в описаниях.
          </em>
        </p>
      </Group>
      <Group>
        <p>
          Теперь переведите на английский язык следующие предложения, используя новые грамматические
          правила:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я обычно работал в течение часа, а потом выпивал чашку кофе.",
              en: "{{I would work for an hour and then have a cup of coffee.}}",
            },
            {
              ru: "Я сказал, что собираюсь успеть на последний поезд, но она не хотела и слышать об этом.",
              en: "{{I said I was going to catch the last train, but she wouldn’t hear of it.}}",
            },
            {
              ru: "Он обычно проверял все двери, прежде чем уйти.",
              en: "{{He would check all the doors before leaving.}}",
            },
            {
              ru: "Они не хотели слушать, поэтому мы вскоре ушли.",
              en: "{{They wouldn’t listen, so we soon left.}}",
            },
            {
              ru: "Было ещё темно, когда мы начинали работу.",
              en: "{{It would still be dark when we started working.}}",
            },
            {
              ru: "Я предложил свою помощь, но ты захотел это сделать сам.",
              en: "{{I offered to help, but you would do it alone.}}",
            },
            {
              ru: "Обычно мы вместе присутствовали на святой мессе.",
              en: "{{We would attend Holy Mass together.}}",
            },
            {
              ru: "Они не хотели поверить в то, что я им сказал.",
              en: "{{They wouldn’t believe what I told them.}}",
            },
            {
              ru: "Он мог и хотел заниматься этим, даже если в этом не было смысла.",
              en: "{{He could and would do it, even if it was no use.}}",
            },
            {
              ru: "Обычно она заканчивала (читать) книгу каждые три дня.",
              en: "{{She would finish a book every three days.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Остановимся подробнее на употреблении форм страдательного залога.</p>
        <p>
          <em>
            Вам уже известно, что если в предложении действительного залога есть и прямое, и
            косвенное дополнение, то такое предложение преобразуется в два предложения
            страдательного залога, например:
          </em>
        </p>
        <p>
          <em>действительный залог</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[{ en: "He gave me the money.", ru: "Он дал мне деньги." }]}
        />
        <p>
          <em>страдательный залог</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**The money** was given to me (by him).",
              ru: "*Деньги* были отданы мне.",
            },
            {
              en: "**I** was given the money (by him).",
              ru: "*Мне* дали деньги.",
            },
          ]}
        />
        <p>
          <em>
            В первом предложении подлежащим становится прямое дополнение <strong>the money</strong>,
            а во втором подлежащим выступает косвенное дополнение <strong>me</strong>.
          </em>
        </p>
      </Group>
      <Group>
        <p>
          Некоторые глаголы требуют использования частицы <strong>to</strong> перед косвенным
          дополнением, которое в этих случаях стоит после прямого, например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "They **delivered** the goods **to us**.",
              ru: "Они доставили нам товар.",
            },
          ]}
        />
        <p>
          С такими глаголами можно образовать предложения в форме страдательного залога, в которых в
          функции подлежащего будет выступать прямое дополнение, например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "They **delivered** __the goods__ to us.",
              ru: "",
            },
            {
              en: "__The goods__ were delivered to us.",
              ru: "Нам доставлен товар.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Ниже приведены глаголы, которые относятся к данной категории. Некоторые из них Вы уже
          знаете. Прочтите их правильно вслух и запомните их перевод:
        </p>
        <VocabList
          items={[
            {
              en: "to address to",
              ru: "обращаться (с чем-л.) к кому-л., направлять (что-л.) кому-л.",
            },
            { en: "to announce to", ru: "сообщать кому-л. (о чем-л.)" },
            { en: "to ascribe to", ru: "приписывать кому-л. (что-л.)" },
            {
              en: "to communicate to",
              ru: "сообщать (что-л.) кому-л., передавать (что-л.) кому-л.",
            },
            {
              en: "to confide to",
              ru: "признаваться (в чем-л.) кому-л., поверять (что-л.) кому-л.",
            },
            { en: "to dedicate to", ru: "посвящать (что-л.) кому-л." },
            { en: "to describe to", ru: "описывать (что-л.) кому-л." },
            { en: "to entrust to", ru: "вверять, поручать (что-л.) кому-л." },
            { en: "to explain to", ru: "объяснять (что-л.) кому-л." },
            { en: "to introduce to", ru: "представлять (что-л.) кому-л." },
            { en: "to mention to", ru: "упоминать (о чем-л.) кому-л." },
            { en: "to propose to", ru: "предлагать (что-л.) кому-л." },
            { en: "to read to", ru: "читать (что-л.) кому-л." },
            {
              en: "to refer to",
              ru: "ссылаться (на что-л.), относиться (к чему-л.), приписывать (что-л.) кому-л.",
            },
            { en: "to report to", ru: "сообщать (что-л.) кому-л., докладывать (что-л.) кому-л." },
            { en: "to reveal to", ru: "открывать (секрет), обнаруживать (что-л.)" },
            { en: "to say to", ru: "сказать (что-л.) кому-л." },
          ]}
        />
        <p>
          Запомните, что при добавлении к глаголу <strong>to refer</strong> окончания{" "}
          <strong>-ing</strong> или <strong>-ed</strong> последняя согласная удваивается:{" "}
          <strong>referring, referred</strong>.
        </p>
      </Group>
      <Group>
        <p>
          Теперь поупражняйтесь в преобразовании форм действительного залога в формы страдательного.
          В этих предложениях используются глаголы, которые требуют употребления частицы{" "}
          <strong>to</strong> с последующим косвенным дополнением:
        </p>
        <TransExercise
          direction="en-en2"
          items={[
            {
              en: "Я направила (это) письмо своей сестре. I addressed the letter to my sister. (Это) Письмо направлено моей сестре.",
              en2: "{{The letter was addressed to my sister (by me).}}",
            },
            {
              en: "Они нам это объявили. They have announced it to us. Нам об этом объявлено.",
              en2: "{{It has been announced to us.}}",
            },
            {
              en: "Он приписывает это происшествие погоде. He ascribes the accident to the weather. Это происшествие приписывается погоде.",
              en2: "{{The accident is ascribed to the weather.}}",
            },
            {
              en: "Они передадут ей (эти) новости. They will communicate the news to her. Новости будут ей переданы.",
              en2: "{{The news will be communicated to her.}}",
            },
            {
              en: "Вы можете это мне доверить. You can confide it to me. Мне это можно доверить.",
              en2: "{{It can be confided to me.}}",
            },
            {
              en: "Он посвятил роман своему отцу. He dedicated his novel to his father. Его роман посвящен его отцу.",
              en2: "{{His novel was dedicated to his father.}}",
            },
            {
              en: "Они уже описали мне это. They have already described it to me. Мне уже это описано.",
              en2: "{{It has already been described to me.}}",
            },
            {
              en: "Он не поручит им это. He will not entrust it to them. Им это не поручат.",
              en2: "{{It will not be entrusted to them.}}",
            },
            {
              en: "Мы объясним это тебе. We will explain it to you. Тебе это объяснят.",
              en2: "{{It will be explained to you.}}",
            },
            {
              en: "Я Вас ещё не представил им. I have not yet introduced you to them. Вы им ещё не представлены.",
              en2: "{{You have not yet been introduced to them.}}",
            },
            {
              en: "Они уже напоминали Вам об этом? Did they mention it to you? Вам уже напоминали об этом?",
              en2: "{{Was it mentioned to you?}}",
            },
            {
              en: "Он предложит это своим служащим. He will propose it to his employees. Это будет предложено его служащим.",
              en2: "{{It will be proposed to his employees.}}",
            },
            {
              en: "За очередными новостями обращайтесь в наше бюро в Киеве. For further news we refer you to our Kiev office. За очередными новостями вас направляют (Вы направляетесь) в наше бюро в Киеве.",
              en2: "{{For further news you are referred to our Kiev office.}}",
            },
            {
              en: "Кому он доложил об этом? To whom did he report it? Кому об этом доложено?",
              en2: "{{To whom was it reported?}}",
            },
            {
              en: "Они этот секрет никому не открыли. They haven’t revealed it to anybody. Этот секрет никому не был открыт.",
              en2: "{{It hasn’t been revealed to anybody.}}",
            },
            {
              en: "Они что-нибудь говорили об этом? Did they say anything about it? Об этом что-нибудь говорили?",
              en2: "{{Was anything said about it?}}",
            },
          ]}
        />
      </Group>
    </>
  );
}
