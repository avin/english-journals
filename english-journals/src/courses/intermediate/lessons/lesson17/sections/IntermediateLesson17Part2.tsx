import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function IntermediateLesson17Part2() {
  return (
    <>
      <h2>УРОК 17. ЧАСТЬ ВТОРАЯ</h2>
      <p>
        В первых упражнениях второй части нашего урока повторим уже известные Вам слова по теме
        “Покупки”.
      </p>
      <ExerciseSection title="A.">
        <Group>
          <p>
            Заполните пропуски, используя данные ниже слова: 1. exit　2. trolley　3. customer　4.
            shop-assistants　5. receipt　6. shopping-list　7. cash-desk　8. shop-window　9.
            bargain　10. discounts　11. sales　12. shopping-bag
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Ты составляешь список покупок перед тем, как идти в магазин?",
                en: "Do you make a {{shopping-list}} before you go shopping?",
              },
              {
                ru: "Распродажа начинается в следующую среду.",
                en: "The {{sales}} start next Wednesday.",
              },
              {
                ru: "Платите в кассу, пожалуйста.",
                en: "Pay at the {{cash-desk}}, please.",
              },
              {
                ru: "Вам нужна сумка для покупок побольше.",
                en: "You need a larger {{shopping-bag}}.",
              },
              {
                ru: "Всегда проси чек (квитанцию).",
                en: "Always ask for a {{receipt}}.",
              },
              {
                ru: "Вы можете подъехать тележкой (досл.: взять тележку) к своей машине.",
                en: "You can take a {{trolley}} outside to your car.",
              },
              {
                ru: "Это платье - очень выгодная покупка; оно стоит только половину обычной цены.",
                en: "This dress is a great {{bargain}}; it costs only half the usual price.",
              },
              {
                ru: "Не все продавцы здесь готовы помочь.",
                en: "Not all the {{shop-assistants}} here are helpful.",
              },
              {
                ru: "Большие скидки только на этой неделе!",
                en: "Large {{discounts}} are given this week only!",
              },
              {
                ru: "Подожди, пока уйдёт последний клиент.",
                en: "Wait till the last {{customer}} has left.",
              },
              {
                ru: "Я подожду вас у выхода.",
                en: "I will wait for you near the {{exit}}.",
              },
              {
                ru: "Мы застали (досл.: нашли) их стоящими перед витриной.",
                en: "We found them standing in front of a {{shop-window}}.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>В следующем упражнении вставьте подходящие по смыслу слова:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "*Сколько* стоят те часы?",
                en: "{{How much}} is that watch?",
              },
              {
                ru: "Нам это *доставят*?",
                en: "Shall we have it {{delivered}}?",
              },
              {
                ru: "Почти нет товаров по выгодным ценам (досл.: *выгодных товаров*).",
                en: "There are {{hardly any}} bargains.",
              },
              {
                ru: "Распродажа *началась* вчера.",
                en: "The sales {{started}} yesterday.",
              },
              {
                ru: "Я *почти никогда* не делаю покупки в том магазине.",
                en: "I {{hardly ever}} buy at that shop.",
              },
              {
                ru: "Вас (уже) *обслуживают*?",
                en: "Are you being {{served}}?",
              },
              {
                ru: "Здесь могут найти работу *неквалифицированные* рабочие.",
                en: "{{Unskilled}} labourers can find jobs here.",
              },
              {
                ru: "Не *завернете* ли вы мне это?",
                en: "Will you please {{wrap it up}} for me?",
              },
              {
                ru: "Не покупай вещи, которые *не полезны*.",
                en: "Don’t buy things that are not {{useful}}",
              },
              {
                ru: "Этого у нас нет в продаже. (досл.: Мы *не имеем в продаже* этого товара.)",
                en: "We don’t {{stock}} this article.",
              },
              {
                ru: "Я *буду* тебя *поддерживать* во всех отношениях.",
                en: "I will {{support}} you in every respect.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Повторим ещё раз неправильные глаголы. Вставьте в следующие предложения нужную глагольную
          форму:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мы летели над красивыми горами.",
              en: "We {{flew}} over beautiful mountains.",
            },
            { ru: "Она принесла это с собой.", en: "She has {{brought}} it with her." },
            { ru: "Они ели молча.", en: "They {{ate}} in silence." },
            {
              ru: "Я храню это все эти годы.",
              en: "I have {{kept}} it all these years.",
            },
            { ru: "Кто заплатил за это?", en: "Who {{paid}} for it?" },
            {
              ru: "Чему ты научил своих детей?",
              en: "What have you {{taught}} your children?",
            },
            {
              ru: "Мы услышали это издалека (досл.: с большого расстояния).",
              en: "We {{heard}} it from a great distance.",
            },
            {
              ru: "Ты ещё не пробовала сделать это по-другому.",
              en: "You have not yet {{tried}} to do it in another way.",
            },
            {
              ru: "Она сидела там, не говоря ни слова.",
              en: "She sat there without saying a word.",
            },
            {
              ru: "Это нам никогда не показывали.",
              en: "It has never been {{shown}} to us.",
            },
            { ru: "Мы купили это во Франции.", en: "We {{bought}} it in France." },
            {
              ru: "С тех пор они больше это не пели.",
              en: "They have not {{sung}} it again since then.",
            },
            {
              ru: "Он выпил не больше трех стаканов молока.",
              en: "He {{drank}} no more than three glasses of milk.",
            },
            {
              ru: "Я надеюсь, ты ничего не забыл.",
              en: "I hope you haven’t {{forgotten}} anything.",
            },
            { ru: "Куда ты это положила?", en: "Where did you {{put}} it?" },
            { ru: "Кто это сделал?", en: "Who has {{made}} it?" },
            { ru: "Она порезала себе палец.", en: "She {{cut}} her finger." },
            {
              ru: "Солнце не светило весь день.",
              en: "The sun hasn’t {{shone}} all day.",
            },
            { ru: "Я видел, как они нам махали.", en: "I {{saw}} them waving to us." },
            {
              ru: "Мы отослали это обратно в тот же день.",
              en: "We {{sent}} it back the same day.",
            },
            {
              ru: "Другая лампа висела над столом.",
              en: "The other lamp {{hung}} over the table.",
            },
            {
              ru: "Она сказала, что это неправда.",
              en: "She {{said}} it was not true.",
            },
            { ru: "Разве ты не сказал им?", en: "Haven’t you {{told}} them?" },
            {
              ru: "Она вскоре почувствовала себя лучше.",
              en: "She soon {{felt}} better.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Представляем Вам очередную группу новых слов. Прочитайте их вслух и запомните, как они
          переводятся:
        </p>
        <VocabList
          items={[
            { en: "play", ru: "пьеса, спектакль" },
            { en: "playwright", ru: "драматург" },
            { en: "sculpture", ru: "скульптура" },
            { en: "row", ru: "ряд" },
            { en: "cloakroom", ru: "гардероб, раздевалка" },
            { en: "critic", ru: "критик" },
            { en: "part", ru: "роль" },
            { en: "novelist", ru: "романист" },
            { en: "proposal", ru: "предложение" },
            { en: "criticism", ru: "критика" },
            { en: "judgement", ru: "суждение, мнение" },
            { en: "praise", ru: "похвала" },
          ]}
        />
      </Group>
      <Group>
        <p>Прочитаем их ещё раз, но в иной последовательности:</p>
        <VocabList
          items={[
            { en: "criticism", ru: "критика" },
            { en: "cloakroom", ru: "гардероб, раздевалка" },
            { en: "playwright", ru: "драматург" },
            { en: "praise", ru: "похвала" },
            { en: "part", ru: "роль" },
            { en: "proposal", ru: "предложение" },
            { en: "row", ru: "ряд" },
            { en: "play", ru: "пьеса, спектакль" },
            { en: "novelist", ru: "романист" },
            { en: "sculpture", ru: "скульптура" },
            { en: "judgement", ru: "суждение, мнение" },
            { en: "critic", ru: "критик" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь прочитайте вслух предложения, в которых употреблены новые существительные. Обратите
          внимание на перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "A word of **praise** can do much.",
              ru: "Похвальное слово может сделать многое.",
            },
            {
              en: "He is one of our best **playwrights**.",
              ru: "Он один из наших лучших драматургов.",
            },
            {
              en: "You can leave your coat in the **cloakroom**.",
              ru: "Ты можешь оставить своё пальто в гардеробе.",
            },
            {
              en: "**Criticism** may teach you how to do things better.",
              ru: "Критика может научить тебя делать всё лучше.",
            },
            {
              en: "His **judgement** is not worth much.",
              ru: "Его мнение стоит не много.",
            },
            {
              en: "There is a **play** on television tonight.",
              ru: "Сегодня вечером по телевизору спектакль.",
            },
            {
              en: "What actress will get the **part**?",
              ru: "Какая актриса получит (эту) роль?",
            },
            {
              en: "That **novelist** has travelled a lot in Spain.",
              ru: "Тот романист много путешествовал по Испании.",
            },
            {
              en: "The **critics** do not agree very often.",
              ru: "Критики не очень часто соглашаются друг с другом.",
            },
            {
              en: "We have seats in the fifth **row**.",
              ru: "У нас места в пятом ряду.",
            },
            {
              en: "I think his **sculptures** are ugly.",
              ru: "Я думаю, его скульптуры безобразны.",
            },
            {
              en: "We will think about her **proposal**.",
              ru: "Мы подумаем над её предложением.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь проверьте, как Вы усвоили новую лексику. Для этого заполните пропуски в английских
          предложениях подходящими по смыслу словами:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Такая скульптура хорошо бы смотрелась в моём саду.",
              en: "Such a {{sculpture}} would look good in my garden.",
            },
            {
              ru: "Многие драматурги являются также и актёрами.",
              en: "Many {{playwrights}} are also actors.",
            },
            {
              ru: "Я думаю, что это хорошо, независимо от того, что говорят критики.",
              en: "I think it’s good, no matter what the {{critics}} say.",
            },
            {
              ru: "Несколько вещей украдено из гардероба.",
              en: "Several things have been stolen from the {{cloakroom}}.",
            },
            {
              ru: "Она узнала кого-то в последнем ряду.",
              en: "She recognised somebody in the last {{row}}.",
            },
            {
              ru: "Мы все нуждаемся в похвале время от времени.",
              en: "We all need {{praise}} now and then.",
            },
            {
              ru: "Он много знает о романистах XIX века.",
              en: "He knows a lot about the 19th century {{novelists}}",
            },
            {
              ru: "На его мнение всегда можно положиться? (досл.: Его мнение всегда надёжно?)",
              en: "Is his {{judgement}} always reliable?",
            },
            {
              ru: "Если бы только я мог получить роль в том фильме!",
              en: "If only I could get a {{part}} in that film!",
            },
            {
              ru: "Не позволяй, чтобы их критика сделала тебя несчастным.",
              en: "Don’t let their {{criticism}} make you unhappy.",
            },
            {
              ru: "Вы уже видели его последнюю пьесу?",
              en: "Have you seen his latest {{play}} yet?",
            },
            {
              ru: "Мы согласились с её предложением.",
              en: "We agreed to her {{proposal}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вот ещё одна группа новых слов в этой части урока. Прочитайте их вслух, следя за
          правильным произношением:
        </p>
        <VocabList
          items={[
            { en: "negative", ru: "отрицательный, негативный" },
            { en: "to welcome", ru: "приветствовать" },
            { en: "constructive", ru: "творческий, конструктивный" },
            { en: "to praise", ru: "(по)хвалить" },
            { en: "to judge", ru: "судить, осуждать, оценивать" },
            { en: "famous", ru: "знаменитый" },
            { en: "to propose", ru: "предлагать" },
            { en: "outstanding", ru: "выдающийся, знаменитый" },
            { en: "to criticise", ru: "критиковать" },
            { en: "welcome", ru: "желанный, радушно встречать" },
            { en: "to review", ru: "рецензировать, делать обзор" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь понаблюдаем за использованием этих слов в предложении. Прочитайте их внимательно и
          обратите внимание на перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "In that magazine this week’s films **are reviewed**.",
              ru: "В том журнале сделан обзор фильмов этой недели.",
            },
            {
              en: "All the critics **praise** her singing.",
              ru: "Все критики хвалят её пение.",
            },
            {
              en: "He is an **outstanding** composer.",
              ru: "Он выдающийся композитор.",
            },
            {
              en: "Don’t be so **negative** about it.",
              ru: "Не относись к этому так отрицательно. (досл.: Не будь так отрицательно настроен на это.)",
            },
            {
              en: "Have you got anything **to propose**?",
              ru: "У тебя есть что предложить?",
            },
            {
              en: "Only after his death did he become **famous**.",
              ru: "Только после смерти он стал знаменитым.",
            },
            {
              en: "**Constructive** criticism may be very helpful.",
              ru: "Конструктивная критика может очень помочь.",
            },
            {
              en: "We **were welcomed** by a delicious smell.",
              ru: "Нас встретил (досл.: приветствовал) восхитительный запах.",
            },
            {
              en: "I can hardly **judge** without more information.",
              ru: "Едва ли я могу судить без дополнительной информации.",
            },
            {
              en: "You will always be **welcome** here.",
              ru: "Вы всегда будете здесь желанными.",
            },
            {
              en: "Why are you always **criticising** me?",
              ru: "Почему ты всегда критикуешь меня?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вы, вероятно, уже запомнили все новые слова. Тогда проверьте себя, заполняя пропуски. И не
          забывайте тренировать свое произношение.
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Она была очень разочарована их отрицательным суждением.",
              en: "She was very disappointed with their {{negative}} judgement.",
            },
            {
              ru: "Ты можешь оценить качество этого холодильника?",
              en: "Can you {{judge}} the quality of this fridge?",
            },
            {
              ru: "То, что ты предлагаешь, слишком уж дорого.",
              en: "What you {{propose}} is far too expensive.",
            },
            {
              ru: "У меня есть одна замечательная (досл.: выдающаяся) книга на эту тему.",
              en: "I have an {{outstanding}} book about the subject.",
            },
            {
              ru: "Они похвалили детей за правильные (досл.: за правильно данные) ответы.",
              en: "They {{praised}} the children for giving the right answers.",
            },
            {
              ru: "Эту группу приветствовали громкими овациями.",
              en: "The group was {{welcomed}} by loud cheering.",
            },
            {
              ru: "Кто написал рецензию на эту книгу? (досл.: Кем была прорецензирована эта книга?)",
              en: "By whom was the book {{reviewed}}?",
            },
            {
              ru: "(Этот) Знаменитый дирижёр поблагодарил публику.",
              en: "The {{famous}} conductor thanked the audience.",
            },
            {
              ru: "Любые новые идеи будут радушно приняты.",
              en: "Any new ideas will be {{welcome}}.",
            },
            {
              ru: "Их критиковали за опоздание. (досл.: Они были раскритикованы...)",
              en: "They were {{criticised}} for being late.",
            },
            {
              ru: "Не может ли он быть более конструктивным в своей критике?",
              en: "Can’t he be more {{constructive}} in his criticism?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            В определенных случаях конструкцию “<strong>глагол + предлог</strong>” можно заменить
            другим глаголом с тем же значением.
          </em>
        </p>
        <p>Вот некоторые уже известные Вам глаголы этого типа:</p>
        <VocabList
          items={[
            { en: "to look at = to watch", ru: "смотреть, осматривать" },
            { en: "to send for = to call", ru: "вызывать, послать за ..." },
            { en: "to speak to = to address", ru: "обратиться к ..., заговорить с ..." },
            { en: "to arrive at = to reach", ru: "достичь" },
          ]}
        />
        <p>А вот ещё несколько подобных новых глаголов:</p>
        <VocabList
          items={[
            { en: "to look for = to seek", ru: "искать" },
            { en: "to look upon = to consider", ru: "полагать, считать" },
            { en: "to talk about = to discuss", ru: "обсуждать, дискутировать" },
            { en: "to look after = to tend", ru: "присматривать, стеречь" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Существительное или местоимение, которое следует за конструкцией “
          <strong>
            <em>глагол + предлог</em>
          </strong>
          ”, называется предложным дополнением и может выполнять в страдательной конструкции функцию
          подлежащего.
        </p>
        <p>
          Вот примеры действительных и страдательных конструкций. Внимательно прочитайте их вслух:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "They hardly looked at it.", ru: "Они почти не осматривали это." },
            { en: "It was hardly looked at.", ru: "Это почти не осматривалось." },
            { en: "We looked for it in vain.", ru: "Мы напрасно это искали." },
            { en: "It was looked for in vain.", ru: "Это напрасно искали." },
            { en: "We will send for the doctor.", ru: "Мы вызовем доктора." },
            { en: "The doctor will be sent for.", ru: "Доктор будет вызван." },
            { en: "He will soon speak to them.", ru: "Он скоро с ними поговорит." },
            { en: "They will soon be spoken to.", ru: "С ними скоро поговорят." },
            {
              en: "People look upon it as something serious.",
              ru: "Люди считают это чем-то серьёзным.",
            },
            {
              en: "It is looked upon as something serious.",
              ru: "Это считается чем-то серьёзным.",
            },
            {
              en: "They did not arrive at an agreement.",
              ru: "Они не пришли к согласию.",
            },
            {
              en: "An agreement was not arrived at.",
              ru: "Согласие не было достигнуто.",
            },
            { en: "Everybody talked about the wedding.", ru: "Все обсуждали свадьбу." },
            {
              en: "The wedding was talked about (by everybody).",
              ru: "Свадьба обсуждалась всеми.",
            },
            {
              en: "My parents will look after the children.",
              ru: "Мои родители будут присматривать за детьми.",
            },
            {
              en: "The children will be looked after by my parents.",
              ru: "Дети будут под присмотром моих родителей.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь запомните выражения, которые часто употребляются в разговорной речи. Прочтите
          короткие предложения и ознакомьтесь с их переводом:
        </p>
        <VocabList
          items={[
            { en: "Is Mr.(Mrs.) Jones in?", ru: "Мистер(миссис) Джонс дома?" },
            { en: "Yes, sir.", ru: "Да, сэр." },
            { en: "Yes, madam.", ru: "Да, мадам." },
            {
              en: "Pleased to meet you.",
              ru: "Приятно с Вами познакомиться.",
            },
            {
              en: "How do you do?",
              ru: "Здравствуйте (традиционное формальное приветствие при знакомстве, сейчас редкое).",
            },
            { en: "I’m looking forward to it.", ru: "Я рад этому (ожидаю это с нетерпением)." },
            {
              en: "Will you be kind enough to close the door?",
              ru: "Будьте так добры, закройте дверь.",
            },
            { en: "Have a good time!", ru: "Желаю приятно провести время!" },
            {
              en: "I had the time of my life.",
              ru: "Никогда в жизни не проводил время так хорошо.",
            },
            { en: "You are quite right.", ru: "Ты (Вы) совершенно прав(ы)." },
            { en: "When will I be seeing you again?", ru: "Когда я снова тебя увижу?" },
            { en: "Would Friday suit you?", ru: "Пятница тебе подходит?" },
            { en: "That suits me very well.", ru: "Это мне вполне подходит." },
            { en: "Thank you very much!", ru: "Большое спасибо." },
            {
              en: "We happened to meet them at the theatre.",
              ru: "Мы случайно встретились с ними в театре.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Конструкция “
          <strong>
            happen + <em>инфинитив</em>
          </strong>
          ”, употребленная в последнем предложении, переводится с помощью слова <em>случайно</em>{" "}
          или оборотом <em>так случилось (вышло), что</em>. Вот ещё один пример:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I **happened to be in** when he called.",
              ru: "*Так вышло, что* я был дома, когда он позвонил.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          И ещё одно замечание, которое касается оборота <strong>to look forward</strong>. Если
          после него стоит глагол, то он имеет окончание <strong>-ing</strong>, например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We are **__looking forward__** to their **coming**.",
              ru: "Мы с нетерпением ждем их приезда.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          И, наконец, последнее упражнение этого урока. Чтобы убедиться, что Вы хорошо усвоили новый
          материал, постарайтесь правильно сделать перевод на английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Она знала, что это будет трудно.",
              en: "{{She knew it would be difficult.}}",
            },
            {
              ru: "Мы, бывало, ходили в театр каждую субботу вечером.",
              en: "{{We would go to the theatre every Saturday night.}}",
            },
            {
              ru: "Она попросила их присоединиться к нам, но они не захотели.",
              en: "{{She asked them to join us, but they wouldn’t.}}",
            },
            { ru: "Меня попросили сесть.", en: "{{I was asked to sit down.}}" },
            {
              ru: "Им сказали вернуться позже.",
              en: "{{They were told to come back later.}}",
            },
            {
              ru: "Она была представлена всем им.",
              en: "{{She was introduced to all of them.}}",
            },
            {
              ru: "Содержание нам не раскрыли.",
              en: "{{The contents were not revealed to us.}}",
            },
            {
              ru: "Они считались хорошими актёрами.",
              en: "{{They were looked upon as good actors.}}",
            },
            {
              ru: "Надо было вызвать доктора.",
              en: "{{A doctor had to be sent for.}}",
            },
            {
              ru: "Кто за ними присматривал?",
              en: "{{By whom have they been looked after?}}",
            },
            {
              ru: "Надо будет поискать что-то получше.",
              en: "{{Something better will have to be looked for.}}",
            },
            {
              ru: "Большое спасибо за то, что описали мне этого ребёнка.",
              en: "{{Thank you very much for describing this child for me.}}",
            },
            {
              ru: "Мне объяснили, что миссис Грин нет дома.",
              en: "{{It was explained to me that Mrs. Green was not in.}}",
            },
            {
              ru: "Их отошлют к вам за дальнейшей информацией.",
              en: "{{They will be referred to you for further information.}}",
            },
            {
              ru: "Об их разводе много говорили.",
              en: "{{Their divorce was much talked about.}}",
            },
            { ru: "Кому посвящён роман?", en: "{{Who is the novel dedicated to?}}" },
            {
              ru: "Я скоро увижусь с вами снова?",
              en: "{{Will I be seeing you again soon?}}",
            },
            {
              ru: "Я случайно упомянула ему её имя.",
              en: "{{I happened to mention her name to him.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Закончим этот урок фонетическим упражнением. Внимательно прочитайте слова, в которых
          выступает одна и та же гласная:
        </p>
        <p>
          play — famous — praise — day — prey
          <br />
          cloakroom — propose — photograph — know — row
          <br />
          art — enlarge — part — car — farm
          <br />
          sculpture — come — but — sun
        </p>
      </Group>
    </>
  );
}
