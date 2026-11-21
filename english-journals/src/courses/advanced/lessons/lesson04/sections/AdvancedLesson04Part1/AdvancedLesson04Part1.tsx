import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function AdvancedLesson04Part1() {
  return (
    <>
      <Group>
        <p>
          <strong>A.</strong> Дополните английские предложения недостающими словами или выражениями:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Поиск придется прекратить из-за плохой видимости.",
              en: "The search has to be abandoned due to poor {{visibility}}.",
            },
            {
              ru: "Два человека погибли в столкновении автобуса с автомобилем.",
              en: "Two people were killed in the {{collision}} between a bus and a car.",
            },
            {
              ru: "Мы летим на высоте 25000 футов.",
              en: "We're flying at an {{altitude}} of 25000 feet.",
            },
            {
              ru: "У меня есть полчаса перед отлетом моего самолета в Нью-Йорк.",
              en: "I have half an hour to wait for my {{flight}} to New York.",
            },
            {
              ru: "Мы должны идти в зал для отбывающих, чтобы оформить паспорта и пройти таможенный контроль.",
              en: "We must go into the departure lounge for passport and {{customs clearance}}.",
            },
            {
              ru: "К счастью, у угонщика не было оружия.",
              en: "Fortunately, the {{hijacker}} had no gun.",
            },
            {
              ru: "Я заставлю его признаться.",
              en: "I'll {{force}} a confession out of him.",
            },
            {
              ru: "Вскоре после взлета нам подали напитки.",
              en: "Soon after the {{take-off}} we were served drinks.",
            },
            {
              ru: "Не будь таким строгим по отношению к своим детям.",
              en: "Don't be so {{strict}} with your children.",
            },
            {
              ru: "Я боюсь, что мы будем вынуждены сменить курс.",
              en: "I'm afraid we'll have to {{change course}}.",
            },
            {
              ru: "Я буду вести автомобиль, а ты будешь прокладывать курс.",
              en: "I'll drive and you'll {{navigate}}.",
            },
            {
              ru: "Двигатель снова испортился.",
              en: "The engine has {{failed}} again.",
            },
            { ru: "Нарисуй горизонтальную линию.", en: "Draw a {{horizontal}} line." },
            {
              ru: "Впиши это слово по вертикали.",
              en: "Write this word {{vertically}}.",
            },
            {
              ru: "Это одномоторный самолет?",
              en: "Is it a {{single-engined}} plane?",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          <strong>B.</strong> Повторим возвратные местоимения и выражения, в которых они
          используются. Дополните английские предложения недостающими словами:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Вам следует использовать любую возможность, чтобы упражняться в английской разговорной речи.",
              en: "You should {{avail yourself of}} every opportunity to practise speaking English.",
            },
            {
              ru: "Почему мы ограничиваемся дискуссиями о политике?",
              en: "Why do we {{confine ourselves to}} discussing politics?",
            },
            {
              ru: "Ты должен смириться со своей судьбой.",
              en: "You must {{resign yourself to}} your fate.",
            },
            {
              ru: "За исключением нескольких немцев и нас, все говорили по-испански.",
              en: "With the exception of a few Germans and {{ourselves}}, everyone spoke Spanish.",
            },
            { ru: "Угощайся бутербродами.", en: "Help {{yourself}} to sandwiches." },
            {
              ru: "Расскажи мне что-нибудь о себе.",
              en: "Tell me something about {{yourself}}.",
            },
            {
              ru: "Джон сам стал министром иностранных дел.",
              en: "John {{himself}} became the Foreign Minister.",
            },
            {
              ru: "Почему ты гордишься своим автомобилем? Тебе следует быть более скромным.",
              en: "Why do you {{pride yourself}} on the car? You should be more modest.",
            },
            {
              ru: "Все, кроме Вас, были способны это сделать.",
              en: "Everybody except {{you/yourself}} was able to do that.",
            },
            {
              ru: "Все, кроме нас, видели эту аварию.",
              en: "Everyone but {{us/ourselves}} has seen the accident.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          А теперь познакомьтесь с новыми словами. Прочтите их вслух. Будьте внимательны к своему
          произношению:
        </p>
        <VocabList
          items={[
            { en: "to run into", ru: "столкнуться с кем-то, случайно встретить" },
            { en: "fancy dress party", ru: "бал в карнавальных костюмах, бал-маскарад" },
            { en: "jolly", ru: "очень, чрезвычайно (старомодный британский усилитель)" },
            { en: "terrific", ru: "превосходный" },
            { en: "by the way", ru: "кстати говоря" },
            { en: "to talk into", ru: "уговорить кого-то (сделать что-то)" },
            { en: "to adore", ru: "обожать" },
            { en: "package tour", ru: "организованное путешествие, отдых по путевке" },
            { en: "miraculously", ru: "чудесно, чудом" },
            { en: "to say hello to somebody for me", ru: "передать привет кому-то от кого-то" },
            { en: "head-on", ru: "лобовой (удар), удар головой, носом (столкнуться)" },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь прочтите предложения с новыми словами:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Darling, I **ran into** George today.",
              ru: "Любимая, я *случайно встретил* сегодня Джорджа.",
            },
            {
              en: "There's a **fancy dress party** at John's today. Are you coming?",
              ru: "У Джона сегодня *бал-маскарад*. Ты придешь?",
            },
            {
              en: "That's **jolly** interesting. / That's **really** interesting.",
              ru: "Это *очень интересно*.",
            },
            {
              en: "Your dress looks **terrific**.",
              ru: "Твое платье выглядит *превосходно*.",
            },
            {
              en: "**By the way**, do you know where my sunglasses are?",
              ru: "Кстати, ты не знаешь, где *мои солнцезащитные очки*?",
            },
            {
              en: "I must **talk** my wife **into** buying a new car.",
              ru: "Я должен *уговорить* свою жену купить новый автомобиль.",
            },
            {
              en: "Robert **adores** his wife.",
              ru: "Роберт *обожает* свою жену.",
            },
            {
              en: "I never go on **package tours**.",
              ru: "Я никогда не езжу в *организованные путешествия*.",
            },
            {
              en: "John was **miraculously** healed.",
              ru: "Джон *излечился чудесным образом*.",
            },
            {
              en: "**Remember** me **to** your mother.",
              ru: "Передай *привет* от меня своей маме.",
            },
            {
              en: "The cars collided **head-on**.",
              ru: "Автомобили столкнулись *лоб в лоб*.",
            },
          ]}
        />
      </Group>

      {/* Диалог Джона и Марка (журн.) на скане отсутствует; упражнение опирается на него. */}
      <Group>
        <p>
          Теперь дополните английские предложения недостающими словами. Это некоторые предложения из
          предыдущего диалога. Проверьте, хорошо ли Вы их запомнили:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Джон случайно встретил своего друга Марка.",
              en: "John {{has run into}} a friend of his, Mark.",
            },
            {
              ru: "Я думаю, что это было у Мэри на бале-маскараде три года тому назад.",
              en: "I think it was at Mary's {{fancy dress party}} three years ago.",
            },
            {
              ru: "Мы прекрасно провели время тогда.",
              en: "We had a {{really}} good time then.",
            },
            {
              ru: "Ты помнишь наши костюмы? Они были потрясающие.",
              en: "Do you remember our costumes? They were {{terrific}}.",
            },
            {
              ru: "Кстати, как ты провел отпуск?",
              en: "{{By the way}}, how did you spend your holidays?",
            },
            {
              ru: "Я хотел уговорить Анну поехать в Лэйк Дистрикт.",
              en: "I wanted to {{talk Ann into}} going to the Lake District.",
            },
            {
              ru: "Она обожает французский язык и Францию.",
              en: "She {{adores}} French and France.",
            },
            {
              ru: "Мы поехали отдыхать по путевке.",
              en: "We went on a {{package tour}}.",
            },
            {
              ru: "Невероятно, но я был только легко ранен, а мой автомобиль оказался совершенно разбит.",
              en: "{{Miraculously}}, I was only slightly injured, but my car was completely wrecked.",
            },
            {
              ru: "Когда я был в прошлом году во Франции, у меня было лобовое столкновение.",
              en: "When I was in France last year I had a {{head-on collision}}.",
            },
            {
              ru: "Передавай привет от меня своей жене.",
              en: "{{Say hello to your wife for me.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите на английский язык некоторые выражения:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "столкнуться с кем-то, случайно встретить", en: "{{to run into}}" },
            { ru: "уговорить кого-то сделать что-то", en: "{{to talk into}}" },
            { ru: "кстати", en: "{{by the way}}" },
            { ru: "легко ранен", en: "{{slightly injured}}" },
            { ru: "совершенно разбит", en: "{{completely wrecked}}" },
            { ru: "прогулки в горах", en: "{{hill-walking}}" },
            { ru: "бегло говорить по-французски", en: "{{to speak fluent French}}" },
            { ru: "прекрасно провести время", en: "{{to have a really good time}}" },
            {
              ru: "ехать в организованное путешествие",
              en: "{{to go on a package tour}}",
            },
            { ru: "Я уже должен бежать. (в разговоре)", en: "{{I've got to run.}}" },
            {
              ru: "Приятно было поговорить с тобой.",
              en: "{{It's been nice talking to you.}}",
            },
            {
              ru: "Давненько я здесь не был.",
              en: "{{It's been ages since I was here.}}",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          В английском языке есть много слов, которые приобретают разные значения в зависимости от
          контекста. Рассмотрим несколько примеров:
        </p>
        <div>
          <p>
            <strong>TO ASK FOR:</strong>
          </p>
          <ol>
            <li>просить о чем-то, что-то;</li>
            <li>напрашиваться (на неприятности);</li>
          </ol>
        </div>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He **asked me for** a glass of wine.",
              ru: "Он попросил у меня *стакан вина*.",
            },
            {
              en: "You're **asking for** trouble ignoring your duties.",
              ru: "Ты *напрашиваешься на неприятности*, игнорируя свои обязанности.",
            },
          ]}
        />
        <div>
          <p>
            <strong>TO CALL FOR:</strong>
          </p>
          <ol>
            <li>зайти за кем-то;</li>
            <li>требовать;</li>
            <li>настаивать, добиваться;</li>
          </ol>
        </div>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I'll **call for** you later on.",
              ru: "Я *зайду за тобой* попозже.",
            },
            {
              en: "Success in life **calls for** hard work.",
              ru: "Успех в жизни *требует* тяжелого труда.",
            },
            {
              en: "They **call for** better living conditions.",
              ru: "Они *добиваются* лучших условий жизни.",
            },
          ]}
        />
        <div>
          <p>
            <strong>TO RECOGNIZE:</strong>
          </p>
          <ol>
            <li>узнавать;</li>
            <li>признавать;</li>
          </ol>
        </div>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "You have changed so much that I wouldn't **recognize** you.",
              ru: "Ты так сильно изменился, что я бы тебя *не узнал*.",
            },
            {
              en: "Will my qualifications gained in this country be **recognized** abroad?",
              ru: "Будет ли моя квалификация, полученная в этой стране, *признана за границей*?",
            },
          ]}
        />
        <div>
          <p>
            <strong>TO APPRECIATE:</strong>
          </p>
          <ol>
            <li>ценить, быть благодарным;</li>
            <li>полностью понимать, осознавать;</li>
          </ol>
        </div>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I greatly **appreciate** your assistance.",
              ru: "Я очень *ценю* твою помощь.",
            },
            {
              en: "I don't think you **appreciate** the situation.",
              ru: "Я не думаю, что ты *полностью осознаешь* ситуацию.",
            },
          ]}
        />

        <p>
          <strong>DISTRACTION:</strong>
        </p>
        <ol>
          <li>отвлечение внимания, недостаток сосредоточенности (исчисляемое сущ.);</li>
          <li>развлечение, отдых (неисчисляемое сущ.);</li>
          <li>безумие (неисчисляемое сущ.);</li>
        </ol>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "There are too many **distractions** here to study for the exam.",
              ru: "Здесь слишком многое отвлекает, чтобы можно было готовиться *к экзамену*.",
            },
            {
              en: "Let's invite him to the party, he needs **distraction**.",
              ru: "Давай пригласим его на вечеринку, он нуждается в *отдыхе*.",
            },
            {
              en: "I love my wife to **distraction**.",
              ru: "Я люблю свою жену *до безумия*.",
            },
          ]}
        />
        <p>
          <strong>TO TEACH:</strong>
        </p>
        <ol>
          <li>учить;</li>
          <li>дать кому-то урок, показать что-то кому-то (в переносном смысле);</li>
        </ol>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I'll **teach** you how to drive a car.",
              ru: "Я *научу* тебя водить автомобиль.",
            },
            {
              en: "I'll **teach** you to tell lies!",
              ru: "Я тебя *отучу* говорить неправду!",
            },
          ]}
        />
        <p>
          <strong>TO OVERLOOK:</strong>
        </p>
        <ol>
          <li>с видом на, выходить на (об окне);</li>
          <li>не заметить, не обратить внимание (преднамеренно);</li>
          <li>не заметить (из-за невнимательности), просмотреть, забыть, упустить;</li>
        </ol>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I'd like to get a room **overlooking** the street.",
              ru: "Я хотел бы получить комнату *с видом на улицу*.",
            },
            {
              en: "I'll **overlook** your mistake because it's the first time when you're doing that job.",
              ru: "Я не буду обращать внимание на твою ошибку, так как ты делаешь эту работу *в первый раз*.",
            },
            {
              en: "You **overlooked** the fact that he had already retired.",
              ru: "Ты упустил из виду, что он уже *вышел на пенсию*.",
            },
          ]}
        />
        <p>
          <strong>FAIRLY:</strong>
        </p>
        <ol>
          <li>достаточно, довольно;</li>
          <li>справедливо;</li>
        </ol>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The chest is **fairly** heavy.",
              ru: "Сундук *довольно тяжелый*.",
            },
            {
              en: "I don't feel these goods are **fairly** distributed.",
              ru: "Я не думаю, что эти товары *справедливо распределены*.",
            },
          ]}
        />

        <p>
          <strong>TO MAINTAIN:</strong>
        </p>
        <ol>
          <li>поддерживать, содержать (семью, дружбу, комнату, порядок и.т.д.);</li>
          <li>утверждать;</li>
        </ol>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "How shall I **maintain** my family now when I have lost my job?",
              ru: "Как я могу *содержать* свою семью сейчас, когда я потерял мою работу?",
            },
            {
              en: "He **maintains** he's never seen that man.",
              ru: "Он *утверждает*, что никогда не видел этого человека.",
            },
          ]}
        />
        <p>
          <strong>TO TAKE ADVANTAGE OF:</strong>
        </p>
        <ol>
          <li>воспользоваться, использовать;</li>
          <li>использовать (грубо, невежливо);</li>
        </ol>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "You should **take advantage of** the fine weather to paint the house.",
              ru: "Ты должен *воспользоваться* хорошей погодой, чтобы покрасить дом.",
            },
            {
              en: "Why did you **take advantage of** his good nature?",
              ru: "Почему ты *воспользовался* его добродушием?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь переведите на английский язык предложения, в которых встречаются эти слова и
          выражения:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мы призываем ко всеобщей забастовке.",
              en: "{{We're calling for a general strike.}}",
            },
            {
              ru: "Попроси у него дополнительные сведения.",
              en: "{{Ask him for more information.}}",
            },
            {
              ru: "Я не могу узнать этот город. Я не был здесь больше двадцати лет.",
              en: "{{I can't recognize this town. I haven't been here for over twenty years.}}",
            },
            {
              ru: "Я был бы очень благодарен, если бы ты смог мне помочь.",
              en: "{{I would appreciate it very much if you could help me.}}",
            },
            {
              ru: "Я тебя отучу красть яблоки!",
              en: "{{I'll teach you to steal apples!}}",
            },
            {
              ru: "Ты упустил (из виду) слишком много фактов. Ты должен прочесть материал снова.",
              en: "{{You've overlooked too many facts. You have to read the material again.}}",
            },
            { ru: "На улице довольно холодно.", en: "{{It's fairly cold outside.}}" },
            {
              ru: "Почему ты утверждаешь, что он неправ?",
              en: "{{Why do you maintain that he is wrong?}}",
            },
            {
              ru: "Тебе следует использовать материалы, которые имеются в библиотеке.",
              en: "{{You should take advantage of the materials available in the library.}}",
            },
            {
              ru: "Я надеюсь, что эта страна признает нашу независимость.",
              en: "{{I hope this country will recognize our independence.}}",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          Повторим еще раз некоторые новые слова, с которыми Вы встретились в этой тетради.
          Переведите на английский:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Это очень интересная ситуация.",
              en: "{{It's a really interesting situation.}}",
            },
            {
              ru: "Я надеюсь, что я каким-то чудом сдам этот экзамен.",
              en: "{{I hope I'll miraculously pass this exam.}}",
            },
            {
              ru: "Мне не нравится ходить на балы-маскарады, так как люди на них выглядят глупо.",
              en: "{{I don't like going to fancy dress parties because people at those parties look like fools.}}",
            },
            {
              ru: "Ты ошибаешься. Балы-маскарады превосходны.",
              en: "{{You're wrong. Fancy dress parties are terrific.}}",
            },
            {
              ru: "Я должна уговорить мужа, чтобы он купил мне это прекрасное платье.",
              en: "{{I must talk my husband into buying me that lovely dress.}}",
            },
            {
              ru: "Моя сестра обожает ту рок-группу.",
              en: "{{My sister adores that rock group.}}",
            },
            {
              ru: "Я ненавижу ездить в организованные путешествия, потому что они дорогие.",
              en: "{{I hate going on package tours because they're expensive.}}",
            },
            { ru: "Когда ты с ним столкнулся?", en: "{{When did you run into him?}}" },
            {
              ru: "Передай привет от меня своим родителям.",
              en: "{{Say hello to your parents for me.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В фонетическом разделе нашего урока поупражняемся с кратким английским гласным, похожим на
          русское и:
        </p>
        <p>Прочитайте вслух примеры:</p>
        <p>
          <strong>sister</strong>; <strong>ship</strong>; <strong>dig</strong>;{" "}
          <strong>live</strong>; <strong>hill</strong>; <strong>ill</strong>; <strong>mill</strong>
        </p>
        <p>Потренируемся в произношении этого звука в предложениях:</p>
        <ul>
          <li>They live in a big city.</li>
          <li>It&apos;s digging.</li>
          <li>The mill is on the hill.</li>
        </ul>
        <p>Сравним теперь два звука: долгий и краткий. Прочитайте слова вслух:</p>
        <p>
          <strong>meal</strong>; <strong>seat</strong>; <strong>heat</strong>; <strong>beat</strong>
        </p>
        <p>
          <strong>mill</strong>; <strong>sit</strong>; <strong>hit</strong>; <strong>bit</strong>
        </p>
        <p>Прочтите вслух следующие предложения:</p>
        <p>
          The sh<u>ee</u>p are on the sh<u>i</u>p.
        </p>
        <p>
          The m<u>ea</u>l is in the m<u>i</u>ll.
        </p>
        <p>
          I&apos;ll s<u>i</u>t on the s<u>ea</u>t.
        </p>
        <p>
          I f<u>ee</u>l <u>i</u>ll.
        </p>
        <p>
          <em>The sheep are on the ship.</em>
        </p>
      </Group>
    </>
  );
}
