import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function AdvancedLesson23Part1() {
  return (
    <>
      <h2>УРОК 23. ЧАСТЬ ПЕРВАЯ</h2>
      <p>
        Слова, которые мы будем повторять в этой тетради с уроками, связаны с посещением почты и
        телефонными разговорами:
      </p>
      <ExerciseSection title="A.">
        <Group>
          <p>Дополните следующие предложения недостающими словами и выражениями:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Где находится эта утренняя почта?",
                en: "Where's this morning {{post?}}",
              },
              {
                ru: "Сколько раз в течение дня вынимаются письма?",
                en: "How many times a day are there {{collections?}}",
              },
              {
                ru: "Есть ли поблизости ящик для писем?",
                en: "Is there a {{pillar box}} nearby?",
              },
              {
                ru: "Этот почтовый служащий - очень трудолюбивый человек.",
                en: "This {{counter clerk}} is a hard-working man.",
              },
              {
                ru: "Ты не знаешь, могу ли я послать телеграмму?",
                en: "Do you know whether I can send a {{telegram?}}",
              },
              {
                ru: "Уровень (досл.: стандарт) этих почтовых услуг очень низок.",
                en: "The standard of this {{mail-service}} is very low.",
              },
              {
                ru: "Как велики почтовые расходы?",
                en: "How much is the {{postage?}}",
              },
              {
                ru: "В моем почтовом ящике есть несколько писем.",
                en: "In my {{letter box}} there are a few letters.",
              },
              {
                ru: "Это письмо нужно немедленно вернуть отправителю.",
                en: "The letter must immediately be returned to the {{sender.}}",
              },
              {
                ru: "В этом конверте ничего нет.",
                en: "There's nothing in this {{envelope.}}",
              },
              {
                ru: "Я не знаю имя адресата.",
                en: "I don't know the name of the {{addressee.}}",
              },
              {
                ru: "Когда ты хочешь послать эти открытки?",
                en: "When do you want to send the {{postcards?}}",
              },
              {
                ru: "У него всегда грязные и липкие пальцы.",
                en: "He always has dirty and {{sticky}} fingers.",
              },
              {
                ru: "Премьер-министр должен продиктовать несколько писем.",
                en: "The prime minister must {{dictate}} a few letters.",
              },
              {
                ru: "Я не думаю, что это следует выслать заказным письмом.",
                en: "I don't think it needs to be {{registered.}}",
              },
              {
                ru: "Я обычно посылаю письма за границу авиапочтой.",
                en: "I usually send letters abroad {{by airmail.}}",
              },
              {
                ru: "Эти документы следует отправить почтой.",
                en: "The documents need to be {{mailed.}}",
              },
              {
                ru: "Не покупай этих марок; они не приклеиваются.",
                en: "Don't buy the stamps; they won't {{stick.}}",
              },
              {
                ru: "Он очень ловко украл этот бумажник.",
                en: "He stole the wallet in a {{dexterous}} way.",
              },
              {
                ru: "Сколько писем ты отправишь лично?",
                en: "How many letters will you {{post}} yourself?",
              },
              {
                ru: "Какие документы будут прилагаться к письму?",
                en: "What documents will be {{enclosed}} with the letter?",
              },
              { ru: "Этот конверт без марки.", en: "This envelope is {{unstamped.}}" },
              {
                ru: "Следует ответить обратной почтой.",
                en: "One has to reply {{by return.}}",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>
            В грамматическом упражнении повторим глаголы, после которых употребляется только
            герундий, а также глаголы, после которых употребляется и инфинитив, и герундий.
            Дополните предложения недостающими словами. Не забывайте об использовании красного
            фильтра:
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Что он предлагает сделать?",
                en: "What does he {{suggest}} doing?",
              },
              {
                ru: "Как можно написать такое!",
                en: "{{Fancy}} writing such a thing!",
              },
              {
                ru: "Он возмущается из-за того, что должен туда ехать.",
                en: "He {{resents}} having to go there.",
              },
              {
                ru: "Я должен избегать встреч с такими людьми.",
                en: "I must {{avoid}} meeting such people.",
              },
              {
                ru: "Они продолжали говорить то же самое.",
                en: "They {{kept on}} saying the same things.",
              },
              {
                ru: "Я откладывал разговор с ним так долго, насколько это (было) возможно.",
                en: "I {{postponed}} talking to him as long as possible.",
              },
              {
                ru: "Я не понимаю, почему она рассмеялась, когда я рассказал ей эту историю.",
                en: "I don't understand why she {{burst out}} laughing when I told her the story.",
              },
              {
                ru: "Они отрицали, что написали это письмо.",
                en: "They {{denied}} writing the letter.",
              },
              {
                ru: "Тебе не следует откладывать визит к врачу.",
                en: "You shouldn't {{put off}} going to the doctor.",
              },
              {
                ru: "Почему ты перестал писать романы?",
                en: "Why did you {{quit}} writing novels?",
              },
              {
                ru: "Он собирается выйти на пенсию.",
                en: "He {{intends}} to retire/retiring.",
              },
              {
                ru: "Я не написал это слово.",
                en: "I {{omitted}} to write/writing the word.",
              },
              {
                ru: "Он предложил прервать переговоры.",
                en: "He {{proposed}} to break off/breaking off the negotiations.",
              },
              {
                ru: "Он пренебрег изучением иностранных языков.",
                en: "He {{neglected}} to study/studying foreign languages.",
              },
              {
                ru: "Когда начал идти дождь?",
                en: "When did it {{start}} to rain/raining?",
              },
              {
                ru: "Мы перестали с ними связываться (с помощью средств связи).",
                en: "We {{ceased}} to communicate/communicating with them.",
              },
              {
                ru: "Они продолжают грабить пожилых людей.",
                en: "They {{continue}} to rob/robbing elderly people.",
              },
              {
                ru: "Он пытался перепрыгнуть через забор.",
                en: "He {{attempted}} to jump/jumping over the fence.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>Переведите несколько выражений, которые часто используются в повседневной речи:</p>
          <TransExercise
            direction="ru-en"
            excludeFromPractice
            items={[
              { ru: "Мне все равно.", en: "{{It's all the same to me.}}" },
              { ru: "Я сейчас вернусь.", en: "{{I shan't be a minute.}}" },
              { ru: "Правда?", en: "{{Is that so?}}" },
              {
                ru: "По какой-то причине. По неизвестной причине.",
                en: "{{For some reason or other.}}",
              },
              { ru: "Сюда, пожалуйста.", en: "{{This way, please.}}" },
              { ru: "Не следует беспокоиться.", en: "{{There's no need to worry.}}" },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>Познакомимся с новыми словами, которые встречаются в первом тексте:</p>
        <VocabList
          items={[
            { en: "summit", ru: "вершина; дипломатия на высшем уровне" },
            { en: "to be held", ru: "проходить, состояться" },
            { en: "non-alignment", ru: "нейтралитет (политический)" },
            { en: "cause", ru: "здесь: дело (например, мира)" },
            { en: "domestic", ru: "внутренний, относящийся к своей стране" },
            { en: "harmony", ru: "гармония, спокойствие" },
            { en: "alliance", ru: "альянс, союз" },
            { en: "throughout", ru: "во всем, во всей (напр.: регионе, стране)" },
            { en: "to nurture", ru: "воспитывать, обучать; вынашивать (план)" },
            { en: "to establish", ru: "здесь: завязать (контакты, отношения)" },
            { en: "adversary", ru: "противник, враг, соперник" },
            { en: "former", ru: "бывший" },
            { en: "to beset", ru: "окружать, осаждать (о неприятностях), не давать покоя" },
            { en: "besetting", ru: "постоянно преследующий, беспокоящий" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Проанализируйте предложения с новыми словами и их перевод. Не забывайте о чтении вслух и
          работе над произношением:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "All the European leaders are going to meet **at a summit** conference in Paris.",
              ru: "Все европейские лидеры собираются встретиться на конференции *на высшем уровне* в Париже.",
            },
            {
              en: "When will the meeting **be held**?",
              ru: "Когда *состоится* эта встреча?",
            },
            {
              en: "The policy of **non-alignment** has brought the country many political and economic benefits.",
              ru: "Политика *нейтралитета* принесла этой стране много политических и экономических выгод.",
            },
            {
              en: "They fight for the **cause** of world peace.",
              ru: "Они борются за *дело* мира во всем мире.",
            },
            {
              en: "Did you listen to the **domestic** news?",
              ru: "Ты слушал *внутренние* новости (новости *нашей страны*)?",
            },
            {
              en: "These incidents may damage the **domestic** harmony of our country.",
              ru: "Эти инциденты могут разрушить *внутренний мир* (досл.: гармонию) в нашей стране.",
            },
            {
              en: "The **alliance** is likely to break down soon.",
              ru: "Этот *союз*, вероятно, вскоре распадется.",
            },
            {
              en: "Rye is grown **throughout** the area.",
              ru: "Рожь выращивается *во всем* регионе.",
            },
            {
              en: "Your duty is to **nurture** your children.",
              ru: "Ваш долг - *воспитывать* своих детей.",
            },
            {
              en: "We **haven't established** diplomatic relations with that country yet.",
              ru: "Мы *не установили* еще дипломатических отношений с той страной.",
            },
            {
              en: "He has always been our **adversary**.",
              ru: "Он всегда был нашим *противником*.",
            },
            {
              en: "My **former** student is the chairman of that organization.",
              ru: "Мой *бывший* студент - председатель той организации.",
            },
            {
              en: "There are so many problems **besetting** the region.",
              ru: "Существует так много проблем, *беспокоящих* этот регион.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Дополните предложения недостающими словами, изученными в этом уроке:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Конференция состоялась на прошлой неделе.",
              en: "The conference {{was held}} last week.",
            },
            {
              ru: "Никто на встрече не голосовал за политику нейтралитета.",
              en: "At the meeting nobody voted in favour of the policy of {{non-alignment.}}",
            },
            { ru: "Они поддерживают наше дело.", en: "They support our {{cause.}}" },
            {
              ru: "Какова внутренняя политика правительства?",
              en: "What is the government's {{domestic}} policy?",
            },
            {
              ru: "Встреча на высшем уровне отложена.",
              en: "The {{summit}} meeting has been postponed.",
            },
            {
              ru: "Они живут в гармонии с природой.",
              en: "They live in {{harmony}} with nature.",
            },
            {
              ru: "Союз тех стран может угрожать миру во всем мире.",
              en: "The {{alliance}} of those countries may threaten world peace.",
            },
            {
              ru: "Во всем его теле я мог чувствовать напряжение.",
              en: "{{Throughout}} his body I could feel tension.",
            },
            {
              ru: "После многих лет вынашивания плана, он решил раскрыть его детали.",
              en: "After many years of {{nurturing}} the plan, he decided to reveal its details.",
            },
            {
              ru: "Нам следует установить дружеские отношения с той страной.",
              en: "We should {{establish}} friendly relations with that country.",
            },
            {
              ru: "Кто его главный противник?",
              en: "Who is his principal {{adversary?}}",
            },
            {
              ru: "Они надеются решить все проблемы, преследующие их.",
              en: "They hope to solve all the problems {{besetting}} them.",
            },
            {
              ru: "Бывший премьер-министр пользовался большей популярностью.",
              en: "The {{former}} prime minister enjoyed a bigger popularity.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Наш первый текст имеет форму сообщения, которое Вы могли бы услышать в теле- или
          радионовостях. Мы не привязываем эту информацию к конкретной стране. Это событие
          происходит в выдуманной стране Броландии.
        </p>
        <p>Внимательно прочтите текст:</p>
        <div>
          <h3>Summit Conference</h3>
          <p>
            Leaders from several countries are due to meet in a small picturesque village for an
            economic summit conference in Broland. The conference will be held next week. The host
            of the conference will be Broland's President. Over the last few years Broland's policy
            of non-alignment has served the cause of domestic harmony. Now that all the old
            alliances have broken down throughout the region, Broland feels obliged to take a more
            active role in nurturing the regional stability that it needs. In general, the country
            has created good relations with its neighbours and has established diplomatic relations
            with its former political adversaries. The leaders meeting in Broland next week hope to
            solve all the problems besetting the region.
          </p>
        </div>
      </Group>
      <Group>
        <p>Еще раз прочтите текст, чтобы правильно ответить на вопросы:</p>
        <TransExercise
          direction="en-en2"
          items={[
            {
              en: "What are leaders from several countries due to do?",
              en2: "{{Leaders from several countries are due to meet in a small picturesque village for an economic summit conference in Broland.}}",
            },
            {
              en: "When will the conference be held?",
              en2: "{{The conference will be held next week.}}",
            },
            {
              en: "Who will be the host of the conference?",
              en2: "{{The host of the conference will be Broland's President.}}",
            },
            {
              en: "Why does Broland feel obliged to take a more active role in nurturing the regional stability?",
              en2: "{{Because all the old alliances have broken down throughout the region.}}",
            },
            {
              en: "What relations has the country established with its former political adversaries?",
              en2: "{{The country has established diplomatic relations with its former political adversaries.}}",
            },
            {
              en: "What do the leaders meeting in Broland next week hope to solve?",
              en2: "{{The leaders meeting in Broland next week hope to solve all the problems besetting the region.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите предложения из текста на русский язык:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Leaders from several countries are due to meet in a small picturesque village for an economic summit conference in Broland.",
              ru: "{{Руководители нескольких стран должны встретиться в маленькой живописной деревушке на экономической конференции на высшем уровне в Броландии.}}",
            },
            {
              en: "The conference will be held next week.",
              ru: "{{Конференция состоится на следующей неделе.}}",
            },
            {
              en: "The host of the conference will be Broland's President.",
              ru: "{{Хозяином конференции будет Президент Броландии.}}",
            },
            {
              en: "Over the last few years Broland's policy of non-alignment has served the cause of domestic harmony.",
              ru: "{{В течение последних нескольких лет броландская политика нейтралитета служила делу внутреннего спокойствия в стране.}}",
            },
            {
              en: "Now that all the old alliances have broken down throughout the region, Broland feels obliged to take a more active role in nurturing the regional stability that it needs.",
              ru: "{{Теперь, когда распались все старые союзы во всем регионе, Броландия чувствует себя обязанной играть более активную роль в создании стабильности в регионе, в которой она нуждается.}}",
            },
            {
              en: "In general, the country has created good relations with its neighbours and has established diplomatic relations with its former political adversaries.",
              ru: "{{В целом, (эта) страна наладила хорошие отношения со своими соседями и установила дипломатические отношения с бывшими политическими противниками.}}",
            },
            {
              en: "The leaders meeting in Broland next week hope to solve all the problems besetting the region.",
              ru: "{{Руководители, которые встречаются в Броландии на следующей неделе, надеются решить все проблемы, беспокоящие этот регион.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите некоторые предложения и словосочетания на английский язык:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            {
              ru: "Конференция состоится на следующей неделе.",
              en: "{{The conference will be held next week.}}",
            },
            { ru: "во всем регионе", en: "{{throughout the region}}" },
            { ru: "хозяин конференции", en: "{{the host of the conference}}" },
            {
              ru: "экономическая конференция на высшем уровне",
              en: "{{economic summit conference}}",
            },
            { ru: "политика нейтралитета", en: "{{policy of non-alignment}}" },
            {
              ru: "служить делу внутреннего мира в стране",
              en: "{{to serve the cause of domestic harmony}}",
            },
            {
              ru: "развитие региональной стабильности",
              en: "{{nurturing the regional stability}}",
            },
            {
              ru: "установить дипломатические отношения",
              en: "{{to establish diplomatic relations}}",
            },
            {
              ru: "бывшие политические противники",
              en: "{{former political adversaries}}",
            },
            {
              ru: "решить все проблемы, беспокоящие этот регион",
              en: "{{to solve all the problems besetting the region}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В грамматической части упорядочим наши знания о словах <strong>will</strong> и{" "}
          <strong>would</strong> (форма прошедшего времени от <strong>will</strong>).
        </p>
        <p>
          <strong>Will</strong> и <strong>would</strong> <em>можно использовать для:</em>
        </p>

        <p>
          <em>1) выражения просьбы:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "(а) **Will** you do that for me, please?",
              ru: "Пожалуйста, сделайте это для меня.",
            },
            {
              en: "(б) **Will** you be so kind as to phone him, please?",
              ru: "Будьте добры, позвоните ему, пожалуйста.",
            },
          ]}
        />

        <p>
          <strong>Will</strong>{" "}
          <em>
            в том же самом смысле можно использовать после союза <strong>if</strong> в условном
            придаточном предложении:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "(в) If you **will** accept our offer, we **will** be happy.",
              ru: "*Если Вы будете добры принять наше предложение*, мы будем счастливы.",
            },
          ]}
        />

        <p>
          <em>
            Подобным образом можно использовать и <strong>would</strong>, которое звучит еще более
            вежливо:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "(г) **Would** you do that for me, please?",
              ru: "Не могли бы Вы сделать это для меня?",
            },
            {
              en: "(д) **Would** you be so kind as to phone him, please?",
              ru: "Не будете ли Вы так добры позвонить ему?",
            },
            {
              en: "(е) If you **would** accept our offer, we would be happy.",
              ru: "Если бы Вы были так добры, чтобы принять наше предложение, мы были бы очень счастливы.",
            },
          ]}
        />

        <p>
          <em>
            Постарайтесь особенно хорошо запомнить предложения (б), (с), (д), (е), с которыми Вы
            раньше не встречались.
          </em>
        </p>
        <p>
          <em>
            Русский перевод подобных предложений звучит несколько высокопарно, в то время как
            английские конструкции вполне естественны.
          </em>
        </p>

        <p>
          <em>
            2) для описания неисправности или отказа, особенно вещей и предметов, которые не хотят
            "исправно работать"; в этом случае используются <strong>won't (=will not)</strong> и{" "}
            <strong>wouldn't (would not)</strong>:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The door **won't** close.",
              ru: "Дверь *не хочет закрываться*.",
            },
            {
              en: "The pencil **won't** write.",
              ru: "Карандаш *не хочет писать*.",
            },
            {
              en: "The car **wouldn't** start.",
              ru: "Автомобиль *не хотел заводиться*.",
            },
          ]}
        />

        <p>
          <em>Оба слова также употребляют, когда говорят о людях или животных:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "She **won't** do that.",
              ru: "Она этого не сделает. (Она это *не хочет делать*.)",
            },
            {
              en: "She **wouldn't** follow the doctor's advice.",
              ru: "Она *не хотела следовать* совету врача.",
            },
            {
              en: "The dog **wouldn't** eat the bone.",
              ru: "Собака *не хотела есть* кость.",
            },
          ]}
        />

        <p>
          <em>
            Обратите внимание, что мы не используем в таких случаях глагол <strong>to want</strong>,
            хотя в русском переводе звучит <strong>хотеть</strong>.
          </em>
        </p>

        <p>
          <em>3) для описания чьих-то привычек или черт характера:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He'll often do things and then forget them.",
              ru: "Он часто что-то делает и потом забывает об этом.",
            },
            {
              en: "He would read stories to his children.",
              ru: "Он читал рассказы своим детям.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Закрепите полученные знания и переведите предложения на английский язык, используя
          описанные выше правила:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Он постоянно забывает, что делает.",
              en: "{{He will keep forgetting what he is doing.}}",
            },
            {
              ru: "Это вещество не хочет растворяться в воде.",
              en: "{{The substance won't dissolve in water.}}",
            },
            {
              ru: "Не будете ли Вы так добры, чтобы позволить мне пройти?",
              en: "{{Would you be so kind as to let me through?}}",
            },
            {
              ru: "Он может часами сидеть в гостиной и не говорить ни слова.",
              en: "{{He will sit in the living-room for hours without saying a word.}}",
            },
            {
              ru: "Сегодня утром мой автомобиль не хотел заводиться.",
              en: "{{This morning my car wouldn't start.}}",
            },
            {
              ru: "Компьютер снова не хочет работать.",
              en: "{{The computer won't work again.}}",
            },
            {
              ru: "Не могли бы Вы подать мне соль?",
              en: "{{Will you pass me the salt, please?}}",
            },
            { ru: "Я часто тебя встречал.", en: "{{I would often meet you.}}" },
            {
              ru: "Если бы Вы были так добры и поехали тем путем, мы бы могли избежать уличных пробок.",
              en: "{{If you would drive this way, we would avoid traffic jams.}}",
            },
            {
              ru: "Не могли бы Вы закрыть окно?",
              en: "{{Would you close the window, please?}}",
            },
            {
              ru: "Не будете ли Вы так добры, чтобы оставить сообщение для господина Смита?",
              en: "{{Will you be so kind as to leave a message for Mr. Smith?}}",
            },
            {
              ru: "Если вы захотите подождать минутку, я поищу эти документы.",
              en: "{{If you will wait a minute I will look for these documents.}}",
            },
          ]}
        />
      </Group>
    </>
  );
}
