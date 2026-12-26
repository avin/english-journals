import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function AdvancedLesson06Part1() {
  return (
    <>
      <Group>
        <p>
          <strong>A.</strong> Дополните предложения недостающими словами:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Лев - четвероногое животное.",
              en: "The lion is a {{quadruped}}.",
            },
            { ru: "Тигр является хищником.", en: "The tiger is a {{predator}}." },
            { ru: "Люди - млекопитающие.", en: "Humans are {{mammals}}." },
            {
              ru: "Дух бодр, но плоть слаба.",
              en: "The spirit is willing, but the {{flesh}} is weak.",
            },
            {
              ru: "Динозавры вымерли миллионы лет назад (следует использовать Present Perfect).",
              en: "Dinosaurs have been {{extinct}} for millions of years.",
            },
            {
              ru: "Невозможно приручить таких диких животных.",
              en: "It's impossible to {{tame}} such wild animals.",
            },
            {
              ru: "Существует много теорий относительно его решения.",
              en: "Theories {{abound}} as to his decision.",
            },
            { ru: "Медведи залегают в зимнюю спячку.", en: "Bears {{hibernate}}." },
            {
              ru: "Она хитрая маленькая девочка.",
              en: "She's a {{cunning}} little girl.",
            },
            {
              ru: "Наша собака всегда лает на детей.",
              en: "Our dog always {{barks}} at children.",
            },
            { ru: "Я ненавижу ходить в зоопарк.", en: "I hate going to the {{zoo}}." },
            {
              ru: "Не приближайтесь к тем диким животным.",
              en: "Do not approach those {{wild}} animals.",
            },
            {
              ru: "Охота в этом лесу запрещена.",
              en: "{{Hunting}} in this forest is forbidden.",
            },
            {
              ru: "Знаешь ли ты каких-нибудь мигрирующих птиц?",
              en: "Do you know any {{migratory}} birds?",
            },
            {
              ru: "Киты могут вскоре вымереть.",
              en: "{{Whales}} may soon become extinct.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          <strong>B.</strong> В очередном упражнении повторите частные случаи употребления
          дополнения, множественного числа существительных и конструкций, состоящих из
          существительного и числительного. Дополните английские предложения недостающими словами:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Несколько объектов недвижимости продаются в этом районе.",
              en: "Several {{properties}} are for sale in this area.",
            },
            {
              ru: "Это была единственная информация, в которой мы нуждались.",
              en: "This was the only {{piece of information}} we needed.",
            },
            {
              ru: "Я думаю, что это будет двухнедельная поездка.",
              en: "I think this will be a {{two-week}} trip.",
            },
            {
              ru: "На небе (есть) сотни птиц.",
              en: "There are {{hundreds}} of birds in the sky.",
            },
            {
              ru: "Мы должны купить две дюжины яиц.",
              en: "We must buy two {{dozen}} eggs.",
            },
            {
              ru: "Конференция состоялась шестьдесят лет назад.",
              en: "The conference was held {{sixty}} years ago.",
            },
            {
              ru: "На встрече были десятки людей.",
              en: "At the meeting there were {{scores}} of people.",
            },
            {
              ru: "Это четырехместный автомобиль.",
              en: "This is a {{four-seat}} car.",
            },
            {
              ru: "Ты видел вчерашний матч?",
              en: "Did you see {{yesterday's}} match?",
            },
            {
              ru: "Помнишь ли ты прошлогоднюю встречу?",
              en: "Do you remember {{last year's}} meeting?",
            },
            {
              ru: "Я хочу купить несколько предметов мебели.",
              en: "I want to buy {{a few pieces of furniture}}.",
            },
            {
              ru: "Говорят, что в аварии погиб четырехлетний мальчик.",
              en: "A {{four-year}}-old boy is said to have been killed in the accident.",
            },
            {
              ru: "Это статья на четыре страницы.",
              en: "This is a {{four-page}} article.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          Познакомьтесь с новыми словами, которые будут использованы в новом тексте. Как обычно,
          читайте их вслух, обращая внимание на произношение:
        </p>
        <VocabList
          items={[
            { en: "mass media", ru: "средства массовой информации" },
            { en: "to appeal (to)", ru: "нравиться, апеллировать, обращаться к" },
            { en: "literate", ru: "грамотный, умеющий читать и писать" },
            { en: "illiterate", ru: "неграмотный" },
            { en: "detrimental", ru: "вредный, приносящий убыток" },
            { en: "monster", ru: "чудовище" },
            { en: "spare time", ru: "свободное время" },
            { en: "addicted to", ru: "увлеченный чем-то, зависимый от" },
            { en: "telly", ru: "телевизор, телевидение (разговорное)" },
            { en: "exposed to", ru: "подверженный действию чего-то" },
            { en: "rubbishy", ru: "(о программах) низкопробный, некачественный" },
            { en: "commercial", ru: "реклама (радио или телевизионная)" },
            { en: "conclusion", ru: "вывод, заключение" },
            { en: "in conclusion", ru: "в заключение, в итоге" },
            { en: "to jump to conclusions", ru: "делать поспешные выводы" },
            { en: "to convey", ru: "выражать, проявлять (например: чувства)" },
          ]}
        />
      </Group>

      <Group>
        <p>Теперь познакомимся с употреблением новых слов в предложениях:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Television is one of the most powerful **mass media**.",
              ru: "Телевидение - одно из самых мощных средств массовой информации.",
            },
            {
              en: "Does this idea **appeal** to you?",
              ru: "Эта мысль тебе нравится?",
            },
            {
              en: "I am **literate**. I know how to spell this word.",
              ru: "Я грамотный. Я знаю, как произнести это слово по буквам.",
            },
            {
              en: "There are still **illiterate** people in this country.",
              ru: "В этой стране по-прежнему есть неграмотные.",
            },
            {
              en: "Your decision may be **detrimental** to us all.",
              ru: "Твое решение может повредить всем нам.",
            },
            {
              en: "People claim there's a **monster** in this lake.",
              ru: "Люди утверждают, что в этом озере живет чудовище.",
            },
            {
              en: "What do you do in your **spare time**?",
              ru: "Что ты делаешь в свободное время?",
            },
            {
              en: "They are totally **addicted to** these drugs.",
              ru: "Они полностью зависимы от этих наркотиков.",
            },
            {
              en: "He loves the **telly**.",
              ru: "Он любит телевидение.",
            },
            {
              en: "You are **exposed to** many dangers.",
              ru: "Ты подвергаешься многим опасностям.",
            },
            {
              en: "This is a **rubbishy** love story.",
              ru: "Это низкопробная история о любви.",
            },
            {
              en: "I hate watching **commercials**.",
              ru: "Я ненавижу смотреть рекламу.",
            },
            {
              en: "Don't **jump to conclusions**.",
              ru: "Не делай поспешных выводов.",
            },
            {
              en: "**In conclusion** I would like to say that we accept your offer.",
              ru: "В заключение я хотел бы сказать, что мы принимаем ваше предложение.",
            },
            {
              en: "His poetry **conveys** a sense of optimism.",
              ru: "Его поэзия несет в себе заряд оптимизма.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>Прочтите наш последний текст о телевидении:</p>
        <div>
          <p>
            <strong>Television - a &quot;one-eyed monster&quot;</strong>
          </p>
          <p>
            Television is one of the most popular mass media in the contemporary world. It reaches a
            great number of viewers at the same moment in time, using both pictures and words.
            Television appeals to literate and illiterate viewers.
          </p>
          <p>
            Some people claim that it is, however, detrimental, calling it &quot;a one-eyed
            monster&quot;. It occupies a good deal of our spare time. Children, for instance, are
            addicted to the telly. They are unwilling to do their homework, read books, or go
            outside because they must watch their favourite programmes. Adults neglect their duties
            because of television. When families watch television, they don&apos;t talk with each
            other, they do not exchange the news of the day because television demands absolute
            silence.
          </p>
          <p>
            Moreover, the quality of some programmes is very low. Viewers are often exposed to
            rubbishy cartoons, shows, films, commercials, or violence.
          </p>
          <p>
            In conclusion, one can say that television is a method of conveying words and pictures,
            but it can also prevent people from communicating with each other.
          </p>
        </div>
        <p>Вы поняли весь текст? Проверьте себя, переведя каждое предложение на русский язык:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Television is one of the most popular mass media in the contemporary world.",
              ru: "Телевидение - одно из самых популярных средств массовой информации в современном мире.",
            },
            {
              en: "It reaches a great number of viewers at the same moment in time, using both pictures and words.",
              ru: "Оно охватывает огромное количество зрителей одновременно, используя как изображения, так и слова.",
            },
            {
              en: "Television appeals to literate and illiterate viewers.",
              ru: "Телевидение привлекает как грамотных, так и неграмотных зрителей.",
            },
            {
              en: 'Some people claim that it is, however, detrimental, calling it "a one-eyed monster".',
              ru: 'Некоторые люди, однако, утверждают, что оно вредное, называя его "одноглазым монстром".',
            },
            {
              en: "It occupies a good deal of our spare time.",
              ru: "Оно поглощает изрядное количество нашего свободного времени.",
            },
            {
              en: "Children, for instance, are addicted to the telly.",
              ru: "Дети, например, зависимы от телевизора.",
            },
            {
              en: "They are unwilling to do their homework, read books, or go outside because they must watch their favourite programmes.",
              ru: "Они не желают делать домашнее задание, читать книги или выходить на улицу, потому что им нужно смотреть свои любимые программы.",
            },
            {
              en: "Adults neglect their duties because of television.",
              ru: "Взрослые пренебрегают своими обязанностями из-за телевидения.",
            },
            {
              en: "When families watch television, they don't talk with each other, they do not exchange the news of the day because television demands absolute silence.",
              ru: "Когда в семьях смотрят телевизор, то никто не разговаривает между собой, не обменивается новостями дня, так как телевидение требует полной тишины.",
            },
            {
              en: "Moreover, the quality of some programmes is very low.",
              ru: "Кроме того, качество некоторых программ очень низкое.",
            },
            {
              en: "Viewers are often exposed to rubbishy cartoons, shows, films, commercials, or violence.",
              ru: "Зрители часто подвергаются воздействию низкопробных мультфильмов, шоу, фильмов, рекламы или насилия.",
            },
            {
              en: "In conclusion, one can say that television is a method of conveying words and pictures, ...",
              ru: "В заключение можно сказать, что телевидение является методом передачи слов и изображений...,",
            },
            {
              en: "...but it can also prevent people from communicating with each other.",
              ru: "...но оно может также мешать людям общаться друг с другом.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Проверьте, как Вы усвоили новые слова. Дополните английские предложения недостающими
          словами:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Телевидение - одно из самых популярных средств массовой информации.",
              en: "Television is one of the most popular {{mass media}}.",
            },
            {
              ru: "Телевидение привлекает как грамотных, так и неграмотных зрителей.",
              en: "Television {{appeals to}} literate and illiterate viewers.",
            },
            {
              ru: "Некоторые люди утверждают, что телевидение вредно.",
              en: "Some people claim that television is {{detrimental}}.",
            },
            {
              ru: 'Они называют его "одноглазым монстром".',
              en: 'They call it a "one-eyed {{monster}}".',
            },
            {
              ru: "Оно поглощает изрядное количество нашего свободного времени.",
              en: "It occupies a good deal of our {{spare time}}.",
            },
            {
              ru: "Дети зависимы от телевизора.",
              en: "Children are {{addicted to}} the telly.",
            },
            {
              ru: "Зрители часто подвергаются воздействию низкопробной рекламы.",
              en: "Viewers are often {{exposed to rubbishy}} commercials.",
            },
            {
              ru: "В заключение можно сказать, что телевидение — это метод передачи слов и изображений.",
              en: "{{In conclusion,}} one can say that television is a method of {{conveying}} words and pictures.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>Переведите на английский язык словосочетания, встречающиеся в тексте:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            {
              ru: "одно из средств массовой информации",
              en: "{{one of the mass media}}",
            },
            { ru: "обращаться к", en: "{{to appeal to}}" },
            { ru: "в современном мире", en: "{{in the contemporary world}}" },
            {
              ru: "изрядное количество свободного времени",
              en: "{{a good deal of spare time}}",
            },
            { ru: "зависимы от телевидения", en: "{{addicted to the telly}}" },
            {
              ru: "пренебрегать своими обязанностями",
              en: "{{to neglect one's duties}}",
            },
            { ru: "требовать абсолютной тишины", en: "{{to demand absolute silence}}" },
            { ru: "низкое качество программы", en: "{{low quality of the programme}}" },
            { ru: "подверженные (чему-то)", en: "{{exposed to}}" },
            { ru: "низкопробная реклама", en: "{{rubbishy commercials}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вы знаете, что глагол <strong>to have</strong> используется в различных словосочетаниях и
          не всегда означает иметь. Познакомимся с основными словосочетаниями со словом{" "}
          <strong>have</strong>:
        </p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            { en: "have an accident", ru: "попасть в аварию, неприятности" },
            { en: "have a baby", ru: "родить ребенка" },
            { en: "have a bath", ru: "принимать ванну, купаться" },
            { en: "have a cold", ru: "простудиться" },
            {
              en: "have a fit",
              ru: "иметь приступ (в медицинском контексте о судорожном приступе; разговорное)",
            },
            { en: "have a headache", ru: "иметь головную боль" },
            { en: "have an idea", ru: "иметь мысль" },
            {
              en: "have an interview",
              ru: "провести интервью, иметь встречу (по поводу работы)",
            },
            { en: "have a look", ru: "взглянуть" },
            { en: "have breakfast, lunch, etc.", ru: "завтракать, обедать" },
            { en: "have a party", ru: "организовать прием, вечеринку" },
            { en: "have a rest", ru: "отдыхать" },
            { en: "have a swim", ru: "поплавать" },
            { en: "have a thought", ru: "прийти к мысли, иметь мысль" },
          ]}
        />
      </Group>

      <Group>
        <p>Используем эти словосочетания в предложениях. Переведите на английский язык:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Давайте поплаваем.", en: "{{Let's have a swim.}}" },
            {
              ru: "В котором часу ты обедаешь?",
              en: "{{What time do you have lunch?}}",
            },
            {
              ru: "У его жены будет ребенок в мае.",
              en: "{{His wife is having a baby in May.}}",
            },
            {
              ru: "Боюсь, у меня произошел небольшой несчастный случай на кухне, и я разбил все стаканы.",
              en: "{{I'm afraid I had a little accident in the kitchen and broke all the glasses.}}",
            },
            {
              ru: "Каждое утро я принимаю ванну.",
              en: "{{Every morning I have a bath.}}",
            },
            {
              ru: "Сегодня утром у меня ужасно болела голова.",
              en: "{{This morning I had a splitting headache.}}",
            },
            {
              ru: "У тебя нет малейшего понятия о том, что я чувствую.",
              en: "{{You haven't got the slightest idea how I feel.}}",
            },
            {
              ru: "Сегодня у меня собеседование на работу.",
              en: "{{Today I'm having an interview for a job.}}",
            },
            { ru: "Взгляни на это!", en: "{{Have a look at it!}}" },
            {
              ru: "Сегодня вечером у нас вечеринка. Вы придете?",
              en: "{{We're having a party tonight. Are you coming?}}",
            },
            {
              ru: "Мне как раз пришла мысль: что, если она забудет это сделать?",
              en: "{{I've just had a thought: what will happen if she forgets to do it?}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Познакомьтесь с некоторыми существительными, множественное число которых образуется не по
          правилам:
        </p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            { en: "crisis", ru: "кризис" },
            { en: "crises", ru: "кризисы" },
            { en: "thesis", ru: "тезис" },
            { en: "theses", ru: "тезисы" },
            { en: "criterion", ru: "критерий" },
            { en: "criteria", ru: "критерии" },
            { en: "phenomenon", ru: "явление" },
            { en: "phenomena", ru: "явления" },
            { en: "medium", ru: "средство" },
            { en: "media", ru: "средства" },
          ]}
        />
      </Group>

      <Group>
        <p>Теперь переведите предложения на русский язык:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "There have been many economic crises in this country since the end of World War II.",
              ru: "В этой стране было много экономических кризисов с конца Второй мировой войны.",
            },
            {
              en: "I have never examined such strange phenomena.",
              ru: "Я никогда не исследовал такие странные явления.",
            },
            {
              en: "A new project will be developed according to new criteria.",
              ru: "Новый проект будет разработан по новым критериям.",
            },
            {
              en: "When will your M.A. theses be completed?",
              ru: "Когда будут закончены ваши магистерские работы?",
            },
            {
              en: "The mass media are powerful these days.",
              ru: "Средства массовой информации в наши дни могущественны.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Повторите некоторые слова из текстов, с которыми Вы познакомились в этом уроке. Переведите
          предложения на английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Какие сегодня мультфильмы? (по телевизору)",
              en: "{{What cartoons are on today?}}",
            },
            {
              ru: "По телевидению идет слишком много рекламы.",
              en: "{{There are too many commercials on TV.}}",
            },
            {
              ru: "К каким выводам Вы пришли во время встречи?",
              en: "{{What conclusions did you come to during the meeting?}}",
            },
            {
              ru: "Они передают слишком много низкопробных программ.",
              en: "{{They broadcast too many rubbishy programmes.}}",
            },
            {
              ru: "Средства массовой информации раскритиковали решение президента.",
              en: "{{The mass media have criticized the president's decision.}}",
            },
            {
              ru: "Я не могу поверить в то, что некоторые люди в нашей стране по-прежнему являются неграмотными.",
              en: "{{I can't believe that some people in our country are still illiterate.}}",
            },
            {
              ru: "Их действия вредны для нашей компании.",
              en: "{{Their action is detrimental to our company.}}",
            },
            {
              ru: "Его идеи никогда мне не нравились.",
              en: "{{His ideas have never appealed to me.}}",
            },
            {
              ru: "Не требуется много времени, чтобы попасть в зависимость от алкоголя.",
              en: "{{It doesn't take long to become addicted to alcohol.}}",
            },
            {
              ru: "Мне нравится ловить рыбу в свободное время.",
              en: "{{I like fishing in my spare time.}}",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          А теперь поупражняемся в произношении. Займемся звуком, похожим на русское э. Старательно
          произносите вслух слова:
        </p>
        <p>
          <strong>tell</strong>; <strong>bread</strong>; <strong>best</strong>;{" "}
          <strong>kettle</strong>; <strong>French</strong>; <strong>friend</strong>;{" "}
          <strong>get</strong>; <strong>merry</strong>
        </p>
        <p>А теперь поупражняемся с произношением этого звука в предложениях:</p>
        <ul>
          <li>Get a kettle.</li>
          <li>These are merry friends.</li>
          <li>This is the best bread I&apos;ve ever eaten.</li>
        </ul>
        <p>Сравните два звука: краткий гласный между э и а. Читайте старательно вслух:</p>
        <p>cattle / kettle; marry / merry; mass / mess; man / men</p>
        <p>Поупражняемся еще раз с этими звуками в предложениях:</p>
        <ul>
          <li>That man is looking at the men.</li>
          <li>French cattle.</li>
          <li>She married a merry man.</li>
        </ul>
      </Group>
    </>
  );
}
