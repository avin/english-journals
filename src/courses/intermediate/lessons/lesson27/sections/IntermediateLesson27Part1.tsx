import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function IntermediateLesson27Part1() {
  return (
    <>
      <h2>УРОК 27. ЧАСТЬ ПЕРВАЯ</h2>
      <p>Вначале повторим слова юридической тематики.</p>
      <ExerciseSection title="A.">
        <Group>
          <p>Дополните английские предложения одним из следующих слов:</p>
          <p>
            1. law　2. crime　3. criminals　4. fine　5. pickpockets　6. burglar　7. burglaries　8.
            thief　9. robbery　10. thefts　11. shoplifters　12. prisoner
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Он совершил серьезное преступление.",
                en: "He has committed a serious {{crime}}.",
              },
              {
                ru: "Растет число автомобильных краж.",
                en: "The number of car {{thefts}} is increasing.",
              },
              { ru: "Карманники любят толпу.", en: "{{Pickpockets}} love crowds." },
              {
                ru: "Вор продал товары, которые украл.",
                en: "The {{thief}} sold the goods he had stolen.",
              },
              {
                ru: "От нас ожидают соблюдения закона.",
                en: "We are expected to obey the {{law}}.",
              },
              {
                ru: "Магазинные воры будут преследоваться в судебном порядке.",
                en: "{{Shoplifters}} will be prosecuted.",
              },
              {
                ru: "Тот заключенный снова сбежал.",
                en: "That {{prisoner}} has escaped again.",
              },
              {
                ru: "Произошло четыре кражи со взломом на той же самой улице.",
                en: "There were four {{burglaries}} in the same street.",
              },
              {
                ru: "Во время того ограбления было убито два человека.",
                en: "Two people were killed in that {{robbery}}.",
              },
              {
                ru: "Я должен был заплатить штраф за слишком быструю езду.",
                en: "I had to pay a {{fine}} for driving too fast.",
              },
              {
                ru: "Не всех преступников наказывают.",
                en: "Not all {{criminals}} are punished.",
              },
              {
                ru: "Взломщику легко было проникнуть в дом.",
                en: "It was easy for the {{burglar}} to get into the house.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Дополните предложения недостающими словами:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Они были жестоко убиты.",
                en: "They had been killed in a {{brutal}} way.",
              },
              {
                ru: "Его приговорили к пяти годам тюрьмы.",
                en: "He was {{sentenced}} to five years in prison.",
              },
              { ru: "Остерегайтесь собаки.", en: "{{Beware}} of the dog." },
              {
                ru: "Полиции не удалось вынудить его сознаться.",
                en: "The police could not make him {{confess}}.",
              },
              {
                ru: "Мужчина по-прежнему повторял, что он не виновен.",
                en: "The man kept on saying he was {{innocent}}.",
              },
              {
                ru: "Будут ли их преследовать в судебном порядке?",
                en: "Will they be {{prosecuted}}?",
              },
              {
                ru: "Очевидно, ты не знаешь, что я имею в виду.",
                en: "You {{obviously}} don’t know what I mean.",
              },
              {
                ru: "Последний из них был арестован три дня спустя.",
                en: "The last of them was {{arrested}} three days later.",
              },
              {
                ru: "Она должна заплатить огромное количество денег.",
                en: "She has to pay an {{outrageous}} amount of money.",
              },
              {
                ru: "Это преступление, вероятно, совершено одним и тем же человеком.",
                en: "This crime was probably {{committed}} by the same person.",
              },
              { ru: "У нее украли кошелек.", en: "She was {{robbed}} of her purse." },
              {
                ru: "У него был виноватый взгляд.",
                en: "He had a {{guilty}} look in his eyes.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          В очередном упражнении повторим некоторые предлоги. Переведите предложения на английский
          язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Было полчаса до захода солнца.",
              en: "{{It was half an hour before sunset.}}",
            },
            {
              ru: "Как ты можешь спать под тремя одеялами?",
              en: "{{How can you sleep under three blankets?}}",
            },
            {
              ru: "Книги были сложены в кипы вдоль одной из стен.",
              en: "{{The books were piled up along one of the walls.}}",
            },
            {
              ru: "Над городом видели странные огни.",
              en: "{{Strange lights were seen over the town.}}",
            },
            {
              ru: "Большая часть работы была выполнена нами.",
              en: "{{Most of the work was done by us.}}",
            },
            {
              ru: "Магазины на другой стороне улицы очень старые.",
              en: "{{The shops across the street are very old.}}",
            },
            {
              ru: "Ты против того, чтобы оказать им финансовую помощь?",
              en: "{{Are you against giving them financial help?}}",
            },
            {
              ru: "Можете ли Вы сделать это ножом?",
              en: "{{Can you do it with a knife?}}",
            },
            {
              ru: "Как далеко от твоего дома до моего?",
              en: "{{How far is it from your house to mine?}}",
            },
            { ru: "Что находится за дверью?", en: "{{What is behind the door?}}" },
            {
              ru: "Я почти ничего не вижу сквозь эти грязные окна.",
              en: "{{I can see hardly anything through these dirty windows.}}",
            },
            {
              ru: "Они скрылись в гостинице.",
              en: "{{They disappeared into the hotel.}}",
            },
            {
              ru: "Как мы можем обойти ту трудность?",
              en: "{{How can we get around that difficulty?}}",
            },
            {
              ru: "Луна движется вокруг Земли.",
              en: "{{The moon moves round the earth.}}",
            },
            {
              ru: "Какое самое короткое расстояние между двумя точками?",
              en: "{{What is the shortest distance between two points?}}",
            },
            {
              ru: "Я оказался среди людей, которых раньше не видел.",
              en: "{{I was among people whom I had not seen before.}}",
            },
            {
              ru: "Они стояли перед зданием почты.",
              en: "{{They were standing in front of the post office.}}",
            },
            {
              ru: "Кто парень, который стоит рядом с тобой?",
              en: "{{Who is the boy standing next to you?}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Изучите новые существительные. Читайте их внимательно, обращая внимание на произношение и
          значение:
        </p>
        <VocabList
          items={[
            { en: "spring", ru: "пружина" },
            { en: "alarm clock", ru: "будильник" },
            { en: "centenarian", ru: "человек ста и более лет, долгожитель" },
            { en: "childhood", ru: "детство" },
            { en: "prediction", ru: "прогноз, предвидение" },
            { en: "perseverance", ru: "настойчивость, упорство" },
            { en: "extent", ru: "размер, мера, степень, диапазон" },
            { en: "prospect", ru: "перспектива" },
            { en: "accomplishment", ru: "достижение, выполнение" },
            { en: "accuracy", ru: "точность, аккуратность" },
            { en: "aspect", ru: "аспект" },
            { en: "extension", ru: "протяженность, расширение" },
          ]}
        />
      </Group>
      <Group>
        <p>Повторите еще раз в другом порядке:</p>
        <VocabList
          items={[
            { en: "centenarian", ru: "человек ста и более лет, долгожитель" },
            { en: "accomplishment", ru: "достижение, выполнение" },
            { en: "perseverance", ru: "настойчивость, упорство" },
            { en: "prediction", ru: "прогноз, предвидение" },
            { en: "alarm clock", ru: "будильник" },
            { en: "prospect", ru: "перспектива" },
            { en: "spring", ru: "пружина" },
            { en: "childhood", ru: "детство" },
            { en: "aspect", ru: "аспект" },
            { en: "accuracy", ru: "точность, аккуратность" },
            { en: "extension", ru: "протяженность, расширение" },
            { en: "extent", ru: "размер, мера, степень, диапазон" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Прочтите предложения, в которых используются новые слова. Обращайте внимание на
          произношение и перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The **extent** of the damage is not yet known.",
              ru: "Размеры повреждения еще неизвестны.",
            },
            {
              en: "That is quite a different **aspect** of the matter.",
              ru: "Это совершенно другой аспект дела.",
            },
            {
              en: "There are four **centenarians** in our town.",
              ru: "В нашем городе (есть) четыре долгожителя.",
            },
            {
              en: "Many modern watches are powered by a battery rather than a **spring**.",
              ru: "Многие современные часы работают от батарейки, а не от пружины.",
            },
            {
              en: "Doing it in so short a time is quite an **accomplishment**.",
              ru: "Выполнение этого за такое короткое время является большим достижением.",
            },
            {
              en: "An **extension** of the road has been necessary for years.",
              ru: "Расширение дороги необходимо уже много лет.",
            },
            {
              en: "Was yours a happy **childhood**?",
              ru: "Было ли ваше детство счастливым?",
            },
            {
              en: "Without an **alarm clock** I won’t wake up in time.",
              ru: "Без будильника я не проснусь вовремя.",
            },
            {
              en: "I admire the **accuracy** of your work.",
              ru: "Я восхищаюсь аккуратностью твоей работы.",
            },
            {
              en: "These **predictions** are not reliable.",
              ru: "Эти прогнозы не заслуживают доверия.",
            },
            { en: "**Prospects** are good.", ru: "Перспективы хорошие." },
            {
              en: "You succeeded because of your **perseverance**.",
              ru: "Ты добился успеха благодаря своему упорству.",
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
              ru: "Есть различные аспекты этого дела.",
              en: "There are different {{aspects}} to this matter.",
            },
            {
              ru: "Расширение в пятьдесят миль будет достаточным.",
              en: "An {{extension}} of fifty miles will be enough.",
            },
            {
              ru: "Является ли детство самым счастливым периодом жизни?",
              en: "Is {{childhood}} the happiest time of life?",
            },
            {
              ru: "Мне нравятся те цифровые будильники.",
              en: "I like those digital {{alarm clocks}}.",
            },
            {
              ru: "Нравится ли тебе перспектива быть старым?",
              en: "Do you like the {{prospect}} of being old?",
            },
            {
              ru: "Эти часы известны своей точностью.",
              en: "These watches are known for their {{accuracy}}.",
            },
            {
              ru: "(Эту) Пружину нужно заменить.",
              en: "The {{spring}} has to be replaced.",
            },
            {
              ru: "Мы ожидаем, что ты проявишь большее упорство.",
              en: "We expect you to show more {{perseverance}}.",
            },
            {
              ru: "Многие его прогнозы сбылись.",
              en: "Many of his {{predictions}} have come true.",
            },
            {
              ru: "Каков диапазон твоих знаний?",
              en: "What is the {{extent}} of your knowledge?",
            },
            {
              ru: "Написание этой книги было его величайшим достижением.",
              en: "Writing this book was his greatest {{accomplishment}}.",
            },
            {
              ru: "Хотя он был долгожителем, он по-прежнему мог бегать так же быстро, как и в двадцать пять лет.",
              en: "Although he was a {{centenarian}}, he could still run as fast as when he was twenty-five.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Изучите очередные новые слова этого урока. Читайте их громко вслух, обращая внимание на
          правильное произношение:
        </p>
        <VocabList
          items={[
            { en: "throughout", ru: "на протяжении всего; повсюду в" },
            { en: "to extend", ru: "расширить, продолжить" },
            { en: "present-day", ru: "современный" },
            { en: "to overhear", ru: "подслушивать" },
            { en: "timely", ru: "своевременный, в нужный момент" },
            { en: "to persevere", ru: "упорно продолжать, стойко добиваться" },
            { en: "temporary", ru: "временный" },
            { en: "to accomplish", ru: "достичь, выполнить" },
            { en: "a week from today", ru: "неделю спустя (после сегодняшнего дня)" },
            { en: "to predict", ru: "предсказывать" },
            { en: "to memorize", ru: "запомнить, выучить наизусть" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Прочтите предложения с новыми словами. Произносите их очень старательно и обращайте
          внимание на перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "They are going **to extend** this railway to the coast.",
              ru: "Они собираются продолжить эту железнодорожную линию до побережья.",
            },
            {
              en: "We owe much to their **timely** help.",
              ru: "Мы во многом обязаны их своевременной помощи.",
            },
            {
              en: "I **overheard** what that man said to his wife.",
              ru: "Я подслушал, что тот мужчина сказал своей жене.",
            },
            {
              en: "Some people **predict** a period of serious unemployment.",
              ru: "Некоторые люди предсказывают период серьезной безработицы.",
            },
            {
              en: "He had enough to eat **throughout** the war.",
              ru: "На протяжении всей войны у него было достаточно еды.",
            },
            {
              en: "The children had **to memorize** a long list of words.",
              ru: "Дети должны были выучить наизусть длинный список слов.",
            },
            {
              en: "This job of mine is only **temporary**.",
              ru: "Эта моя работа только временная.",
            },
            {
              en: "We **persevered** in saying nothing.",
              ru: "Мы упорно продолжали ничего не говорить.",
            },
            {
              en: "They are getting married **a week from today**.",
              ru: "Они поженятся через неделю.",
            },
            {
              en: "This writer gives you a good impression of **present-day** England.",
              ru: "Этот писатель дает тебе хорошее представление о современной Англии.",
            },
            {
              en: "Much has been **accomplished** by the trade unions.",
              ru: "Многое было достигнуто профсоюзами.",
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
              ru: "Своевременный ливень принес столь необходимую воду для полей.",
              en: "A {{timely}} shower brought the much needed water for the fields.",
            },
            {
              ru: "Много вещей, которые запоминаются, вскоре бывают забыты.",
              en: "Many things that are {{memorized}} are soon forgotten.",
            },
            {
              ru: "Те временные меры очень эффективны.",
              en: "Those {{temporary}} measures are very effective.",
            },
            {
              ru: "Она немногого достигла за все те годы.",
              en: "She {{accomplished}} little in all those years.",
            },
            {
              ru: "Через неделю мы выезжаем в Швецию.",
              en: "We’re leaving for Sweden {{a week from today}}.",
            },
            {
              ru: "Упорно продолжай, пока не достигнешь цели.",
              en: "{{Persevere}} until you have reached your goal.",
            },
            {
              ru: "За всю ту неделю до нас дошло немного новостей.",
              en: "{{Throughout}} that week little news reached us.",
            },
            {
              ru: "Расширение этой дороги будет стоить больших денег.",
              en: "{{Extending}} this road will cost a lot of money.",
            },
            {
              ru: "Он не мог удержаться, чтобы не подслушать это.",
              en: "He couldn’t help {{overhearing}} it.",
            },
            {
              ru: "Прогнозируется более низкая процентная ставка.",
              en: "A lower rate of interest is {{predicted}}.",
            },
            {
              ru: "Они бы не узнали современную Украину.",
              en: "They would not recognize {{present-day}} Ukraine.",
            },
          ]}
        />
      </Group>
      <p>
        Грамматика этой части урока будет посвящена обстоятельственным придаточным предложениям{" "}
        <strong>условия, цели и следствия.</strong>
      </p>
      <p>
        <em>
          Вы уже знаете три типа условных придаточных предложений, в которых применяется союз{" "}
          <strong>if если.</strong>
        </em>
      </p>
      <Group>
        <p>
          Кроме союза <strong>if</strong> в обстоятельственных предложениях можно использовать:
        </p>
        <VocabList
          items={[
            { en: "unless", ru: "если не; кроме;" },
            { en: "provided", ru: "при условии, что...;" },
            { en: "in case", ru: "на случай, если...;" },
            { en: "suppose", ru: "допустим; а если; когда бы;" },
          ]}
        />

        <p>Прочтите примеры предложений:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We will have lunch in the garden **unless** it rains.",
              ru: "Мы будем обедать в саду, *если* не будет дождя.",
            },
            {
              en: "They’ll get it on time **provided** you post it now.",
              ru: "Они получат это вовремя, *при условии, что* ты отправишь это сейчас.",
            },
            {
              en: "I will call them **in case** they have forgotten.",
              ru: "Я позвоню им *на случай, если* они забыли.",
            },
            {
              en: "**Suppose** the train is late, what shall we do?",
              ru: "*А если* поезд опоздает, что мы будем делать?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            В обстоятельственных условных предложениях I типа условие выполнимо и реально и
            относится к будущему или настоящему времени.
          </em>
        </p>
        <p>
          <em>
            В предложениях II типа описывается воображаемая или маловероятная ситуация в настоящем
            или будущем. В предложениях III типа речь идёт о ситуации, которая не произошла в
            прошлом.
          </em>
        </p>

        <p>Примеры предложений:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I will buy it **if** it is not too expensive.",
              ru: "Я куплю это, если оно не очень дорогое.",
            },
            {
              en: "**If** this is all you can do with it, it isn’t worth buying.",
              ru: "Если это все, что ты можешь с этим сделать, не стоит этого покупать.",
            },
            {
              en: "He would visit them **if** he knew their address.",
              ru: "Он бы посетил их, если бы знал их адрес.",
            },
            {
              en: "They would have called **if** they had had any further news.",
              ru: "Они бы позвонили, если бы у них были дальнейшие новости.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Переведите предложения на английский язык, используя полученные знания об условных
          придаточных предложениях:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мы вернемся последним поездом, если ты не захочешь уехать раньше.",
              en: "{{We will return by the last train unless you want to leave earlier.}}",
            },
            {
              ru: "Они бы поняли, если бы всё знали.",
              en: "{{They would understand if they knew everything.}}",
            },
            {
              ru: "Если тебе нужна эта книга, то возьми ее.",
              en: "{{If you need this book, take it.}}",
            },
            {
              ru: "Мы поможем тебе при условии, что нам скажут все, что нам нужно знать.",
              en: "{{We will help you provided we are told everything we need to know.}}",
            },
            {
              ru: "А если они не могут отремонтировать автомобиль? Как мы попадем туда вовремя?",
              en: "{{Suppose they can’t repair the car. How are we going to get there on time?}}",
            },
            {
              ru: "Прочти это сначала на случай, если они будут задавать вопросы об этом.",
              en: "{{Read this first in case they ask questions about it.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>В обстоятельственных предложениях цели чаще всего используется конструкция:</p>
        <p>
          <strong>so that + can/will/may</strong> или <strong>so that + could/would/might.</strong>
        </p>
        <p>
          <strong>Can, will, may</strong> применяют в том случае, если основной глагол главного
          предложения употребляется в настоящем, будущем или прошедшем завершенном времени.
        </p>
        <p>
          <strong>Could, would, might</strong> применяют, если основной глагол употреблен в простом
          прошедшем времени.
        </p>
      </Group>
      <Group>
        <p>
          <em>
            В обычной речи после <strong>so that</strong> часто употребляются{" "}
            <strong>can, could, will</strong> и <strong>would</strong>. В этом значении{" "}
            <strong>may</strong> и <strong>might</strong> звучат более формально.
          </em>
        </p>

        <p>Внимательно прочтите примеры предложений:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I __have given__ him the key **so that** he **can** get into the house whenever he likes.",
              ru: "Я дала ему ключ, чтобы он мог войти в дом тогда, когда захочет.",
            },
            {
              en: "He __spoke__ slowly **so that** everybody **would** understand him.",
              ru: "Он говорил медленно, чтобы все его поняли.",
            },
            {
              en: "She __will hide__ the presents **so that** the children **will not** find them.",
              ru: "Она спрячет подарки, чтобы дети их не нашли.",
            },
            {
              en: "A meal __had been__ prepared **so that** we **might** eat before starting on our long journey.",
              ru: "Еда была приготовлена, чтобы мы могли поесть, прежде чем отправиться в наше длинное путешествие.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Союз <strong>in order that</strong> выражает цель и звучит более формально, чем{" "}
            <strong>so that</strong>. После него могут употребляться, например, <strong>can</strong>,{" "}
            <strong>could</strong>, <strong>may</strong> или <strong>might</strong>.
          </em>
        </p>
        <p>
          <em>
            В книжной речи встречается редкая конструкция{" "}
            <strong>lest + should</strong> в значении <strong>чтобы не</strong>. В обычной речи
            используют <strong>so that</strong> с отрицанием.
          </em>
        </p>

        <p>Вот примеры предложений:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Take this knife **in order that** you **may** defend yourself.",
              ru: "Возьми этот нож, чтобы ты мог защитить себя.",
            },
            {
              en: "We left the room **so that** she **could** sleep for a couple of hours.",
              ru: "Мы вышли из комнаты, чтобы она могла поспать пару часов.",
            },
            {
              en: "He had changed his voice **lest** he **should** be recognized. / He had changed his voice **so that** he wouldn’t be recognized.",
              ru: "Он изменил свой голос, чтобы его не узнали.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            В обстоятельственных придаточных предложениях следствия используется союз{" "}
            <strong>so (that)</strong> в значении{" "}
            <strong>а значит, следовательно, так что, что, чтобы</strong> или конструкция{" "}
            <strong>such... that, so... that.</strong>
          </em>
        </p>
        <p>
          <em>
            После слова <strong>such</strong> следует существительное или прилагательное с
            существительным, в то время как после <strong>so</strong> следует прилагательное или
            наречие.
          </em>
        </p>
        <p>
          <em>
            Вместе с <strong>much, many</strong> используется исключительно <strong>so.</strong>
          </em>
        </p>

        <p>Примеры предложений:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The shops were still closed, **so that** I had to wait for half an hour.",
              ru: "Магазины все еще были закрыты, так что мне пришлось ждать полчаса.",
            },
            {
              en: "It was **such** __a disappointment__ **that** the child burst into tears.",
              ru: "Ребенок был так разочарован (досл.: это было таким разочарованием для ребенка), что он взорвался плачем.",
            },
            {
              en: "I was **so** __tired__ **that** I fell asleep in my chair.",
              ru: "Я был таким уставшим, что заснул в кресле.",
            },
            {
              en: "It is **such** __an interesting book__ **that** I read it twice.",
              ru: "Это такая интересная книга, что я прочитал ее дважды.",
            },
            {
              en: "There was **so** __much snow__ **that** we couldn’t walk any further.",
              ru: "Было так много снега, что мы не могли идти дальше.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Переведите предложения на английский язык, чтобы поупражняться в использовании новых
          грамматических правил:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Можно было получить столько выгоды, что было бы жаль не воспользоваться этой возможностью.",
              en: "{{There was so much to gain that it would be a pity not to take the opportunity.}}",
            },
            {
              ru: "Мы сожгли документы, чтобы они не были найдены неприятелем.",
              en: "{{We burned the papers so that they wouldn’t be found by the enemy.}}",
            },
            {
              ru: "Была такая большая толпа, что едва ли было бы возможно отыскать моих друзей.",
              en: "{{There was such a large crowd that it would hardly be possible to find my friends.}}",
            },
            {
              ru: "Мы оставили окна открытыми, чтобы в комнате оставалось прохладно.",
              en: "{{We left the windows open so that the room would stay cool.}}",
            },
            {
              ru: "Последний поезд как раз отбыл, поэтому ему нужно было начинать искать место, где провести ночь.",
              en: "{{The last train had just left, so that he had to start looking for a place to spend the night.}}",
            },
            {
              ru: "Я дал ей свою авторучку, чтобы она сама могла это записать.",
              en: "{{I gave her my pen in order that she might write it down herself.}}",
            },
            {
              ru: "Он собирается купить новую мебель, чтобы она могла быть еще счастливей в своем новом доме.",
              en: "{{He is going to buy new furniture, so that she can be even happier in her new home.}}",
            },
            {
              ru: "Давай купим ему собаку, чтобы он не чувствовал себя таким одиноким.",
              en: "{{Let’s buy him a dog so that he won’t feel so lonely.}}",
            },
            {
              ru: "Я одолжил ей немного денег, чтобы она могла купить новый холодильник.",
              en: "{{I lent her some money so that she could buy a new fridge.}}",
            },
            {
              ru: "Они были так заняты, что не могли с нами разговаривать.",
              en: "{{They were so busy that they couldn’t talk with us.}}",
            },
            {
              ru: "Она не рассказала об этом инциденте никому, чтобы над ней не смеялись.",
              en: "{{She didn’t tell anybody about the incident so that she wouldn’t be laughed at.}}",
            },
          ]}
        />
      </Group>
    </>
  );
}
