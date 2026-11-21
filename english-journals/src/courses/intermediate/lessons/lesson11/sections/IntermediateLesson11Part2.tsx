import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function IntermediateLesson11Part2() {
  return (
    <>
      <h2>УРОК 11. ЧАСТЬ ВТОРАЯ</h2>
      <ExerciseSection title="А.">
        <Group>
          <p>Дополните предложения одним из данных слов.</p>
          <p>
            1. tram　2. bank　3. flower　4. stamp　5. calendar　6. ticket　7. tram stop　8. bus
            stop　9. novel　10. secretary　11. telephone　12. purse
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Твоя сестра все еще хочет быть секретарем?",
                en: "Does your sister still want to be a {{secretary}}?",
              },
              {
                ru: "В этом календаре прекрасные картинки.",
                en: "There are beautiful pictures in this {{calendar}}.",
              },
              {
                ru: "Далеко до ближайшей автобусной остановки?",
                en: "Is it far to the nearest {{bus}} stop?",
              },
              {
                ru: "В твоем кошельке было много денег?",
                en: "Was there much money in your {{purse}}?",
              },
              {
                ru: "Я пойду в банк за займом.",
                en: "I’ll go to the {{bank}} for a loan.",
              },
              {
                ru: "Она почти никогда не читает романов.",
                en: "She hardly ever reads {{novels}}.",
              },
              {
                ru: "У тебя есть билеты на завтрашний матч?",
                en: "Have you got the {{tickets}} for tomorrow’s match?",
              },
              {
                ru: "Трамвай опаздывал на всех остановках.",
                en: "The tram was late at all the {{tram}} stops.",
              },
              {
                ru: "Эти цветы прекрасно пахнут.",
                en: "These {{flowers}} smell beautiful.",
              },
              {
                ru: "Он собирается купить марки на (этой) почте.",
                en: "He is going to buy {{stamps}} at the post-office.",
              },
              {
                ru: "Пожалуйста, возьми трубку (досл.: ответь телефону).",
                en: "Will you please answer the {{telephone}}?",
              },
              {
                ru: "Она всегда едет в офис на трамвае.",
                en: "She always goes to the office by {{tram}}.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="В.">
        <Group>
          <p>В каждое английское предложение вставьте пропущенные слова:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Где вы садитесь на (этот) автобус?",
                en: "Where do you {{get}} on the bus?",
              },
              {
                ru: "Мы забыли купить хлеб.",
                en: "We have {{forgotten}} to buy bread.",
              },
              {
                ru: "Они живут рядом с булочной.",
                en: "They live {{next}} to the baker’s.",
              },
              {
                ru: "Посмотри,что я тебе купил.",
                en: "Look what I have {{bought}} for you.",
              },
              {
                ru: "Я выхожу на следующей остановке.",
                en: "I’m {{getting}} off at the next stop.",
              },
              {
                ru: "Давай присядем на минуточку.",
                en: "Let’s {{sit}} down for a minute.",
              },
              { ru: "Постарайся быть здесь рано.", en: "Try to be here {{early}}." },
              {
                ru: "Ты понимаешь, что они поют?",
                en: "Can you understand what they are {{singing}}?",
              },
              {
                ru: "Разве я тебе это еще не показывал?",
                en: "Haven’t I {{shown}} it to you yet?",
              },
              {
                ru: "Я никогда не ложусь спать так поздно.",
                en: "I never go to bed this {{late}}.",
              },
              {
                ru: "(Эта) Лошадь выпила много воды.",
                en: "The horse {{drank}} a lot of water.",
              },
              {
                ru: "Уже слишком поздно пытаться успеть на тот поезд.",
                en: "It’s too late to catch that train {{now}}.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Повторите материал пунктов «Грамматического справочника», указанных на полях, и выполните
          упражнение. Переведите на английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Ты можешь купить что угодно, если это не слишком дорого.",
              en: "{{You can buy anything, if it is not too expensive.}}",
            },
            {
              ru: "Я бы хотел иметь красный, если вы не возражаете.",
              en: "{{I would like to have a red one, if you don’t mind.}}",
            },
            {
              ru: "Какой стул я могу взять? Тот, в углу.",
              en: "{{Which chair can I take? The one in the corner.}}",
            },
            {
              ru: "Разве у них в запасе нет шерстяных?",
              en: "{{Don’t they stock any woollen ones?}}",
            },
            {
              ru: "Большие служат (длятся) дольше.",
              en: "{{The big ones last longer.}}",
            },
            {
              ru: "Ему не нужно одалживать эту книгу.",
              en: "{{He doesn’t have to borrow this book.}}",
            },
            { ru: "У него есть своя собственная.", en: "{{He has his own.}}" },
            {
              ru: "Моя сестра съела одно яблоко, а я съел три.",
              en: "{{My sister ate an apple, and I ate three.}}",
            },
            {
              ru: "Если мою машину еще не починили, я одолжу отцовскую.",
              en: "{{If my car hasn’t been repaired yet, I’ll borrow my father’s.}}",
            },
            {
              ru: "Мы не понимаем, почему все предпочитают эти.",
              en: "{{We don’t understand why everybody prefers these.}}",
            },
            {
              ru: "Ему нравятся деревья, и он хотел бы иметь несколько в своем саду.",
              en: "{{He likes trees and would like to have some in his garden.}}",
            },
            {
              ru: "Первое собрание было самым коротким.",
              en: "{{The first meeting was the shortest.}}",
            },
            { ru: "Мы отдадим это любому.", en: "{{We will give it to anyone.}}" },
            {
              ru: "Пустые можешь выбросить.",
              en: "{{You can throw the empty ones away.}}",
            },
            {
              ru: "Некоторые растения будут расти где угодно.",
              en: "{{Some plants will grow anywhere.}}",
            },
            { ru: "Это радио переносное.", en: "{{This radio is a portable one.}}" },
            {
              ru: "Самые большие яблоки не всегда самые лучшие.",
              en: "{{The biggest apples are not always the best.}}",
            },
            {
              ru: "Можно нам попробовать (примерить) эти?",
              en: "{{Can we try these on?}}",
            },
            {
              ru: "Это не мой велосипед; это (велосипед) моего брата.",
              en: "{{This is not my bicycle; it’s my brother’s.}}",
            },
            {
              ru: "Ты уверен, что ничего не забыл?",
              en: "{{Are you sure you haven’t forgotten anything?}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите вслух новые существительные и их перевод:</p>
        <VocabList
          items={[
            { en: "viewer", ru: "зритель" },
            { en: "channel", ru: "канал" },
            { en: "picture tube", ru: "кинескоп (в старых телевизорах)" },
            { en: "component", ru: "компонент" },
            { en: "contrast", ru: "контраст" },
            { en: "switch", ru: "выключатель" },
            { en: "request programme", ru: "программа по заявкам" },
            { en: "tuner", ru: "тюнер" },
            { en: "subtitles", ru: "субтитры" },
            { en: "listener", ru: "слушатель" },
            { en: "broadcast", ru: "передача, вещание" },
            { en: "volume", ru: "громкость" },
            { en: "button", ru: "кнопка" },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь в другом порядке:</p>
        <VocabList
          items={[
            { en: "tuner", ru: "тюнер" },
            { en: "component", ru: "компонент" },
            { en: "button", ru: "кнопка" },
            { en: "listener", ru: "слушатель" },
            { en: "volume", ru: "громкость" },
            { en: "request programme", ru: "программа по заявкам" },
            { en: "picture tube", ru: "кинескоп (в старых телевизорах)" },
            { en: "switch", ru: "выключатель" },
            { en: "viewer", ru: "зритель" },
            { en: "contrast", ru: "контраст" },
            { en: "channel", ru: "канал" },
            { en: "broadcast", ru: "передача, вещание" },
            { en: "subtitles", ru: "субтитры" },
          ]}
        />
      </Group>
      <Group>
        <p>
          В следующих предложениях использованы новые слова. Прочтите эти предложения вслух, обращая
          внимание на перевод.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "There will be a **request programme** at nine tonight.",
              ru: "Сегодня в девять вечера будет программа по заявкам.",
            },
            {
              en: "My **tuner** is out of order.",
              ru: "Мой тюнер неисправен.",
            },
            {
              en: "There is a weekly **broadcast** in English.",
              ru: "Есть еженедельная программа на английском.",
            },
            {
              en: "After the programme **listeners** were invited to telephone the radio station.",
              ru: "После передачи слушателей попросили звонить на радио по телефону.",
            },
            {
              en: "I can’t understand German films without **subtitles**.",
              ru: "Я не понимаю немецкие фильмы без субтитров.",
            },
            {
              en: "The **picture tube** is still good after eight years.",
              ru: "Эта телевизионная трубка все еще хорошая после 8 лет.",
            },
            {
              en: "Where are these **components** made?",
              ru: "Где производятся эти компоненты?",
            },
            {
              en: "They switched over to another **channel**.",
              ru: "Они переключили на другой канал.",
            },
            {
              en: "This sound **volume** is sufficient for our living-room.",
              ru: "Этот уровень громкости достаточен для нашей гостиной.",
            },
            {
              en: "What is this **button** for?",
              ru: "Для чего эта кнопка?",
            },
            {
              en: "There is too much **contrast** now.",
              ru: "Сейчас слишком контрастно.",
            },
            {
              en: "With this **switch** you can turn it on and off.",
              ru: "Этим выключателем можно включать и выключать это.",
            },
            {
              en: "Twenty million **viewers** watched the programme.",
              ru: "Двадцать миллионов зрителей смотрели эту программу.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Употребите новые слова в следующих предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мне нравится слушать музыку на такой громкости, но моим родителям — нет.",
              en: "I like listening to the music at this {{volume}}, but my parents don’t.",
            },
            {
              ru: "Почему в этом фильме нет субтитров?",
              en: "Why doesn’t this film have {{subtitles}}?",
            },
            {
              ru: "Этот выключатель не работает как следует.",
              en: "This {{switch}} doesn’t work well.",
            },
            {
              ru: "Как много у этого прибора кнопок!",
              en: "How many {{buttons}} there are on this set!",
            },
            {
              ru: "На какой канал ты переключил?",
              en: "What {{channel}} have you switched to?",
            },
            {
              ru: "Он всегда настраивается на передачу по заявкам.",
              en: "He always tunes in to the {{request}} programme.",
            },
            {
              ru: "Если у вас тюнер такого типа, вам нужен усилитель.",
              en: "If you have this kind of {{tuner}}, you need an amplifier.",
            },
            {
              ru: "Зрители не могли поверить своим глазам.",
              en: "The {{viewers}} could not believe their eyes.",
            },
            {
              ru: "С каждой неделей слушателей все больше.",
              en: "There are more {{listeners}} every week.",
            },
            {
              ru: "Эту передачу будут долго помнить.",
              en: "This {{broadcast}} will be remembered for a long time.",
            },
            {
              ru: "Телевизионная трубка в основном состоит из стекла.",
              en: "A {{picture}} tube consists largely of glass.",
            },
            {
              ru: "Детали (компоненты) для телевизоров достать трудно.",
              en: "{{Components}} for television sets are hard to get.",
            },
            {
              ru: "У этого старого телевизора слабая контрастность.",
              en: "There is little {{contrast}} on this old set.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочитайте внимательно новые слова и их перевод:</p>
        <VocabList
          items={[
            { en: "to be addicted", ru: "быть склонным к чему-либо, быть приверженным, привыкать" },
            { en: "to wear out", ru: "изнашивать" },
            { en: "convenient", ru: "удобный" },
            { en: "to control", ru: "контролировать, управлять" },
            { en: "accessible", ru: "доступный" },
            { en: "to turn up", ru: "увеличивать (звук, яркость)" },
            { en: "to turn down", ru: "уменьшать (звук, яркость)" },
            { en: "informed", ru: "информированный" },
            { en: "critical", ru: "критичный, критический" },
            { en: "to interrupt", ru: "прерывать" },
            { en: "commercial", ru: "коммерческий" },
            { en: "to request", ru: "давать заявку, заказывать, просить о чем-то" },
            {
              en: "to broadcast",
              ru: "передавать по радио (телевидению), вещать, вести радиопередачу",
            },
          ]}
        />
        <p>
          Глагол <strong>to broadcast</strong> неправильный. Он имеет следующие формы:{" "}
          <strong>broadcast　broadcast　broadcast</strong>
        </p>
      </Group>
      <Group>
        <p>
          В следующих предложениях использованы новые слова. Прочитайте эти предложения вслух,
          обращая внимание на перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "How do you **control** the volume?",
              ru: "Как регулировать громкость?",
            },
            {
              en: "The programme was **interrupted**.",
              ru: "Программа была прервана.",
            },
            {
              en: "This component has **worn out**.",
              ru: "Эта деталь износилась.",
            },
            {
              en: "Radio and television keep you **informed**.",
              ru: "Радио и телевидение держат вас в курсе событий.",
            },
            {
              en: "What have you **requested**?",
              ru: "Что ты заказывал?",
            },
            {
              en: "**Turn down** the radio, please.",
              ru: "Уменьши звук радио, пожалуйста.",
            },
            {
              en: "Television makes the whole world **accessible** to you.",
              ru: "Телевидение делает весь мир доступным тебе.",
            },
            {
              en: "A portable set is very **convenient**.",
              ru: "Переносной приемник очень удобен.",
            },
            {
              en: "Always be **critical of** the things you hear and see.",
              ru: "Всегда критично относитесь к тому, что вы слышите и видите.",
            },
            {
              en: "They started **broadcasting** in May.",
              ru: "Они начали вещание в мае.",
            },
            {
              en: "There are more and more **commercial** stations.",
              ru: "Есть все больше и больше коммерческих станций.",
            },
            {
              en: "They say it’s easy **to get addicted** to television.",
              ru: "Говорят, легко привыкнуть к телевидению.",
            },
            {
              en: "Could you **turn up** the volume?",
              ru: "Ты можешь усилить звук?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Употребите новые слова в следующих предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мы просим Вас доставить эти усилители поскорее.",
              en: "We {{request}} you to deliver the amplifiers sooner.",
            },
            {
              ru: "Он почти никогда не бывает довольным, так как он ко всему так критичен.",
              en: "He is hardly ever content because he’s so {{critical}} of everything.",
            },
            {
              ru: "Не прерывай меня так часто!",
              en: "Don’t {{interrupt}} me so often!",
            },
            {
              ru: "Те тропические регионы труднодоступны (досл.: не являются легко доступными).",
              en: "Those tropical regions are not easily {{accessible}}.",
            },
            {
              ru: "Телевизионная трубка обычно изнашивается первой.",
              en: "The picture tube usually {{wears}} out first.",
            },
            {
              ru: "Какое время вам наиболее удобно?",
              en: "What time is the most {{convenient}} for you?",
            },
            {
              ru: "Мы не можем управлять погодой.",
              en: "We cannot {{control}} the weather.",
            },
            { ru: "Сделай эту музыку тише!", en: "{{Turn}} the music {{down}}!" },
            {
              ru: "Некоторые люди привыкли к кофе.",
              en: "Some people are {{addicted}} to coffee.",
            },
            {
              ru: "У коммерческих станций больше денег, которые они могут потратить.",
              en: "{{Commercial stations}} have more money to spend.",
            },
            {
              ru: "Когда впервые передали эту программу?",
              en: "When was that programme {{broadcast}} first?",
            },
            {
              ru: "Они обычно хорошо информированы.",
              en: "They are usually well-{{informed}}.",
            },
            {
              ru: "Когда я уйду, ты сможешь опять увеличить громкость.",
              en: "You can {{turn}} the volume {{up}} again when I have left.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Мы уже упоминали, что неопределенное местоимение <strong>every</strong> употребляется
            перед абстрактными существительными в значении <strong>все возможные</strong>:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "There is **every chance** that there will be a live broadcast.",
              ru: "(Есть) Большая вероятность, что будет прямая трансляция.",
            },
            {
              en: "They resemble each other in **every respect**.",
              ru: "Они похожи друг на друга во всех отношениях.",
            },
            {
              en: "I had **every reason** to be disappointed.",
              ru: "У меня были все причины быть разочарованным.",
            },
            {
              en: "We helped him in **every way**.",
              ru: "Мы помогали ему всеми возможными способами.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Неопределенное местоимение <strong>either</strong> всегда относится к двум людям или
          предметам. Оно употребляется как в роли определения существительного, так и без
          последующего существительного в значении:
        </p>
        <p>1) один из двух, не важно какой:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "There are two good films on television; **either of them** will be worth watching.",
              ru: "По телевизору идут два хороших фильма; любой из них стоит посмотреть.",
            },
            {
              en: "**Either parent** can take the child to school.",
              ru: "Любой из родителей сможет отвезти ребенка в школу.",
            },
          ]}
        />
        <p>2) как один, так и другой:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Cars were parked on **either side** of the street.",
              ru: "Машины были припаркованы по обе стороны дороги.",
            },
            {
              en: "Of these two television sets, **either** is excellent, but one has a larger screen.",
              ru: "Из этих двух телевизоров оба отличные, но у одного больший экран.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Неопределенное местоимение <strong>both</strong> (при произношении всегда ударное) имеет
            значение <strong>оба</strong>. Следующее за ним существительное может употребляться как
            без артикля, так и с артиклем <strong>the</strong>. Притяжательное или указательное
            местоимение также ставится после <strong>both</strong>:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Both (the) brothers** live in Moscow.",
              ru: "Оба брата живут в Москве.",
            },
            {
              en: "**Both my daughters** are married.",
              ru: "Мои обе дочери замужем.",
            },
          ]}
        />
        <p>
          <em>
            <strong>Both</strong> может употребляться и без последующего существительного:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He has two sisters. **Both** live in Kyiv.",
              ru: "У него две сестры. Обе (они) живут в Киеве.",
            },
          ]}
        />
        <p>
          <em>
            <strong>Both</strong> выступает также в качестве части составного союза{" "}
            <strong>both...and... как..., так и...; и..., и...; и к тому же</strong>:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Both** my brother **and** I were fired.",
              ru: "Уволили как моего брата, так и меня.",
            },
            {
              en: "I have to buy **both** eggs **and** cheese.",
              ru: "Мне нужно купить как яйца, так и сыр.",
            },
            {
              en: "He is **both** tired **and** hungry.",
              ru: "Он устал и к тому же голоден.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Местоимение <strong>neither</strong>, которое является отрицательным эквивалентом{" "}
            <strong>either</strong>, всегда относится к двум людям или предметам. Оно употребляется
            как в роли существительного, так и в качестве определения к нему в значении{" "}
            <strong>никто, ни один (из двух); ни тот, ни другой</strong>:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Neither parent** knew where the child was.",
              ru: "Ни один из родителей не знал, где ребенок.",
            },
            {
              en: "I asked **two colleagues** of mine, but **neither** could tell me.",
              ru: "Я спросил двух своих коллег, но ни тот, ни другой не мог мне сказать.",
            },
          ]}
        />
        <p>
          <strong>Neither</strong> может стоять в начале предложения, когда мы относим отрицательное
          высказывание к другому предмету. В этом случае сказуемое стоит перед подлежащим.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "His car is not fast. **Neither is mine**.",
              ru: "Его машина не быстрая. И моя тоже.",
            },
            {
              en: "You are not happy. **Neither am I**.",
              ru: "Ты не счастлив. И я тоже.",
            },
            {
              en: "They didn’t remember. **Neither did we**.",
              ru: "Они не помнили. И мы тоже.",
            },
          ]}
        />
        <p>Обратите внимание:</p>
        <ol>
          <li>выделенные слова стоят под ударением;</li>
          <li>
            форма глагола <strong>to be</strong> или вспомогательный глагол первого предложения
            повторяются во втором;
          </li>
          <li>
            слово <strong>neither</strong> выступает здесь в функции наречия <em>также не</em>.
          </li>
        </ol>
      </Group>
      <Group>
        <p>
          Упражнение на этой странице обобщает весь материал урока 11. Переведите на английский:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Все передачи ведутся на английском языке.",
              en: "{{All broadcasts are in English.}}",
            },
            {
              ru: "У всех домиков на нашей улице есть сады.",
              en: "{{All the houses in our street have gardens.}}",
            },
            { ru: "Они все приехали поездом.", en: "{{They have all come by train.}}" },
            {
              ru: "Все детали этого приемника голландского производства.",
              en: "{{All the components in this set are Dutch.}}",
            },
            {
              ru: "Она была тем более счастлива, потому что ее родители тоже там были.",
              en: "{{She was all the happier because her parents were there too.}}",
            },
            {
              ru: "Все это было для нас неожиданным.",
              en: "{{It was all unexpected to us.}}",
            },
            {
              ru: "В каждой из этих машин есть радио.",
              en: "{{Each of these cars has a radio.}}",
            },
            {
              ru: "Каждый из них уже долгое время владеет магазином.",
              en: "{{Each of them has been a shopkeeper for a long time.}}",
            },
            {
              ru: "На каждом окне была белая занавеска.",
              en: "{{Each window had a white curtain.}}",
            },
            {
              ru: "Каждый из них получил по два билета.",
              en: "{{They each got two tickets.}}",
            },
            {
              ru: "Он присутствовал на каждом собрании.",
              en: "{{He was present at every meeting.}}",
            },
            {
              ru: "Каждым ремеслом нужно овладеть.",
              en: "{{Every trade has to be learnt.}}",
            },
            {
              ru: "У нее были все причины злиться.",
              en: "{{She had every reason to be angry.}}",
            },
            {
              ru: "Он удовлетворен во всех отношениях.",
              en: "{{He is content in every respect.}}",
            },
            {
              ru: "Любой из этих двух усилителей может быть использован с твоим тюнером.",
              en: "{{Either of the two amplifiers can be used with your tuner.}}",
            },
            {
              ru: "Они сели по обе стороны стола.",
              en: "{{They took seats at either side of the table.}}",
            },
            {
              ru: "(Эти) Оба брата были столярами.",
              en: "{{Both brothers were carpenters.}}",
            },
            {
              ru: "Оба они были добры и терпеливы.",
              en: "{{They were both kind and patient.}}",
            },
            {
              ru: "Его радио не переносное. И твое тоже нет.",
              en: "{{His radio is not portable. Neither is yours.}}",
            },
            {
              ru: "Мне не понравился ни один из тех двух динамиков.",
              en: "{{I liked neither of the two loudspeakers.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите вслух следующие цепочки слов:</p>
        <p>
          tune - you - new
          <br />
          wear - there - where - pair - hair
          <br />
          request - reception - set - best - sensitive
          <br />
          informed - all - dawn - call - caught
        </p>
      </Group>
    </>
  );
}
