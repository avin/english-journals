import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function AdvancedLesson03Part2() {
  return (
    <>
      <Group>
        <p>
          <strong>A.</strong> Дополните английские предложения недостающими словами и выражениями:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Сколько мест багажа на полке (в поезде)?",
              en: "How many pieces of luggage are there {{on the rack}}?",
            },
            {
              ru: "Отсюда открывается прекрасный вид на море.",
              en: "There's a superb {{view}} of the sea from here.",
            },
            {
              ru: "Самолет только что совершил аварийную посадку.",
              en: "The plane has just made an {{emergency landing}}.",
            },
            {
              ru: "Та комната - в конце коридора.",
              en: "That room is at the end of the {{corridor}}.",
            },
            {
              ru: "В поезде нет спальных вагонов.",
              en: "The train has no {{sleeping-cars}}.",
            },
            {
              ru: "Извините, где находится вагон-ресторан?",
              en: "Excuse me, where is the {{dining-car}}?",
            },
            {
              ru: "Нам лучше встать в очередь.",
              en: "We'd better join the {{queue}}.",
            },
            {
              ru: "Ты простудишься, если будешь сидеть на сквозняке.",
              en: "You'll catch a cold if you sit in a {{draught}}.",
            },
            {
              ru: "Я не могу найти аварийный выход.",
              en: "I can't find the {{emergency exit}}.",
            },
            {
              ru: "Все его ответы неправильные.",
              en: "All his answers are {{incorrect}}.",
            },
            {
              ru: "Я хотел бы забронировать билет до Франции.",
              en: "I'd like to {{book a ticket to}} France.",
            },
            {
              ru: "Какой же она робкий ребенок!",
              en: "What a {{timid}} child she is!",
            },
            {
              ru: "Ему удалось провезти контрабандой большое количество наручных часов.",
              en: "He managed to {{smuggle}} a large number of watches.",
            },
            {
              ru: "Правительство должно действовать быстро, чтобы решить эту проблему.",
              en: "The government must {{act}} quickly to solve this problem.",
            },
            {
              ru: "Я очень хочу познакомиться с твоей семьей.",
              en: "I'm {{anxious}} to meet your family.",
            },
            {
              ru: "Есть ли выдры в этой реке?",
              en: "Are there any {{otters}} in this river?",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          <strong>B.</strong> В очередном упражнении продолжим повторение личных местоимений.
          Дополните английские предложения недостающими словами:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Где Мэри? - Она пошла в театр.",
              en: "Where's Mary? {{She's gone to the theatre.}}",
            },
            {
              ru: "Знаешь ли ты мою сестру? - Я никогда ее не видел.",
              en: "Do you know my sister? I've never seen {{her}}.",
            },
            {
              ru: "Кто эта женщина? - Это моя кузина.",
              en: "Who is that woman? {{It is my cousin.}}",
            },
            {
              ru: "Кто те люди? - Они фабричные рабочие.",
              en: "Who are those people? {{They are factory-workers.}}",
            },
            {
              ru: "Разговаривала ли ты с ним вчера?",
              en: "Did you talk to {{him}} yesterday?",
            },
            {
              ru: "Ты знаешь этих мужчин? Да, это господин Браун и его братья.",
              en: "Do you know these men? Yes, {{it's}} Mr. Brown and his brothers.",
            },
            {
              ru: "Вот идет госпожа Смит. Она мой секретарь.",
              en: "There goes Mrs. Smith. {{She is my secretary.}}",
            },
            {
              ru: "Посмотри на льва. Он выглядит по-настоящему опасным.",
              en: "Look at the lion. {{He looks really dangerous.}}",
            },
            {
              ru: "Наша кошка и ее котята в саду.",
              en: "Our cat and {{her}} kittens are in the garden.",
            },
            {
              ru: "Джон говорит, что он купил новую машину и очень гордится ею.",
              en: "John says he has bought a new car and is very proud of {{it}}.",
            },
            {
              ru: "Можете взять эти листовки с собой.",
              en: "You can take the leaflets {{with you}}.",
            },
            {
              ru: "Посмотри на это кольцо. Оно очень красивое.",
              en: "Look at this ring. {{It's very beautiful.}}",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          Познакомьтесь теперь со словами и выражениями, которые используются в диалогах этой части
          урока. Старательно прочтите их вслух:
        </p>
        <VocabList
          items={[
            { en: "suite", ru: "номер-люкс" },
            { en: "air-conditioned", ru: "с кондиционером, кондиционированный" },
            {
              en: "within walking distance",
              ru: "недалеко; на расстоянии, которое можно пройти пешком",
            },
            { en: "marvellous", ru: "изумительный, удивительный" },
            { en: "to go for a stroll", ru: "идти на прогулку" },
            { en: "to sunbathe", ru: "загорать" },
            { en: "tan", ru: "загар" },
            { en: "notice", ru: "информация, вывеска, надпись" },
            { en: "to keep an eye on", ru: "наблюдать, иметь в виду" },
            { en: "watchful", ru: "внимательный, бдительный" },
            { en: "gorgeous", ru: "прекрасный, великолепный, пышный" },
            { en: "to be a trial", ru: "быть проблемой, доставлять беспокойство" },
            { en: "lifeguard", ru: "спасатель" },
            { en: "to drag", ru: "тянуть" },
            { en: "to go sightseeing", ru: "посещать (достопримечательности)" },
          ]}
        />
      </Group>

      <Group>
        <p>Прочтите предложения, в которых употреблены новые слова, обращая внимание на перевод:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Are there any **suites** in the hotel?",
              ru: "Есть ли в этой гостинице *номера-люкс*?",
            },
            {
              en: "My room isn't **air-conditioned**.",
              ru: "Моя комната *без кондиционера*.",
            },
            {
              en: "We don't have to take a bus. The hotel is **within walking distance**.",
              ru: "Нам не нужно ехать на автобусе. До гостиницы можно *дойти пешком*.",
            },
            {
              en: "His ideas are **marvellous**, as usual.",
              ru: "Его идеи, как всегда, *великолепны*.",
            },
            {
              en: "I hate **sunbathing** because my skin gets red.",
              ru: "Я ненавижу *загорать*, потому что моя кожа становится красной.",
            },
            {
              en: "I suggest we **go for a stroll** to watch the sunset.",
              ru: "Я предлагаю *пойти на прогулку*, чтобы посмотреть на заход солнца.",
            },
            {
              en: "I've never seen a nicer **tan**.",
              ru: "Я никогда не видел более красивого *загара*.",
            },
            {
              en: "I prefer **going sightseeing** to lying on the beach.",
              ru: "Я предпочитаю *осматривать достопримечательности*, а не лежать на пляже.",
            },
            {
              en: 'I didn\'t see that **notice**: "Beware of the dog."',
              ru: "Я не видел той надписи *\"Остерегайтесь собаки.\"*",
            },
            {
              en: "How can you **drag** me out to the theatre tonight? You know well I'm tired.",
              ru: "Как ты можешь *тащить* меня в театр сегодня вечером? Ты хорошо знаешь, что я устала.",
            },
            {
              en: "Will you **keep an eye on** my luggage, please?",
              ru: "*Присмотришь* ли ты за моим багажом, пожалуйста?",
            },
            {
              en: "You must always keep a **watchful** eye on that kid or else he'll get hurt.",
              ru: "Ты всегда должен *внимательно* следить за тем ребенком, иначе он пострадает.",
            },
            {
              en: "That cake looks **gorgeous**. I can't help eating it.",
              ru: "Тот торт выглядит *великолепно*. Я не могу удержаться, чтобы не съесть его.",
            },
            {
              en: "That child is a **trial** to his parents.",
              ru: "Этот ребенок *сущее наказание* для его родителей.",
            },
            {
              en: "His son will work as a **lifeguard** during his summer holidays.",
              ru: "Его сын будет работать *спасателем* во время его летнего отпуска.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          Наши герои, Анна и Джон, уже в Ницце. Прочтите внимательно диалоги, из которых мы узнаем,
          как они проводят свой отпуск:
        </p>
        <div>
          <p>
            <strong>Ann and John are in a four-star hotel in Nice.</strong>
          </p>
          <p>
            <strong>A:</strong> Here we are, at last. The suite is really nice. It is
            air-conditioned. We have a TV-set and satellite TV. There&apos;s also a double bed in
            here. The hotel is within walking distance of the beach. Do you mind if we go to the
            beach this afternoon?
          </p>
          <p>
            <strong>J:</strong> That&apos;s a marvellous idea!
          </p>
          <p>
            <strong>A:</strong> After sunbathing and swimming in the sea, we can go for a stroll
            towards the evening.
          </p>
          <p>
            <strong>J:</strong> Are you going to be on the beach all day? That&apos;s boring! We
            must move a little bit from the beach. Why don&apos;t we visit the Old Town or go
            shopping?
          </p>
          <p>
            <strong>A:</strong> Oh, John. Old Towns are the same everywhere. I&apos;m not here to do
            shopping. I do it all the year round. I&apos;ll never get a nice tan in England.
          </p>
          <p>
            <strong>J:</strong> All right, all right.
          </p>
          <p>***</p>
          <p>
            <strong>A:</strong> Oh, John, what a trial you are! You&apos;ve been dragging me along
            the coast, trying to find the best beach. We&apos;ve already wasted a lot of time.
            I&apos;m not going any farther — I&apos;m staying here.
          </p>
          <p>
            <strong>J:</strong> OK. Look at the notice over there. It says: &quot;Guarded
            Beach&quot;. That&apos;s what we need. I must be sure there are lifeguards on the beach
            to keep a watchful eye on us when we&apos;re in the water.
          </p>
          <p>
            <strong>A:</strong> Oh, John. You&apos;re always so careful.
          </p>
          <p>***</p>
          <p>
            <strong>A:</strong> We&apos;ve had a wonderful time here. I&apos;m only sorry we
            can&apos;t stay here any longer.
          </p>
          <p>
            <strong>J:</strong> Yeah, the region is great, local people are so friendly, and you
            look gorgeous with your tan. We can return next year.
          </p>
          <p>
            <strong>A:</strong> That&apos;s great! And next time I promise you we&apos;ll be doing
            more sightseeing.
          </p>
        </div>
      </Group>

      <Group>
        <p>
          Вы, наверное, легко поняли предыдущие диалоги. В следующем упражнении дополните английские
          предложения недостающими словами. Эти предложения уже встречались в диалоге:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Номер-люкс действительно хороший.",
              en: "The {{suite}} is really nice.",
            },
            {
              ru: "Он с кондиционером.",
              en: "It is {{air-conditioned}}.",
            },
            {
              ru: "Гостиница недалеко от пляжа.",
              en: "The hotel is {{within walking distance}} of the beach.",
            },
            { ru: "Это изумительная идея!", en: "That's a {{marvellous}} idea!" },
            {
              ru: "Позагорав и поплавав в море, мы можем пойти на прогулку по пляжу ближе к вечеру.",
              en: "After {{sunbathing}} and swimming in the sea we can {{go for a stroll}} along the beach towards the evening.",
            },
            {
              ru: "Мне никогда не загореть так замечательно в Англии.",
              en: "I'll never get a nice {{tan}} in England.",
            },
            {
              ru: "Ох, Джон, какое же ты наказание!",
              en: "Oh, John, what a {{trial}} you are!",
            },
            {
              ru: "Ты тащил меня вдоль побережья, пытаясь найти самый лучший пляж.",
              en: "You've been {{dragging}} me along the coast, trying to find the best beach.",
            },
            {
              ru: "Посмотри на надпись там.",
              en: "Look at the {{notice}} there.",
            },
            {
              ru: "Я должен быть уверен, что на пляже есть спасатели, которые следят за нами, когда мы в воде.",
              en: "I must be sure there are {{lifeguards}} on the beach to {{keep a watchful eye on us}} when we're in the water.",
            },
            {
              ru: "Любимая, ты прекрасно выглядишь со своим загаром.",
              en: "Darling, you look {{gorgeous}} with your tan.",
            },
            {
              ru: "В следующий раз, обещаю тебе, мы будем больше осматривать достопримечательности.",
              en: "Next time I promise you we'll be {{doing more sightseeing}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Запомните еще два выражения со словом <strong>tan</strong>:
        </p>
        <VocabList
          items={[
            { en: "to get a nice tan", ru: "хорошо загореть" },
            { en: "to have a nice tan", ru: "быть хорошо загоревшим" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь рассмотрим следующие пары слов, заканчивающихся на <strong>-ic</strong> и{" "}
          <strong>-ical</strong>:
        </p>
        <ul>
          <li>
            <strong>classic</strong> — <strong>classical</strong>
          </li>
          <li>
            <strong>economic</strong> — <strong>economical</strong>
          </li>
          <li>
            <strong>historic</strong> — <strong>historical</strong>
          </li>
          <li>
            <strong>logic</strong> — <strong>logical</strong>
          </li>
        </ul>
        <div>
          <p>
            <em>
              Зачастую они переводятся одним словом на русский язык, например: и classic, и
              classical переводятся словом классический. В английском языке их значение зависит от
              контекста.
            </em>
          </p>
        </div>
      </Group>

      <Group>
        <p>Проанализируем значения этих слов и их употребление в речи:</p>
        <p>
          <strong>classic</strong> — классический (типичный)
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Vosne Romanee** is a **classic** French wine.",
              ru: '"Восн Романи" *классическое французское вино*.',
            },
            {
              en: "This is a **classic** example.",
              ru: "Это *классический* пример.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>classical</strong> — классический (относящийся к серьезной музыке или старинной
          культуре)
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I prefer **classical** music to pop music.",
              ru: "Я предпочитаю *классическую музыку* популярной.",
            },
            {
              en: "I like **classical** literature.",
              ru: "Мне нравится *классическая литература*.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>economic</strong> — экономический, хозяйственный.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We must discuss this **economic** problem.",
              ru: "Мы должны обсудить эту *экономическую проблему*.",
            },
            {
              en: "That was a real **economic** miracle.",
              ru: "Это было настоящее *экономическое чудо*.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>economical</strong> — экономичный, экономный
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "It's a very **economical** method of spending money.",
              ru: "Это очень *экономный способ траты денег*.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>historic</strong> — исторический (важный с исторической точки зрения)
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The event we were talking about was of **historic** importance.",
              ru: "Событие, о котором мы разговаривали, имело *историческое значение*.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>historical</strong> — исторический (происшедший в прошлом или описывающий
          прошедшие события)
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "This is a **historical** novel.",
              ru: "Это *исторический роман*.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>logic</strong> — логика (существительное), рассуждение
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Your arguments don't have much **logic**.",
              ru: "Твоим аргументам не хватает *логики*.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>logical</strong> — логичный (прилагательное), имеющий смысл
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "His arguments are **logical**.",
              ru: "Его аргументы *логичны*.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>Дополните этими словами английские предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Это классический случай любви с первого взгляда.",
              en: "This is a {{classic}} case of love at first sight.",
            },
            {
              ru: "Ты этого не сделал? Это классика!",
              en: "You haven't done that? That's {{classic}}!",
            },
            {
              ru: "Мне нужен маленький экономичный автомобиль.",
              en: "I need a small {{economical}} car.",
            },
            {
              ru: "Я хотел бы изучать классические языки.",
              en: "I'd like to study {{classical}} languages.",
            },
            {
              ru: "То, что случилось в этой стране в восьмидесятые годы, имеет историческое значение.",
              en: "What happened in this country in the 80's is of {{historic}} importance.",
            },
            {
              ru: "Он проводит сейчас исторические исследования.",
              en: "He's conducting {{historical}} research now.",
            },
            {
              ru: "Мне жаль, но я не понимаю твоей логики.",
              en: "I'm sorry, but I don't follow your {{logic}}.",
            },
            {
              ru: "Это единственная логичная вещь, которую нужно сейчас сделать.",
              en: "This is the only {{logical}} thing to do now.",
            },
            {
              ru: "Завтра состоится историческая встреча между этими двумя руководителями.",
              en: "There'll be a {{historic}} meeting between these two leaders tomorrow.",
            },
            {
              ru: "Он пишет классические детские рассказы.",
              en: "He writes {{classic}} children's stories.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Повторим новые слова, с которыми Вы познакомились в этом уроке. Переведите их на
          английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "У тебя нет выбора. Ты должен с этим согласиться.",
              en: "{{You have no choice. You have to come to terms with it.}}",
            },
            {
              ru: "Он очень упорно учится, чтобы стать инженером.",
              en: "{{He's studying very hard to become an engineer.}}",
            },
            { ru: "Мне не хватает денег.", en: "{{I'm short of money.}}" },
            {
              ru: "Я не совсем понимаю, почему ты боишься высоты. Ты должен что-нибудь сделать, чтобы преодолеть это.",
              en: "{{I don't really understand why you're afraid of heights. You must do something to overcome it.}}",
            },
            {
              ru: "Мы провели наш медовый месяц в пятизвездочной гостинице.",
              en: "{{We spent our honeymoon in a five-star hotel.}}",
            },
            {
              ru: "На этот раз я обещаю купить себе автомобиль с кондиционером.",
              en: "{{This time I promise to buy myself an air-conditioned car.}}",
            },
            {
              ru: "Каждый уикэнд я хожу на прогулку вдоль берега реки.",
              en: "{{Every weekend I go for a stroll along the river bank.}}",
            },
            {
              ru: "Все люди, которые ездят в солнечные страны в отпуск, возвращаются с красивым загаром.",
              en: "{{All the people who travel to sunny countries on their holidays come back with nice tans.}}",
            },
            { ru: "Сколько стоит тот номер-люкс?", en: "{{How much is that suite?}}" },
          ]}
        />
      </Group>

      <Group>
        <p>
          А теперь поупражняйтесь в произношении долгого английского гласного, который похож на
          русское протяжное и в словах ива, вижу.
        </p>
        <p>Прочитайте вслух:</p>
        <p>
          <strong>read</strong>; <strong>eat</strong>; <strong>please</strong>;{" "}
          <strong>keys</strong>; <strong>need</strong>; <strong>sleep</strong>
        </p>
        <p>Прочтите вслух следующие предложения. Мы подчеркнули в них слоги с этим звуком:</p>
        <p>
          He&apos;s r<u>ea</u>ding a book.
        </p>
        <p>
          She&apos;s <u>ea</u>ting an apple.
        </p>
        <p>
          Pl<u>ea</u>se, sp<u>ea</u>k.
        </p>
        <p>
          I n<u>ee</u>d you.
        </p>
        <p>
          I like th<u>e</u>se p<u>eo</u>ple.
        </p>
      </Group>
    </>
  );
}
