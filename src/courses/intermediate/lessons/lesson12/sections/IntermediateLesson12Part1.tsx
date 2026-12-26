import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function IntermediateLesson12Part1() {
  return (
    <>
      <h2>УРОК 12. ЧАСТЬ ПЕРВАЯ</h2>
      <ExerciseSection title="А.">
        <Group>
          <p>Дополните предложения одним из следующих слов:</p>
          <p>
            1. floor　2. carpet　3. curtains　4. ceiling　5. fireplace　6. wallpaper　7. ashtray　8.
            socket　9. picture　10. table-lamp　11. armchair　12. sofa
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Эта настольная лампа не дает достаточно света.",
                en: "This {{table-lamp}} doesn’t give enough light.",
              },
              {
                ru: "Пусть твой отец сидит в кресле.",
                en: "Let your father sit in an {{easy}} chair.",
              },
              {
                ru: "Мы должны покрасить потолок.",
                en: "We have to paint the {{ceiling}}.",
              },
              {
                ru: "Наш камин мы топим только дровами (досл.: В нашем камине мы сжигаем только дрова).",
                en: "We burn only wood in our {{fireplace}}.",
              },
              {
                ru: "(Этот) Диван достаточно широк для трех человек.",
                en: "The {{sofa}} is wide enough for three people.",
              },
              {
                ru: "Пожалуйста, положи это в пепельницу.",
                en: "Put it in the {{ashtray}}, please.",
              },
              {
                ru: "На всех стенах были дорогие картины.",
                en: "There were expensive {{pictures}} on all the walls.",
              },
              {
                ru: "Эти обои сделают (эту) комнату слишком темной.",
                en: "This {{wallpaper}} will make the room too dark.",
              },
              {
                ru: "В (этой) комнате всего одна розетка?",
                en: "Is there only one {{socket}} in the room?",
              },
              {
                ru: "Положи тот ковер посредине комнаты.",
                en: "Put that {{carpet}} in the middle of the room.",
              },
              {
                ru: "На полу были две кошки.",
                en: "There were two cats on the {{floor}}.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="В.">
        <Group>
          <p>В каждое из английских предложений вставьте пропущенное слово:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Мы слышали, как над городом летели самолеты.",
                en: "We heard the planes flying {{over}} the town.",
              },
              {
                ru: "Не порежь себе пальцы, мальчик.",
                en: "Don’t {{cut}} your fingers, boy.",
              },
              { ru: "Откуда они пришли?", en: "Where have they come {{from}}?" },
              {
                ru: "Солнце не светит уже несколько дней.",
                en: "The sun hasn’t {{shone}} for days.",
              },
              { ru: "Дай мне сесть у окна.", en: "Let me sit {{by}} the window." },
              { ru: "Куда ты их положил?", en: "Where have you {{put}} them?" },
              { ru: "Я вернусь до шести.", en: "I’ll be back {{before}} six." },
              {
                ru: "Они пришли слишком поздно, чтобы это увидеть.",
                en: "They {{came}} too late to see it.",
              },
              {
                ru: "Бакалейный магазин на той стороне улицы.",
                en: "The grocer’s is {{across}} the street.",
              },
              {
                ru: "Они отправили это на прошлой неделе.",
                en: "They {{sent}} it last week.",
              },
              {
                ru: "Не заметай это под ковер!",
                en: "Don’t sweep it {{under}} the carpet!",
              },
              {
                ru: "Он это сделал собственными руками.",
                en: "He has {{made}} it with his own hands.",
              },
              {
                ru: "Куда ты повесил свою шляпу?",
                en: "Where have you {{hung}} your hat?",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Упражнение на этой странице содержит материал пунктов «Грамматического справочника»,
          указанных на полях. Повторите этот материал и выполните упражнение. Вставьте в английские
          предложения соответствующий вспомогательный глагол:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Они тебя ждут.", en: "They {{are}} waiting for you." },
            {
              ru: "(Этот) Магазин сегодня не работает (досл.: не открыт).",
              en: "The shop {{is}} not open today.",
            },
            {
              ru: "Я удивлен, что его здесь нет.",
              en: "I {{am}} surprised he is not here.",
            },
            { ru: "Вы собираетесь им помочь?", en: "{{Are}} you going to help them?" },
            { ru: "Она сейчас на собрании.", en: "She {{is}} at the meeting now." },
            {
              ru: "Мы не слишком поздно, не правда ли?",
              en: "We {{are}} not too late, {{are}} we?",
            },
            { ru: "У меня (есть) его письмо.", en: "I {{have}} got his letter." },
            { ru: "У него трое детей.", en: "He {{has}} three children." },
            { ru: "Они забыли свои книги?", en: "Have they forgotten their books?" },
            { ru: "У тебя есть на это право.", en: "You {{have}} a right to it." },
            {
              ru: "У этого приемника большие громкоговорители.",
              en: "This set {{has}} big loudspeakers.",
            },
            { ru: "Она знает, где это?", en: "{{Does}} she know where it is?" },
            { ru: "Мы делаем это каждый день.", en: "We {{do}} that every day." },
            {
              ru: "Они делают все, что необходимо.",
              en: "They {{do}} everything that is necessary.",
            },
            { ru: "Он работает там?", en: "{{Does}} he work there?" },
            { ru: "Они могут вспомнить?", en: "{{Can}} they remember?" },
            { ru: "Это будет трудно?", en: "{{Will}} it be difficult?" },
            { ru: "Они это объявили?", en: "{{Have}} they announced it?" },
            {
              ru: "Неужели ты не можешь подождать до завтра?",
              en: "{{Can’t}} you wait till tomorrow?",
            },
            {
              ru: "Разве ты не видел мальчика?",
              en: "{{Haven’t}} you seen the boy?",
            },
            {
              ru: "Разве они не вещают на английском?",
              en: "{{Don’t}} they broadcast in English?",
            },
            { ru: "Разве они не износились?", en: "{{Haven’t}} they worn out?" },
            {
              ru: "Они должны заплатить? -Должны.",
              en: "Must they pay? -Yes, they {{must}}.",
            },
            {
              ru: "Они когда-нибудь дублируют их? -Нет.",
              en: "Do they ever dub them? -No, they {{don’t}}.",
            },
            {
              ru: "Ты это заказал? -Да.",
              en: "Have you requested it? -Yes, I {{have}}.",
            },
            { ru: "Ты это не можешь контролировать.", en: "You {{can’t}} control it." },
            {
              ru: "Они нечасто прерывают (этот) фильм.",
              en: "They {{don’t}} often interrupt the film.",
            },
            {
              ru: "Мы их не видим уже несколько недель.",
              en: "We {{haven’t}} seen them for weeks.",
            },
            { ru: "Я ничего не могу обещать.", en: "I {{can’t}} promise anything." },
            { ru: "Они еще не в офисе.", en: "They {{aren’t}} at the office yet." },
            {
              ru: "Мы не уедем раньше шести.",
              en: "We {{will not}} leave before six.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Прочтите вслух новые существительные и их перевод. В примерах этого блока речь идёт о
          записях на кассетах и грампластинках.
        </p>
        <VocabList
          items={[
            { en: "cassette recorder", ru: "магнитофон" },
            { en: "recording", ru: "запись" },
            { en: "record", ru: "пластинка" },
            { en: "turntable", ru: "диск проигрывателя" },
            { en: "long-playing record", ru: "долгоиграющая пластинка" },
            { en: "cassette", ru: "кассета" },
            { en: "video tape", ru: "видеокассета (пленка)" },
            { en: "record player", ru: "проигрыватель" },
            { en: "cassette holder", ru: "коробка из-под кассеты" },
            { en: "signature", ru: "подпись, роспись" },
          ]}
        />
      </Group>
      <Group>
        <p>Те же слова, но в другом порядке:</p>
        <VocabList
          items={[
            { en: "record player", ru: "проигрыватель" },
            { en: "cassette recorder", ru: "магнитофон" },
            { en: "long-playing record", ru: "долгоиграющая пластинка" },
            { en: "turntable", ru: "диск проигрывателя" },
            { en: "cassette", ru: "кассета" },
            { en: "signature", ru: "подпись, роспись" },
            { en: "video tape", ru: "видеокассета (пленка)" },
            { en: "record", ru: "пластинка" },
            { en: "cassette holder", ru: "коробка из-под кассеты" },
            { en: "recording", ru: "запись" },
          ]}
        />
      </Group>
      <Group>
        <p>
          В следующих предложениях употреблены новые слова. Прочтите эти предложения вслух, обращая
          внимание на перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I always use the same **video tape**.",
              ru: "Я всегда использую одну и ту же видеокассету.",
            },
            {
              en: "Have you got a **cassette recorder**?",
              ru: "У тебя есть магнитофон?",
            },
            {
              en: "He has made a **recording** of it.",
              ru: "Он сделал запись этого.",
            },
            {
              en: "Does the **turntable turn** at the right speed?",
              ru: "(Этот) Диск проигрывателя вращается с правильной скоростью?",
            },
            {
              en: "Put your **signature** here, please.",
              ru: "Поставьте свою подпись здесь, пожалуйста.",
            },
            {
              en: "How many minutes of music can you put on this **cassette**?",
              ru: "Сколько минут музыки ты можешь поместить на эту кассету?",
            },
            {
              en: "My **record player** is out of order.",
              ru: "Мой проигрыватель неисправен.",
            },
            {
              en: "The **cassette holder** is empty now.",
              ru: "(Эта) Коробка из-под кассеты сейчас пуста.",
            },
            {
              en: "They have got many **long-playing records**.",
              ru: "У них много долгоиграющих пластинок.",
            },
            {
              en: "He wants to sell all his **records**.",
              ru: "Он хочет продать все свои пластинки.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Употребите одно из новых слов в следующих предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мой магнитофон делает отличные записи.",
              en: "My {{cassette recorder}} makes excellent recordings.",
            },
            {
              ru: "Ты можешь прочитать эту подпись?",
              en: "Can you read this {{signature}}?",
            },
            {
              ru: "Мы можем послушать (эту) запись позже.",
              en: "We can listen to the {{recording}} later.",
            },
            {
              ru: "Что ты сейчас поставил на диск проигрывателя?",
              en: "What have you put on the {{turntable}} now?",
            },
            {
              ru: "Я собираюсь одолжить видеокассету сегодня.",
              en: "I am going to borrow a {{video}} tape today.",
            },
            {
              ru: "У этого проигрывателя собственные громкоговорители.",
              en: "This {{record}} player has its own loudspeakers.",
            },
            {
              ru: "Будь добр, поставь другую кассету.",
              en: "Put another {{cassette}} in, will you?",
            },
            {
              ru: "Как я могу вынуть кассету из (этой) коробки из-под кассеты?",
              en: "How can I get the cassette out of the {{cassette}} holder?",
            },
            {
              ru: "Люди покупают все меньше и меньше долгоиграющих пластинок.",
              en: "People buy fewer and fewer {{long-playing}} records.",
            },
            {
              ru: "Эти старые пластинки легко ломаются.",
              en: "These old {{records}} break easily.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочитайте новые слова вслух, обращая внимание на перевод:</p>
        <VocabList
          items={[
            { en: "forward", ru: "вперед" },
            { en: "to push", ru: "нажимать, толкать" },
            { en: "backwards", ru: "назад" },
            { en: "to wind", ru: "мотать, перематывать" },
            { en: "illegible", ru: "неразборчивый" },
            { en: "old-fashioned", ru: "старомодный" },
            { en: "to sign", ru: "подписывать, расписываться" },
            { en: "to eject", ru: "извлекать, вынимать" },
            { en: "topical", ru: "актуальный, животрепещущий, злободневный" },
            { en: "captivating", ru: "очаровательный, захватывающий" },
            { en: "to record", ru: "записывать, переписывать" },
            { en: "to tape", ru: "записывать" },
            { en: "to erase", ru: "стирать" },
          ]}
        />
        <p>
          Глагол <b>to wind</b> неправильный. Он имеет следующие формы: <b>wind — wound — wound</b>.
        </p>
      </Group>
      <Group>
        <p>
          В следующих предложениях употреблены новые слова. Прочтите эти предложения вслух, обращая
          внимание на перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Use this button **to eject** the cassette.",
              ru: "Используйте эту кнопку, чтобы вынуть кассету.",
            },
            {
              en: "The tape is moving **forward** now.",
              ru: "Сейчас пленка движется вперед.",
            },
            {
              en: "What button do I have **to push**?",
              ru: "Какую кнопку я должен нажать?",
            },
            {
              en: "We watched a **captivating** programme last night.",
              ru: "Прошлой ночью мы смотрели захватывающую программу.",
            },
            {
              en: "**Topical** programmes keep you informed.",
              ru: "Злободневные программы держат Вас в курсе событий.",
            },
            {
              en: "Are you going **to record**/tape this programme?",
              ru: "Ты собираешься записать эту программу?",
            },
            {
              en: "They have an **old-fashioned** set.",
              ru: "У них старомодный приемник.",
            },
            {
              en: "Will you **sign** that paper?",
              ru: "Ты подпишешь ту бумагу?",
            },
            {
              en: "He looked **backwards**.",
              ru: "Он посмотрел (оглянулся) назад.",
            },
            {
              en: "**Winding** the tape to its beginning takes only a minute.",
              ru: "Перемотка пленки в начало занимает только минуту.",
            },
            {
              en: "That signature is **illegible**.",
              ru: "Та подпись неразборчива.",
            },
            {
              en: "You can **erase** it if you want to.",
              ru: "Ты можешь это стереть, если хочешь.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Употребите одно из новых слов в предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я сердит, так как ты стер мою любимую песню.",
              en: "I am angry because you have {{erased}} my favourite song.",
            },
            {
              ru: "Перемотай пленку до конца, пожалуйста.",
              en: "{{Wind}} the tape to its end, please.",
            },
            {
              ru: "Ты часто смотришь (досл.: злободневные) программы на актуальные темы?",
              en: "Do you often watch {{topical}} programmes?",
            },
            {
              ru: "То, что ты написал, неразборчиво.",
              en: "What you have written is {{illegible}}",
            },
            {
              ru: "Он записал это, когда это транслировалось впервые.",
              en: "He {{recorded/taped}} it when it was first broadcast.",
            },
            {
              ru: "Ты видишь, пленка движется назад.",
              en: "You can see the tape is moving {{backwards}}",
            },
            {
              ru: "Никогда не подписывай бумагу, содержание которой не знаешь.",
              en: "Never {{sign}} a paper when you don’t know its contents.",
            },
            {
              ru: "Это захватывающая книга на эту тему.",
              en: "This is a {{captivating}} book about this subject.",
            },
            {
              ru: "Другие люди подтолкнули меня ко входу.",
              en: "I was {{pushed}} towards the entrance by other people.",
            },
            {
              ru: "Тебе нравится эта старомодная лампа?",
              en: "Do you like this {{old-fashioned}} lamp?",
            },
            {
              ru: "Солдаты медленно шли вперед.",
              en: "Soldiers walked slowly {{forward}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Слово <strong>none</strong> — это отрицательное местоимение, обозначающее{" "}
          <em>никто, ничто, ни один, никакой</em>. После неисчисляемого существительного глагол
          стоит в единственном числе; после существительного во множественном числе возможны обе
          формы:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**None** of those men were carrying suitcases.",
              ru: "*Никто* из тех людей не нес чемоданов.",
            },
            {
              en: "**None** of the radios are cheap.",
              ru: "*Ни один* из радиоприемников не дешев.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            <strong>None</strong> часто имеет отношение к существительному в единственном или
            множественном числе, которое упоминалось раньше:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "You want to borrow **some sugar** from me, but I have **none**.",
              ru: "Ты хочешь занять у меня *сахара*, но у меня его *нет*.",
            },
            {
              en: "He wants **tickets**? There are **none** left.",
              ru: "Он хочет *билеты*? Их *не осталось*.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            <strong>None</strong> выступает в роли наречия <strong>совсем не, нисколько</strong>{" "}
            перед словом <strong>too</strong> и конструкцией «the + прилагательное в сравнительной
            степени»:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The food in this restaurant is **none** __too__ good.",
              ru: "Пища в этом ресторане *не слишком* хорошая.",
            },
            {
              en: "She earns **none** __too__ much.",
              ru: "Она зарабатывает *совсем не* много.",
            },
            {
              en: "My car is **none** __the worse for the journey__.",
              ru: "Моя машина *нисколько* не пострадала от поездки.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            <strong>None</strong> также употребляется в следующем выражении:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**It is none of your business.**",
              ru: "Это не твое дело.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Выражение <strong>nothing much</strong> означает{" "}
            <strong>немногое, ничего особенного</strong>:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "There is **nothing much** I can tell you.",
              ru: "Я тебе *немногое* могу сказать.",
            },
            {
              en: "There was **nothing much** we could do.",
              ru: "Мы *немногое* могли сделать.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Местоимение <strong>one</strong> употребляется:
        </p>
        <p>1) во избежание повторения ранее упомянутого исчисляемого существительного:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I don’t have a dictionary. I must buy **one** (=dictionary).",
              ru: "У меня нет словаря. Я должен купить словарь (=словарь).",
            },
          ]}
        />
        <p>
          2) в роли подлежащего в формальной речи, в предложениях, соответствующих в русском языке
          безличным предложениям:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**One** cannot always avoid it.",
              ru: "Не всегда этого можно избежать.",
            },
            {
              en: "**One** __has__ to do what one __has__ promised to do.",
              ru: "Нужно делать то, что пообещал сделать.",
            },
          ]}
        />
        <p>
          Заметьте, что в данных предложениях <strong>one</strong> не переводится, а глаголы после
          него стоят в 3 лице ед. ч.; формы глагола зависят от времени и типа глагола.
        </p>
      </Group>
      <Group>
        <p>
          <em>
            Местоимение <strong>one</strong> иногда сопровождается приложением или придаточным
            предложением. В таком случае оно обозначает человека, относящегося к определенной
            категории, и ему предшествует определенный артикль <strong>the</strong>:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "She is not the **one who** forgets names easily.",
              ru: "Она не из тех, кто легко забывает имена.",
            },
            {
              en: "He is the **one who** thinks he can say anything.",
              ru: "Он из тех, кто думает, что он может говорить что угодно.",
            },
            {
              en: "He is not the **one to support** you.",
              ru: "Он не из тех, кто поддержит тебя.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите следующие предложения на английский:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Никто из нас это никогда не подписывал.",
              en: "{{None of us have ever signed it.}}",
            },
            {
              ru: "Он хотел купить долгоиграющие пластинки, но их не было.",
              en: "{{He wanted to buy some long-playing records but there were none.}}",
            },
            {
              ru: "Мы надеялись встретить некоторых из них. Там никого не было.",
              en: "{{We hoped to meet some of them. None were there.}}",
            },
            {
              ru: "Он совсем некритично подходит к выбору своей одежды.",
              en: "{{He is none too critical in choosing his clothes.}}",
            },
            {
              ru: "Проработав весь день, она хотела спать ничуть не больше.",
              en: "{{She was none the sleepier after having worked all day.}}",
            },
            {
              ru: "Им немногое сказали о компонентах.",
              en: "{{They were told nothing much about the components.}}",
            },
            {
              ru: "Сначала нужно пройти таможню.",
              en: "{{One has to go through customs first.}}",
            },
            {
              ru: "Я не из тех, кто легко начинает волноваться.",
              en: "{{I am not the one to get excited easily.}}",
            },
            {
              ru: "Я не думал, что он из тех, кто сдается так скоро.",
              en: "{{I didn’t think he was the one to give up this soon.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Вспомогательный глагол (<strong>to be, to have, to do</strong>) самостоятельно не имеет
            лексического значения. Однако он служит для образования в предложении сказуемого в
            сочетании со смысловым глаголом (глаголом, имеющим лексическое значение):
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He **is** __reading__ a newspaper.",
              ru: "Он читает газету.",
            },
            {
              en: "**Did** she __come__?",
              ru: "Она приходила?",
            },
            {
              en: "We **will not** __finish__ it.",
              ru: "Мы это не закончим.",
            },
            {
              en: "It **was** __broadcast__ this morning.",
              ru: "Это было передано сегодня утром.",
            },
            {
              en: "They **have** __brought__ it with them.",
              ru: "Они принесли это с собой.",
            },
            {
              en: "What **do** you __think__ of it?",
              ru: "Что ты об этом думаешь?",
            },
          ]}
        />
        <p>
          <em>
            В данных предложениях имеет место составное глагольное сказуемое, состоящее из
            вспомогательного и смыслового глагола.
          </em>
        </p>
      </Group>
      <Group>
        <p>
          <em>
            Модальные глаголы (<strong>can, must</strong> и др.) в предложениях наряду со смысловыми
            также входят в состав сказуемого.
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "You **can finish** it in time.",
              ru: "Ты *можешь закончить* это вовремя.",
            },
            {
              en: "We **must leave** early.",
              ru: "Мы *должны уехать* рано.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Модальный глагол может употребляться самостоятельно, если смысловой глагол уже упоминался,
          или следует далее:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "They **can** and **must** __do__ it.",
              ru: "Они *могут* и *должны сделать* это.",
            },
            {
              en: "He has __not told__ me yet, but he **will**.",
              ru: "Он мне еще *не сказал*, но *скажет* (это).",
            },
            {
              en: "You think we haven’t __worked__ hard, but we **have**.",
              ru: "Ты думаешь, мы не *поработали* как следует, но *это не так* (мы поработали).",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            В основном после модальных глаголов следует смысловой глагол без частицы{" "}
            <strong>to</strong>. Как Вы уже могли заметить, модальные глаголы при спряжении не
            изменяются.
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "She **can go** if she wants to.",
              ru: "Она может идти, если хочет.",
            },
            {
              en: "**Will** they **help**?",
              ru: "Они помогут?",
            },
            {
              en: "He **would leave** first.",
              ru: "Он ушел бы первым.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Модальный глагол <strong>can</strong> обозначает различные состояния, такие как
            способность, возможность, разрешение и т.д.:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He **can** sing well.",
              ru: "Он *умеет* хорошо петь. (*способность*)",
            },
            {
              en: "It **can** happen any moment.",
              ru: "Это *может* случиться в любой момент. (*вероятность*)",
            },
            {
              en: "Wood **can** be used for that.",
              ru: "Для этого *можно* использовать древесину. (*возможность*)",
            },
            {
              en: "You **can** have one of them.",
              ru: "*Можешь* взять один из них. (*разрешение*)",
            },
            {
              en: "How **can** you refuse to do that?",
              ru: "Как ты *можешь* отказываться это сделать? (*возможность*)",
            },
            {
              en: "Such jobs **can** be boring.",
              ru: "Такие работы *могут* быть скучными. (*вероятность*)",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            С глаголами <strong>to see</strong> и <strong>to hear</strong> глагол{" "}
            <strong>can</strong> переводится следующим образом:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I **can see** them coming here.",
              ru: "*Вижу*, они идут сюда.",
            },
            {
              en: "I **can hear** some noise.",
              ru: "Я *слышу* какой-то шум.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            В основном, <strong>can</strong> используется в настоящем простом времени, а{" "}
            <strong>could</strong> — в простом прошедшем. Близким по значению к глаголу{" "}
            <strong>can</strong> является оборот
          </em>
        </p>
        <VocabList items={[{ en: "to be able to", ru: "мочь, быть в состоянии" }]} />
        <p>
          <em>
            Так как глагол <strong>can</strong> спрягается не во всех временах, то оборот{" "}
            <strong>to be able to</strong> дополняет его спряжение недостающими временными формами:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I was glad that **I was able to** get away.",
              ru: "Я был рад, что смог уйти. (прош. вр.)",
            },
            {
              en: "**I haven’t been able to** read it.",
              ru: "Я не смогла прочитать это. (прош. вр.)",
            },
            {
              en: "We **will be able to** repair it ourselves.",
              ru: "Мы сможем отремонтировать это сами. (буд. вр.)",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            <strong>Could</strong> — это форма прошедшего времени глагола <strong>can</strong>.
          </em>
        </p>
        <p>
          <em>
            Конструкция <strong>could have + причастие прошедшего времени</strong> (3-я форма
            глагола) может обозначать действие, которое было возможно в прошлом, но не произошло.
            Она также может выражать предположение о прошлом.
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "They **could have seen** it **if** they had arrived earlier.",
              ru: "Они *могли бы* это *увидеть*, если бы приехали раньше.",
            },
            {
              en: "I **could have told** you **if** we had met.",
              ru: "Я *мог бы* тебе *сказать*, если бы мы встретились.",
            },
          ]}
        />
        <p>
          <em>
            Употребление глагола для обозначения действия нереального, предполагаемого, желаемого,
            ожидаемого с предшествующим или последующим условным придаточным предложением называется{" "}
            <strong>сослагательным</strong> (условным) наклонением.
          </em>
        </p>
      </Group>
      <Group>
        <p>
          <em>
            Глагол <strong>could</strong> может выражать разрешение (в конкретной ситуации в
            прошлом):
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Mother said that we **could play** outside.",
              ru: "Мама сказала, что мы *можем поиграть* на улице.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Однако разрешение можно выразить и другой конструкцией:</p>
        <VocabList items={[{ en: "to be allowed to", ru: "мочь, иметь позволение" }]} />
        <p>
          <strong>To be allowed to</strong> чаще употребляется в повествовательных предложениях.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Last week **she was allowed to** stay out late.",
              ru: "На прошлой неделе ей *разрешили* задержаться допоздна.",
            },
            {
              en: "**We were allowed** to go to the cinema that night.",
              ru: "В тот вечер нам *разрешили* пойти в кино.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Упражнение на этой странице содержит весь материал первой части этого урока. Переведите на
          английский:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Он это может сделать, но я не знаю, сделает ли.",
              en: "{{He can do it, but I don’t know if he will.}}",
            },
            {
              ru: "Ты можешь и должен рассказать нам.",
              en: "{{You can and must tell us.}}",
            },
            { ru: "Ты пойдешь туда сам?", en: "{{Will you go there alone?}}" },
            {
              ru: "Ты можешь оставить это здесь, если хочешь.",
              en: "{{You can leave it here if you want to.}}",
            },
            {
              ru: "Где ты смотрел (эту) программу?",
              en: "{{Where did you watch the programme?}}",
            },
            {
              ru: "Они уже доставили этот товар?",
              en: "{{Have they delivered the merchandise yet?}}",
            },
            {
              ru: "Ты знаешь, что это значит?",
              en: "{{Do you know what this means?}}",
            },
            { ru: "За все заплачено.", en: "{{Everything has been paid for.}}" },
            {
              ru: "Они путешествовали поездом.",
              en: "{{They were travelling by train.}}",
            },
            {
              ru: "Они обещали писать письма, но до сих пор ничего не написали.",
              en: "{{They promised to write letters but so far they have written none.}}",
            },
            {
              ru: "Я не знаю, как это может тебе помочь.",
              en: "{{I don’t know how that can help you.}}",
            },
            {
              ru: "Ты должен заплатить до четырнадцатого.",
              en: "{{You must pay before the fourteenth.}}",
            },
            {
              ru: "Ему разрешили сначала взять свои книги.",
              en: "{{He was allowed to get his books first.}}",
            },
            {
              ru: "Учитель сказал, что в тот день мы могли уйти рано.",
              en: "{{The teacher said that we could leave early that day.}}",
            },
            {
              ru: "Она могла бы успеть на поезд, если бы поторопилась.",
              en: "{{She could have caught the train if she had hurried.}}",
            },
            {
              ru: "Мы были рады, что (мы) смогли защитить себя.",
              en: "{{We were glad we had been able to defend ourselves.}}",
            },
            {
              ru: "Мы сможем вернуться вовремя?",
              en: "{{Will we be able to return in time?}}",
            },
            {
              ru: "Оно маленькое, но ничуть не дешевле.",
              en: "{{It’s small but none the cheaper.}}",
            },
            {
              ru: "Крокодилы? Мы не видели ни одного.",
              en: "{{Crocodiles? We saw none.}}",
            },
            {
              ru: "В такой ситуации приходится выбирать.",
              en: "{{One has to choose in such a situation.}}",
            },
            {
              ru: "Он из тех, кто никогда не может слушать.",
              en: "{{He is the one who can never listen.}}",
            },
            {
              ru: "Ничего особенного. Я ничего не чувствую.",
              en: "{{It’s nothing much. I don’t feel anything.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите вслух следующие цепочки слов:</p>
        <p>
          tape — erase — turntable — able — page
          <br />
          signature — video — ill — bring — switch
          <br />
          wind — sign — bright — live — kind
          <br />
          eject — record — cassette — illegible — request
        </p>
      </Group>
    </>
  );
}
