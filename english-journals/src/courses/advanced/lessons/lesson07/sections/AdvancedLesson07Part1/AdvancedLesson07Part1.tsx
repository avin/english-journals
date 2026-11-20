import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function AdvancedLesson07Part1() {
  return (
    <>
      <p>Сначала повторим уже знакомые Вам слова и грамматические правила.</p>
      <Group>
        <p>
          <strong>A.</strong> В первом упражнении дополните английские предложения недостающими
          словами:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Какие прекрасные бивни у этого слона!",
              en: "What nice {{tusks}} this elephant has got!",
            },
            {
              ru: "Я никогда не видел столько жуков одновременно.",
              en: "I've never seen so many {{beetles}} at a time.",
            },
            { ru: "Каких рептилий ты знаешь?", en: "What {{reptiles}} do you know?" },
            {
              ru: "Я думаю, что негуманно держать животных в клетках.",
              en: "I think it is inhuman to keep animals in {{cages}}.",
            },
            {
              ru: "Есть ли в этом зоопарке белые медведи?",
              en: "Are there any {{polar bears}} in this zoo?",
            },
            {
              ru: "Моя жена боится насекомых.",
              en: "My wife is afraid of {{insects}}.",
            },
            {
              ru: "Не приближайся к этому гепарду!",
              en: "Don't approach this {{cheetah}}!",
            },
            {
              ru: "Когда я был в твоем возрасте, я охотился на крокодилов.",
              en: "When I was your age I used to hunt for {{crocodiles}}.",
            },
            {
              ru: "Эти акулы особенно опасны.",
              en: "These {{sharks}} are particularly dangerous.",
            },
            {
              ru: "Стервятник - одно из самых отталкивающих животных.",
              en: "The {{vulture}} is one of the most repellent animals.",
            },
            {
              ru: "Это дикие животные. Не зли их, иначе они нападут на тебя.",
              en: "These are {{savage}} animals. Don't make them angry or else they'll attack you.",
            },
            {
              ru: "Когда тебя ужалила эта оса?",
              en: "When did that {{wasp}} sting you?",
            },
            {
              ru: "Тебе никогда не удастся нас обогнать.",
              en: "You'll never manage to {{outrun}} us.",
            },
            { ru: "Какое животное полосатое?", en: "Which animal is {{striped}}?" },
            { ru: "Эта бумага легко рвется.", en: "This paper {{tears}} easily." },
            {
              ru: "Этого слова нет в английском языке.",
              en: "That word doesn't {{exist}} in English.",
            },
            {
              ru: "Чем питаются эти животные?",
              en: "What do these animals {{feed on}}?",
            },
            {
              ru: "Эти животные обычно подкрадываются к своей добыче на рассвете.",
              en: "These animals usually {{stalk their prey}} at dawn.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          <strong>B.</strong> Повторим использование родительного падежа и некоторые выражения, в
          которых он применяется. Дополните английские предложения:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мой автомобиль дороже автомобиля моих родителей.",
              en: "My car is more expensive than my {{parents'}}.",
            },
            { ru: "Он при смерти.", en: "He's {{at death's door}}." },
            {
              ru: "Я сделаю это ради моих родителей.",
              en: "I'll do it for {{my parents' sake}}.",
            },
            {
              ru: "Это карандаши моего отца.",
              en: "These pencils are my {{father's}}.",
            },
            {
              ru: "Тот грузовик перед магазином принадлежит моему младшему брату.",
              en: "That lorry in front of the shop is my younger {{brother's}}.",
            },
            {
              ru: "Ради бога, ты мог бы быть более терпеливым!",
              en: "{{For goodness' sake}}, you could be a little bit more patient!",
            },
            {
              ru: "Я надеюсь, что они будут держаться от греха подальше.",
              en: "I hope they will {{keep out of harm's way}}.",
            },
            {
              ru: "Они живут недалеко от школы.",
              en: "They live within {{a stone's throw}} of the school.",
            },
            {
              ru: "Ты должен держать его на расстоянии.",
              en: "You should {{keep him at arm's length}}.",
            },
            {
              ru: "Я просто не знаю, что делать с моим сыном.",
              en: "I'm {{at my wits' end}} what to do with my son.",
            },
            {
              ru: "Видишь ли ты зубы той собаки?",
              en: "Can you see {{that dog's teeth}}?",
            },
            {
              ru: "Хвост у той собаки полосатый.",
              en: "{{That dog's tail}} is striped.",
            },
            {
              ru: "Знаешь ли ты мужа моей самой старшей кузины?",
              en: "Do you know my eldest {{cousin's husband}}?",
            },
            {
              ru: "Дом Джона будет вскоре продан с аукциона.",
              en: "{{John's house}} will soon be sold by auction.",
            },
            {
              ru: "Сегодня утром я был в продовольственном магазине.",
              en: "This morning I was {{at the grocer's}}.",
            },
            {
              ru: "Сегодняшние газеты уже проданы.",
              en: "{{Today's papers}} have been already sold.",
            },
            {
              ru: "Мы не продаем детскую одежду.",
              en: "We don't sell {{children's clothes}}.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          Познакомьтесь с новыми словами и выражениями, которые используются в первом диалоге этого
          урока:
        </p>
        <VocabList
          items={[
            { en: "adventure", ru: "приключение" },
            { en: "to go ahead", ru: "начинаться, продолжать" },
            { en: "to be all ears", ru: "внимательно слушать, превратиться в слух" },
            { en: "to oversleep", ru: "проспать, заспаться" },
            { en: "to make things worse", ru: "ко всем бедам" },
            { en: "to get a car started", ru: "завести автомобиль" },
            { en: "driveway", ru: "подъездная дорога" },
            { en: "not to have the slightest idea", ru: "не иметь ни малейшего понятия" },
            { en: "to pick up", ru: "здесь: поднять" },
            { en: "to feel sorry for", ru: "сочувствовать (кому-то), жалеть" },
            { en: "to hold on", ru: "здесь: подождать" },
            { en: "to spot", ru: "заметить, увидеть" },
            { en: "to take a peek", ru: "взглянуть, бросить взгляд" },
            { en: "to kid", ru: "здесь: шутить" },
            { en: "cross my heart", ru: "слово чести" },
            { en: "(to) search", ru: "поиски, искать" },
            { en: "futile", ru: "безрезультатный, бессмысленный, напрасный" },
            { en: "pangs of conscience", ru: "угрызения совести" },
            { en: "to rush", ru: "спешить, мчаться, нестись" },
            {
              en: "to be overcome with",
              ru: "иметь ощущение чего-то, быть переполненным (напр.: радостью)",
            },
            { en: "a sense of guilt", ru: "чувство вины" },
            { en: "threshold", ru: "порог" },
            { en: "faint", ru: "здесь: слабый (напр.: звук)" },
            { en: "tiny", ru: "маленький, крошечный" },
            { en: "presumably", ru: "вероятно, предположительно" },
          ]}
        />
      </Group>

      <Group>
        <p>Познакомьтесь с использованием новых слов в предложениях. Читайте их внимательно:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We are bored and looking for **adventure**.",
              ru: "Мы скучаем и ищем *приключений*.",
            },
            {
              en: "The discussion **went ahead** immediately.",
              ru: "Дискуссия была немедленно *продолжена*.",
            },
            {
              en: "Tell me about the party. I'm **all ears**.",
              ru: "Расскажи мне о вечеринке. Я *весь внимание*.",
            },
            {
              en: "This morning I **overslept** again.",
              ru: "Сегодня утром я снова *проспал*.",
            },
            {
              en: "**To make things worse**, I was short of money.",
              ru: "*Ко всем бедам*, мне не хватало денег.",
            },
            {
              en: "Every morning I have trouble **getting my car started**.",
              ru: "Каждое утро у меня проблемы с тем, чтобы *завести автомобиль*.",
            },
            {
              en: "The car turned into a dark **driveway**.",
              ru: "Автомобиль повернул на темную *подъездную дорогу*.",
            },
            {
              en: "My wallet is gone. Do you know where it is? - I **haven't got the slightest idea**.",
              ru: "Мой кошелек исчез. Ты не знаешь, где он? - *Не имею ни малейшего понятия*.",
            },
            {
              en: "He stopped **to pick up** two shells.",
              ru: "Он остановился, чтобы *поднять* две ракушки.",
            },
            {
              en: "**Hold on** a little bit.",
              ru: "*Подожди* немножко.",
            },
            {
              en: "When did you **spot** the car in the driveway?",
              ru: "Когда ты *заметил* машину на подъездной дороге?",
            },
            {
              en: "Let me **take a peek** at the menu.",
              ru: "Дайте мне *взглянуть* на меню.",
            },
            {
              en: "You must be **kidding**!",
              ru: "Ты, должно быть, *шутишь*!",
            },
            {
              en: "It's all true. **Cross my heart**!",
              ru: "Это все правда. *Слово чести*!",
            },
            {
              en: "I **feel sorry** for him.",
              ru: "Мне *жаль* его.",
            },
            {
              en: "We **searched** him, but we found nothing.",
              ru: "Мы *обыскали* его, но ничего не нашли.",
            },
            {
              en: "The **search** will soon end.",
              ru: "*Поиски* вскоре закончатся.",
            },
            {
              en: "It is **futile** to argue with him.",
              ru: "*Нет смысла* спорить с ним.",
            },
            {
              en: "You shouldn't feel any **pangs of conscience**. It's not your fault.",
              ru: "Ты не должен чувствовать *угрызений совести*. Это не твоя вина.",
            },
            {
              en: "There is plenty of time. We needn't **rush**.",
              ru: "(Еще) есть много времени. Нет нужды *торопиться*.",
            },
            {
              en: "I **was overcome with** surprise.",
              ru: "Я *был весьма удивлен* (досл.: переполнен удивлением).",
            },
            {
              en: "Why do you still feel **a sense of guilt**?",
              ru: "Почему ты до сих пор чувствуешь себя *виноватым*?",
            },
            {
              en: "She opened the door and stood on the **threshold**.",
              ru: "Она открыла дверь и стояла на *пороге*.",
            },
            {
              en: "I can hear even the **faintest** sound.",
              ru: "Я могу услышать даже *самый слабый* звук.",
            },
            {
              en: "Look at that kitten! It's so **tiny**.",
              ru: "Посмотри на этого котенка. Он такой *крошечный*.",
            },
            {
              en: "He will **presumably** leave for England tomorrow.",
              ru: "*Вероятно*, завтра он поедет в Англию.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          Познакомьтесь с диалогом. Мэри встречается с Джоном и рассказывает ему об удивительном
          приключении:
        </p>
        <div>
          <p>
            <strong>Mary is telling John about a strange adventure.</strong>
          </p>
          <p>
            <strong>M:</strong> I haven&apos;t told you yet what happened to me last Saturday.
          </p>
          <p>
            <strong>J:</strong> Go ahead. I love listening to your incredible stories. I&apos;m all
            ears.
          </p>
          <p>
            <strong>M:</strong> As you know last Saturday I was on my way to see my uncle George. I
            was in a bit of a hurry because I had overslept. To make things worse, I couldn&apos;t
            get my car started. Suddenly, I saw a little creature asleep in the driveway. Do you
            know what it was?
          </p>
          <p>
            <strong>J:</strong> I haven&apos;t got the slightest idea.
          </p>
          <p>
            <strong>M:</strong> It was a puppy. It was lying asleep. I got out of the car and picked
            it up. When I touched it, I felt it shivering with cold. I felt sorry for it, but I was
            already late and couldn&apos;t take it home, so I put it in my shopping bag.
          </p>
          <p>
            <strong>J:</strong> What happened next?
          </p>
          <p>
            <strong>M:</strong> I put the puppy in my bag and drove off to see uncle George.
          </p>
          <p>
            <strong>J:</strong> There&apos;s nothing exciting about that.
          </p>
          <p>
            <strong>M:</strong> Hold on a minute. On my way to my uncle&apos;s place I stopped at a
            petrol station to buy some petrol. I went to pay for the petrol, leaving the puppy in
            the car. In the meantime I spotted a nice photo album and decided to take a peek at it.
            When I got back, my bag and the puppy were gone.
          </p>
          <p>
            <strong>J:</strong> You must be kidding!
          </p>
          <p>
            <strong>M:</strong> No, it&apos;s all true. Cross my heart! I looked around, but I
            couldn&apos;t find it anywhere. I searched my car and the petrol station, but my search
            was futile. You can imagine how I was feeling at that moment.
          </p>
          <p>
            <strong>J:</strong> You must have felt pangs of conscience.
          </p>
          <p>
            <strong>M:</strong> Exactly so. Anyway, I rushed to my uncle to tell him about it. When
            I was driving back home, I couldn&apos;t help thinking about that poor little creature.
            I was overcome with a sense of guilt.
          </p>
          <p>
            <strong>J:</strong> I&apos;d have felt the same.
          </p>
          <p>
            <strong>M:</strong> When I got back it was dark and foggy. I stopped the car and got
            out. It was so dark that when I came near the street door I could hardly find the
            keyhole. Finally, I opened the door. When I was crossing the threshold, I heard a faint
            sound. I got back to my car and saw my puppy wagging its tiny tail. I was overcome with
            joy.
          </p>
          <p>
            <strong>J:</strong> Do you know how it got there?
          </p>
          <p>
            <strong>M:</strong> I think this will presumably remain an unsolved mystery.
          </p>
          <p>
            <strong>J:</strong> Incredible. Still, it makes a good story.
          </p>
        </div>
        <p>
          Этот диалог был не слишком сложным. Переведите некоторые его предложения на русский язык:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Go ahead. I love listening to your incredible stories. I'm all ears.",
              ru: "Начинай. Мне нравится слушать твои невероятные истории. Я весь внимание.",
            },
            {
              en: "I was in a bit of a hurry because I had overslept.",
              ru: "Я немного спешила, так как проспала.",
            },
            {
              en: "To make things worse, I couldn't get my car started.",
              ru: "Ко всем бедам, я еще не могла завести автомобиль.",
            },
            {
              en: "Suddenly, I saw a little creature asleep in the driveway.",
              ru: "И вдруг я увидела крошечное существо, спящее на подъездной дороге.",
            },
            {
              en: "I haven't got the slightest idea.",
              ru: "Не имею ни малейшего понятия.",
            },
            {
              en: "I got out of the car and picked it up.",
              ru: "Я вышла из автомобиля и подняла его.",
            },
            {
              en: "When I touched it, I felt it shivering with cold.",
              ru: "Когда я к нему притронулась, я почувствовала, что он дрожит от холода.",
            },
            {
              en: "I felt sorry for it, but I was already late and couldn't take it home, so I put it in my shopping bag.",
              ru: "Мне стало его жаль, но я уже опаздывала и не могла взять его домой, поэтому я положила его в сумку для покупок.",
            },
            { en: "Hold on a minute.", ru: "Подожди минутку." },
            {
              en: "On my way to my uncle's place I stopped at a petrol station to buy some petrol.",
              ru: "По дороге к дяде я остановилась на автозаправочной станции, чтобы купить немного бензина.",
            },
            {
              en: "In the meantime I spotted a nice photo album and decided to take a peek at it.",
              ru: "Тем временем я увидела красивый фотоальбом и решила на него взглянуть.",
            },
            {
              en: "When I got back, my bag and the puppy were gone.",
              ru: "Когда я вернулась, мои сумка и щенок пропали.",
            },
            { en: "You must be kidding!", ru: "Ты, должно быть, шутишь!" },
            {
              en: "No, it's all true. Cross my heart!",
              ru: "Нет, это все правда. Слово чести!",
            },
            {
              en: "I searched my car and the petrol station, but my search was futile.",
              ru: "Я обыскала свой автомобиль и автозаправочную станцию, но все напрасно.",
            },
            {
              en: "You must have felt pangs of conscience.",
              ru: "Ты, должно быть, чувствовала угрызения совести.",
            },
            {
              en: "I rushed to my uncle to tell him about it.",
              ru: "Я поспешила к дяде, чтобы рассказать ему об этом.",
            },
            {
              en: "I was overcome with a sense of guilt.",
              ru: "Меня переполняло чувство вины.",
            },
            { en: "I'd have felt the same.", ru: "Я чувствовал бы то же самое." },
            {
              en: "When I was crossing the threshold, I heard a faint sound.",
              ru: "Переступая порог, я услышала слабый звук.",
            },
            {
              en: "I got back to my car and saw my puppy wagging its tiny tail.",
              ru: "Я вернулась к автомобилю и увидела моего щенка, виляющего своим крошечным хвостиком.",
            },
            { en: "I was overcome with joy.", ru: "Меня охватила радость." },
            {
              en: "I think this will presumably remain an unsolved mystery.",
              ru: "Я думаю, что это, вероятно, так и останется загадкой.",
            },
            {
              en: "Incredible. Still, it makes a good story.",
              ru: "Невероятно. Но, несмотря ни на что, это интересная история.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Ответьте на несколько вопросов, которые помогут Вам оценить свое понимание диалога:</p>
        <TransExercise
          direction="en-en2"
          items={[
            {
              en: "Who did Mary visit last Saturday?",
              en2: "{{Mary visited her uncle George last Saturday.}}",
            },
            {
              en: "Why was Mary in a hurry?",
              en2: "{{She was in a hurry because she had overslept.}}",
            },
            {
              en: "Where did she put the puppy?",
              en2: "{{She put it in her shopping bag.}}",
            },
            {
              en: "Where did she stop on her way to her uncle's place?",
              en2: "{{She stopped at a petrol station.}}",
            },
            {
              en: "Was the puppy gone when Mary got back to the car?",
              en2: "{{Yes, it was.}}",
            },
            {
              en: "Did Mary find the puppy at the petrol station?",
              en2: "{{No, she didn't.}}",
            },
            { en: "Did she eventually find the puppy?", en2: "{{Yes, she did.}}" },
            { en: "Where was the puppy?", en2: "{{It was in the car.}}" },
            { en: "How did Mary feel?", en2: "{{She was overcome with joy.}}" },
          ]}
        />
      </Group>

      <Group>
        <p>
          Запомнили ли Вы уже все новые слова? Проверим это в следующих двух упражнениях. Сначала
          дополните английские предложения недостающими словами:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Начинай.", en: "{{Go ahead.}}" },
            { ru: "Я весь внимание.", en: "{{I'm all ears.}}" },
            {
              ru: "Я немного спешила, так как проспала.",
              en: "{{I was in a bit of a hurry because I had overslept.}}",
            },
            {
              ru: "Ко всем бедам, я не могла завести мой автомобиль.",
              en: "{{To make things worse I couldn't get my car started.}}",
            },
            {
              ru: "Внезапно я увидела крошечное существо, спящее на подъездной дороге.",
              en: "{{Suddenly, I saw a little creature asleep in the driveway.}}",
            },
            {
              ru: "Я не имею ни малейшего понятия.",
              en: "{{I haven't got the slightest idea.}}",
            },
            {
              ru: "Я вышла из автомобиля и подняла его.",
              en: "{{I got out of the car and picked it up.}}",
            },
            { ru: "Подожди минутку.", en: "{{Hold on a minute.}}" },
            {
              ru: "Я увидела красивый фотоальбом.",
              en: "{{I spotted a nice photo album.}}",
            },
            {
              ru: "Я решила на него взглянуть.",
              en: "{{I decided to take a peek at it.}}",
            },
            { ru: "Ты, должно быть, шутишь!", en: "{{You must be kidding!}}" },
            {
              ru: "Я обыскала автозаправочную станцию.",
              en: "{{I searched the petrol station.}}",
            },
            { ru: "Мои поиски были безуспешны.", en: "{{My search was futile.}}" },
            {
              ru: "Ты, должно быть, чувствовала угрызения совести.",
              en: "{{You must have felt pangs of conscience.}}",
            },
            {
              ru: "Я поспешила к своему дяде, чтобы рассказать ему об этом.",
              en: "{{I rushed to my uncle to tell him about it.}}",
            },
            {
              ru: "Меня переполняло чувство вины.",
              en: "{{I was overcome with a sense of guilt.}}",
            },
            {
              ru: "Когда я пересекала порог, то услышала слабый звук.",
              en: "{{When I was crossing the threshold, I heard a faint sound.}}",
            },
            {
              ru: "Я увидела моего щенка, виляющего своим крошечным хвостиком.",
              en: "{{I saw my puppy wagging its tiny tail.}}",
            },
            {
              ru: "Вероятно, это так и останется загадкой.",
              en: "{{This will presumably remain an unsolved mystery.}}",
            },
          ]}
        />
        <p>Переведите на английский язык некоторые выражения из диалога:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "ко всем бедам", en: "{{to make things worse}}" },
            { ru: "дрожать от холода", en: "{{to shiver with cold}}" },
            { ru: "слово чести", en: "{{cross my heart}}" },
            { ru: "искать что-то", en: "{{to search for something}}" },
            {
              ru: "чувствовать угрызения совести",
              en: "{{to feel pangs of conscience}}",
            },
            {
              ru: "быть переполненным чувством вины",
              en: "{{to be overcome with a sense of guilt}}",
            },
            { ru: "переступить порог", en: "{{to cross the threshold}}" },
            { ru: "вилять хвостом", en: "{{to wag one's tail}}" },
            { ru: "сочувствовать (кому-то)", en: "{{to feel sorry for}}" },
            { ru: "автозаправочная станция", en: "{{petrol station}}" },
            { ru: "безуспешные поиски", en: "{{futile search}}" },
            { ru: "невероятная история", en: "{{an incredible story}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Уделим немного внимания грамматике. Займемся так называемыми модальными глаголами (
          <strong>modal verbs</strong>) в контексте прошедших событий.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "You **are** to phone me tomorrow.",
              ru: "Ты должен завтра мне позвонить.",
            },
            {
              en: "He **can** do it.",
              ru: "Он может это сделать.",
            },
            {
              en: "He **could** swim if he wanted to.",
              ru: "Он мог бы плавать, если бы захотел.",
            },
            {
              en: "He **may** be late.",
              ru: "Он может опоздать.",
            },
            {
              en: "He **might** stop here.",
              ru: "Быть может, он здесь задержится.",
            },
            {
              en: "We **must** work hard.",
              ru: "Мы должны усердно работать.",
            },
            {
              en: "I **need** to stay here.",
              ru: "Мне нужно здесь остаться.",
            },
            {
              en: "You **should (ought to)** work harder.",
              ru: "Тебе следует работать усерднее.",
            },
            {
              en: "I **would** talk to him.",
              ru: "Я поговорил бы с ним.",
            },
          ]}
        />
        <p>
          <em>
            Модальные глаголы (выделенные жирным) описывают действие в настоящем или будущем. Если
            необходимо обратиться к прошлому времени, к модальному глаголу добавляется{" "}
            <strong>глагол have + причастие прошедшего времени</strong>
          </em>
        </p>
        <p>
          <em>
            Она используется для описания того, что могло или должно было случиться, но не
            произошло, или для выражения предположения о том, что данное действие имело место.
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "1. You were to have phoned me.",
              ru: "Ты должен был мне позвонить. (но не сделал этого — событие не произошло)",
            },
            {
              en: "2. You could have worked harder.",
              ru: "Ты мог бы работать усерднее. (но не работал)",
            },
            {
              en: "3. He may have missed the train.",
              ru: "Он мог опоздать на поезд. (предположение)",
            },
          ]}
        />
        <p>
          <em>
            <strong>might have</strong> выражает возможность в прошлом. Иногда выражение{" "}
            <strong>might have</strong> можно заменить выражением{" "}
            <strong>it is possible that</strong>, например: It is possible that he missed the train.
          </em>
        </p>
        <p>
          <em>
            Иногда <strong>might have</strong> используется для выражения упрёка, например: You{" "}
            <strong>might have</strong> asked for permission.
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "4. He's late. He must have stayed in his office.",
              ru: "Он опаздывает. Он, должно быть, остался в своем офисе. (предположение)",
            },
          ]}
        />
        <p>
          Напомним: He <strong>had to</strong> stay in his office. (обязанность)
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "5. I needn't have worked so hard.",
              ru: "Мне не стоило работать так много. (но работал)",
            },
            {
              en: "I didn't need to work so hard.",
              ru: "Мне не нужно было так много работать. (из этой фразы неясно, работал ли я)",
            },
            {
              en: "6. I should (ought to) have opened the window.",
              ru: "Я должен был бы открыть окно. (но не открыл)",
            },
            {
              en: "7. She would have done that.",
              ru: "Она сделала бы это. (но этого не случилось)",
            },
          ]}
        />
        <p>
          В этом случае мы не можем заменить конструкцию <strong>could have</strong> конструкцией{" "}
          <strong>can have</strong>, так как вторая используется только в <em>отрицательных</em> и{" "}
          <em>вопросительных</em> предложениях:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "a) He can't have done it.", ru: "Наверняка он этого не делал." },
            {
              en: "b) She's three hours late. What can have happened?",
              ru: "Она опаздывает на три часа. Что же могло случиться? (предположение)",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Переведите предложения на английский язык, используя знакомые Вам грамматические
          конструкции:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Она должна была петь в Ковент Гардэн. (но не пела)",
              en: "{{She was to have sung at Covent Garden.}}",
            },
            {
              ru: "Должно быть, это был его первый визит в США.",
              en: "{{It must have been his first visit to the USA.}}",
            },
            {
              ru: "Мне не стоило так беспокоиться об экзамене. Я сдал его легко.",
              en: "{{I needn't have worried about the exam. I passed it easily.}}",
            },
            { ru: "Он, должно быть, проспал.", en: "{{He must have overslept.}}" },
            {
              ru: "Я не делал бы этого на твоем месте.",
              en: "{{I wouldn't have done it if I were you.}}",
            },
            {
              ru: "Прекрасный день. Они могли бы пойти на прогулку. (но не пошли)",
              en: "{{It's a nice day. They could have gone for a walk.}}",
            },
            {
              ru: "Это не могла быть его сестра.",
              en: "{{It can't have been his sister.}}",
            },
            {
              ru: "Мне интересно, как начался пожар. Кто-то, должно быть, уронил зажженную сигарету.",
              en: "{{I wonder how the fire started. Someone must have dropped a lighted cigarette.}}",
            },
            {
              ru: "Вам не следовало переводить для него. Он знает английский очень хорошо.",
              en: "{{You needn't have translated for him. He knows English very well.}}",
            },
            {
              ru: "Я должен был встретиться с ним по дороге домой, но встреча не состоялась.",
              en: "{{I was to have seen him on my way home.}}",
            },
            {
              ru: "Возможно, ты потерял бумажник по дороге на работу.",
              en: "{{You may/might have lost your wallet on your way to work.}}",
            },
            {
              ru: "Ты должен был бы мне сказать. Я не потерял бы так много времени.",
              en: "{{You should have told me. I wouldn't have wasted so much time.}}",
            },
            {
              ru: "Он мог написать это письмо.",
              en: "{{He may/might have written this letter.}}",
            },
            {
              ru: "Ты должен был меня предупредить, что это опасно.",
              en: "{{You should have warned me that it was dangerous.}}",
            },
            {
              ru: "Вам следовало их поблагодарить.",
              en: "{{You should have thanked them.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Повторите еще раз слова, с которыми Вы познакомились в этом уроке. Переведите на
          английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я собираюсь описать свои африканские приключения в своей новой книге.",
              en: "{{I'm going to describe my African adventures in my new book.}}",
            },
            {
              ru: "Мы не ждали его решения и продолжали работать по плану.",
              en: "{{We didn't wait for his decision and went ahead with the plan.}}",
            },
            {
              ru: "Расскажи мне эту историю. Я весь внимание.",
              en: "{{Tell me the story. I'm all ears.}}",
            },
            {
              ru: "На этой неделе я проспал два раза.",
              en: "{{This week I have overslept twice.}}",
            },
            {
              ru: "Ко всем бедам, я заблудился.",
              en: "{{To make things worse, I lost my way.}}",
            },
            {
              ru: "Я не имею ни малейшего понятия, когда следует подать заявление.",
              en: "{{I haven't got the slightest idea when the application should be submitted.}}",
            },
            {
              ru: "Ты не должен был их поднимать.",
              en: "{{You shouldn't have picked them up.}}",
            },
            {
              ru: "Мы просим Вас всего лишь подождать еще немножко.",
              en: "{{We are only asking you to hold on a bit longer.}}",
            },
            {
              ru: "Видите ли Вы разницу между этими двумя картинами?",
              en: "{{Can you spot any difference between the two pictures?}}",
            },
            {
              ru: "Весь его багаж был обыскан.",
              en: "{{All his luggage was searched.}}",
            },
            {
              ru: "Позволь мне взглянуть на это снова.",
              en: "{{Let me take a peek at it again.}}",
            },
            {
              ru: "Меня так сильно мучила совесть, что я извинился перед ним.",
              en: "{{I felt such strong pangs of conscience that I apologized to him.}}",
            },
            {
              ru: "Я никогда не переступлю порог ее дома.",
              en: "{{I'll never cross the threshold of her house.}}",
            },
          ]}
        />
      </Group>
    </>
  );
}
