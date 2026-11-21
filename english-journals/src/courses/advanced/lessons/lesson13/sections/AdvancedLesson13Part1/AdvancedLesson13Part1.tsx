import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function AdvancedLesson13Part1() {
  return (
    <>
      <h2>УРОК 13. ЧАСТЬ ПЕРВАЯ</h2>
      <Group>
        <p>Вначале повторим слова, которые обозначают п e r i o d ы и i n t e r v a л ы времени.</p>
        <p>
          <strong>A.</strong> Дополните английские предложения одним из следующих слов:
        </p>
        <p>
          1. season 2. moment 3. midnight 4. noon 5. fortnight 6. weekday 7. leap year 8. century 9.
          the day before yesterday 10. the day after tomorrow 11. past 12. future
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Она никогда не ходит в ресторан в рабочие дни.",
              en: "She never goes out to a restaurant on a {{weekday}}.",
            },
            { ru: "Подождите минутку, пожалуйста.", en: "Wait a {{moment}}, please." },
            {
              ru: "Зима — самое холодное время года.",
              en: "Winter is the coldest {{season}}.",
            },
            {
              ru: "(Этот) Город был разрушен в X веке.",
              en: "The city was destroyed in the 10th {{century}}.",
            },
            {
              ru: "Я купил это позавчера.",
              en: "I bought it {{the day before yesterday}}.",
            },
            {
              ru: "Солнце достигает своей наивысшей точки на небе в солнечный полдень.",
              en: "The sun reaches its highest point in the sky at solar {{noon}}.",
            },
            {
              ru: "Встреча состоится послезавтра.",
              en: "The meeting will be {{the day after tomorrow}}.",
            },
            {
              ru: "Новый год начинается в полночь.",
              en: "The new year begins at {{midnight}}.",
            },
            {
              ru: "Мы многому учимся на наших прошлых ошибках (досл.: ошибках прошлого).",
              en: "We learn much from our mistakes in the {{past}}.",
            },
            {
              ru: "Через две недели начинается наш отпуск.",
              en: "Our holidays start in a {{fortnight}}.",
            },
            {
              ru: "Високосный год имеет один дополнительный день.",
              en: "A {{leap year}} has one extra day.",
            },
            {
              ru: "Мы не знаем, что принесет нам будущее.",
              en: "We don't know what the {{future}} will bring to us.",
            },
            { ru: "Однажды ты поверишь мне.", en: "{{One day}} you'll believe me." },
            {
              ru: "Не было времени, чтобы хоронить мертвых.",
              en: "There was no time to {{bury}} the dead.",
            },
            { ru: "Я всегда встаю в 7 часов утра.", en: "I always get up at 7 {{a.m.}}" },
            {
              ru: "Он вышел на пенсию недавно.",
              en: "He retired from his job {{recently}}.",
            },
            {
              ru: "Можешь ли ты описать, что чувствуешь?",
              en: "Can you {{describe}} what you feel?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В очередном упражнении нового урока повторим слова, которые связаны прежде всего с темой м
          у з ы к и:
        </p>
        <p>
          <strong>B.</strong> Дополните английские предложения недостающими словами или выражениями:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Он решительно настроен стать дирижером.",
              en: "He is bent on becoming a {{conductor}}.",
            },
            {
              ru: "Ты когда-нибудь пробовал играть на гитаре?",
              en: "Have you ever tried playing the {{guitar}}?",
            },
            {
              ru: "Этот музыкальный ансамбль прекратил свое существование два года тому назад.",
              en: "This {{group}} ceased to exist two years ago.",
            },
            {
              ru: "Я не чувствую ритм этой музыки.",
              en: "I don't feel the {{beat}} of this music.",
            },
            {
              ru: "Известный гитарист вскоре посетит нашу страну.",
              en: "The famous {{guitarist}} will soon visit our country.",
            },
            {
              ru: "Кажется, что играть на ударных инструментах легко.",
              en: "The {{drums}} seem easy to play.",
            },
            {
              ru: "Я не играю ни на каком инструменте.",
              en: "I don't play an {{instrument}}.",
            },
            {
              ru: "Как давно ты знаешь этого ударника?",
              en: "How long have you known this {{drummer}}?",
            },
            {
              ru: "Когда-то он зарабатывал на жизнь в качестве музыканта.",
              en: "He used to earn a living as a {{musician}}.",
            },
            {
              ru: "Сколько музыкантов в этом оркестре?",
              en: "How many musicians are there in this {{orchestra}}?",
            },
            {
              ru: "Моя бабушка невысокого мнения о поп-музыке.",
              en: "My grandmother has a low opinion of {{pop music}}.",
            },
            {
              ru: "Сколько раз ты дирижировал этим оркестром?",
              en: "How many times have you {{conducted}} this orchestra?",
            },
            {
              ru: "Этот инструмент надо настроить.",
              en: "This instrument needs to be {{tuned}}.",
            },
            {
              ru: "Когда я был подростком, то очень много танцевал.",
              en: "When I was a teenager I used to {{dance}} a lot.",
            },
            {
              ru: "Жаль, что он никогда не выступал в нашем городе.",
              en: "It's a pity he has never {{performed}} in our town.",
            },
            {
              ru: "Это вокальное произведение для большого хора.",
              en: "This is a {{vocal}} piece for a large choir.",
            },
            {
              ru: "Ожидают, что ее новая запись будет выпущена через два месяца.",
              en: "Her new record is expected to be {{released}} in two months.",
            },
            {
              ru: "Публика начала аплодировать, когда музыканты вышли на сцену.",
              en: "The audience started to {{cheer}} when the musicians came onto the stage.",
            },
            {
              ru: "Они были очень популярны, когда моя мама была подростком.",
              en: "They used to be very {{popular}} when my mother was a teenager.",
            },
            {
              ru: "Ты в самом деле предпочитаешь популярную музыку классической?",
              en: "Do you really prefer pop music to {{classical}} music?",
            },
            {
              ru: "Мои друзья — люди среднего возраста.",
              en: "My friends are {{middle-aged}} people.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В грамматическом упражнении Вы повторите употребление модальных глаголов{" "}
          <strong>may</strong> и <strong>might</strong> и конструкции <strong>to be allowed</strong>{" "}
          и <strong>to be permitted to</strong>. Переведите на английский:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Ты можешь начинать прямо сейчас.",
              en: "{{You may start right now.}}",
            },
            { ru: "Я могу выйти?", en: "{{May I go out?}}" },
            {
              ru: "Сегодня они могут открыть магазин поздно.",
              en: "{{They may open the shop late today.}}",
            },
            { ru: "Долгих тебе лет жизни!", en: "{{Long may you live!}}" },
            {
              ru: "Приятного времяпрепровождения!",
              en: "{{May you have a good time!}}",
            },
            {
              ru: "Мне не разрешается разговаривать с теми детьми.",
              en: "{{I'm not allowed to speak to those children.}}",
            },
            {
              ru: "Мне не разрешено ни с кем об этом говорить.",
              en: "{{I'm not allowed to talk to anybody about it.}}",
            },
            {
              ru: "Тебе будет разрешено представить свою точку зрения завтра утром.",
              en: "{{You'll be allowed to present your point of view tomorrow morning.}}",
            },
            {
              ru: "Вам не разрешат наблюдать за экспериментом.",
              en: "{{You won't be permitted to watch the experiment.}}",
            },
            {
              ru: "Нам не разрешают строить здесь дом.",
              en: "{{We're not permitted to build a house here.}}",
            },
            {
              ru: "Быть может, он позвонит сегодня вечером.",
              en: "{{He might phone tonight.}}",
            },
            {
              ru: "Он сказал, что я могу открыть окно.",
              en: "{{He said I might open the window.}}",
            },
            {
              ru: "Ты мог бы спросить, прежде чем брать мою ручку.",
              en: "{{You might ask before you take my pen.}}",
            },
            {
              ru: "Вы могли бы поговорить с ней. Она чувствует себя такой одинокой.",
              en: "{{You might talk to her. She feels so lonely.}}",
            },
            {
              ru: "Будет ли тебе позволено посетить меня сегодня?",
              en: "{{Will you be allowed to visit me today?}}",
            },
            { ru: "Вы могли бы это сделать.", en: "{{You might do it.}}" },
            { ru: "Вы могли бы учиться усерднее.", en: "{{You might study harder.}}" },
            { ru: "Желаю тебе повышения зарплаты!", en: "{{May you get a rise!}}" },
            { ru: "Наши планы могут измениться.", en: "{{Our plans may change.}}" },
          ]}
        />
      </Group>
      <Group>
        <p>Познакомьтесь с новыми словами, которые встречаются в первой части этого урока:</p>
        <VocabList
          items={[
            { en: "irreversible", ru: "необратимый" },
            { en: "destruction", ru: "уничтожение, разрушение" },
            { en: "due to", ru: "в связи с, по причине, из-за, вследствие" },
            { en: "activity", ru: "деятельность" },
            { en: "peril", ru: "опасность, риск" },
            { en: "existence", ru: "существование" },
            { en: "to flow", ru: "течь" },
            { en: "unchecked", ru: "необузданный, непроверенный, неконтролируемый" },
            { en: "heedless", ru: "необдуманный, небрежный" },
            {
              en: "to be heedless of",
              ru: "не заботиться (о чём-то), не обращать внимание (на что-то)",
            },
            { en: "to interlink", ru: "тесно связывать, сцеплять" },
            { en: "deforestation", ru: "гибель лесов" },
            { en: "erosion", ru: "эрозия" },
          ]}
        />
      </Group>
      <Group>
        <p>Познакомьтесь с предложениями, в которых употребляются новые слова:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The process is irreversible, so there's nothing we can do to stop the disaster.",
              ru: "Этот процесс необратимый, так что мы ничего не можем сделать, чтобы остановить катастрофу.",
            },
            {
              en: "It's difficult to say how extensive the destruction will be.",
              ru: "Трудно сказать, насколько большими будут разрушения.",
            },
            {
              en: "Due to unexpected developments the meeting had to be postponed.",
              ru: "В связи с непредвиденными обстоятельствами встречу пришлось отложить.",
            },
            {
              en: "The area has been destroyed due to industrial activity.",
              ru: "Этот район разрушен в связи с промышленной деятельностью.",
            },
            {
              en: "Let's say a prayer for those in peril in the mountains.",
              ru: "Помолимся за тех, кто находится в горах в опасности.",
            },
            {
              en: "The existence of these animals is in danger.",
              ru: "Существованию этих животных угрожает опасность.",
            },
            { en: "The river flows very quickly.", ru: "Река течёт очень быстро." },
            {
              en: "During the war diseases spread unchecked.",
              ru: "Во время войны болезни распространялись беспрепятственно.",
            },
            {
              en: "Heedless of our advice he went for a swim and was nearly drowned.",
              ru: "Несмотря на наш совет, он пошёл поплавать и едва не утонул.",
            },
            {
              en: "These problems are interlinked.",
              ru: "Эти проблемы взаимосвязаны.",
            },
            {
              en: "Deforestation is the result of heedless human activity.",
              ru: "Гибель лесов — результат необдуманной деятельности человека.",
            },
            {
              en: "Is there any chance of preventing soil erosion in this area?",
              ru: "Существует ли шанс предотвращения эрозии почвы в этом районе?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Закрепим употребление новых слов. Дополните ими английские предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Из его раны текла кровь.",
              en: "Blood was {{flowing}} from his wound.",
            },
            {
              ru: "Я боюсь, что это окончательный приговор.",
              en: "I'm afraid this is an {{irreversible}} judgement.",
            },
            {
              ru: "Бесконтрольная торговля оружием увеличивает опасность для всего мира.",
              en: "The {{unchecked}} trade in weapons contributes to the danger for the whole world.",
            },
            {
              ru: "Скажи ему, что он находится в большой опасности.",
              en: "Tell him that he stands in great {{peril}}.",
            },
            {
              ru: "Веришь ли ты в существование Бога?",
              en: "Do you believe in the {{existence}} of God?",
            },
            {
              ru: "Были периоды высокой экономической активности.",
              en: "There were periods of high economic {{activity}}.",
            },
            {
              ru: "В этом случае социальные и экономические факторы взаимосвязаны.",
              en: "In this case the social and economic factors are {{interlinked}}.",
            },
            {
              ru: "Её отсутствие было вызвано болезнью.",
              en: "Her absence was {{due}} to an illness.",
            },
            {
              ru: "Наводнение вызвало большие разрушения.",
              en: "The flood caused great {{destruction}}.",
            },
            {
              ru: "Гибель лесов угрожает многим регионам мира.",
              en: "{{Deforestation}} threatens many parts of the world.",
            },
            {
              ru: "Эта почва была разрушена эрозией.",
              en: "This soil has been destroyed by {{erosion}}.",
            },
            {
              ru: "Ваша деятельность необдумана.",
              en: "Your activity is {{heedless}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Посмотрим теперь, как новые слова используются в первой части текста. Весь текст посвящён
          угрозе будущему нашей планеты вследствие деятельности человека:
        </p>
        <div>
          <p>
            <strong>Irreversible Destruction</strong>
          </p>
          <p>
            Throughout our planet Earth, the danger of irreversible destruction due to human
            activity threatens our future. Not only are the seas in peril but so are the mountains,
            from which the life-giving water we need for our existence flows. Many old people have
            personal memories of the harm done in their countries by unchecked and heedless
            deforestation. A few years ago people around the world became alarmed by the interlinked problems of
            deforestation and soil erosion.
          </p>
        </div>
      </Group>
      <Group>
        <p>Прочтите текст ещё раз, чтобы безошибочно ответить на вопросы:</p>
        <TransExercise
          direction="en-en2"
          items={[
            {
              en: "What threatens our future?",
              en2: "{{The danger of irreversible destruction due to human activity threatens our future.}}",
            },
            {
              en: "What is in peril aside from the seas?",
              en2: "{{The mountains are in peril aside from the seas.}}",
            },
            {
              en: "What personal memories do many old people have?",
              en2: "{{Many old people have personal memories of the harm done in their countries by unchecked and heedless deforestation.}}",
            },
            {
              en: "What did people around the world become alarmed by a few years ago?",
              en2: "{{A few years ago people around the world became alarmed by the interlinked problems of deforestation and soil erosion.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Самостоятельно переведите предложения на русский язык:</p>
        <p>
          Throughout our planet Earth, the danger of irreversible destruction due to human activity
          threatens our future.
        </p>
        <p>
          Not only are the seas in peril but so are the mountains, from which the life-giving water
          we need for our existence flows.
        </p>
        <p>
          Many old people have personal memories of the harm done in their countries by unchecked
          and heedless deforestation.
        </p>
        <p>
          A few years ago people around the world became alarmed by the interlinked problems of deforestation and
          soil erosion.
        </p>
      </Group>
      <Group>
        <p>Переведите словосочетания и части предложений из текста на английский язык:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "на всей нашей планете", en: "{{throughout our planet}}" },
            {
              ru: "опасность необратимых разрушений",
              en: "{{the danger of irreversible destruction}}",
            },
            { ru: "в связи с деятельностью человека", en: "{{due to human activity}}" },
            { ru: "дающая жизнь вода", en: "{{life-giving water}}" },
            {
              ru: "иметь личные воспоминания",
              en: "{{to have personal memories (of)}}",
            },
            {
              ru: "неконтролируемая и необдуманная гибель (вырубка) лесов",
              en: "{{unchecked and heedless deforestation}}",
            },
            { ru: "взаимосвязанные проблемы", en: "{{interlinked problems}}" },
            { ru: "быть чем-то обеспокоенным", en: "{{to become alarmed by}}" },
            { ru: "эрозия почвы", en: "{{soil erosion}}" },
            { ru: "Моря находятся в опасности.", en: "{{The seas are in peril.}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          В грамматической части урока займёмся глаголом <strong>to speak</strong> и выражениями, в
          которых он употребляется.
        </p>

        <p>А теперь выражения с глаголом to speak:</p>
        <ul>
          <li>to speak a foreign language — говорить на иностранном языке</li>
          <li>not to speak a word — не говорить ни слова, не сказать ни слова</li>
          <li>to speak the truth — говорить правду</li>
          <li>
            to speak to someone about something — поговорить с кем-то о чём-то (особенно, если
            кто-то делает что-то плохое)
          </li>
          <li>
            to be on speaking terms with — разговаривать с кем-то (=быть в хороших отношениях)
          </li>
          <li>to speak well/highly of — отзываться хорошо/очень хорошо о (ком-то)</li>
          <li>to speak badly of — говорить плохо о (ком-то)</li>
          <li>to speak for — представлять (кого-то), говорить за (кого-то)</li>
          <li>to speak one's mind — высказывать своё мнение</li>
          <li>to speak the lines of the play — произносить (декламировать) строки произведения</li>
          <li>something speaks to someone — что-то кому-то говорит</li>
          <li>to speak volumes — выражать всё</li>
          <li>something speaks for itself — что-то говорит само за себя</li>
          <li>so to speak — так сказать</li>
          <li>nobody to speak of — некто, о ком не стоит говорить/вспоминать</li>
          <li>nothing to speak of — нечто, о чём не стоит говорить/вспоминать</li>
          <li>not to speak of — не говоря о, не вспоминая о ...</li>
          <li>to be spoken for — быть занятым/зарезервированным</li>
          <li>
            to speak out (against) — говорить откровенно/без обиняков (против чего-то, кого-то),
            протестовать, возражать
          </li>
          <li>
            to speak up (for) — говорить откровенно/без обиняков (за кого-то, что-то), представить
            (дело)
          </li>
          <li>speak up — говорить громче</li>
        </ul>
      </Group>
      <Group>
        <p>
          Познакомьтесь с примерами предложений, в которых встречаются перечисленные выше выражения:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The man in the office spoke fluent English and German.",
              ru: "Мужчина в офисе бегло говорил по-английски и по-немецки.",
            },
            {
              en: "They didn't speak a word when they were in his study.",
              ru: "Они не сказали ни слова, когда находились в его кабинете.",
            },
            {
              en: "I feel obliged to speak the truth.",
              ru: "Я чувствую себя обязанным сказать правду.",
            },
            {
              en: "You must speak to your daughter. She keeps coming late for classes.",
              ru: "Ты должен поговорить со своей дочерью. Она продолжает опаздывать на занятия.",
            },
            {
              en: "I haven't been on speaking terms with my mother for years.",
              ru: "Много лет я не разговариваю с моей матерью.",
            },
            {
              en: "His teachers **speak well of** him.",
              ru: "Его учителя хорошо о нём отзываются.",
            },
            {
              en: "I think I'll **speak for us all** if I say that we all like the idea.",
              ru: "Я думаю, что выскажусь за всех нас, если скажу, что нам нравится эта идея.",
            },
            {
              en: "I'm angry with him and I'm going to **speak my mind**.",
              ru: "Я зол на него и собираюсь высказать своё мнение.",
            },
            {
              en: "In this play I have only five lines to **speak**.",
              ru: "В этой пьесе я должен произнести всего пять строк.",
            },
            {
              en: "This kind of music **speaks to me** more deeply than anything else.",
              ru: "Эта музыка говорит мне гораздо больше, чем что-либо другое.",
            },
            {
              en: "That one gesture **spoke volumes**.",
              ru: "Этот единственный жест сказал о многом.",
            },
            {
              en: "Your behaviour **speaks for itself**.",
              ru: "Твоё поведение говорит само за себя.",
            },
            {
              en: "Did you find anything? - No, **nothing to speak of**.",
              ru: "Ты что-то нашёл? — Нет, ничего, о чём стоит говорить.",
            },
            {
              en: "He will be upset. **Not to speak of** his wife.",
              ru: "Он будет расстроен, не говоря уже о его жене.",
            },
            {
              en: "We're wrong. **Speak for yourself**.",
              ru: "Мы не правы. Говори о себе (досл.: за себя).",
            },
            {
              en: "You can't get that bicycle. It's already **spoken for**.",
              ru: "Ты не можешь получить этот велосипед. Он уже занят.",
            },
            {
              en: "He has **spoken out** against racial discrimination.",
              ru: "Он протестовал против расовой дискриминации.",
            },
            {
              en: "It's high time someone **spoke up** and told the truth.",
              ru: "Самое время, чтобы кто-то, наконец, сказал правду (эти правдивые факты).",
            },
            {
              en: "Could you **speak up**, please?",
              ru: "Ты не мог бы говорить громче?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите предложения на английский язык, используя изученные выражения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я хотел бы говорить на каком-нибудь иностранном языке.",
              en: "{{I wish I could speak a foreign language.}}",
            },
            {
              ru: "Они прошли мимо друг друга, не сказав ни слова.",
              en: "{{They passed each other without speaking a word.}}",
            },
            {
              ru: "Он утверждает, что говорит только правду.",
              en: "{{He claims he only speaks the truth.}}",
            },
            {
              ru: "Я снова с ним разговариваю (нахожусь с ним в хороших отношениях).",
              en: "{{I'm on speaking terms with him again.}}",
            },
            {
              ru: "Почему ты так плохо отзываешься о своих родителях?",
              en: "{{Why do you speak so badly of your parents?}}",
            },
            {
              ru: "Я представляю только себя.",
              en: "{{I'm only speaking for myself.}}",
            },
            {
              ru: "Твоё молчание сказало о многом.",
              en: "{{Your silence spoke volumes.}}",
            },
            {
              ru: "Тот факт, что они не звонили нам так давно, говорит сам за себя.",
              en: "{{The fact that they haven't phoned us for such a long time speaks for itself.}}",
            },
            {
              ru: "Мы не сильны в математике. Говори за себя.",
              en: "{{We're not good at maths. Speak for yourself.}}",
            },
            {
              ru: "Ты разговаривал с кем-нибудь на вечеринке? — Ни с кем, кого стоит вспомнить.",
              en: "{{Did you talk to anybody at the party? - Nobody to speak of.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Обсудим теперь разницу в словах <strong>politics</strong> и <strong>policy</strong>,
          которые могут быть переведены как политика.
        </p>

        <p>
          Обсудим теперь разницу в словах <strong>politics</strong> и <strong>policy</strong>,
          которые могут быть переведены как политика, хотя policy скорее означает тактика
          (действия), в то время как politics — действия политиков, политическая программа.
        </p>
        <p>
          <strong>POLITICS</strong> — политика, действия политиков, политическая программа
        </p>
        <ul>
          <li>national politics — государственная политика</li>
          <li>local politics — местная (региональная) политика</li>
          <li>party politics — партийная политика</li>
          <li>politics of the right — политика правых</li>
          <li>politics of the left — политика левых</li>
        </ul>
        <p>
          <strong>POLICY</strong> — политика, тактика, план действий
        </p>
        <ul>
          <li>the government's policy — политика/план действий правительства</li>
          <li>commercial policy — экономическая (торговая) политика</li>
          <li>economic policy — экономическая политика</li>
          <li>educational policy — политика в области образования</li>
        </ul>
      </Group>
      <Group>
        <p>Познакомьтесь с несколькими примерами предложений, где употребляются данные слова:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He is a student of politics.",
              ru: "Он изучает политические науки (досл.: политику).",
            },
            {
              en: "I must warn you that your policy will lead you nowhere.",
              ru: "Я должен тебя предупредить, что твоя тактика ведёт тебя в никуда.",
            },
            {
              en: "Our new policy is to employ young people.",
              ru: "Наша новая политика заключается в привлечении на работу молодых людей.",
            },
            {
              en: "I take no interest in the government's educational policy.",
              ru: "Я не интересуюсь политикой правительства в области образования.",
            },
            {
              en: "We must work out a new policy.",
              ru: "Мы должны выработать новую тактику действий.",
            },
            {
              en: "National politics is exciting.",
              ru: "Государственная политика захватывающая.",
            },
            {
              en: "I'm not familiar with the politics either of the left or of the right.",
              ru: "Я не знаком с политической программой ни левых, ни правых.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите предложения на английский язык:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Это опасная тактика, но она срабатывает.",
              en: "{{It's a dangerous policy, but it works.}}",
            },
            {
              ru: "Знаешь ли ты политическую программу нашей партии?",
              en: "{{Are you familiar with our party politics?}}",
            },
            {
              ru: "Мне нравится обсуждать политику.",
              en: "{{I like discussing politics.}}",
            },
            {
              ru: "Политика фирмы нуждается в изменениях.",
              en: "{{The firm's policy needs to be changed.}}",
            },
            {
              ru: "Я не согласен с экономической политикой правительства.",
              en: "{{I don't agree with the government's economic policy.}}",
            },
          ]}
        />
      </Group>
    </>
  );
}
