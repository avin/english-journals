import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function AdvancedLesson01Part2() {
  return (
    <>
      <h2>УРОК 1. ЧАСТЬ ВТОРАЯ</h2>
      <p>Вернемся к повторению слов и грамматики.</p>
      <ExerciseSection title="A.">
        <Group>
          <p>Дополните английские предложения недостающими словами:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Я буду сидеть во втором вагоне с конца поезда.",
                en: "I'll be sitting in the second {{carriage}} from the end of the train.",
              },
              {
                ru: "Я хочу путешествовать в купе первого класса.",
                en: "I want to travel in a first-class {{compartment}}.",
              },
              {
                ru: "Это купе для курящих. Тебе можно здесь курить.",
                en: "This is a {{smoker}}. You're allowed to smoke in here.",
              },
              {
                ru: "Кондуктор находится в следующем купе.",
                en: "The {{conductor}} is in the next compartment.",
              },
              {
                ru: "Пассажиров просят оставаться в своих купе.",
                en: "All {{passengers}} are required to stay in their compartments.",
              },
              {
                ru: "Следующий поезд в Варшаву по расписанию прибывает в час ночи.",
                en: "The next train to Warsaw {{is due}} at one a.m.",
              },
              {
                ru: "На первой платформе стоит товарный поезд.",
                en: "There is a {{goods train}} at platform one.",
              },
              {
                ru: "Мой автомобиль застрахован от кражи.",
                en: "My car is {{insured}} against theft.",
              },
              {
                ru: "Я провожу тебя на автостанцию.",
                en: "I'll {{see you off}} at the bus station.",
              },
              { ru: "Автобус опаздывает.", en: "The bus is {{overdue}}." },
              {
                ru: "Я думаю, что поеду скорым поездом.",
                en: "I think I'll take a {{fast train}}.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>
            Теперь повторите использование неопределенного артикля и абстрактных существительных без
            артикля. Дополните английские предложения недостающими словами:
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Кто Вы по профессии? (Что Вы делаете, чтобы заработать на жизнь?)",
                en: "What do you do {{for a living}}?",
              },
              {
                ru: "Не дразни ее, потому что у нее ужасная головная боль.",
                en: "Don't tease her because she has {{a terrible headache}}.",
              },
              { ru: "У нее хороший аппетит.", en: "She has {{a good appetite}}." },
              {
                ru: "Он звонит своей жене много раз в течение дня.",
                en: "He phones his wife {{many times a day}}.",
              },
              {
                ru: "Пожалуйста, входите по одному, а не все вместе.",
                en: "Please, come in one {{at a time}}, not all together.",
              },
              {
                ru: "Скажи им об этом громко.",
                en: "Tell them about it {{in a loud voice}}.",
              },
              {
                ru: "Вчера вечером у нее была лихорадка.",
                en: "Yesterday evening she {{had a fever}}.",
              },
              {
                ru: "Они позеленели от зависти, когда увидели наш новый дом.",
                en: "They were green with {{envy}} when they saw our new house.",
              },
              {
                ru: "Я больше не верю в ее честность.",
                en: "I no longer believe in her {{honesty}}.",
              },
              {
                ru: "Он очень хороший учитель истории.",
                en: "He's a very good teacher of {{history}}.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>

      <Group>
        <p>
          Познакомьтесь с новыми словами и выражениями. Читайте их вслух, обращая внимание на
          произношение и перевод:
        </p>
        <VocabList
          items={[
            { en: "in reply to", ru: "в ответ на" },
            { en: "to apply for the position of", ru: "подать заявление на должность" },
            { en: "social worker", ru: "работник социального обеспечения" },
            { en: "to enclose (with)", ru: "прилагать к" },
            { en: "curriculum vitae", ru: "автобиография" },
            { en: "graduate", ru: "выпускник" },
            { en: "to read", ru: "учиться (в университете), изучать" },
            { en: "the social sciences", ru: "общественные науки" },
            { en: "to graduate (from)", ru: "закончить (учебу), быть выпускником" },
            { en: "considerable", ru: "значительный, важный" },
            { en: "to deal with", ru: "иметь дело с, заниматься (чем-либо)" },
            { en: "handicapped", ru: "страдающий каким-то физическим недостатком, неполноценный" },
            { en: "to establish", ru: "основывать, создавать, учреждать" },
          ]}
        />
      </Group>
      <Group>
        <p>Приведем примеры использования новых слов.</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "What did you write **in reply to** his suggestion?",
              ru: "Что ты написал в ответ на его предложение?",
            },
            {
              en: "My mother is going **to apply for the position of** headmaster.",
              ru: "Моя мама собирается подать заявление на соискание должности директора школы.",
            },
            {
              en: "We need more **social workers**.",
              ru: "Нам нужно больше работников социального обеспечения.",
            },
            {
              en: "I **enclose** a cheque for a hundred pounds with this letter.",
              ru: "К этому письму я прилагаю чек на сто фунтов.",
            },
            {
              en: "Why haven't you written your **curriculum vitae** yet?",
              ru: "Почему ты еще не написал свою биографию?",
            },
            {
              en: "He is a **graduate** of Oxford University.",
              ru: "Он выпускник Оксфордского Университета.",
            },
            {
              en: "Tom wants **to read** English.",
              ru: "Том хочет читать по-английски (изучать английский).",
            },
            {
              en: "Did you really read the **social sciences**?",
              ru: "Ты в самом деле изучал общественные науки?",
            },
            {
              en: "John **graduated from** a very good university.",
              ru: "Джон закончил очень хороший университет.",
            },
            {
              en: "As you will see, a **considerable** number of people say “No”.",
              ru: 'Как ты видишь, значительное количество людей говорят "Нет".',
            },
            {
              en: "Is there anybody in this company who **deals with** complaints?",
              ru: "Есть ли кто-либо в этой фирме, кто занимается рекламациями?",
            },
            {
              en: "A friend of mine has a **handicapped** son.",
              ru: "У одного из моих друзей сын страдает физическими недостатками.",
            },
            {
              en: "This company **was established** many years ago.",
              ru: "Это предприятие было основано много лет назад.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Познакомьтесь с очередной группой новых слов. Читайте их вслух, обращая внимание на
          произношение:
        </p>
        <VocabList
          items={[
            { en: "to cater for the needs of", ru: "удовлетворять запросам, служить помощью" },
            { en: "mentally and physically disabled", ru: "ущербный душевно и физически" },
            { en: "to gain", ru: "добывать, зарабатывать" },
            { en: "to furnish", ru: "снабжать, предоставлять" },
            { en: "insight (into)", ru: "понимание, взгляд (на что-либо)" },
            { en: "to face", ru: "стоять лицом (к чему-то), сталкиваться с" },
            { en: "to engage", ru: "наниматься, принимать участие, заниматься" },
            { en: "voluntary", ru: "добровольный, сознательный" },
            {
              en: "to broaden one's horizons",
              ru: "расширить свои горизонты, обогатить свои знания",
            },
            { en: "establishment", ru: "учреждение, ведомство" },
            { en: "to pursue", ru: "продолжать" },
            { en: "interview", ru: "собеседование (при найме на работу)" },
            { en: "at your convenience", ru: "когда Вам удобно" },
            { en: "Yours faithfully", ru: "с уважением к Вам" },
          ]}
        />
      </Group>

      <Group>
        <p>Употребим новые слова в предложениях. Читайте их громко и выразительно:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "In this country no attempt is made **to cater for** the needs of the elderly.",
              ru: "В этой стране не делается ничего, чтобы *удовлетворить потребности* престарелых.",
            },
            {
              en: "Why are you afraid of the **mentally and physically disabled**?",
              ru: "Почему ты боишься людей, *ущербных душевно и физически*?",
            },
            {
              en: "You'll **gain** nothing by joining them.",
              ru: "Ты ничего не *выгадаешь*, присоединившись к ним.",
            },
            {
              en: "These people are responsible for **furnishing** us with the necessary translation.",
              ru: "Эти люди отвечают за *обеспечение* нас необходимым переводом.",
            },
            {
              en: "After reading the book you will get an **insight into** the problem.",
              ru: "Прочитав книгу, Вы лучше *поймете суть* проблемы.",
            },
            {
              en: "They **face** big problems.",
              ru: "Они *сталкиваются* с большими проблемами.",
            },
            {
              en: "Is he still **engaged** in politics?",
              ru: "Он по-прежнему *занимается* политикой?",
            },
            {
              en: "We need you to do **voluntary** work. Come and help us.",
              ru: "Мы нуждаемся в вашей *добровольной* работе. Приходите и помогите нам.",
            },
            {
              en: "Travel **broadens our** horizons.",
              ru: "Путешествие *расширяет наш* кругозор.",
            },
            {
              en: "This is a government-run **establishment**.",
              ru: "Это правительственное *учреждение*.",
            },
            {
              en: "I'd prefer not **to pursue** the matter.",
              ru: "Я предпочел бы *не продолжать* это дело.",
            },
            {
              en: "Tomorrow I have an **interview** for the job.",
              ru: "Завтра у меня *собеседование* по поводу работы.",
            },
            {
              en: "Phone me **at your convenience**.",
              ru: "Позвони мне, *когда тебе удобно*.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          Посмотрим теперь, как новые слова используются в{" "}
          <strong>заявлении о приеме на работу</strong>. Прочтите внимательно весь текст:
        </p>
        <div>
          <p style={{ textAlign: "right" }}>
            20 Princess Street
            <br />
            Northampton BH1 1DW
            <br />
            15 November 1993
          </p>
          <p>
            City Council
            <br />
            21 Church Road
            <br />
            Coventry
          </p>
          <p>Dear Sir or Madam,</p>
          <p>
            In reply to your advertisement in “The Star” on Monday, November 14th, I would like to
            apply for the position of a social worker with your Council.
          </p>
          <p>
            As you can see from my enclosed curriculum vitae, I am a twenty-six-year-old graduate
            from the University of Cambridge, where I read the social sciences.
          </p>
          <p>
            Since graduating I have had considerable practical training in dealing with handicapped
            children of all ages. During the two years in which I was employed as a teacher in
            Paris, I spent my vacations in a holiday centre which had been established especially to
            cater for the needs of the mentally and physically disabled. I feel that the experience
            I gained there has furnished me with an insight into the problems such people face.
          </p>
          <p>
            Since returning to England I have been engaged in doing voluntary social work at local
            schools in Northampton, and am now extremely keen to broaden my horizons at an
            establishment such as yours.
          </p>
          <p>
            Should you wish to pursue my application, I would be available for an interview at your
            convenience. Perhaps you could contact me at the following phone number: (052) 62743892
          </p>
          <p>
            Yours faithfully,
            <br />
            John Brown
          </p>
        </div>
        <p>
          А теперь прочтите русский перевод этого текста. Пропустим адреса и начнем с вежливого
          обращения:
        </p>
        <div>
          <p>Уважаемые Господа!</p>
          <p>
            В ответ на объявление в газете «Стар» в понедельник, 14 ноября, прошу принять меня на
            работу на должность социального работника в Ваш Совет.
          </p>
          <p>
            Как видно из прилагаемой автобиографии, мне 26 лет, я выпускник Кембриджского
            университета, в котором изучал общественные науки.
          </p>

          <p>
            После окончания учебы я получил большой практический опыт в работе с неполноценными
            детьми разных возрастов. В течение двух лет, работая учителем в Париже, свой отпуск я
            проводил в лагере отдыха, созданном для удовлетворения нужд детей, ущербных душевно и
            физически. Я думаю, что опыт, который я там получил, позволяет мне лучше понять
            проблемы, с которыми сталкиваются такие люди.
          </p>
          <p>
            После возвращения в Англию я занимался общественной работой на добровольных началах в
            местных школах Нортхэмптона, а сейчас я очень заинтересован в расширении своих
            горизонтов в таком учреждении, как Ваше.
          </p>
          <p>
            В случае положительного решения по моему заявлению, я готов пройти собеседование в
            удобное для Вас время. Впрочем, Вы можете позвонить мне по телефону: (052) 62743892.
          </p>
          <p>
            С уважением,
            <br />
            Джон Браун
          </p>
        </div>
        <p>
          Как Вы заметили, перевод текста на русский язык не всегда дословно совпадает с оригиналом.
        </p>
      </Group>
      <Group>
        <p>
          В следующем упражнении дополните английские предложения недостающими словами. Вначале
          будут использоваться новые слова из первой группы:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "В ответ на его заявление я напишу ему письмо.",
              en: "{{In reply to}} his application I will write a letter to him.",
            },
            {
              ru: "Я думаю, что стоит подать заявление на соискание должности учителя в этой школе.",
              en: "I think it's worth {{applying for}} a position as a teacher at this school.",
            },
            {
              ru: "Я больше не хочу быть работником социальной службы.",
              en: "I no longer want to work as a {{social worker}}.",
            },
            {
              ru: "Что еще ты собираешься приложить к этому письму?",
              en: "What else are you going to {{enclose with}} this letter?",
            },
            {
              ru: "Могу ли я представить на рассмотрение свою биографию завтра?",
              en: "Can I submit my {{curriculum vitae}} tomorrow?",
            },
            {
              ru: "Джон — выпускник этого университета.",
              en: "John is a {{graduate of}} this university.",
            },
            {
              ru: "Анна изучает право в Оксфордском Университете.",
              en: "Ann is {{reading}} law at the University of Oxford.",
            },
            {
              ru: "Я не люблю общественные науки.",
              en: "I don't like {{the social sciences}}.",
            },
            { ru: "Когда ты закончил учебу?", en: "When did you {{graduate}}?" },
            {
              ru: "Он говорит, что у него есть большой опыт, но я ему не верю.",
              en: "He says he has {{considerable}} experience but I don't believe him.",
            },
            {
              ru: "Этой проблемой должен заняться Джон.",
              en: "This problem should be {{dealt with}} by John.",
            },
            {
              ru: "Знаешь ли ты каких-нибудь людей, страдающих физическими недостатками?",
              en: "Do you know any {{handicapped}} people?",
            },
            {
              ru: "Эта фирма основана давно.",
              en: "This is a long-{{established}} company.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>Поупражняемся со словами второй группы, дополнив ими предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Этот центр служит для помощи бедным.",
              en: "The centre {{caters for}} the needs of the poor.",
            },
            {
              ru: "Вы хотели бы заниматься людьми, ущербными духовно и физически?",
              en: "Would you like to deal with the {{mentally and physically disabled}}?",
            },
            { ru: "Ты не получишь здесь много.", en: "You won't {{gain}} much here." },
            {
              ru: "Ты обеспечишь меня всеми этими вещами?",
              en: "Will you {{furnish}} me with all the things?",
            },
            {
              ru: "Если ты хочешь лучше понять эти проблемы, ты должен ходить на лекции.",
              en: "If you want to get an {{insight into}} the problems, you must attend the lectures.",
            },
            {
              ru: "С какими проблемами сталкивается эта страна?",
              en: "What problems does this country {{face}}?",
            },
            {
              ru: "Почему ты занимаешься добровольной общественной работой?",
              en: "Why do you {{engage}} in {{voluntary}} social work?",
            },
            {
              ru: "Посещение лекций расширяет мой кругозор.",
              en: "Attending these lectures {{broadens}} my horizons.",
            },
            {
              ru: "Я хотел бы работать в таком учреждении.",
              en: "I'd like to work in an {{establishment}} like this.",
            },
            {
              ru: "Ты хочешь продолжать свою карьеру в государственной организации?",
              en: "Do you want to {{pursue}} your career in a government-run establishment?",
            },
            {
              ru: "Ваше собеседование по поводу работы состоится завтра.",
              en: "Your {{interview}} for the job will be tomorrow.",
            },
            {
              ru: "Свяжись со мной, когда тебе будет удобно.",
              en: "Contact me {{at your convenience}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Познакомьтесь с выражениями, после которых может использоваться инфинитив (infinitive):
        </p>
        <VocabList
          items={[
            { en: "to deserve", ru: "заслуживать" },
            { en: "to be likely", ru: "быть вероятным" },
            { en: "to threaten", ru: "грозить, угрожать" },
            { en: "to be unable", ru: "не быть в состоянии" },
            { en: "to refuse", ru: "отвергать, отказываться" },
            { en: "to pretend", ru: "притворяться" },
            { en: "to hesitate", ru: "колебаться, сомневаться" },
          ]}
        />
      </Group>
      <Group>
        <p>А вот несколько примеров использования этих слов:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Out of ten candidates applying for the job he was the only one who **deserved** __to get__ it.",
              ru: "Среди десяти кандидатов, подавших заявления на эту работу, он был единственным, который заслуживал того, чтобы ее получить.",
            },
            {
              en: "He's **likely** __to arrive__ soon.",
              ru: "Он, вероятно, скоро приедет.",
            },
            {
              en: "She **threatens** to sue me.",
              ru: "Она *угрожает*, что подаст на меня в суд.",
            },
            {
              en: "We're **unable** to perform this task.",
              ru: "Мы *не в состоянии* выполнить это задание.",
            },
            {
              en: "Don't **refuse** to give him a lift.",
              ru: "Не *отказывайся* от того, чтобы его подвезти.",
            },
            {
              en: "Don't **pretend** to be a fool.",
              ru: "Не *притворяйся* глупым.",
            },
            {
              en: "Don't **hesitate** to contact me when you're in need.",
              ru: "*Не колеблясь*, свяжись со мной, когда тебе надо.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Некоторые глаголы требуют использования после них дополнения перед инфинитивом. Вот
          некоторые из них:
        </p>
        <p>
          <strong>to induce</strong> — склонять, побуждать; <strong>to invite</strong> — приглашать;{" "}
          <strong>to encourage</strong> — поощрять, побуждать; <strong>to let</strong> — позволить;{" "}
          <strong>to make</strong> — склонить, заставить
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "What **induced** __you__ __to__ do that?",
              ru: "Что *заставило* тебя сделать это?",
            },
            {
              en: "He **invited** __me__ __to__ join them.",
              ru: "Он *пригласил* меня присоединиться к ним.",
            },
            {
              en: "She **encouraged** __me__ __to__ apply for this position.",
              ru: "Она *побуждала* меня к тому, чтобы я обратился за этой должностью.",
            },
            {
              en: "I won't **let** __you__ __go__ out if you don't do your homework.",
              ru: "Я *не позволю* тебе выйти на улицу, если ты не сделаешь свое домашнее задание.",
            },
            {
              en: "What **made** __you__ __change__ your mind?",
              ru: "Что *заставило* тебя изменить свое мнение?",
            },
          ]}
        />
        <div>
          <p>
            Запомните, что после глаголов <strong>let</strong> и <strong>make</strong> не
            используется частица <strong>to</strong>, как это происходит с другими глаголами, с
            которыми она сохраняется.
          </p>
        </div>
      </Group>
      <Group>
        <p>
          А теперь группа слов, после которых может использоваться дополнение, хоть это и не
          обязательно:
        </p>
        <VocabList
          items={[
            { en: "to choose", ru: "выбрать, решиться" },
            { en: "to want", ru: "хотеть" },
            { en: "would like", ru: "сослагательное наклонение от глагола хотеть" },
          ]}
        />
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He **chose** __to stay__.",
              ru: "Он *решил* остаться.",
            },
            {
              en: "He **chose** __me__ __to lead__ the project.",
              ru: "Он *выбрал* меня руководить проектом.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          Инфинитив можно использовать после союзных слов{" "}
          <strong>whether, why, how, what, who, whom</strong>, например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I don't know **how** __to address__ him.",
              ru: "Я не знаю, как к нему обращаться.",
            },
            {
              en: "I'm wondering **whether** __to go__ this way or that way.",
              ru: "Я размышляю, пойти ли в эту сторону или в ту.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Инфинитив может использоваться в придаточных предложениях цели, например:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I'll talk to him __to explain__ it.",
              ru: "Я поговорю с ним, чтобы объяснить это.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Инфинитив употребляется в устойчивых словосочетениях, например:</p>
        <VocabList
          items={[
            { en: "to be honest", ru: "честно говоря" },
            { en: "to put it briefly", ru: "короче говоря" },
            { en: "to put it mildly", ru: "мягко выражаясь" },
          ]}
        />
      </Group>
      <Group>
        <p>
          В очередном упражнении самостоятельно дополните английские предложения недостающими
          словами:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Ты не заслуживаешь того, чтобы получить велосипед на день рождения.",
              en: "You don't {{deserve to get}} a bike for your birthday.",
            },
            {
              ru: "Террористы угрожают, что убьют всех, если мы отклоним их требования.",
              en: "The terrorists {{threaten to kill}} everybody if we reject their demands.",
            },
            {
              ru: "Не колеблясь, задавай мне вопрос, если тебе что-то непонятно.",
              en: "You shouldn't {{hesitate to ask}} me a question if there's something you don't understand.",
            },
            {
              ru: "Он всегда притворяется более умным, чем есть на самом деле.",
              en: "He always {{pretends to be}} wiser than he actually is.",
            },
            {
              ru: "Он отказался со мной разговаривать.",
              en: "He {{refused to talk}} to me.",
            },
            {
              ru: "Ничто не заставит меня сказать такую нелепость.",
              en: "Nothing will {{induce me to say}} such a ridiculous thing.",
            },
            {
              ru: "Честно говоря, я сыт по горло и им, и его нелепыми идеями.",
              en: "{{To be honest}}, I'm fed up with him and his ridiculous ideas.",
            },
            {
              ru: "Короче говоря, я против этого.",
              en: "{{To put it briefly}}, I'm against it.",
            },
            {
              ru: "Я приглашаю тебя принять участие в нашей встрече.",
              en: "I {{invite you to attend}} our meeting.",
            },
            {
              ru: "Я покажу тебе, как это сделать.",
              en: "I'll show you {{how to do that}}.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>Для повторения материала первого урока переведите предложения на английский язык:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я не занимаюсь такими проблемами.",
              en: "{{I don't deal with such problems.}}",
            },
            {
              ru: "Банки обычно надежные учреждения.",
              en: "{{Banks are usually reliable establishments.}}",
            },
            {
              ru: "В этой стране военная служба добровольная.",
              en: "{{In this country military service is voluntary.}}",
            },
            {
              ru: "Я не могу поверить в то, что он изучает политические науки.",
              en: "{{I can't believe he is reading political science.}}",
            },
            {
              ru: "Ты должен прекратить пить так много кофе.",
              en: "{{You should give up drinking so much coffee.}}",
            },
            {
              ru: "Мама моей жены имеет степень доктора.",
              en: "{{My wife's mother has a doctor's degree.}}",
            },
            {
              ru: "Если мы опоздаем на поезд, мы не сможем приехать в Лондон к десяти часам.",
              en: "{{If we miss the train, we'll be unable to reach London before ten o'clock.}}",
            },
            {
              ru: "Я уверен, что директор выберет нас, чтобы мы представляли школу.",
              en: "{{I'm sure the headmaster will choose us to represent the school.}}",
            },
            {
              ru: "Вероятно, ты получишь эту работу.",
              en: "{{You're likely to get this job.}}",
            },
            {
              ru: "Они вынудили нас принять их требования.",
              en: "{{They made us accept their demands.}}",
            },
            { ru: "Не позволяй ей уйти.", en: "{{Don't let her leave.}}" },
            {
              ru: "Ты убедишь его бросить курить?",
              en: "{{Will you persuade him to give up smoking?}}",
            },
            {
              ru: "Я не знаю, следует ли это делать.",
              en: "{{I don't know whether to do it.}}",
            },
            {
              ru: "Я хочу, чтобы ты был трудолюбивым и ответственным.",
              en: "{{I want you to be hard-working and responsible.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          И, наконец, поупражняемся в произношении <strong>there&apos;s</strong> и{" "}
          <strong>there is</strong>. Читайте вслух:
        </p>
        <p>
          <strong>there&apos;s</strong>; <strong>there is</strong>
        </p>
        <p>Повторяйте вслух предложения, которые содержат there&apos;s и there is:</p>
        <ul>
          <li>
            <strong>There&apos;s</strong> a book on the table.
          </li>
          <li>
            <strong>There is</strong> a book on the table.
          </li>
        </ul>
        <p>
          Неопределенный артикль <strong>a</strong>, следующий непосредственно за полной или краткой
          формой <strong>there&apos;s</strong> и <strong>there is</strong>, произносится слитно с
          ней.
        </p>
      </Group>
    </>
  );
}
