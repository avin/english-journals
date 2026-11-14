import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function AdvancedLesson21Part1() {
  return (
    <>
      <h2>УРОК 21. ЧАСТЬ ПЕРВАЯ</h2>
      <p>Урок начнем с повторения слов.</p>
      <ExerciseSection title="A.">
        <Group>
          <p>Дополните английские предложения недостающими словами или словосочетаниями:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Как вы провели свой медовый месяц?",
                en: "How did you spend your {{honeymoon?}}",
              },
              {
                ru: "Я никогда не сказал бы, что они близнецы.",
                en: "I'd never say they're {{twins.}}",
              },
              {
                ru: "Тебе бы не следовало принимать свою судьбу с покорностью.",
                en: "You shouldn't accept your fate with {{resignation.}}",
              },
              {
                ru: "Мы нашли этого младенца на пляже.",
                en: "We found the {{infant}} on the beach.",
              },
              {
                ru: "Я надеюсь, что наша дружба будет вечной.",
                en: "I hope that our {{friendship}} will be everlasting.",
              },
              {
                ru: "Сигареты нельзя продавать малолетним.",
                en: "Cigarettes can't be sold to {{minors.}}",
              },
              {
                ru: "Он прочел очень много о средних веках.",
                en: "He has read a lot about {{the Middle Ages.}}",
              },
              {
                ru: "Его молодость была очень счастливой.",
                en: "His {{youth}} was very happy.",
              },
              {
                ru: "Мы должны купить колыбель до того, как родится наш ребенок.",
                en: "We must buy a {{cradle}} before our baby is born.",
              },
              {
                ru: "Смертность среди новорожденных растет очень быстро.",
                en: "{{Infant mortality}} is dramatically increasing.",
              },
              {
                ru: "Что является причиной их вражды?",
                en: "What is the cause of their {{enmity?}}",
              },
              {
                ru: "Он очень постарел с тех пор, когда я его видела в последний раз.",
                en: "He has {{aged}} a lot since I saw him last time.",
              },
              {
                ru: "Ни один из моих детей еще не является совершеннолетним.",
                en: "None of my children is {{of age}} yet.",
              },
              { ru: "Это менее важная подробность.", en: "It's a {{minor}} detail." },
              {
                ru: "Я не могу уже больше терпеть его невежливые замечания.",
                en: "I can no longer {{bear}} his rude remarks.",
              },
              {
                ru: "Она очень подвижная девочка.",
                en: "She's a very {{lively}} girl.",
              },
              {
                ru: "Никто не выжил в этой аварии.",
                en: "Nobody {{survived}} that accident.",
              },
              {
                ru: "Как выглядела средневековая деревня?",
                en: "What was a {{medieval}} village like?",
              },
              {
                ru: "Он поздравил меня по случаю защиты моей докторской диссертации.",
                en: "He {{congratulated me on}} defending my doctoral dissertation.",
              },
              {
                ru: "Ты случайно не знаешь этого господина средних лет?",
                en: "Do you happen to know that {{middle-aged}} gentleman?",
              },
              {
                ru: "Я счастлив, что ты ценишь наше сотрудничество.",
                en: "I am happy that you {{value}} our cooperation.",
              },
              { ru: "Она родила сына?", en: "Has she {{given birth}} to a baby son?" },
              {
                ru: "Я надеюсь, что это будет дружба на всю жизнь.",
                en: "I hope it'll be a {{lifelong}} friendship.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>
            Повторим использование конструкции{" "}
            <strong>
              for + <em>существительное</em> + <em>инфинитив</em>
            </strong>{" "}
            и придаточное условное предложение (с союзом <strong>if</strong>), которое в некоторых
            случаях равносильно конструкции с <strong>it</strong>. Дополните английские предложения
            недостающими словами:
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Самое время, чтобы ты с ним поговорил.",
                en: "It is time {{for you}} to talk to him.",
              },
              {
                ru: "Даст ли он команду, чтобы солдаты прекратили бой?",
                en: "Will he give a command {{for the soldiers}} to stop fighting?",
              },
              {
                ru: "Мы очень хотим, чтобы ты сдал экзамен.",
                en: "We're anxious {{for you}} to pass the examination.",
              },
              {
                ru: "Он ждет, что ты ему позвонишь.",
                en: "He is waiting {{for you}} to phone him.",
              },
              { ru: "Тебе нечего делать.", en: "There is nothing {{for you}} to do." },
              {
                ru: "Будет ли что-нибудь, что я мог бы объяснить?",
                en: "Will there be anything {{for me to}} explain?",
              },
              {
                ru: "Трудно вообразить, чтобы она говорила такие слова.",
                en: "{{For her to}} say such words would be difficult to imagine.",
              },
              {
                ru: "Последнее, чего от него можно ожидать, - это то, что он придет вовремя.",
                en: "{{For him to}} come on time would be the last thing to do.",
              },
              {
                ru: "Мы все хотим, чтобы изменилась погода.",
                en: "{{For the weather to}} change is something we all want.",
              },
              {
                ru: "Наихудшим для тебя было бы выйти за него замуж.",
                en: "The worst thing would be {{for you to}} marry him.",
              },
              {
                ru: "Следующим шагом для студентов будет сдача экзамена.",
                en: "The next step will be {{for the students to}} pass the examination.",
              },
              {
                ru: "Самым лучшим для тебя будет согласиться с его предложением.",
                en: "The best thing {{for you to}} do will be to agree to his proposal.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Познакомьтесь с новыми словами, которые встречаются в диалоге этой части урока. Прочтите
          их несколько раз:
        </p>
        <VocabList
          items={[
            { en: "rashly", ru: "поспешно, безрассудно" },
            { en: "banger", ru: "драндулет (о средстве передвижения)" },
            { en: "to service", ru: "обслужить, отдать на осмотр/в ремонт" },
            { en: "to bump", ru: "ударять, толкать" },
            {
              en: "stationary",
              ru: "стационарный, неподвижный, стоящий (о средстве передвижения)",
            },
            { en: "to draw up", ru: "останавливаться" },
            { en: "superficial", ru: "поверхностный" },
            { en: "to wrench", ru: "выкручивать; расстроиться; вывихнуть" },
            { en: "to fracture", ru: "сломать; лопнуть, треснуть" },
            { en: "garage", ru: "авторемонтная мастерская" },
            { en: "reassuring", ru: "успокаивающий" },
            { en: "scrap", ru: "лом, остатки" },
            { en: "bumper", ru: "бампер, буфер" },
            { en: "indicator", ru: "указатель поворота, индикатор" },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите внимательно предложения с новыми словами:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Why did you agree to their proposal so **rashly**?",
              ru: "Почему ты согласился с их предложением так *поспешно*?",
            },
            {
              en: "I don't want to drive that old **banger**.",
              ru: "Я не хочу вести тот старый *драндулет*.",
            },
            {
              en: "When did you have your car **serviced**?",
              ru: "Когда ты *отдал* свой автомобиль *в ремонт*?",
            },
            {
              en: "He **bumped** into a lorry at the next crossroads.",
              ru: "Он *врезался* в грузовик на следующем перекрестке.",
            },
            {
              en: "Something is wrong with the **indicators**.",
              ru: "Что-то не в порядке с *указателями поворотов*.",
            },
            {
              en: "The car is **stationary** by the church.",
              ru: "Автомобиль *стоит* возле церкви.",
            },
            {
              en: "Why didn't you **draw up** when I was waving to you?",
              ru: "Почему ты не *остановился*, когда я махал тебе?",
            },
            {
              en: "His injuries were **superficial**.",
              ru: "Его раны были *поверхностны*.",
            },
            {
              en: "How did you **wrench** your shoulder?",
              ru: "Как ты *вывихнул* себе плечо?",
            },
            {
              en: "How did the bone **fracture**?",
              ru: "Как *сломалась* эта кость?",
            },
            {
              en: "My car needs to be repaired in a **garage**.",
              ru: "Мой автомобиль должен быть отремонтирован в *автомастерской*.",
            },
            {
              en: "She looked at me **reassuringly**.",
              ru: "Она посмотрела на меня *успокаивающе*.",
            },
            {
              en: "He sold the machines **for scrap**.",
              ru: "Он продал машины *на лом*.",
            },
            {
              en: "I can't believe it! It's a brand-new car and there is a scratch on the **bumper**.",
              ru: "Я не могу поверить! Это новейший автомобиль, а на *бампере* есть царапина.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Закрепим новые слова, дополняя ими английские предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Она улыбнулась ему очень сердечно (досл.: успокаивающе).",
              en: "She smiled at him in a very {{reassuring}} manner.",
            },
            {
              ru: "Самое подходящее время отдать автомобиль в ремонт.",
              en: "It's high time to have the car {{serviced.}}",
            },
            {
              ru: "Автомобиль остановился, и они вышли.",
              en: "The car {{drew up}} and they got out.",
            },
            {
              ru: "Нет смысла продавать это на лом.",
              en: "There is no point in selling it for {{scrap.}}",
            },
            {
              ru: "Ты должен заплатить тем людям из гаража.",
              en: "You must pay those {{garage}} people.",
            },
            {
              ru: "Он сломал (свою) челюсть в автоаварии.",
              en: "He {{fractured}} his jaw in a car accident.",
            },
            {
              ru: "Он сильно вывихнул свою руку.",
              en: "He {{wrenched}} his arm badly.",
            },
            {
              ru: "Новый бампер для твоего автомобиля будет дорогим.",
              en: "A new {{bumper}} for your car will be expensive.",
            },
            {
              ru: "Его анализ этой проблемы очень поверхностный.",
              en: "His analysis of the problem is very {{superficial.}}",
            },
            {
              ru: "Левый указатель поворота не работает.",
              en: "The left {{indicator}} doesn't work.",
            },
            {
              ru: "Наш автомобиль стоит вблизи его дома.",
              en: "Our car is {{stationary}} near his house.",
            },
            {
              ru: "Я не могу представить, как ты врезался в тот автомобиль.",
              en: "I can't imagine how you {{bumped}} into that car.",
            },
            {
              ru: "Тот мой старый драндулет нуждается в ремонте.",
              en: "That old {{banger}} of mine needs to be repaired.",
            },
            {
              ru: "Они пришли к поспешному выводу, что что-то было не так.",
              en: "They {{rashly}} jumped to the conclusion that something was wrong.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            В английском языке существует два слова, соответствующие русскому слову{" "}
            <strong>плечо (рука)</strong>. Присмотримся к ним повнимательней, а также познакомимся с
            выражениями, в которых они употребляются:
          </em>
        </p>
        <VocabList
          items={[
            { en: "shoulder", ru: "плечо" },
            { en: "shoulders", ru: "плечи" },
            { en: "to shrug one's shoulders", ru: "пожать плечами" },
            {
              en: "arm",
              ru: "плечо, рука, подлокотник, поручень (кресла), передняя лапа (у животных)",
            },
            { en: "to carry something under one's arm", ru: "нести что-то под мышкой" },
            { en: "to take someone in one's arm", ru: "взять кого-то в руки" },
          ]}
        />
      </Group>
      <Group>
        <p>Знакомство с новыми словами поможет Вам понять диалог. Прочтите его внимательно:</p>
        <div>
          <h3>Jim and Tom are talking about Tom's car.</h3>
          <p>
            <strong>T:</strong> Two weeks ago I rashly decided to buy a used car from a second-hand
            dealer. I thought it was a great bargain.
          </p>
          <p>
            <strong>J:</strong> Do you enjoy driving it?
          </p>
          <p>
            <strong>T:</strong> I wish I did. It's an old banger. I had to have it serviced
            yesterday because two days ago I bumped into the back of a brand-new Mercedes.
          </p>
          <p>
            <strong>J:</strong> Oh, no! How did it happen? You're a very good driver.
          </p>
          <p>
            <strong>T:</strong> The brakes failed and I crashed into the Mercedes. It was stationary
            near the school and the driver was taken completely by surprise.
          </p>
          <p>
            <strong>J:</strong> He couldn't have predicted that your brakes would fail.
          </p>
          <p>
            <strong>T:</strong> Definitely, he couldn't. I saw him in the distance and wanted to
            draw up behind him and then it happened.
          </p>
          <p>
            <strong>J:</strong> Were you injured?
          </p>
          <p>
            <strong>T:</strong> Fortunately, only superficially.
          </p>
          <p>
            <strong>J:</strong> And what about the driver of the Mercedes?
          </p>
          <p>
            <strong>T:</strong> He was rather unlucky because he wrenched his arm and fractured his
            skull.
          </p>
          <p>
            <strong>J:</strong> Poor fellow. And what did the garage people say about your car?
          </p>
          <p>
            <strong>T:</strong> They didn't sound very reassuring and advised me to sell it for
            scrap. But the Mercedes wasn't badly damaged. I only damaged the bumper and indicators.
          </p>
        </div>
      </Group>
      <Group>
        <p>Переведем некоторые предложения диалога на русский язык:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Two weeks ago I rashly decided to buy a used car from a second-hand dealer.",
              ru: "{{Две недели тому назад я поспешно решил купить бывший в употреблении автомобиль у дилера по сбыту подержанных автомашин.}}",
            },
            { en: "It's an old banger.", ru: "{{Это - старый драндулет.}}" },
            {
              en: "I had to have it serviced yesterday because two days ago I bumped into the back of a brand-new Mercedes.",
              ru: '{{Вчера я был вынужден отдать его в ремонт, так как два дня тому назад я врезался в заднюю часть нового "мерседеса".}}',
            },
            {
              en: "It was stationary near the school.",
              ru: "{{Он стоял рядом со школой.}}",
            },
            {
              en: "I saw him in the distance and wanted to draw up behind him and then it happened.",
              ru: "{{Я увидел его на расстоянии и хотел остановиться позади него, и затем это произошло.}}",
            },
            { en: "Were you injured?", ru: "{{Ты был ранен?}}" },
            {
              en: "Fortunately, only superficially.",
              ru: "{{К счастью, только поверхностно.}}",
            },
            {
              en: "He was rather unlucky because he wrenched his arm and fractured his skull.",
              ru: "{{Ему здорово не повезло, так как он вывихнул себе руку и разбил голову.}}",
            },
            {
              en: "And what did the garage people say about your car?",
              ru: "{{И что сказали люди в гараже о твоем автомобиле?}}",
            },
            {
              en: "They didn't sound very reassuring and advised me to sell it for scrap.",
              ru: "{{Их слова звучали не очень утешительно, и они посоветовали мне продать его на лом.}}",
            },
            {
              en: "I only damaged the bumper and indicators.",
              ru: "{{Я только повредил бампер и указатели поворотов.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите диалог еще раз, чтобы правильно ответить на вопросы:</p>
        <TransExercise
          direction="en-en2"
          items={[
            {
              en: "When did Tom buy the car?",
              en2: "{{Tom bought the car two weeks ago.}}",
            },
            {
              en: "What did he think about the car?",
              en2: "{{He thought it was a great bargain.}}",
            },
            {
              en: "What does he think about the car now?",
              en2: "{{He thinks it's an old banger.}}",
            },
            {
              en: "When did he have to have it serviced?",
              en2: "{{He had to have it serviced yesterday.}}",
            },
            {
              en: "What happened two days ago?",
              en2: "{{Two days ago he bumped into the back of a brand-new Mercedes.}}",
            },
            { en: "Why did it happen?", en2: "{{Because the brakes failed.}}" },
            {
              en: "Where was the Mercedes stationary?",
              en2: "{{It was stationary near the school.}}",
            },
            { en: "Was Tom injured?", en2: "{{Yes, he was, but only superficially.}}" },
            {
              en: "And what about the driver of the Mercedes?",
              en2: "{{He wrenched his arm and fractured his skull.}}",
            },
            {
              en: "What did the garage people say about Tom's car?",
              en2: "{{They advised him to sell it for scrap.}}",
            },
            {
              en: "Was the Mercedes damaged?",
              en2: "{{Yes, it was. Only the bumper and indicators were damaged.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите словосочетания и предложения на английский язык:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "поспешно решить", en: "{{to decide rashly}}" },
            {
              ru: "автомобиль, бывший в употреблении",
              en: "{{a used car}} {{a second-hand car}}",
            },
            { ru: "старый драндулет", en: "{{an old banger}}" },
            { ru: 'новенький "мерседес"', en: "{{a brand-new Mercedes}}" },
            { ru: "стоять (о средстве передвижения)", en: "{{to be stationary}}" },
            { ru: "продать на лом", en: "{{to sell for scrap}}" },
            { ru: "остановиться", en: "{{to draw up}}" },
            {
              ru: "Вчера я был вынужден отдать его в ремонт.",
              en: "{{I had to have it serviced yesterday.}}",
            },
            { ru: "Тормоза подвели.", en: "{{The brakes failed.}}" },
            {
              ru: "Водитель был захвачен врасплох.",
              en: "{{The driver was taken completely by surprise.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В грамматической части займемся{" "}
          <strong>
            <em>инверсией</em>
          </strong>
          , с которой Вы уже знакомы. Проанализируем еще раз известные нам случаи и рассмотрим новые
          ситуации, в которых она может быть употреблена.
        </p>
        <p>
          <strong>Общее правило</strong> употребления инверсии звучит следующим образом:
        </p>
        <p>
          <em>
            <strong>Инверсия</strong> используется со словами или словосочетаниями, выражающими{" "}
            <strong>отрицание</strong> или <strong>ограничение</strong>, если они находятся в начале
            предложения. Целью инверсии является подчеркивание значения выражений, находящихся в
            начале предложения.
          </em>
        </p>
      </Group>
      <Group>
        <p>
          <em>Рассмотрим случаи, в которых может использоваться инверсия:</em>
        </p>
        <p>
          <em>
            1. После слов <strong>seldom, rarely</strong> редко и <strong>never</strong> никогда:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Seldom had I** talked to such a man.",
              ru: "Я *редко* разговаривал с таким человеком.",
            },
            {
              en: "**Rarely did we** have so many good results.",
              ru: "Мы *редко* когда получали так много хороших результатов.",
            },
            {
              en: "**Never have I** felt so wretched.",
              ru: "Я *никогда* не чувствовал себя таким несчастным.",
            },
          ]}
        />
        <p>
          <em>
            Не забывайте, что выражения такого типа главным образом используются в литературной
            речи.
          </em>
        </p>
      </Group>
      <Group>
        <p>
          <em>
            2. После слов <strong>hardly</strong> едва, <strong>scarcely</strong> едва, с трудом и{" "}
            <strong>no sooner</strong> едва:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Hardly had we** seen him **when** he started to run away.",
              ru: "*Едва* мы его увидели, он начал убегать.",
            },
            {
              en: "**Scarcely had he** come **when** they started to ask him questions about the accident.",
              ru: "*Едва* он пришел, они начали задавать ему вопросы об аварии.",
            },
            {
              en: "**No sooner were we** back at the office **than** the boss wanted to talk to us.",
              ru: "*Едва* мы вернулись в офис, шеф захотел с нами поговорить.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            3. После слова <strong>only</strong> только, которое является частью наречного
            выражения, употребляющегося в начале предложения. Эта конструкция характерна для
            литературного языка:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "__Only__ after the accident **did I** begin to see what had happened.",
              ru: "*Только после аварии* я начал понимать, что случилось.",
            },
            {
              en: "__Only__ in a few cases **were** they right.",
              ru: "*Только в некоторых ситуациях* они были правы.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Инверсия используется также в предложениях с союзом{" "}
            <strong>not only ... but also</strong> не только ..., но и:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Not only did** they come, **but** they **also** invited us to visit them.",
              ru: "Они *не только* пришли, *но* пригласили *и* нас, чтобы мы их посетили.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            4. После выражений со словом <strong>no</strong>:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Under no circumstances can** you contact him.",
              ru: "Ни при каких обстоятельствах ты не можешь вступать с ним в контакт.",
            },
            {
              en: "**On no account are** you allowed to visit her.",
              ru: "Ни в коем случае тебе не позволено ее посещать.",
            },
            {
              en: "**At no time was** he aware where he was.",
              ru: "Он никогда не осознавал, где он находится.",
            },
            {
              en: "**In no way is** he responsible for the accident.",
              ru: "Никоим образом он не отвечает за эту аварию.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Не забывайте, что после слов или словосочетаний, выражающих отрицание или ограничение,
          стоящих не в начале предложения, порядок слов не изменяется:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I had **seldom** talked to such a man.",
              ru: "Я *редко* разговаривал с таким человеком.",
            },
            {
              en: "We had **hardly** seen him **when** he started to run away.",
              ru: "Мы его *едва* увидели, как он начал убегать.",
            },
            {
              en: "He was **at no time** aware where he was.",
              ru: "Он *никогда* не осознавал, где находится.",
            },
            {
              en: "He was **not** aware where he was **at any time**.",
              ru: "Он *никогда* не осознавал, где находится.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            <strong>Инверсия</strong> также используется в следующих ситуациях:
          </em>
        </p>
        <p>
          <em>
            1. В придаточных условных предложениях, если опущен союз <strong>if</strong> (эта
            конструкция характерна для литературной речи):
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Were you** my son, I wouldn't let you do that.",
              ru: "*Был бы ты моим сыном*, я не позволил бы тебе это сделать.",
            },
            {
              en: "**Should you** be there, give us a call.",
              ru: "Будучи там случайно, (*если ты случайно там будешь*,) позвони нам.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            2. Иногда после слова <strong>as</strong> в литературной речи:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "She talked a lot, **as did her husband**.",
              ru: "Она много говорила, как и ее муж.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            3. После <strong>neither</strong> и <strong>nor</strong>:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He is not right. **Neither is she.**",
              ru: "Он не прав. Она тоже.",
            },
            {
              en: "He can't speak English. **Nor can we.**",
              ru: "Он не говорит по-английски. Мы тоже.",
            },
          ]}
        />
        <p>
          <em>
            Это обороты разговорной речи. В таких случаях после слов <strong>neither</strong> и{" "}
            <strong>nor</strong> инверсия обязательна. Не забывайте также о том, что в конструкциях
            такого типа мы можем использовать как слово <strong>neither</strong>, так и{" "}
            <strong>nor</strong>, причем в современном английском <strong>neither</strong>{" "}
            используется чаще.
          </em>
        </p>
      </Group>
      <Group>
        <p>
          <em>
            4. После наречных выражений, стоящих в начале предложения, после которых следуют
            непереходные глаголы (например: <strong>to come, to lie, to stand, to walk</strong>).
            Обратите внимание, что при этом не используются вспомогательные глаголы (
            <strong>do/does/did</strong>). Это тоже оборот литературной речи:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "__Under the table__ **laid a big cat**.",
              ru: "*Под столом* лежал большой кот.",
            },
            {
              en: "__Round the corner__ **stood our teacher**.",
              ru: "*За углом* стоял наш учитель.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            5. В предложениях-восклицаниях (<strong>do/does/did</strong> не употребляются):
          </em>
        </p>
        <p>
          <em>
            а. После слов <strong>here</strong> и <strong>there</strong>, если подлежащим в
            предложении является существительное:
          </em>
        </p>
        <p>
          <strong>Инверсия</strong>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Here** comes __John__!",
              ru: "Вот идет Джон!",
            },
            {
              en: "**Here's** your __passport__!",
              ru: "Вот твой паспорт!",
            },
          ]}
        />
        <p>
          <strong>Отсутствие инверсии</strong>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Here** __he__ comes!",
              ru: "Вот он подходит!",
            },
            {
              en: "**Here** __it__ is!",
              ru: "Вот! (подлежащее-местоимение)",
            },
          ]}
        />
        <p>
          <em>б. В остальных случаях:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "**Off** you go!", ru: "Ну, начинайте!" },
            { en: "**In** you get!", ru: "Ну, садись!" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            6. Инверсия (без <strong>do/does/did</strong>) может также использоваться после прямой
            речи, в словах автора, если в них нет косвенного дополнения, наречия или местоимения.
          </em>
        </p>
        <p>
          <em>Проанализируем несколько примеров:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "“Do you want more?” **said the boy**.",
              ru: '"Хочешь ли ты еще?" - *сказал мальчик*.',
            },
          ]}
        />
        <p>
          <em>
            Как видите, в словах автора нет косвенного дополнения, наречия и местоимения, поэтому
            употребляется инверсия.
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "“Do you want more?” the boy said **to me**.",
              ru: '"Хочешь ли ты еще?" - сказал *мне* мальчик.',
            },
          ]}
        />
        <p>
          <em>В словах автора есть косвенное дополнение, поэтому инверсия не употребляется.</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "“Do you want more?” the boy said **loudly**.",
              ru: '"Ты хочешь еще?" - *громко* сказал мальчик.',
            },
          ]}
        />
        <p>
          <em>Инверсия не употребляется, так как в словах автора есть наречие.</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "“Do you want more?” **he** said.",
              ru: '"Хочешь ли ты еще?" - *он* сказал.',
            },
          ]}
        />
        <p>
          <em>Инверсия не употребляется, так как в словах автора есть местоимение.</em>
        </p>
      </Group>
      <Group>
        <p>Теперь самостоятельно переведите предложения на английский язык, используя инверсию:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Нечасто встретишь таких людей в нашей стране.",
              en: "{{Not often do you meet such people in our country.}}",
            },
            {
              ru: "Никоим образом Вы не ответственны за аварию.",
              en: "{{In no way are you responsible for the catastrophe.}}",
            },
            {
              ru: "Нам нельзя туда входить. Им тоже.",
              en: "{{We aren't allowed to enter there. Neither are they.}}",
            },
            {
              ru: "Он много работал, так же, как и его отец.",
              en: "{{He worked a lot, as did his father.}}",
            },
            { ru: "Вот идет Папа!", en: "{{There goes the Pope!}}" },
            {
              ru: "Я никогда не чувствовал себя так хорошо.",
              en: "{{Never have I felt so well.}}",
            },
            {
              ru: "Только через год мы начали с ними разговаривать.",
              en: "{{Only after a year did we start to talk to them.}}",
            },
            {
              ru: "У нас не только была автоавария, но нас также оштрафовали за неосторожную езду.",
              en: "{{Not only did we have an accident, but we were also fined for reckless driving.}}",
            },
            {
              ru: "Едва мы приехали в Лондон, весь наш багаж был украден.",
              en: "{{Hardly had we arrived in London when all our luggage was stolen.}}",
            },
            {
              ru: "Только потом я понял, что он хотел сказать.",
              en: "{{Only then did I understand what he wanted to say.}}",
            },
            {
              ru: "Если бы я знал, что ты придешь раньше, я бы ему не звонил.",
              en: "{{Had I known you would come earlier I wouldn't have phoned him.}}",
            },
            {
              ru: "Если он случайно позвонит, скажи ему, что я вернусь в офис в двенадцать часов.",
              en: "{{Should he call, tell him I'll be back in the office at twelve.}}",
            },
            {
              ru: "Никогда в жизни я не видел ничего такого.",
              en: "{{Never in my life have I seen such a thing.}}",
            },
            {
              ru: "Мы не соглашаемся на его предложение. Они тоже.",
              en: "{{We don't agree to his proposal. Neither do they.}}",
            },
            {
              ru: '"Придешь?" - спросила ее мама.',
              en: '{{"Will you come?" asked her mother.}}',
            },
          ]}
        />
      </Group>
    </>
  );
}
