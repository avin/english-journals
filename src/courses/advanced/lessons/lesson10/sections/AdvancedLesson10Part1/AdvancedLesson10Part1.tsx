import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function AdvancedLesson10Part1() {
  return (
    <>
      <Group>
        <p>
          <strong>B.</strong> Повторим теперь разделительные вопросы, выражения со словом so,
          использование слова either и выражение neither ... nor. Дополните английские предложения
          недостающими словами:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Он мне нравится. / Мне тоже.", en: "I like him. {{So do I.}}" },
            {
              ru: "Он ездит слишком быстро. / Да, действительно.",
              en: "He drives too fast. {{So he does.}}",
            },
            {
              ru: "Мы тратим слишком много денег. / Да, действительно.",
              en: "We spend too much money. {{So we do.}}",
            },
            {
              ru: "Нравятся ли тебе военные фильмы? / Если да, я хотел бы пригласить тебя сегодня в кино.",
              en: "Do you like war films? {{If so,}} I'd like to invite you to the cinema today.",
            },
            {
              ru: "Идет ли снег? / Боюсь, что да.",
              en: "Is it snowing? {{I'm afraid so.}}",
            },
            {
              ru: "Вам не разрешено здесь курить. / Кто так говорит?",
              en: "You're not allowed to smoke in here. {{Who says so?}}",
            },
            {
              ru: "Есть ли еще что-нибудь, о чем ты хочешь со мной поговорить? / Я так не думаю.",
              en: "Is there anything else you want to discuss with me? {{I don't think so.}}",
            },
            {
              ru: "Я напишу тебе. / Я надеюсь на это.",
              en: "I'll write to you. {{I hope so.}}",
            },
            {
              ru: "Он работает очень много. / По крайней мере, так кажется.",
              en: "He works very hard. At least {{he seems to do so.}}",
            },
            {
              ru: "Мы ждем его на этой или на следующей неделе.",
              en: "We're expecting him {{either this week or next.}}",
            },
            {
              ru: "Я или люблю ее, или ненавижу.",
              en: "I {{either love or hate her.}}",
            },
            {
              ru: "Он ни честен, ни справедлив.",
              en: "He is {{neither honest nor fair.}}",
            },
            {
              ru: "У меня нет того заявления. / У нее его тоже нет.",
              en: "I haven't got that application. She hasn't got it {{either.}}",
            },
            {
              ru: "Я знаю, что ты этого не сделаешь. / Твоя сестра тоже этого не сделает.",
              en: "I know you won't do it. Your sister won't do it {{either.}}",
            },
            {
              ru: "Я не люблю ни свою жену, ни своих детей.",
              en: "I love {{neither my wife nor my children.}}",
            },
            {
              ru: "Он не говорит ни по-итальянски, ни по-испански.",
              en: "He speaks {{neither Italian nor Spanish.}}",
            },
            {
              ru: "Вы уже упоминали ему об этом, не так ли?",
              en: "You have already mentioned it to him, {{haven't you?}}",
            },
            {
              ru: "Я много работал целый день. / В самом деле?",
              en: "I've been working hard all day. {{Have you?}}",
            },
            {
              ru: "Эта женщина великолепна, не так ли?",
              en: "This woman is gorgeous, {{isn't she?}}",
            },
            {
              ru: "Не стоит это покупать, правда?",
              en: "It's not worth buying, {{is it?}}",
            },
            {
              ru: "Они не могли тебя вчера найти. / Вот как?",
              en: "They couldn't find you yesterday. {{Couldn't they?}}",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          <strong>C.</strong> Повторите английские названия самых важных праздников. Переведите на
          английский:
        </p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "Новый Год", en: "{{New Year's Day}}" },
            { ru: "Канун Крещения", en: "{{Twelfth Night}}" },
            { ru: "Страстная Пятница", en: "{{Good Friday}}" },
            { ru: "Пасха", en: "{{Easter}}" },
            { ru: "Пасхальное Воскресенье", en: "{{Easter Sunday}}" },
            { ru: "Пасхальный Понедельник", en: "{{Easter Monday}}" },
            { ru: "Праздник Вознесения", en: "{{Ascension Day}}" },
            { ru: "Неделя после Троицы", en: "{{Whitsuntide}}" },
            { ru: "Первый день Троицы", en: "{{Whitsunday}}" },
            { ru: "Второй день Троицы", en: "{{Whitmonday}}" },
            { ru: "День Всех Святых", en: "{{All Saints' Day}}" },
            { ru: "Сочельник (канун Рождества)", en: "{{Christmas Eve}}" },
            { ru: "Рождество", en: "{{Christmas}}" },
            { ru: "Первый день Рождества", en: "{{Christmas Day}}" },
            { ru: "Второй день Рождества", en: "{{Boxing Day}}" },
            { ru: "Сильвестр (канун Нового Года)", en: "{{New Year's Eve}}" },
          ]}
        />
      </Group>

      <Group>
        <p>Теперь познакомьтесь с новыми словами:</p>
        <VocabList
          items={[
            { en: "to go off", ru: "(о сигнале) включиться, позвонить, раздаться" },
            { en: "to reproach", ru: "укорять, попрекать, бранить" },
            { en: "argument", ru: "дискуссия, спор" },
            { en: "to have an argument", ru: "поспорить, поссориться" },
            { en: "quarrelsome", ru: "сварливый, вздорный" },
            { en: "climax", ru: "кульминационный момент, вершина, высшая точка" },
            { en: "to ram", ru: "таранить, ударить" },
            { en: "junction", ru: "перекресток, соединение дорог, развязка (дорог), развилка" },
            { en: "injured", ru: "раненый" },
            { en: "nasty", ru: "отвратительный, неприятный, злой" },
            { en: "to turn out", ru: "оказываться" },
            { en: "to come to rest", ru: "задержаться, остановиться" },
            { en: "to swerve", ru: "съехать с дороги, съехать на обочину" },
            { en: "initially", ru: "изначально, в начальной стадии, сначала" },
            { en: "forecourt", ru: "внешний двор (перед домом), площадка перед каким-то зданием" },
            { en: "vague", ru: "неясный, туманный" },
            { en: "jail", ru: "тюрьма" },
            { en: "reckless", ru: "легкомысленный, безрассудный" },
          ]}
        />
      </Group>

      <Group>
        <p>Прочтите предложения с новыми словами и словосочетаниями:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The buzzer didn't **go off** although I pushed it several times.",
              ru: "Звонок не сработал, хотя я нажимал на него несколько раз.",
            },
            {
              en: "He **reproached** me for mispronouncing the word.",
              ru: "Он упрекал меня за то, что я неверно произнес это слово.",
            },
            {
              en: "Yesterday I **had an argument** with my wife.",
              ru: "Вчера я поссорился со своей женой.",
            },
            {
              en: "We have **quarrelsome** neighbours.",
              ru: "У нас сварливые соседи.",
            },
            {
              en: "The **climax** of the novel happens in Africa.",
              ru: "Кульминация этого романа происходит в Африке.",
            },
            {
              en: "The vessel was **rammed** by a destroyer.",
              ru: "Это судно было протаранено эсминцем.",
            },
            {
              en: "Leave the motorway at the nearest **junction**.",
              ru: "Съедь с автострады на ближайшей развилке.",
            },
            {
              en: "Luckily, you weren't **injured**.",
              ru: "К счастью, Вы не были ранены.",
            },
            {
              en: "Don't be so **nasty** to her.",
              ru: "Не будь таким злым по отношению к ней.",
            },
            {
              en: "It **turned out** that he was right.",
              ru: "Оказалось, что он был прав.",
            },
            {
              en: "In this accident his car **came to rest** on the petrol station **forecourt**.",
              ru: "В результате аварии его автомобиль остановился на площадке перед автозаправочной станцией.",
            },
            {
              en: "The car **swerved** off the road and almost fell into the river.",
              ru: "Автомобиль съехал с дороги и едва не упал в реку.",
            },
            {
              en: "**Initially**, I couldn't answer his question.",
              ru: "Сначала я не мог ответить на его вопрос.",
            },
            {
              en: "The concert was held on the castle **forecourt**.",
              ru: "Концерт состоялся во дворе перед замком.",
            },
            {
              en: "Our holiday plans are still **vague**.",
              ru: "Наши планы на отпуск по-прежнему туманны.",
            },
            {
              en: "He went to **jail** for committing a murder.",
              ru: "Он сел в тюрьму за совершение убийства.",
            },
            {
              en: "It was **reckless** of him to act like that.",
              ru: "С его стороны было безрассудством действовать таким образом.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          Познакомьтесь с диалогом, в котором Том рассказывает Франку о том, что с ним случилось в
          прошлую пятницу. Читайте внимательно:
        </p>
        <div>
          <p>
            <strong>Tom is telling Frank what happened last Friday.</strong>
          </p>
          <p>
            <strong>T:</strong> Last Friday I had exceptional bad luck. First, I overslept because
            my alarm clock hadn&apos;t gone off and my boss reproached me for coming late.
          </p>
          <p>
            <strong>F:</strong> That&apos;s nothing unusual.
          </p>
          <p>
            <strong>T:</strong> I also had an argument with the secretary.
          </p>
          <p>
            <strong>F:</strong> But she&apos;s a quarrelsome type of person. You shouldn&apos;t
            bother about that.
          </p>
          <p>
            <strong>T:</strong> Perhaps you&apos;re right. But the climax happened in the afternoon.
            On my way back home I rammed into the back of a car waiting at the junction of Church
            Road and Park Street.
          </p>
          <p>
            <strong>F:</strong> Were you hurt?
          </p>
          <p>
            <strong>T:</strong> Thank God I wasn&apos;t. I got out of the car to make sure that the
            driver wasn&apos;t injured. He was O.K., and so was his car. I apologized to him and
            kept on driving. I hoped it would be the end of nasty things for that day. Later on it
            turned out that I was wrong. At the next crossroads I nearly crashed head-on into a van.
            To avoid that I swerved and came to rest on the petrol station forecourt.
          </p>
          <p>
            <strong>F:</strong> What happened then?
          </p>
          <p>
            <strong>T:</strong> I lost consciousness and regained it in hospital. Initially, I had
            vague memories of what had happened.
          </p>
          <p>
            <strong>F:</strong> But now you remember everything very well.
          </p>
          <p>
            <strong>T:</strong> That&apos;s right. Yesterday I was discharged from hospital and had
            to make a statement to the police.
          </p>
          <p>
            <strong>F:</strong> Did they ask you many questions?
          </p>
          <p>
            <strong>T:</strong> Yes, they did. Many detailed questions.
          </p>
          <p>
            <strong>F:</strong> It&apos;s a miracle that you didn&apos;t go to jail. You seem to be
            a very careless driver.
          </p>
          <p>
            <strong>T:</strong> It was one of those days. Luckily, I didn&apos;t cause any damage or
            hurt anyone. I was only fined 200 pounds for reckless driving.
          </p>
        </div>
        <p>В упражнении переведите предложения диалога на русский язык:</p>

        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Last Friday I had exceptional bad luck. First, I overslept because my alarm clock hadn't gone off and my boss reproached me for coming late.",
              ru: "В прошлую пятницу мне исключительно не повезло. Во-первых, я проспал, так как мой будильник не зазвонил, и мой начальник упрекнул меня за опоздание.",
            },
            { en: "That's nothing unusual.", ru: "В этом нет ничего необычного." },
            {
              en: "I also had an argument with the secretary.",
              ru: "Я также поссорился с секретарем.",
            },
            {
              en: "She's a quarrelsome type of person.",
              ru: "Она — сварливая личность.",
            },
            {
              en: "You shouldn't bother about that.",
              ru: "Не стоит беспокоиться об этом.",
            },
            {
              en: "Perhaps you're right. But the climax happened in the afternoon. On my way back home I rammed into the back of a car waiting at the junction of Church Road and Park Street.",
              ru: "Возможно, ты прав. Но кульминация произошла во второй половине дня. По пути домой я врезался в заднюю часть автомобиля, который ждал на перекрестке Черч-роуд и Парк-стрит.",
            },
            { en: "Were you hurt?", ru: "Ты был ранен?" },
            {
              en: "Thank God I wasn't. I got out of the car to make sure that the driver wasn't injured too. He was O.K., and so was the car.",
              ru: "Слава Богу, нет. Я вышел из автомобиля, чтобы убедиться, что (другой) водитель тоже не был ранен. С ним было все в порядке, с автомобилем тоже.",
            },
            {
              en: "I apologized to him and kept on driving. I hoped it would be the end of nasty things for that day. Later on it turned out that I was wrong.",
              ru: "Я извинился перед ним и поехал дальше. Я надеялся, что на сегодня неприятности закончились. Позже оказалось, что я ошибался.",
            },
            {
              en: "At the next crossroads I nearly crashed head-on into a van. To avoid that I swerved and came to rest on the petrol station forecourt.",
              ru: "На следующем перекрестке я едва не столкнулся с фургоном лоб в лоб. Чтобы избежать этого, я свернул и остановился на площадке перед автозаправочной станцией.",
            },
            { en: "What happened then?", ru: "Что же случилось потом?" },
            {
              en: "I lost consciousness and regained it in hospital.",
              ru: "Я потерял сознание и очнулся в больнице.",
            },
            {
              en: "Initially, I had vague memories of what had happened.",
              ru: "Сначала у меня были смутные воспоминания о том, что случилось.",
            },
            {
              en: "But now you remember everything very well.",
              ru: "Но сейчас ты помнишь все очень хорошо.",
            },
            {
              en: "That's right. Yesterday I was discharged from hospital and had to make a statement to the police.",
              ru: "Это правда. Вчера меня выписали из больницы и мне пришлось сделать заявление в полиции.",
            },
            {
              en: "Did they ask you many questions?",
              ru: "Они задавали много вопросов?",
            },
            {
              en: "Yes, they did. Many detailed questions.",
              ru: "Да. Много подробных вопросов.",
            },
            {
              en: "It's a miracle that you didn't go to jail. You seem to be a careless driver.",
              ru: "Это чудо, что ты не попал в тюрьму. Ты, кажется, неосторожный водитель.",
            },
            {
              en: "Luckily, I didn't cause any damage or hurt anyone. I was only fined 200 pounds for reckless driving.",
              ru: "К счастью, я не причинил ущерба и никого не ранил. Я только был оштрафован на 200 фунтов за безрассудное вождение.",
            },
          ]}
        />

        <p>Ответьте на вопросы, относящиеся к содержанию диалога:</p>
        <TransExercise
          direction="en-en2"
          items={[
            {
              en: "Why did Tom oversleep last Friday?",
              en2: "{{Tom overslept last Friday because his alarm clock hadn't gone off.}}",
            },
            {
              en: "Who did he have an argument with?",
              en2: "{{He had an argument with the secretary.}}",
            },
            {
              en: "What happened at the junction of Church Road and Park Street?",
              en2: "{{Tom rammed into the back of a car waiting at the junction of Church Road and Park Street.}}",
            },
            {
              en: "Were Tom and the other driver injured?",
              en2: "{{No, they weren't.}}",
            },
            {
              en: "What happened at the next crossroads?",
              en2: "{{At the next crossroads Tom nearly crashed head-on into a van.}}",
            },
            {
              en: "Did he swerve?",
              en2: "{{Yes, he did. He swerved and came to rest on the petrol station forecourt.}}",
            },
            {
              en: "Why was Tom taken to hospital?",
              en2: "{{Tom was taken to hospital because he lost consciousness.}}",
            },
            { en: "Did he regain consciousness?", en2: "{{Yes, he did.}}" },
            {
              en: "What was he fined for?",
              en2: "{{He was fined for reckless driving.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Помните ли Вы все новые слова? Проверьте себя. Дополните английские предложения
          недостающими словами:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я проспал, так как мой будильник не зазвонил.",
              en: "I overslept because my alarm clock hadn't {{gone off.}}",
            },
            {
              ru: "Мой начальник упрекнул меня за опоздание.",
              en: "My boss {{reproached}} me for coming late.",
            },
            {
              ru: "Я поссорился с секретарем.",
              en: "I had an {{argument}} with the secretary.",
            },
            {
              ru: "Она — сварливая личность.",
              en: "She's a {{quarrelsome}} type of person.",
            },
            {
              ru: "Но кульминация произошла во второй половине дня.",
              en: "But the {{climax}} happened in the afternoon.",
            },
            {
              ru: "Я врезался сзади в автомобиль, стоявший на перекрестке.",
              en: "I {{rammed}} into the back of a car waiting at the {{junction.}}",
            },
            {
              ru: "Я вышел из автомобиля, чтобы убедиться, что (другой) водитель тоже не был ранен.",
              en: "I got out of the car to make sure that the driver wasn't {{injured}} too.",
            },
            {
              ru: "Я надеялся, что на сегодня неприятности закончились.",
              en: "I hoped it would be the end of {{nasty}} things for that day.",
            },
            {
              ru: "Позже оказалось, что я ошибался.",
              en: "Later on it {{turned out}} I was wrong.",
            },
            {
              ru: "Чтобы избежать этого, я свернул с дороги и остановился на площадке возле автозаправочной станции.",
              en: "To avoid that I {{swerved}} and came to {{rest}} on the petrol station {{forecourt}}.",
            },
            {
              ru: "Сначала у меня были смутные воспоминания о том, что произошло.",
              en: "{{Initially,}} I had {{vague}} memories of what had happened.",
            },
            {
              ru: "Это чудо, что ты не попал в тюрьму.",
              en: "It's a miracle you didn't go to {{jail}}.",
            },
            {
              ru: "Я только был оштрафован за безрассудное вождение.",
              en: "I was only fined for {{reckless}} driving.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите на английский язык следующие слова и словосочетания:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "Будильник не зазвонил.", en: "{{The alarm clock didn't go off.}}" },
            { ru: "Меня отругали.", en: "{{I was reproached.}}" },
            { ru: "Я поссорился с ней.", en: "{{I had an argument with her.}}" },
            { ru: "ждать на перекрестке", en: "{{to wait at the junction}}" },
            { ru: "убедиться, что...", en: "{{to make sure that...}}" },
            { ru: "это чудо, что...", en: "{{it's a miracle that...}}" },
            { ru: "оказалось", en: "{{it turned out}}" },
            { ru: "потерять сознание", en: "{{to lose consciousness}}" },
            { ru: "прийти в сознание", en: "{{to regain consciousness}}" },
            {
              ru: "иметь смутные воспоминания о чем-то",
              en: "{{to have vague memories of something}}",
            },
            { ru: "выписаться из больницы", en: "{{to be discharged from hospital}}" },
            { ru: "попасть (сесть) в тюрьму", en: "{{to go to jail}}" },
            { ru: "быть оштрафованным (за)", en: "{{to be fined (for)}}" },
            { ru: "неосторожное вождение", en: "{{reckless driving}}" },
            { ru: "к счастью", en: "{{luckily}}" },
          ]}
        />
      </Group>

      <Group>
        <p>Познакомимся с конструкцией there is/there are. Прочтите примеры:</p>
        <p>
          (1) There is a <u>book</u> on the table. — На столе лежит книга.
        </p>
        <p>
          (2) There is a <u>train</u> at the platform. — На перроне стоит поезд.
        </p>
        <p>
          (3) There are <u>children</u> at the cinema today. — Сегодня в кино есть дети.
        </p>
        <p>
          Слово there в этих предложениях — формальное подлежащее. Подчеркнутые слова неопределенные
          (какая-то книга, какой-то поезд).
        </p>
        <p>Для сравнения — определенные существительные с артиклем the:</p>
        <p>
          (A) <strong>The</strong> book is on the table. — Книга находится на столе.
        </p>
        <p>
          (B) <strong>The</strong> train is at the platform. — Поезд находится на платформе.
        </p>
        <p>
          (C) <strong>The</strong> children are at the cinema today. — Дети сегодня в кино.
        </p>
        <p>
          В этих предложениях подлежащее определенное. Помните: The book is... не то же самое, что
          There is a book...
        </p>
        <p>
          There are many reasons why he refused to join us. — Есть много причин, по которым он
          отказался присоединиться к нам.
        </p>
        <p>
          What happens if there&apos;s a power cut? — Что случится, если подача (электро)энергии
          прекратится?
        </p>
        <p>
          The man we talked about is behind the school. — Мужчина, о котором мы говорили, находится
          за школой.
        </p>
        <p>There is a man behind the school. — За школой находится какой-то мужчина.</p>
        <p>Is there a doctor in this room? — Есть ли в этой комнате какой-нибудь врач?</p>
        <p>
          The doctor is on the second floor. — Врач находится на втором этаже (известно, о каком
          враче идет речь).
        </p>
        <p>There is a doctor on the second floor. — На втором этаже есть (какой-то) врач.</p>

        <div>
          <p>Слово there может употребляться вместе с модальными глаголами:</p>
          <p>
            There + модальный глагол + <strong>be</strong>
          </p>
          <p>
            There + модальный глагол + <strong>have been</strong> (относится к прошедшему времени)
          </p>
        </div>
        <p>
          There must be a reason why he resigned. — Должна быть причина, по которой он ушел в
          отставку.
        </p>
        <p>There may have been about a hundred people there. — Там могло быть около ста человек.</p>
        <p>
          При образовании вопросов используется инверсия, при которой модальный глагол ставится
          перед подлежащим:
        </p>
        <p>
          Must there be a reason why he resigned? — Должна ли быть причина, по которой он ушел в
          отставку?
        </p>
        <p>
          Could there have been about a hundred people there? — Могло ли там быть около ста человек?
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Нападавших должно было быть по крайней мере пятеро.",
              en: "{{There must have been at least five assailants.}}",
            },
            { ru: "Должен быть какой-то выход.", en: "{{There must be a way out.}}" },
            {
              ru: "В комнате есть (какой-то) водитель.",
              en: "{{There's a driver in the room.}}",
            },
            {
              ru: "Будет ли снег нынешней зимой?",
              en: "{{Will there be any snow this winter?}}",
            },
            {
              ru: "Сколько человек будет на конференции?",
              en: "{{How many people will there be at the conference?}}",
            },
            {
              ru: "В этой комнате нет никаких стульев.",
              en: "{{There are no chairs in this room.}}",
            },
            {
              ru: "Здесь должен быть какой-то словарь.",
              en: "{{There should be a dictionary here.}}",
            },
            {
              ru: "На этой платформе есть (какой-нибудь) поезд до Москвы?",
              en: "{{Is there a train to Moscow at this platform?}}",
            },
            {
              ru: "Для тебя есть какое-то письмо.",
              en: "{{There is a letter for you.}}",
            },
            {
              ru: "В его очерке могло быть около десяти ошибок.",
              en: "{{There may have been about ten errors in his essay.}}",
            },
          ]}
        />
      </Group>

      <Group>
        <p>Повторим еще раз слова из диалога. Переведите предложения на английский язык:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Будильник зазвонил, но я пытался его игнорировать.",
              en: "{{The alarm clock went off, but I tried to ignore it.}}",
            },
            {
              ru: "Отец упрекнул сына за курение.",
              en: "{{The father reproached his son for smoking.}}",
            },
            {
              ru: "Вчера конференция подошла к своей кульминации.",
              en: "{{The conference approached its climax yesterday.}}",
            },
            {
              ru: "Их автомобиль врезался в наш.",
              en: "{{Their car rammed into ours.}}",
            },
            {
              ru: "Мне не знаком этот перекресток.",
              en: "{{I'm not familiar with this junction.}}",
            },
            {
              ru: "Отчет оказался фальшивым.",
              en: "{{The report turned out to be false.}}",
            },
            {
              ru: "Когда мы увидели ребенка перед автомобилем, то съехали с дороги.",
              en: "{{When we saw a child in front of our car we swerved off the road.}}",
            },
            {
              ru: "Меня ограбили на площадке перед гостиницей.",
              en: "{{I was robbed on the hotel forecourt.}}",
            },
            {
              ru: "Я надеюсь, что он скоро придет в сознание.",
              en: "{{I hope he'll soon regain consciousness.}}",
            },
            {
              ru: "Как обычно, он дает туманные ответы.",
              en: "{{As usual, he gives vague replies.}}",
            },
            {
              ru: "Он провел в тюрьме много лет.",
              en: "{{He spent many years in jail.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В фонетической части поупражняемся в произношении долгого звука{" "}
          <span data-transcription>[u:]</span>. Прочтите слова вслух:
        </p>
        <p>
          sh<u>oe</u>; wh<u>o</u>; f<u>oo</u>l; l<u>oo</u>se; bl<u>ue</u>; fr<u>ui</u>t; y<u>ou</u>;
          ch<u>oo</u>se
        </p>
        <p>Поупражняйтесь с этим звуком в предложениях:</p>
        <div>
          <p>
            My upper t<u>oo</u>th is l<u>oo</u>se.
          </p>
          <p>
            Do y<u>ou</u> like this bl<u>ue</u> sh<u>oe</u>?
          </p>
          <p>
            Who ate this fr<u>ui</u>t?
          </p>
          <p>
            Where did y<u>ou</u> l<u>o</u>se that b<u>eau</u>tiful g<u>oo</u>se?
          </p>
          <p>
            How do y<u>ou</u> like the n<u>ew</u> sch<u>oo</u>l?
          </p>
        </div>
      </Group>
      <Group>
        <p>
          Теперь сравните звуки <span data-transcription>[ʊ]</span> и{" "}
          <span data-transcription>[u:]</span>:
        </p>
        <p>
          f<u>u</u>ll — f<u>oo</u>l; p<u>u</u>ll — p<u>oo</u>l; f<u>oo</u>t — f<u>oo</u>d; sh
          <u>ou</u>ld — sh<u>oe</u>d
        </p>
        <p>А теперь предложения:</p>
        <p>
          The r<u>oo</u>m is f<u>u</u>ll of f<u>oo</u>ls.
        </p>
        <p>
          L<u>u</u>ke l<u>oo</u>ked at g<u>oo</u>d f<u>oo</u>d.
        </p>
        <p>
          Why did y<u>ou</u> ch<u>oo</u>se this n<u>ew</u> b<u>oo</u>k?
        </p>
        <p>
          I sh<u>ou</u>ld find the M<u>oo</u>n in the sky.
        </p>
      </Group>
    </>
  );
}
