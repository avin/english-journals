import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function IntermediateLesson19Part1() {
  return (
    <>
      <h2>УРОК 19. ЧАСТЬ ПЕРВАЯ</h2>
      <p>Начало этого урока посвятим повторению слов на тему “Погода”.</p>
      <ExerciseSection title="A.">
        <Group>
          <p>
            Дополните предложения следующими словами: 1. gale　2. hail　3. shower　4. ice　5.
            shade　6. dew　7. thunderstorm　8. umbrella　9. road　10. hurricane　11. thaw　12. sunny
            spells
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "После той холодной ночи на траве была роса.",
                en: "After that cold night there was {{dew}} on the grass.",
              },
              {
                ru: "Ураган может вызвать большие разрушения.",
                en: "A {{hurricane}} can cause considerable damage.",
              },
              {
                ru: "Во время прояснений (досл.: солнечных периодов) температура была довольно приятной.",
                en: "During the {{sunny spells}} the temperature was quite pleasant.",
              },
              {
                ru: "Метель затрудняла ходьбу.",
                en: "The {{gale}} made it difficult to walk.",
              },
              {
                ru: "Не стой под деревом во время грозы.",
                en: "Don’t stand under a tree in a {{thunderstorm}}",
              },
              {
                ru: "Мы никогда не ездили (на автомобиле) по такой плохой дороге.",
                en: "We have never driven on such a bad {{road}}",
              },
              {
                ru: "(Этот) Лед еще недостаточно толстый, чтобы по нему ходить.",
                en: "The {{ice}} is not yet thick enough to walk on.",
              },
              {
                ru: "По дороге домой меня настиг ливень.",
                en: "I was caught in a heavy {{shower}} on my way home.",
              },
              {
                ru: "Оставайся в тени, если не хочешь обгореть.",
                en: "Stay in the {{shade}} if you don’t want to get sunburnt.",
              },
              {
                ru: "Она думает, что забыла свой зонт в поезде.",
                en: "She thinks she has left her {{umbrella}} in the train.",
              },
              {
                ru: "Вчера утром шел град.",
                en: "There was {{hail}} yesterday morning.",
              },
              {
                ru: "Оттепель не начиналась до конца месяца.",
                en: "The {{thaw}} did not set in before the end of the month.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Вставьте пропущенные слова в английские предложения:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "В августе погода часто удручающая (очень душно).",
                en: "In August the weather is often {{oppressive}}",
              },
              {
                ru: "Ветер отнёс (досл.: сдул) его шляпу на другую сторону улицы.",
                en: "The wind {{blew}} his hat across the street.",
              },
              {
                ru: "(Эти) Автомобили столкнулись в густом тумане.",
                en: "The cars hit each other in a {{dense}} fog.",
              },
              { ru: "Снег вскоре растаял.", en: "The snow had soon {{melted}}" },
              {
                ru: "Много старых людей умерло во время той суровой зимы.",
                en: "Many old people died during that {{severe}} winter.",
              },
              {
                ru: "Температура медленно падала.",
                en: "The temperature {{dropped}} slowly.",
              },
              {
                ru: "Улицы очень скользкие.",
                en: "The streets are very {{slippery}}.",
              },
              {
                ru: "Когда мы вышли, уже начало моросить.",
                en: "When we left, it had started {{drizzling}}.",
              },
              {
                ru: "Погода здесь очень непостоянная. (досл.: переменчивая)",
                en: "The weather is very {{changeable}} here.",
              },
              {
                ru: "Этой зимой часто было морозно.",
                en: "It has often {{frozen}} this winter.",
              },
              {
                ru: "Опасно управлять автомобилем в тумане.",
                en: "It is {{dangerous}} to drive when there is a fog.",
              },
              { ru: "Вскоре настанет оттепель.", en: "The thaw will soon {{set}} in." },
              {
                ru: "Они нуждались в большем количестве древесины для сжигания.",
                en: "They {{needed}} more wood to burn.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Повторите случаи употребления завершенного прошедшего времени. Переводя предложения на
          английский, вспомните, какие действия или свершившиеся события могут быть выражены этим
          временем:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мы прожили там только месяц, когда умер мой отец.",
              en: "{{We had lived there for only a month, when my father died.}}",
            },
            {
              ru: "Он не помнил, сколько дней не спал.",
              en: "{{He didn’t remember how many days he had not slept.}}",
            },
            {
              ru: "Когда я оторвался от газеты, то увидел, что стало темно.",
              en: "{{When I looked up from my newspaper, I saw that it had become dark.}}",
            },
            {
              ru: "Она рассказала мне, что прочитала это.",
              en: "{{She told me she had read it.}}",
            },
            {
              ru: "В том месяце было три собрания.",
              en: "{{There had been three meetings that month.}}",
            },
            {
              ru: "Город бомбили дважды в течение той недели.",
              en: "{{The town had already been bombed twice that week.}}",
            },
            {
              ru: "Ты же сказала, что напишешь нам, как только приедешь.",
              en: "{{But you said you would write to us as soon as you had arrived.}}",
            },
            {
              ru: "Приятно было прочесть в его письме, что неделю назад он получил новую работу.",
              en: "{{It was good to read in his letter that he had got a new job the week before.}}",
            },
            {
              ru: "Неприятно было услышать, что они уже это продали кому-то другому.",
              en: "{{It was disappointing to hear that they had already sold it to somebody else.}}",
            },
            {
              ru: "Она бы Вам написала, если бы знала Ваш адрес.",
              en: "{{She would have written to you if she had known your address.}}",
            },
            {
              ru: "Он проснулся бы, если бы так много не выпил.",
              en: "{{He would have woken up if he hadn’t drunk so much.}}",
            },
            {
              ru: "Я не знал тогда, что ты это потерял.",
              en: "{{I didn’t know then, that you had lost it.}}",
            },
            {
              ru: "Он сказал мне, что (этот) поэт жил там всю свою жизнь.",
              en: "{{He told me that the poet had lived there all his life.}}",
            },
            {
              ru: "На следующее утро мы увидели, что большинство гостей уехало рано.",
              en: "{{The next morning we saw that most of the guests had left early.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В этом уроке Вам предстоит выучить слова на тему “Медицина”. Прочтите вслух новые
          существительные:
        </p>
        <VocabList
          items={[
            { en: "body", ru: "тело" },
            { en: "mind", ru: "сознание, разум" },
            { en: "stomach", ru: "желудок" },
            { en: "lungs", ru: "легкие" },
            { en: "skull", ru: "череп" },
            { en: "pain", ru: "боль" },
            { en: "throat", ru: "горло" },
            { en: "bone", ru: "кость" },
            { en: "brain", ru: "мозг" },
            { en: "heart", ru: "сердце" },
            { en: "warning", ru: "внимание, предупреждение" },
            { en: "skeleton", ru: "скелет" },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите те же слова в другой последовательности:</p>
        <VocabList
          items={[
            { en: "throat", ru: "горло" },
            { en: "lungs", ru: "легкие" },
            { en: "skeleton", ru: "скелет" },
            { en: "bone", ru: "кость" },
            { en: "body", ru: "тело" },
            { en: "stomach", ru: "желудок" },
            { en: "mind", ru: "сознание, разум" },
            { en: "heart", ru: "сердце" },
            { en: "pain", ru: "боль" },
            { en: "brain", ru: "мозг" },
            { en: "warning", ru: "внимание, предупреждение" },
            { en: "skull", ru: "череп" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Употребим новые существительные в предложениях. Прочтите их вслух, опираясь на
          транскрипцию, и ознакомьтесь с их переводом:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "That looks like a human **skull**.",
              ru: "Это похоже на человеческий череп.",
            },
            {
              en: "We can’t get it out of her **throat**.",
              ru: "Мы не можем достать это из ее горла.",
            },
            {
              en: "He had a **heart** attack.",
              ru: "У него был сердечный приступ.",
            },
            {
              en: "A human being does not only consist of a **body**.",
              ru: "Человек состоит не только из тела.",
            },
            {
              en: "This is the last **warning** I give to you.",
              ru: "Это последнее предупреждение, которое я делаю Вам.",
            },
            {
              en: "The old man’s **mind** is not what it used to be.",
              ru: "Память (этого) старого человека не такая, как была когда-то.",
            },
            {
              en: "Without a **skeleton** a human being wouldn’t be able to stand.",
              ru: "Без скелета человек не мог бы стоять.",
            },
            {
              en: "You breathe air with your **lungs**.",
              ru: "Вы дышите легкими.",
            },
            {
              en: "I feel a **pain** in my leg.",
              ru: "Я чувствую боль в ноге. (У меня болит нога.)",
            },
            {
              en: "What is the name of this **bone**?",
              ru: "Как называется эта кость?",
            },
            {
              en: "The **brain** consists of grey matter.",
              ru: "Мозг состоит из серого вещества.",
            },
            {
              en: "Can you work with a full **stomach**?",
              ru: "Можете ли Вы работать с полным желудком?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь самостоятельно вставьте новые слова в английские предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мозг не может долго жить без кислорода.",
              en: "The {{brain}} cannot live very long without oxygen.",
            },
            {
              ru: "Что-то не в порядке, если Вы не чувствуете никакой боли.",
              en: "There is something wrong when you can’t feel any {{pain}}.",
            },
            {
              ru: "На наши предупреждения не обращали внимания.",
              en: "Our {{warnings}} were not paid attention to.",
            },
            {
              ru: "Вы действительно можете умереть от разрыва сердца?",
              en: "Can you really die of a broken {{heart}}?",
            },
            {
              ru: "Понятно, почему череп должен быть очень твердым.",
              en: "It is clear why the {{skull}} has to be very hard.",
            },
            {
              ru: "Открой рот, чтобы я мог осмотреть твое горло.",
              en: "Open your mouth to let me have a look at your {{throat}}.",
            },
            {
              ru: "Не было времени, чтобы хоронить тела.",
              en: "There was no time to bury the {{bodies}}.",
            },
            {
              ru: "У неё по-прежнему ясный (здравый) ум.",
              en: "She still has an alert {{mind}}.",
            },
            {
              ru: "Его легкие нуждаются в чистом горном воздухе.",
              en: "His {{lungs}} need clear mountain air.",
            },
            {
              ru: "Самые удивительные вещи были найдены в желудке акулы.",
              en: "The strangest things were found in the shark’s {{stomach}}.",
            },
            {
              ru: "Он сказал, что переломает мне все кости.",
              en: "He said he would break every {{bone}} in my body.",
            },
            {
              ru: "Заключенные, которых мы нашли, немногим отличались от скелетов.",
              en: "The prisoners we found were hardly more than {{skeletons}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите новые слова громко и четко, обращая внимание на перевод:</p>
        <VocabList
          items={[
            { en: "healthy", ru: "здоровый" },
            { en: "to warn", ru: "предостеречь, предупреждать" },
            { en: "sore", ru: "больной, болезненный" },
            { en: "dull", ru: "тупой (о боли, зубе); глухой, приглушенный (о звуке)" },
            { en: "to protect", ru: "охранять, защищать" },
            { en: "to pump", ru: "качать, накачивать" },
            { en: "blind", ru: "слепой" },
            { en: "to digest", ru: "переваривать" },
            { en: "stiff", ru: "жесткий, твердый" },
            { en: "to swallow", ru: "глотать" },
            { en: "sound", ru: "здоровый, крепкий, солидный" },
            { en: "to chew", ru: "жевать, грызть" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Прочтите вслух предложения с новыми словами и обратите внимание на их перевод в контексте:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "She has a **sore** throat.",
              ru: "У неё болит горло. (досл.: Она имеет больное горло.)",
            },
            {
              en: "The little boy has **swallowed** a button.",
              ru: "(Этот) Маленький мальчик проглотил пуговицу.",
            },
            {
              en: "Could you help that **blind** man to cross the street?",
              ru: "Могли бы Вы помочь этому слепому мужчине перейти улицу?",
            },
            {
              en: "**Protect** yourself from the cold.",
              ru: "Защитите себя от простуды.",
            },
            {
              en: "The seventy-year-old man still had **sound** teeth.",
              ru: "(Этот) Семидесятилетний мужчина по-прежнему имел крепкие зубы.",
            },
            {
              en: "**Chew** your food well.",
              ru: "Хорошо пережевывайте (свою) пищу.",
            },
            {
              en: "I felt a **dull** pain in my leg.",
              ru: "Я чувствовал тупую боль в ноге.",
            },
            {
              en: "Food takes a number of hours to be **digested**.",
              ru: "Пища должна перевариваться в течение нескольких часов. (досл.: Пища требует нескольких часов для переваривания.)",
            },
            {
              en: "He cannot look round because he has a **stiff** neck.",
              ru: "Он не может оглянуться, так как у него свело шею.",
            },
            {
              en: "I have **warned** you more than once.",
              ru: "Я предупреждал тебя неоднократно.",
            },
            {
              en: "Your heart **pumps** blood through your body.",
              ru: "Ваше сердце перекачивает кровь через все тело.",
            },
            {
              en: "Yours is not a **healthy** way of living.",
              ru: "Ты ведешь нездоровый образ жизни. (досл.: Твой образ жизни нездоровый.)",
            },
          ]}
        />
      </Group>
      <Group>
        <p>В следующем упражнении дополните английские предложения новыми словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Не прикасайся к моей больной руке.",
              en: "Don’t touch my {{sore}} arm.",
            },
            {
              ru: "Прошу предупредить меня вовремя.",
              en: "Please {{warn}} me in time.",
            },
            {
              ru: "Она была здоровой (досл.: выглядела здоровой) молодой девушкой.",
              en: "She was a {{healthy}}-looking young girl.",
            },
            {
              ru: "Это защищено высокими стенами.",
              en: "It is {{protected}} by high walls.",
            },
            {
              ru: "Он имеет солидное предприятие в Киеве.",
              en: "He has a {{sound}} business in Kiev.",
            },
            {
              ru: "Не глотай таких больших кусков!",
              en: "Don’t {{swallow}} such large pieces!",
            },
            {
              ru: "Много воды нужно было выкачать из подвалов.",
              en: "A lot of water had to be {{pumped}} out of the cellars.",
            },
            {
              ru: "Некоторые виды пищи перевариваются легче других.",
              en: "Some foods are {{digested}} more easily than others.",
            },
            {
              ru: "Вам следует прожевать это перед глотанием.",
              en: "You should {{chew}} it before swallowing.",
            },
            {
              ru: "Она не видит: родилась слепой.",
              en: "She can’t see: she was born {{blind}}.",
            },
            {
              ru: "Я не знал, откуда шел этот приглушенный звук.",
              en: "I didn’t know where the {{dull}} sound came from.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Обогатим наши знания об инфинитивных конструкциях в английском языке.</p>
        <p>
          <em>
            Конструкция “<strong>дополнение + инфинитив без частицы to</strong>” применяется:
          </em>
        </p>
        <p>
          <em>1. После глаголов, выражающих ощущения:</em>{" "}
          <strong>to feel, to hear, to see:</strong>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I **felt** __somebody touch__ my face.",
              ru: "Я почувствовал, что кто-то прикоснулся к моему лицу.",
            },
            {
              en: "She **heard** __him walk__ across the room.",
              ru: "Она слышала, как он ходил по комнате.",
            },
            {
              en: "We **saw** __them enter__ the shop.",
              ru: "Мы видели, как они входили в магазин.",
            },
          ]}
        />
        <p>
          <em>
            2. После глагола <strong>to make</strong> в значении{" "}
            <strong>вызывать, порождать, причинять, принуждать, велеть:</strong>
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The pain **made** __the girl cry__.",
              ru: "Боль заставила девочку плакать.",
            },
            {
              en: "He **made** __me do__ all the work.",
              ru: "Он заставил меня выполнить всю работу.",
            },
          ]}
        />
        <p>
          <em>
            3. После глагола <strong>to have</strong> в значении{" "}
            <strong>велеть, приказывать:</strong>
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Have** __him deliver__ it before six.",
              ru: "Прикажи ему доставить это до шести часов.",
            },
          ]}
        />
        <p>
          <em>
            4. После глагола <strong>to let</strong> в значении{" "}
            <strong>разрешать, позволять:</strong>
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Let** __me drive__ the car, please.",
              ru: "Позволь мне вести автомобиль.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            После глаголов, выражающих чувства и ощущения: <strong>to feel, to hear, to see</strong>
            , - возможно также употребление конструкции “
            <strong>дополнение + причастие настоящего времени</strong>”. В этом случае существенным
            является продолжительность действия, а не его завершение. В русском языке в этом случае
            сразу после дополнения употребляют глаголы несовершенного вида в прошедшем или настоящем
            времени.
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I **felt** something __creeping__ on my hand.",
              ru: "Я чувствовал, как что-то ползет по моей руке.",
            },
            {
              en: "She **heard** him __singing__ a tune.",
              ru: "Она слышала, как он напевал какой-то мотив.",
            },
            {
              en: "We **saw** them __coming__ downstairs.",
              ru: "Мы видели, как они шли вниз по лестнице.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Сравните два предложения:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I **saw** him **cross** the street.",
              ru: "Я видел, как он перешел улицу.",
            },
            {
              en: "I **saw** him **crossing** the street.",
              ru: "Я видел, как он переходил улицу.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            После глаголов, выражающих ощущения, может также следовать придаточное предложение, чаще
            всего после союза <strong>that　что:</strong>
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I **feel** __that__ it would be wrong to do that.",
              ru: "Я чувствую, *что* было бы неверно делать это.",
            },
            {
              en: "He has **heard** __that__ they are gone.",
              ru: "Он слышал, *что* они уехали.",
            },
            {
              en: "I **see** now __that__ it can’t be done.",
              ru: "Сейчас я вижу, *что* этого нельзя сделать.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Глаголы <strong>to see, to hear</strong> могут выступать в конструкции “
            <strong>дополнение + причастие прошедшего времени</strong>” и выражать страдательный
            залог:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I **heard** it __sung__ a long time ago.",
              ru: "Я слышал, как это пелось много лет назад.",
            },
            {
              en: "We **saw** the luggage __taken away__.",
              ru: "Мы видели, как забрали этот багаж.",
            },
          ]}
        />
        <p>
          <em>
            К этому же правилу относится уже известный Вам случай употребления конструкции “
            <strong>to have + дополнение + причастие прошедшего времени</strong>”:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I shall **have** __it repaired__.",
              ru: "Я отдам это в ремонт (досл.: отремонтирую, но не сам).",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Закрепите новые грамматические правила, выполнив упражнение. Переведите предложения на
          английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Ты можешь даже не чувствовать, что мотор работает.",
              en: "{{You can’t even feel the engine running.}}",
            },
            {
              ru: "Мы услышали, как они остановились перед нашей дверью.",
              en: "{{We heard them stop in front of our door.}}",
            },
            {
              ru: "Я увидел, что он появился снова через полчаса.",
              en: "{{I saw him appear again after half an hour.}}",
            },
            {
              ru: "Слышали ли Вы, что представление было отложено?",
              en: "{{Have you heard that the performance has been postponed?}}",
            },
            {
              ru: "Разве ты не видишь, что это не имеет смысла?",
              en: "{{Can’t you see it’s no use?}}",
            },
            {
              ru: "Мы видели, как они обгоняли одну машину за другой.",
              en: "{{We saw them overtaking one car after another.}}",
            },
            {
              ru: "Он слышал, как она играла на пианино.",
              en: "{{He heard her playing the piano.}}",
            },
            {
              ru: "Я почувствовал, как она коснулась моей руки, когда я слушал речь.",
              en: "{{I felt her touching my hand while I was listening to the speech.}}",
            },
            {
              ru: "Она видела, как ребенок был сбит автомобилем.",
              en: "{{She saw the child run over by a car.}}",
            },
            { ru: "Мне только что это починили.", en: "{{I have just had it repaired.}}" },
            {
              ru: "Мы заставили его признаться во всем.",
              en: "{{We made him confess everything.}}",
            },
            {
              ru: "Попроси его, пожалуйста, закрыть окна.",
              en: "{{Please have him close the windows.}}",
            },
            {
              ru: "Позволь мне на это взглянуть.",
              en: "{{Let me have a look at it.}}",
            },
            {
              ru: "Я слышала, как вчера упоминалось его имя.",
              en: "{{I heard his name mentioned yesterday.}}",
            },
            {
              ru: "Мы видели, как взлетал самолет.",
              en: "{{We saw the plane take off.}}",
            },
          ]}
        />
      </Group>
    </>
  );
}
