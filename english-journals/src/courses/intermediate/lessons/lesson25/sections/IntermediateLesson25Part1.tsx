import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function IntermediateLesson25Part1() {
  return (
    <>
      <h2>УРОК 25. ЧАСТЬ ПЕРВАЯ</h2>
      <p>Новый урок начнем с повторения слов, связанных с сельским хозяйством.</p>
      <ExerciseSection title="A.">
        <Group>
          <p>Дополните английские предложения одним из следующих слов:</p>
          <p>
            1. barley　2. seed　3. agriculture　4. pasture　5. farmhands　6. plough　7. furrows　8.
            tractor　9. corn　10. grain　11. barn　12. cows
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "В тракторе не осталось ни капли топлива.",
                en: "There was no fuel left in the {{tractor}}.",
              },
              {
                ru: "Ячмень применяется при производстве пива.",
                en: "{{Barley}} is used in making beer.",
              },
              {
                ru: "Сельхозрабочие заняты уборкой урожая.",
                en: "The {{farmhands}} are busy harvesting.",
              },
              {
                ru: "На пастбище много пасущихся животных.",
                en: "The {{pasture}} is full of grazing animals.",
              },
              {
                ru: "Будет построен еще один большой амбар.",
                en: "Another large {{barn}} will be built.",
              },
              {
                ru: "Много людей зарабатывает на жизнь сельским хозяйством.",
                en: "Many people earn a living in {{agriculture}}.",
              },
              {
                ru: "Песчинка (досл.: зерно песка) очень маленькая.",
                en: "A {{grain}} of sand is very small.",
              },
              {
                ru: "Мы применяем только самое лучшее зерно.",
                en: "We use the best {{seed}} only.",
              },
              {
                ru: "Ячмень является одной из разновидностей зерновых.",
                en: "Barley is one of many kinds of {{corn}}.",
              },
              {
                ru: "Коровы важны для животноводства.",
                en: "{{Cows}} are important in cattle farming.",
              },
              {
                ru: "Мы должны будем купить новый плуг.",
                en: "We shall have to buy a new {{plough}}.",
              },
              {
                ru: "Как ты можешь делать такие прямые борозды?",
                en: "How can you make the {{furrows}} so straight?",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Дополните английские предложения недостающими словами:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Этот сельскохозяйственный журнал читается большим количеством фермеров.",
                en: "This {{agricultural}} magazine is read by many farmers.",
              },
              { ru: "Урожай снова не удался.", en: "The crop has {{failed}} again." },
              {
                ru: "Эта почва достаточно плодородная.",
                en: "The soil is {{fertile}} enough.",
              },
              { ru: "Подоила ли ты коров?", en: "Have you {{milked}} the cows?" },
              {
                ru: "Эту работу необходимо делать регулярно.",
                en: "This job has to be done {{regularly}}.",
              },
              {
                ru: "После пастбища коровы ложатся на траву.",
                en: "After {{grazing}} the cows lie down on the grass.",
              },
              {
                ru: "Эти животные, по-моему, выглядят здоровыми.",
                en: "Those animals look {{healthy}} to me.",
              },
              {
                ru: "Мы еще не собрали весь урожай.",
                en: "We haven’t yet {{harvested}} all the crops.",
              },
              {
                ru: "Здесь есть все сельхозрабочие, кроме одного.",
                en: "All the farmhands {{except}} one are here.",
              },
              {
                ru: "Это не может храниться в одном амбаре.",
                en: "It cannot be {{stored}} in one barn.",
              },
              {
                ru: "Невозможно собирать это раньше.",
                en: "It is not {{possible}} to harvest it any earlier.",
              },
              {
                ru: "Ячмень вскоре должен быть посеян.",
                en: "The barley ought to be {{sown}} soon.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          В очередном упражнении мы возвращаемся к употреблению причастия настоящего времени.
          Переведите предложения на английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Положив трубку, через минуту он вышел из комнаты.",
              en: "{{Hanging up after a minute he left the room.}}",
            },
            {
              ru: "Закончив письмо, она положила ручку и встала.",
              en: "{{Finishing her letter she put down her pen and rose from her seat.}}",
            },
            {
              ru: "Посмотрев номер в телефонном справочнике, он позвонил.",
              en: "{{Looking up a number in the directory he made a call.}}",
            },
            {
              ru: "На другой стороне улицы я увидел мужчину, отсылающего письмо. (который отсылал письмо)",
              en: "{{Across the street I saw a man mailing a letter.}}",
            },
            {
              ru: "Людей, страдающих этой болезнью, уже нельзя вылечить.",
              en: "{{People suffering from that disease are beyond curing.}}",
            },
            {
              ru: "Так как пациент выздоравливал быстро, мы перестали волноваться.",
              en: "{{The patient recovering rapidly we stopped worrying.}}",
            },
            {
              ru: "Так как рабочие угрожали забастовкой, работодатели уступили.",
              en: "{{The labourers threatening to go on strike, the employers yielded.}}",
            },
            {
              ru: "Несмотря на то, что много людей осталось дома, чтобы смотреть телепередачу, моя жена и я пошли за покупками.",
              en: "{{Many people staying at home to watch the telecast, my wife and myself went shopping.}}",
            },
            {
              ru: "Падали первые капли дождя, а нам предстояло еще пройти какое-то расстояние.",
              en: "{{The first drops of rain falling, we still had some distance to go.}}",
            },
            {
              ru: "В витринах магазинов было выставлено много прекрасных вещей, а у нее не было денег на покупки (досл.: чтобы тратить).",
              en: "{{The shop windows displaying all kinds of beautiful things, she had no money to spend.}}",
            },
            {
              ru: "Когда ушли последние гости, осталось только три бутылки.",
              en: "{{The last guests leaving there were only three bottles left.}}",
            },
            {
              ru: "Когда взошло солнце, мы увидели, что пейзаж изменился.",
              en: "{{The sun rising, we saw that the landscape changed.}}",
            },
            {
              ru: "Когда водитель пожаловался, что зарабатывает очень мало, я решил заплатить ему вдвое больше (досл.: дать ему двойную плату).",
              en: "{{The driver complaining that he earned so little I decided to give him double the fare.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Представим первую группу новых слов, связанных с медицинской тематикой. Прочтите их
          громко, обращая внимание на произношение и перевод:
        </p>
        <VocabList
          items={[
            { en: "food poisoning", ru: "пищевое отравление" },
            { en: "heart attack", ru: "сердечный удар, приступ, инфаркт" },
            { en: "infirmity", ru: "немощь, дряхлость, слабость" },
            { en: "hearing aid", ru: "слуховой аппарат" },
            { en: "ulcer", ru: "язва, нарыв" },
            { en: "rash", ru: "сыпь" },
            { en: "mixture", ru: "микстура, смесь" },
            { en: "first aid", ru: "первая помощь" },
            { en: "victim", ru: "жертва" },
            { en: "scratch", ru: "царапина" },
            { en: "stroke", ru: "кровоизлияние в мозг" },
            { en: "hearing", ru: "слух" },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь в другом порядке:</p>
        <VocabList
          items={[
            { en: "mixture", ru: "микстура, смесь" },
            { en: "ulcer", ru: "язва, нарыв" },
            { en: "food poisoning", ru: "пищевое отравление" },
            { en: "first aid", ru: "первая помощь" },
            { en: "rash", ru: "сыпь" },
            { en: "stroke", ru: "кровоизлияние в мозг" },
            { en: "infirmity", ru: "немощь, дряхлость, слабость" },
            { en: "heart attack", ru: "сердечный удар, приступ, инфаркт" },
            { en: "scratch", ru: "царапина" },
            { en: "hearing", ru: "слух" },
            { en: "victim", ru: "жертва" },
            { en: "hearing aid", ru: "слуховой аппарат" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Добавим еще одно выражение со словом <strong>scratch</strong>:
        </p>
        <VocabList items={[{ en: "to start from scratch", ru: "начать с самого начала" }]} />
      </Group>
      <Group>
        <p>Используем новые слова в предложениях. Читайте громко, обращая внимание на перевод:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "My **hearing** isn’t so good as it used to be.",
              ru: "Мой слух не такой хороший, как когда-то.",
            },
            {
              en: "Whatever I do, this **rash** won’t disappear.",
              ru: "Что я ни делаю, а эта сыпь не исчезает.",
            },
            {
              en: "Some of the **victims** are people we know.",
              ru: "Некоторые из жертв — это люди, которых мы знаем.",
            },
            {
              en: "Her **ulcer** is causing her a lot of trouble.",
              ru: "(Ее) нарыв доставляет ей много беспокойства.",
            },
            {
              en: "Poor eyesight is an **infirmity** of old age.",
              ru: "Плохое зрение — это слабость пожилого возраста.",
            },
            {
              en: "This is his third **stroke** already.",
              ru: "Это уже его третье кровоизлияние в мозг.",
            },
            {
              en: "If you eat this you risk **food poisoning**.",
              ru: "Если ты съешь это, то рискуешь получить пищевое отравление.",
            },
            {
              en: "He had nothing worse than a few **scratches**.",
              ru: "Кроме нескольких царапин, он не получил никаких повреждений.",
            },
            {
              en: "Take this **mixture** twice a day.",
              ru: "Принимай эту микстуру дважды в день.",
            },
            {
              en: "A **hearing aid** may help you.",
              ru: "Слуховой аппарат может тебе помочь.",
            },
            {
              en: "You may have a **heart attack** without knowing it.",
              ru: "Можно иметь инфаркт, не подозревая об этом.",
            },
            {
              en: "The man was given **first aid**.",
              ru: "Мужчине была оказана первая помощь.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Дополните английские предложения недостающими словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Моя язва удерживает меня от употребления жирных блюд.",
              en: "My {{ulcer}} prevents me from eating fatty foods.",
            },
            {
              ru: "Эта микстура имеет ужасный вкус.",
              en: "This {{mixture}} tastes horrible.",
            },
            {
              ru: "Знаешь ли ты, что вызывает эту сыпь?",
              en: "Do you know what causes this {{rash}}?",
            },
            {
              ru: "После сердечного удара он никогда уже не был таким человеком, как раньше.",
              en: "After his {{heart attack}} he’s never been his old self again.",
            },
            {
              ru: "У нее вскоре может произойти очередное кровоизлияние в мозг.",
              en: "She may have another {{stroke}} before long.",
            },
            {
              ru: "Первая помощь пришла к нему слишком поздно.",
              en: "{{First aid}} came too late for him.",
            },
            {
              ru: "Не говори это при моем отце (досл.: в пределах слышимости моего отца).",
              en: "Don’t say that within my father’s {{hearing}}.",
            },
            {
              ru: "Был ли ты когда-нибудь жертвой кражи?",
              en: "Have you ever been a {{victim}} of theft?",
            },
            {
              ru: "Пищевое отравление может сделать тебя очень больным.",
              en: "{{Food poisoning}} can make you very ill.",
            },
            {
              ru: "Современный слуховой аппарат очень маленький.",
              en: "A modern {{hearing aid}} is very small.",
            },
            {
              ru: "Нелегко признать свои слабости.",
              en: "Accepting one’s {{infirmities}} is not easy.",
            },
            {
              ru: "Мы снова должны будем начать сначала.",
              en: "We shall have to start from {{scratch again}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите вслух очередные новые слова, обращая внимание на правильное произношение:</p>
        <VocabList
          items={[
            { en: "audible", ru: "слышимый" },
            { en: "to scratch", ru: "(по)царапать" },
            { en: "paralysed", ru: "парализованный" },
            { en: "to render", ru: "оказывать (помощь), причинить, приводить (к чему-либо)" },
            { en: "inaudible", ru: "неслышимый" },
            { en: "to sprain", ru: "вывихнуть, растянуть связки" },
            { en: "to stroke", ru: "гладить, ласкать" },
            { en: "pale", ru: "бледный" },
            { en: "to bandage", ru: "перевязывать, бинтовать" },
            { en: "hearty", ru: "сердечный, солидный, обильный" },
            { en: "to limp", ru: "хромать, прихрамывать" },
            { en: "to squint", ru: "косить (глазами), посмотреть искоса" },
          ]}
        />
      </Group>
      <Group>
        <p>Используем новые слова в предложениях. Читайте их вслух:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The cat has **scratched** me.",
              ru: "Этот кот меня поцарапал.",
            },
            {
              en: "After a **hearty meal** they felt better.",
              ru: "После обильной еды они почувствовали себя лучше.",
            },
            {
              en: "The mother kept **stroking** the child’s hair.",
              ru: "Мама непрерывно гладила волосы ребенка.",
            },
            {
              en: "That boy **squints** badly.",
              ru: "Тот мальчик сильно косит глазами.",
            },
            {
              en: "I can’t **bandage** my arm very well myself.",
              ru: "Я не могу сам хорошо перевязать себе руку.",
            },
            {
              en: "At the end of winter most people look **pale**.",
              ru: "В конце зимы большинство людей выглядят бледными.",
            },
            {
              en: "I **limped** from the scene of the accident.",
              ru: "Я похромал с места происшествия.",
            },
            {
              en: "The **stroke** left her completely paralysed.",
              ru: "Кровоизлияние в мозг полностью ее парализовало.",
            },
            {
              en: "Why did nobody **render** first aid?",
              ru: "Почему никто не оказал первую помощь?",
            },
            {
              en: "The actors’ voices have to be **audible** even in the back rows.",
              ru: "Голоса актеров должны быть слышны даже в последних рядах.",
            },
            {
              en: "She has **sprained** her ankle.",
              ru: "Она растянула себе лодыжку.",
            },
            {
              en: "Her soft voice was almost **inaudible** to me.",
              ru: "Ее мягкий голос был мне почти не слышен.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Выполните упражнение, дополнив английские предложения недостающими словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Им был оказан сердечный прием.",
              en: "They were given a {{hearty}} welcome.",
            },
            {
              ru: "Сам доктор это перевязывал.",
              en: "The doctor himself has {{bandaged}} it.",
            },
            { ru: "Коты любят, чтобы их гладили.", en: "Cats like to be {{stroked}}." },
            {
              ru: "Если лодыжка очень болит, то ты, вероятно, ее растянул.",
              en: "If your ankle hurts badly you have probably {{sprained}} it.",
            },
            {
              ru: "Он шел, хромая, далеко позади других.",
              en: "He came {{limping}} far behind the others.",
            },
            {
              ru: "Я слышу, как кот царапается в дверь.",
              en: "I hear the cat {{scratching}} at the door.",
            },
            {
              ru: "Шум привел к тому, что музыка стала неслышной.",
              en: "The noise made the music {{inaudible}}.",
            },
            {
              ru: "Каким бледным ты выглядишь! Хорошо ли ты себя чувствуешь?",
              en: "How {{pale}} you look! Are you all right?",
            },
            {
              ru: "Левая половина ее тела парализована.",
              en: "The left half of her body is {{paralysed}}.",
            },
            {
              ru: "Это привело к тому, что моя работа оказалась бесполезной.",
              en: "This has {{rendered}} my work useless.",
            },
            {
              ru: "Это было слышно только людям в нескольких первых рядах.",
              en: "It was {{audible}} only to the persons in the first few rows.",
            },
            {
              ru: "Косоглазая девочка была осмеяна другими детьми.",
              en: "The {{squinting}} girl was laughed at by other children.",
            },
          ]}
        />
      </Group>
      <p>А теперь несколько грамматических пояснений.</p>
      <Group>
        <p>
          <em>
            Простое прошедшее время можно использовать для описания действия, повторявшегося в
            прошлом, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "In those days we **went** for a walk every day.",
              ru: "В то время мы ежедневно ходили на прогулку.",
            },
            {
              en: "After dinner he always **smoked** a cigarette.",
              ru: "После обеда он всегда курил сигарету.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Прошедшее продолжительное время, как и настоящее продолжительное, используется иногда
            для описания повторяющихся действий. Это позволяет выражать эмоциональное отношение к
            чему-либо (раздражение, нетерпение и т.д).
          </em>
        </p>

        <p>Например:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "My sister **was** __always__ **telling** me what I could and could not do.",
              ru: "Моя сестра всегда мне говорила, что мне можно, а чего нельзя делать.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Используя новые правила, переведите на английский:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "В то время (досл.: дни) она ходила в кино каждую неделю.",
              en: "{{In those days she went to the cinema every week.}}",
            },
            {
              ru: "Моя мама всегда меня критиковала.",
              en: "{{My mother was always finding fault with me.}}",
            },
            {
              ru: "Вечерами мы слушали радио или читали книги.",
              en: "{{In the evenings we listened to the radio or read books.}}",
            },
            {
              ru: "Он всегда пытался заставить меня говорить неправильные вещи.",
              en: "{{He was always trying to make me say wrong things.}}",
            },
            {
              ru: "Так как было близко (досл.: маленькое расстояние), дети всегда ходили в школу пешком.",
              en: "{{As it was a small distance, the children always went to school on foot.}}",
            },
            {
              ru: "Тот учитель всегда жаловался, что я ленивый.",
              en: "{{That teacher was always complaining that I was lazy.}}",
            },
            {
              ru: "После обеда наши родители пили кофе в гостиной.",
              en: "{{After dinner our parents had coffee in the living-room.}}",
            },
            {
              ru: "Те люди всегда говорили о себе.",
              en: "{{Those people were always talking about themselves.}}",
            },
            {
              ru: "Она всегда откладывала дела на следующий день.",
              en: "{{She was always postponing things till the next day.}}",
            },
            {
              ru: "В то время люди никогда не тратили больше, чем зарабатывали.",
              en: "{{In those times people never spent more than they earned.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В английском языке существительные часто выполняют функции прилагательных. При этом их
          форма не меняется.
        </p>
        <p>Вот примеры:</p>
        <VocabList
          items={[
            { en: "the kitchen table", ru: "кухонный стол" },
            { en: "country life", ru: "деревенская жизнь" },
            { en: "the ground floor", ru: "первый этаж" },
            { en: "a baby daughter", ru: "маленькая дочь" },
            { en: "an office job", ru: "офисная работа" },
            { en: "the morning paper", ru: "утренняя газета" },
            { en: "a bicycle wheel", ru: "велосипедное колесо" },
            { en: "spring cleaning", ru: "генеральная уборка" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>Имена собственные тоже могут выполнять функции прилагательных, например:</em>
        </p>
        <VocabList
          items={[
            { en: "the Kiev museums", ru: "киевские музеи" },
            { en: "the London docks", ru: "лондонские доки" },
            { en: "the Amsterdam canals", ru: "амстердамские каналы" },
            { en: "the Paris traffic", ru: "парижское уличное движение" },
            { en: "the Ivanov family", ru: "семья Ивановых" },
            { en: "the Berlin Wall", ru: "Берлинская стена" },
            { en: "North Sea oil", ru: "нефть Северного Моря (североморская нефть)" },
            { en: "a Boeing airliner", ru: "пассажирский самолет Боинга" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Большинство существительных, которые обозначают названия разных материалов, тоже могут
            использоваться в качестве прилагательных без изменения формы, например:
          </em>
        </p>
        <VocabList
          items={[
            { en: "a gold watch", ru: "золотые часы" },
            { en: "a silver coin", ru: "серебряная монета" },
            { en: "a silk dress", ru: "шелковое платье" },
            { en: "a plastic bag", ru: "пластиковая сумка" },
            { en: "a linen sheet", ru: "льняная простыня" },
            { en: "an iron tool", ru: "железный инструмент" },
            { en: "a glass ash-tray", ru: "стеклянная пепельница" },
            { en: "a steel door", ru: "стальная дверь" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Познакомимся с некоторыми словосочетаниями, которые часто используются в повседневной
          речи. Читайте вслух:
        </p>
        <VocabList
          items={[
            { en: "I’ve got a splitting headache.", ru: "У меня ужасная головная боль." },
            { en: "She is down with a flu.", ru: "Она больна гриппом." },
            { en: "I’ll be down in a minute.", ru: "Я спущусь вниз через минуту." },
            { en: "Let’s hope for the best.", ru: "Будем надеяться на лучшее." },
            { en: "He’s got a slight headache.", ru: "У него немного болит голова." },
            { en: "This is a great improvement.", ru: "Это большое улучшение." },
            { en: "She was scared out of her wits.", ru: "Она лишилась чувств от страха." },
            { en: "The situation is rather hopeless.", ru: "Ситуация скорее безнадежная." },
            { en: "They inquired after your health.", ru: "Они интересовались твоим здоровьем." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Последнее упражнение этой части урока посвящено повторению новых грамматических правил.
          Переведите предложения на английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Этому офисному зданию пятьдесят лет.",
              en: "{{This office building is fifty years old.}}",
            },
            {
              ru: "Он любит гулять деревенскими тропинками.",
              en: "{{He likes walking along country lanes.}}",
            },
            {
              ru: "Она не может привыкнуть к городской жизни.",
              en: "{{She cannot get used to town life.}}",
            },
            {
              ru: "Я встретил его во время одной из моих дневных прогулок.",
              en: "{{I met him during one of my afternoon walks.}}",
            },
            {
              ru: "Подписался ли ты на какую-нибудь вечернюю газету?",
              en: "{{Have you subscribed to any evening paper?}}",
            },
            { ru: "Полтава — мой родной город.", en: "{{Poltava is my home town.}}" },
            {
              ru: "Мы позавтракали в нашем гостиничном номере.",
              en: "{{We had breakfast in our hotel room.}}",
            },
            {
              ru: "Как тебе нравится наша новая садовая мебель?",
              en: "{{How do you like our new garden furniture?}}",
            },
            {
              ru: "Давай выпьем кофе в больничном кафе.",
              en: "{{Let’s have coffee in the hospital restaurant.}}",
            },
            {
              ru: "Будет ли Вам нужен перронный билет?",
              en: "{{Will you need a platform ticket?}}",
            },
            {
              ru: "Видели ли Вы когда-нибудь роттердамские доки?",
              en: "{{Have you ever seen the Rotterdam docks?}}",
            },
            {
              ru: "Население Берлина не спало из-за круглосуточной бомбежки.",
              en: "{{The Berlin population was kept awake by day-and-night bombing.}}",
            },
            {
              ru: "Те серебряные тарелки стоили мне целого состояния.",
              en: "{{Those silver plates have cost me a fortune.}}",
            },
            { ru: "Помни о стеклянной двери!", en: "{{Mind the glass door!}}" },
            {
              ru: "Действительно ли детям нравятся эти пластмассовые игрушки?",
              en: "{{Do children really like these plastic toys?}}",
            },
            {
              ru: "Киевские газеты сегодня не выйдут.",
              en: "{{The Kiev papers will not appear today.}}",
            },
            {
              ru: "Такой шелковый галстук слишком дорогой для меня.",
              en: "{{Such a silk tie is too expensive for me.}}",
            },
            {
              ru: "Улицы Лондона заполнены кэбами (такси).",
              en: "{{The London streets are full of cabs.}}",
            },
            {
              ru: "Фабрики Швайнфурта сильно бомбились в 1943 году.",
              en: "{{The Schweinfurt factories were heavily bombed in 1943.}}",
            },
            {
              ru: "У моей мамы никогда не было золотого ожерелья.",
              en: "{{My mother has never had a gold necklace.}}",
            },
          ]}
        />
      </Group>
    </>
  );
}
