import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function AdvancedLesson13Part2() {
  return (
    <>
      <h2>УРОК 13. ЧАСТЬ ВТОРАЯ</h2>
      <Group>
        <p>
          <strong>A.</strong> Дополните английские предложения недостающими словами или
          словосочетаниями:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Когда родился этот композитор?",
              en: "When was this {{composer}} born?",
            },
            {
              ru: "Тысячи фанатов пришли посмотреть его выступление.",
              en: "Thousands of {{fans}} came to see his performance.",
            },
            {
              ru: "В нашем городе нет магазина грамзаписи.",
              en: "In our town there is no {{record-shop}}.",
            },
            {
              ru: "Мои родители купят мне новое фортепиано.",
              en: "My parents will buy me a new {{piano}}.",
            },
            {
              ru: "Его новый сингл вскоре будет выпущен.",
              en: "His new {{single}} will soon be released.",
            },
            {
              ru: "Фестиваль поп-музыки начнётся через две недели.",
              en: "The {{pop-festival}} will start in a fortnight.",
            },
            {
              ru: "Я не знаю слов этой песни.",
              en: "I'm not familiar with the {{lyrics}} of this song.",
            },
            {
              ru: "Ты когда-нибудь слышал ту мелодию?",
              en: "Have you ever heard that {{tune}}?",
            },
            {
              ru: "Я никогда не слышал такой красивой мелодии.",
              en: "I've never heard such a nice {{melody}}.",
            },
            {
              ru: "Я не люблю ходить на дискотеку, даже если мои друзья настаивают.",
              en: "I don't like going to a {{disco}} even if my friends insist.",
            },
            {
              ru: "Почему ты не купил билеты на это представление?",
              en: "Why didn't you buy tickets for this {{performance}}?",
            },
            {
              ru: "Мне нравится твой голос, но ты фальшивишь.",
              en: "I like your voice, but you're singing {{out of tune}}.",
            },
            {
              ru: "Нет никого, кто мог бы его сегодня вечером заменить.",
              en: "There is no one to {{replace}} him tonight.",
            },
            {
              ru: "Кто сочинил это инструментальное произведение?",
              en: "Who {{composed}} this instrumental piece?",
            },
            {
              ru: "Никогда (за всю свою жизнь) я не терял сознание.",
              en: "I've never {{fainted}} in all my life.",
            },
            {
              ru: "Музыка этого композитора бессмертна.",
              en: "The music of this composer is {{immortal}}.",
            },
            {
              ru: "Этот автомобиль сравнительно дешёвый.",
              en: "The car is {{relatively}} cheap.",
            },
            {
              ru: "У моей мамы очень мелодичный голос.",
              en: "My mother has a very {{melodious}} voice.",
            },
            {
              ru: "Это займёт у меня немного времени, чтобы приспособиться к новым условиям жизни.",
              en: "It will take me some time to {{adapt}} to the new living conditions.",
            },
            {
              ru: "Она говорит, что не любит, когда люди носят цветастую одежду.",
              en: "She says she hates people wearing {{colourful}} clothes.",
            },
            {
              ru: "Она кричала во весь голос.",
              en: "She {{screamed}} at the top of her voice.",
            },
            { ru: "Он неизвестный поэт.", en: "He is an {{obscure}} poet." },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>B.</strong> В грамматическом упражнении Вы повторите употребление модальных
          глаголов <strong>must</strong> и <strong>ought to</strong> и глагола{" "}
          <strong>to have to</strong>. Переведите на английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Ты должен сейчас начать!", en: "{{You must start now!}}" },
            { ru: "Он должен сейчас встать!", en: "{{He must get up now!}}" },
            {
              ru: "Вы должны сейчас выйти, если не хотите опоздать на автобус.",
              en: "{{You must leave now if you don't want to miss your bus.}}",
            },
            { ru: "Все должны есть и пить.", en: "{{Everybody must eat and drink.}}" },
            {
              ru: "Я должен знать, что он ей сказал.",
              en: "{{I must know what he told her.}}",
            },
            { ru: "Мы должны получить нашу зарплату.", en: "{{We must get our pay.}}" },
            {
              ru: "Они должны быть сейчас в поезде.",
              en: "{{They must be on the train now.}}",
            },
            {
              ru: "Вам должно быть ясно, что я сделал все, что было в моих силах.",
              en: "{{It must be clear to you that I did my best.}}",
            },
            {
              ru: "Конечно, ты должен вести себя таким образом.",
              en: "{{Of course you must behave like that.}}",
            },
            {
              ru: "Ты снова должен говорить такие вещи?",
              en: "{{Must you say such things again?}}",
            },
            {
              ru: "Он сказал, что я должен уступить.",
              en: "{{He said I must give up.}}",
            },
            {
              ru: "Моя мама сказала, что они должны быть сейчас на работе.",
              en: "{{My mother said they must be at work now.}}",
            },
            {
              ru: "Он сказал, что то, что он сделал, должно быть понятно всем.",
              en: "{{He said that what he did must be clear to everybody.}}",
            },
            {
              ru: "Ты должен будешь остаться здесь до следующего года?",
              en: "{{Will you have to stay here till next year?}}",
            },
            {
              ru: "Почему тебе пришлось продать свой дом?",
              en: "{{Why did you have to sell your house?}}",
            },
            {
              ru: "Он должен был пойти на пенсию в прошлом году.",
              en: "{{He had to retire last year.}}",
            },
            {
              ru: "Он сказал, что должен поговорить об этой проблеме со своей мамой.",
              en: "{{He said he had to discuss this problem with his mother.}}",
            },
            { ru: "Здесь нельзя курить.", en: "{{You mustn't smoke in here.}}" },
            {
              ru: "Ты не должен говорить с ним подобным образом.",
              en: "{{You mustn't talk to him like that.}}",
            },
            {
              ru: "Ты не должен сейчас покидать эту комнату.",
              en: "{{You mustn't leave this room now.}}",
            },
            {
              ru: "Мы должны помочь нашим родителям.",
              en: "{{We ought to help our parents.}}",
            },
            {
              ru: "Он должен знать, что ты должен сделать.",
              en: "{{He ought to know what you must do.}}",
            },
            {
              ru: "Это должно быть нетрудно — сдать этот экзамен.",
              en: "{{It oughtn't to be hard to pass this exam.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Новые слова второй части урока разбиты на две группы. Вот первая из них. Читайте,
          тщательно работая над произношением:
        </p>
        <VocabList
          items={[
            { en: "gruelling", ru: "изнурительный" },
            { en: "erection", ru: "сооружение, возведение" },
            { en: "to check", ru: "здесь: затормозить, удержать, приостановить" },
            { en: "cancerous", ru: "канцерогенный, разрушительный" },
            { en: "global", ru: "глобальный, всемирный" },
            { en: "advance", ru: "продвижение вперёд, улучшение, развитие" },
            { en: "slope", ru: "склон, скат" },
            { en: "foothill", ru: "подножье (холма), предгорье" },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите предложения с новыми словами:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "All the runners were tired after the **gruelling** race.",
              ru: "Все бегуны устали после изнурительной гонки.",
            },
            {
              en: "The **erection** of the new sports centre took several years.",
              ru: "Возведение нового спортивного центра заняло несколько лет.",
            },
            {
              en: "A change of wind **checked** the fire.",
              ru: "Изменившийся ветер погасил огонь.",
            },
            {
              en: "Some **cancerous** cells were found in your blood.",
              ru: "В твоей крови было найдено некоторое количество канцерогенных клеток.",
            },
            {
              en: "The **global** climate is undergoing a great change now.",
              ru: "Климат на Земном шаре (досл.: всемирный климат) претерпевает сейчас огромные изменения.",
            },
            {
              en: "The space programme has speeded up the rate of technological **advance**.",
              ru: "Программа исследования космоса ускорила темп технологического развития.",
            },
            {
              en: "It is a slippery **slope**, so you must be very careful.",
              ru: "Это скользкий склон, значит, ты должен быть очень осторожен.",
            },
            {
              en: "They want to explore the **foothills** of the Alps.",
              ru: "Они хотят обследовать предгорья Альп.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Проверьте, запомнили ли Вы новые слова. Дополните ими английские предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Какие меры необходимо предпринять, чтобы замедлить рост преступности?",
              en: "What measures must be taken in order to {{check}} the increase in crime?",
            },
            {
              ru: "Он взобрался на очень травянистый склон.",
              en: "He climbed up a very grassy {{slope}}.",
            },
            {
              ru: "Нет способа подойти даже к подножию этой горы.",
              en: "There is no way of reaching even the {{foothills}} of the mountain.",
            },
            {
              ru: "Мы не знаем, как удержать развитие эрозии почвы в этом районе.",
              en: "We don't know how to stop the {{advance}} of soil erosion in this area.",
            },
            {
              ru: "Сколько времени займёт возведение нового торгового центра?",
              en: "How much time will the {{erection}} of the new shopping centre take?",
            },
            { ru: "Это была изнурительная гонка.", en: "It was a {{gruelling}} race." },
            {
              ru: "Мы не знаем, как справиться с разрушительным влиянием пустынь.",
              en: "We don't know how to cope with the {{cancerous}} influence of deserts.",
            },
            {
              ru: "Эта деятельность приведёт к глобальному уничтожению озёр и морей.",
              en: "This activity will lead to {{global}} destruction of lakes and seas.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Познакомимся со второй группой новых слов, которые встретятся в нашем следующем тексте:
        </p>
        <VocabList
          items={[
            { en: "repeatedly", ru: "много раз, многократно" },
            { en: "to reforest", ru: "восстанавливать леса" },
            { en: "peasant", ru: "крестьянин" },
            { en: "to cut down", ru: "спиливать (деревья), корчевать (лес)" },
            { en: "timber", ru: "лесоматериалы, строевой лес" },
            { en: "greenbelt", ru: "зелёный пояс" },
            { en: "fuel", ru: "топливо" },
            { en: "decade", ru: "десятилетие" },
            { en: "industrialization", ru: "индустриализация" },
            { en: "construction", ru: "строительство" },
            { en: "totally", ru: "в целом, целиком" },
            { en: "to bring about", ru: "быть причиной, вызывать" },
          ]}
        />
      </Group>
      <Group>
        <p>Понаблюдаем за употреблением новых слов в предложениях:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "You can learn it by doing it **repeatedly**.",
              ru: "Ты можешь этому научиться, выполняя это много раз.",
            },
            {
              en: "The government is making great efforts to **reforest** the area.",
              ru: "Правительство предпринимает огромные усилия с целью восстановления лесов в этой области.",
            },
            {
              en: "Did **peasants** fight in that uprising?",
              ru: "Крестьяне участвовали в том восстании?",
            },
            {
              en: "How much is it going to cost us to **cut down** all the trees?",
              ru: "Сколько нам будет стоить выкорчевать все деревья?",
            },
            {
              en: "Most of our **timber** is imported from the neighbouring countries.",
              ru: "Большая часть древесины импортируется из соседних стран.",
            },
            {
              en: "We must find alternative **fuels** for cars.",
              ru: "Мы должны найти альтернативные виды топлива для автомобилей.",
            },
            {
              en: "**Industrialization** is the major danger for this area.",
              ru: "Индустриализация является главной опасностью для этого района.",
            },
            {
              en: "It will take two or three **decades** to rebuild the entire city.",
              ru: "Перестройка всего города займёт от двух до трёх десятилетий.",
            },
            {
              en: "The **construction** of the new canal will start towards the end of the year.",
              ru: "Строительство нового канала начнётся ближе к концу года.",
            },
            {
              en: "He became **totally** blind.",
              ru: "Он полностью потерял зрение.",
            },
            {
              en: "Who **brought about** this dangerous situation?",
              ru: "Кто явился причиной возникновения этой опасной ситуации?",
            },
            {
              en: "Northern Finland is covered by **greenbelts**.",
              ru: "Север Финляндии покрыт зелёными массивами.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вы запомнили новые слова? Проверим это в упражнении, которое заключается в дополнении
          английских предложений:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Ребёнок учится читать, многократно видя одни и те же слова.",
              en: "The child learns to read by seeing the same words {{repeatedly}}.",
            },
            {
              ru: "На (этих) холмах должны быть восстановлены леса.",
              en: "The hills need to be {{reforested}}.",
            },
            {
              ru: "В XIX веке большинство крестьян владело очень маленькими участками земли.",
              en: "In the 19th century most {{peasants}} owned very small pieces of land.",
            },
            {
              ru: "Эти леса ни под каким предлогом нельзя вырубать.",
              en: "These forests can by no means be {{cut down}}.",
            },
            {
              ru: "Где ты получил такую хорошую древесину?",
              en: "Where did you get such good {{timber}}?",
            },
            {
              ru: "В гараже есть немного топлива.",
              en: "In the garage there is some {{fuel}}.",
            },
            {
              ru: "В связи с индустриализацией пришлось вырубить тысячи молодых деревьев.",
              en: "Due to {{industrialization}} thousands of trees had to be cut down.",
            },
            {
              ru: "Два последних десятилетия стали свидетелями огромного прогресса в этом районе.",
              en: "The last two {{decades}} have witnessed a lot of progress in the area.",
            },
            {
              ru: "Стена завалилась, когда дом строился.",
              en: "The wall collapsed when the house was under {{construction}}.",
            },
            {
              ru: "Я абсолютно не согласен с тобой.",
              en: "I {{totally}} disagree with you.",
            },
            {
              ru: "Этот зелёный пояс простирается между двумя горными грядами.",
              en: "This {{greenbelt}} is spread between two mountain chains.",
            },
            {
              ru: "Последние события в экономике привели к смене политики правительства.",
              en: "The latest economic results have {{brought about}} a change in the government's policy.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь посмотрим, как новые слова используются во второй части текста. Читайте
          внимательно:
        </p>
        <div>
          <p>
            <strong>Advance of Deserts</strong>
          </p>
          <p>
            Despite gruelling efforts made by governments, despite the creation of thousands of
            kilometers of greenbelts to check the cancerous growth of deserts, destruction in many
            countries goes on. It has been discovered that the world's deserts are growing by
            thousands of square kilometers every year. To check the advance of desert sands, special
            plants that hold the soil together are planted on many slopes of foothills. In some
            countries airplanes repeatedly seed slopes to reforest them. But in some areas peasants
            send their children at night to cut down young trees for timber or fuel. How can it be
            stopped if millions of people do this?
          </p>
          <p>
            Moreover, in the last decade due to industrialization and the demand for wood for
            construction, several kinds of trees have totally disappeared, which has brought about
            deforestation and soil erosion.
          </p>
        </div>
      </Group>
      <Group>
        <p>Прочтите текст ещё раз, чтобы правильно ответить на вопросы:</p>
        <TransExercise
          direction="en-en2"
          items={[
            {
              en: "Why are gruelling efforts made by governments?",
              en2: "{{Gruelling efforts are made by governments to check the cancerous growth of deserts.}}",
            },
            {
              en: "What has been discovered?",
              en2: "{{It has been discovered that the world's deserts are growing by thousands of square kilometers every year.}}",
            },
            {
              en: "What is done to check the advance of desert sands?",
              en2: "{{To check the advance of desert sands, special plants that hold the soil together are planted on many slopes of foothills.}}",
            },
            {
              en: "What do peasants do in some areas?",
              en2: "{{In some areas peasants send their children at night to cut down young trees for timber or fuel.}}",
            },
            {
              en: "Why have several kinds of trees disappeared in the last decade?",
              en2: "{{In the last decade due to industrialization and the demand for wood for construction, several kinds of trees have totally disappeared.}}",
            },
            {
              en: "What has it brought about?",
              en2: "{{It has brought about deforestation and soil erosion.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите текст на русский язык:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Despite gruelling efforts made by governments,",
              ru: "Несмотря на огромные усилия правительств,",
            },
            {
              en: "despite the creation of thousands of kilometers of greenbelts to check the cancerous growth of deserts,",
              ru: "несмотря на создание тысяч километров зелёных поясов с целью остановить разрушительное распространение пустынь,",
            },
            {
              en: "destruction in many countries goes on.",
              ru: "процесс разрушения продолжается во многих странах.",
            },
            {
              en: "It has been discovered that the world's deserts are growing by thousands of square kilometers every year.",
              ru: "Установлено, что общая площадь пустынь каждый год увеличивается на тысячи квадратных километров.",
            },
            {
              en: "To check the advance of desert sands, special plants that hold the soil together are planted on many slopes of foothills.",
              ru: "Чтобы остановить наступление (пустынных) песков, специальные растения, которые удерживают почву, высаживаются на склонах многих холмов.",
            },
            {
              en: "In some countries airplanes repeatedly seed slopes to reforest them.",
              ru: "В некоторых странах самолёты по несколько раз засевают склоны, чтобы восстановить леса на них.",
            },
            {
              en: "But in some areas peasants send their children at night to cut down young trees for timber or fuel.",
              ru: "Но в некоторых районах крестьяне по ночам посылают своих детей рубить молодые деревья на строительный материал или топливо.",
            },
            {
              en: "How can it be stopped if millions of people do this?",
              ru: "Как это можно остановить, если это делают миллионы людей?",
            },
            {
              en: "Moreover, in the last decade due to industrialization and the demand for wood for construction, several kinds of trees have totally disappeared, which has brought about deforestation and soil erosion.",
              ru: "Более того, в последнем десятилетии в связи с индустриализацией и спросом на древесину для строительства несколько видов деревьев полностью исчезли, что привело к сокращению площади лесов и эрозии почвы.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите словосочетания на английский язык:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            {
              ru: "огромные усилия, предпринимаемые правительствами",
              en: "{{gruelling efforts made by governments}}",
            },
            {
              ru: "контролировать разрушительный рост пустынь",
              en: "{{to check the cancerous growth of deserts}}",
            },
            {
              ru: "остановить наступление (пустынных) песков",
              en: "{{to check the advance of desert sands}}",
            },
            {
              ru: "рубить молодые деревья на строительную древесину или топливо",
              en: "{{to cut down young trees for timber or fuel}}",
            },
            { ru: "в последнем десятилетии", en: "{{in the last decade}}" },
            { ru: "из-за индустриализации", en: "{{due to industrialization}}" },
            {
              ru: "спрос на древесину для строительства",
              en: "{{the demand for wood for construction}}",
            },
            { ru: "полностью исчезнуть", en: "{{to disappear totally}}" },
            {
              ru: "приводить к исчезновению лесов и эрозии почвы",
              en: "{{to bring about deforestation and soil erosion}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Обсудим теперь употребление глагола <strong>to talk</strong>. Сначала познакомьтесь с его
          значениями:
        </p>
        <ol>
          <li>говорить (=пользоваться человеческим языком);</li>
          <li>говорить (=давать информацию, давать показания);</li>
          <li>говорить, сплетничать;</li>
          <li>что-то обсуждать, дискутировать.</li>
        </ol>
        <p>
          <em>
            Разница между to speak и to talk заключается в том, что to talk предполагает участие в
            диалоге, а to speak характеризует речь одного человека, монолог.
          </em>
        </p>
      </Group>
      <Group>
        <p>А теперь выражения с глаголом talk:</p>
        <ul>
          <li>talk of the devil — быть лёгким на помине (досл.: поминать чёрта)</li>
          <li>
            to talk through one's hat — говорить о чём-то, чего не понимаешь, или о чём-то, о чём не
            имеешь понятия
          </li>
          <li>to talk back — невежливо ответить</li>
          <li>to talk someone down — «заговорить» кого-либо</li>
          <li>to talk down to someone — говорить с кем-либо с чувством превосходства</li>
        </ul>

        <ul>
          <li>
            to talk the pilot down — сопровождать пилота на посадку (в сложных погодных условиях)
          </li>
          <li>to talk someone into doing something — уговорить кого-либо сделать что-либо</li>
          <li>to talk something out — обговорить что-либо, обсудить</li>
          <li>to talk someone out of doing something — отсоветовать кому-либо делать что-либо</li>
          <li>to talk something over — обговорить что-либо, обсудить</li>
          <li>to talk someone round — склонить кого-либо к чему-либо, убедить</li>
          <li>to talk business — говорить о делах</li>
          <li>to talk nonsense — говорить бессмыслицу</li>
        </ul>
      </Group>
      <Group>
        <p>Познакомьтесь с примерами предложений:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "Animals can't talk.", ru: "Животные не могут говорить." },
            { en: "We were all talking at once.", ru: "Мы все говорили одновременно." },
            {
              en: "I don't know what the hell you are talking about!",
              ru: "Я не знаю, о чём ты, чёрт побери, говоришь!",
            },
            {
              en: "I've tried to teach my parrot to talk.",
              ru: "Я пытался научить своего попугая разговаривать.",
            },
            {
              en: "The suspect refuses to talk.",
              ru: "Подозреваемый отказывается говорить.",
            },
            {
              en: "Don't leave your car outside the house; you know how people talk!",
              ru: "Не оставляй автомобиль около дома; ты знаешь, как люди сплетничают!",
            },
            { en: "Let's talk business.", ru: "Давайте поговорим о делах." },
            {
              en: "She's talking nonsense, as usual.",
              ru: "Как обычно, она говорит ерунду.",
            },
            {
              en: "Talk of the devil! I've just been telling Kate about you!",
              ru: "Легок на помине! (досл.: Помяни чёрта, и...!) Я как раз говорил Кэйт о тебе!",
            },
            {
              en: "She says she understands our problems, but she is talking through her hat.",
              ru: "Она говорит, что понимает наши проблемы, но она о них не имеет понятия.",
            },
            {
              en: "Why did you talk back to your father?",
              ru: "Почему ты невежливо отвечаешь своему отцу?",
            },
            {
              en: "She is able to talk down all her friends.",
              ru: 'Она в состоянии "заговорить" всех своих друзей.',
            },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь Ваша очередь. Переведите предложения на английский язык:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Твоя кукла не разговаривает.", en: "{{Your doll doesn't speak.}}" },
            {
              ru: "Я не могу говорить, так как у меня болит горло.",
              en: "{{I can't talk because I have a sore throat.}}",
            },
            {
              ru: "Говори, или я тебя убью.",
              en: "{{Start talking or else I'll kill you.}}",
            },
            {
              ru: "Мы должны быть осторожны. Я не хочу, чтобы мои соседи начали сплетничать.",
              en: "{{We must be careful. I don't want my neighbours to start talking.}}",
            },
            {
              ru: "Он утверждает, что знаком с экономическими проблемами, но он не имеет о них понятия.",
              en: "{{He claims he understands economic problems, but he is talking through his hat.}}",
            },
            {
              ru: "Они не хотели для нас работать, но я их убедил.",
              en: "{{They didn't want to work for us, but I talked them round.}}",
            },
            {
              ru: "Прежде чем будут приняты какие-либо решения, проблему следует обсудить.",
              en: "{{Before any decisions are made, the problem needs to be talked over.}}",
            },
            {
              ru: "Пилота следует сопровождать на посадку, иначе произойдёт авиакатастрофа.",
              en: "{{The pilot must be talked down or else there'll be a plane crash.}}",
            },
            {
              ru: "Почему ты говоришь с нашими детьми с чувством превосходства?",
              en: "{{Why do you talk down to our children?}}",
            },
            {
              ru: "Не стоит уговаривать меня сделать это.",
              en: "{{You needn't talk me into doing that.}}",
            },
            {
              ru: "Мы должны обсудить эти дела.",
              en: "{{We must talk these things out.}}",
            },
            {
              ru: "Он отговорил мне записываться на этот курс.",
              en: "{{He talked me out of taking this course.}}",
            },
            {
              ru: "Ты должен обсудить эту проблему со своим отцом, прежде чем примешь окончательное решение.",
              en: "{{You must talk the problem over with your father before you take the final decision.}}",
            },
            {
              ru: "Они сопротивлялись, но мы их убедили в правильности нашей точки зрения.",
              en: "{{They resisted but we talked them round to our point of view.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Рассмотрим различия между словами <strong>politic</strong>, <strong>political</strong>,{" "}
          <strong>politician</strong>.
        </p>
        <p>
          <strong>politic</strong> — проницательный, благоразумный, расчётливый, обдуманный (это
          слово не соответствует русскому политик.)
        </p>
        <p>It will be politic to tell him the truth. — Благоразумно будет сказать ему правду.</p>
        <p>
          <strong>political</strong> — политический
        </p>
        <p>She has strong political opinions. — У неё твёрдые политические убеждения.</p>
        <p>
          <strong>politician</strong> — политик
        </p>
        <p>He is a good politician. — Он хороший политик.</p>
      </Group>
      <Group>
        <p>Прочтите несколько примеров предложений:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I'm not familiar with the British **political** scene.",
              ru: "Я не знаком с политической жизнью Британии.",
            },
            {
              en: "In that situation it was the only **politic** thing to do.",
              ru: "В той ситуации это была единственная разумная вещь, которую можно было сделать.",
            },
            {
              en: "I want to become a professional **politician**.",
              ru: "Я хочу стать профессиональным политиком.",
            },
            {
              en: "In this country there are many **political** prisoners.",
              ru: "В этой стране много политических заключённых.",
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
              ru: "Нам нужен сильный политик, чтобы возглавить нашу страну.",
              en: "{{We need a strong politician to lead our country.}}",
            },
            {
              ru: "Он был уволен по политическим причинам.",
              en: "{{He was discharged for political reasons.}}",
            },
            { ru: "Он юрист и политик.", en: "{{He is a lawyer and a politician.}}" },
            {
              ru: "Было бы благоразумнее, чтобы ты сам его проинформировал, чем позволить ему узнать об этом от других.",
              en: "{{It would be more politic to let him know yourself than let him find out from someone else.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В этом упражнении Вы проверите, в достаточной ли степени усвоен Вами новый грамматический
          и лексический материал. Переведите предложения на английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Этот дом уже зарезервирован; Вы не можете его приобрести.",
              en: "{{The house is already spoken for; you can't purchase it.}}",
            },
            {
              ru: 'На приёме она "заговорила" всех моих гостей.',
              en: "{{At the party she talked down all my guests.}}",
            },
            {
              ru: "Жаль, что вы не разговариваете друг с другом.",
              en: "{{It's a pity you're not on speaking terms with each other.}}",
            },
            {
              ru: "Вам не следовало отговаривать её нанимать этого человека.",
              en: "{{You needn't have talked her out of employing that man.}}",
            },
            {
              ru: "На протяжении последних пятидесяти лет в физике был достигнут большой прогресс.",
              en: "{{There have been great advances in physics in the last fifty years.}}",
            },
            {
              ru: "В этом городе строятся три новых больницы.",
              en: "{{In this city three new hospitals are under construction.}}",
            },
            {
              ru: "Действительно ли мы должны срубить эти деревья?",
              en: "{{Do we really need to cut down these trees?}}",
            },
            {
              ru: "Десять лет тому назад уголь был очень важным.",
              en: "{{Coal was very important a decade ago.}}",
            },
            {
              ru: "Он повторно проваливает (этот) экзамен.",
              en: "{{He repeatedly fails to pass the exam.}}",
            },
            {
              ru: "Огонь вызвал обширные разрушения.",
              en: "{{The fire brought about widespread destruction.}}",
            },
            {
              ru: "Правительство начинает новую кампанию в целях контроля за влиянием профсоюзов.",
              en: "{{The government is launching a new campaign to check the influence of the trade unions.}}",
            },
            {
              ru: "Наша внутренняя политика по-прежнему несовершенна.",
              en: "{{Our national politics is still imperfect.}}",
            },
            {
              ru: "Многие политики являются выпускниками этого университета.",
              en: "{{Many politicians are graduates from this university.}}",
            },
            {
              ru: "Это было невежливо — разговаривать с ней таким образом.",
              en: "{{It wasn't politic to talk to her like this.}}",
            },
            {
              ru: "Что заставляет Вас полностью с ним соглашаться?",
              en: "{{What makes you agree with him totally?}}",
            },
            {
              ru: "Ты не можешь хранить в гараже так много топлива.",
              en: "{{You can't store so much fuel in the garage.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В фонетическом упражнении вернёмся к звуку <span data-transcription>[ə:]</span>, над
          произношением которого мы работали в предыдущей тетради. Сравните его со звуком{" "}
          <span data-transcription>[e]</span> (речь о нём тоже шла в предшествующих уроках).
          Произносите попарно слова с этими звуками:
        </p>
        <ul>
          <li>
            bed <span data-transcription>[bed]</span> — bird <span data-transcription>[bə:d]</span>
          </li>
          <li>
            tend <span data-transcription>[tend]</span> — turned{" "}
            <span data-transcription>[tə:nd]</span>
          </li>
          <li>
            well <span data-transcription>[wel]</span> — whirl{" "}
            <span data-transcription>[wə:l]</span>
          </li>
          <li>
            head <span data-transcription>[hed]</span> — herd <span data-transcription>[hə:d]</span>
          </li>
          <li>
            west <span data-transcription>[west]</span> — worst{" "}
            <span data-transcription>[wə:st]</span>
          </li>
        </ul>
      </Group>
      <Group>
        <p>Теперь читайте предложения, тщательно следя за произношением:</p>
        <ol>
          <li>He turned towards his bed.</li>
          <li>The bird heard what you said.</li>
          <li>The head of the herd was dead.</li>
          <li>Why did you turn to the west?</li>
          <li>The worst thing is that he doesn't want to go west.</li>
          <li>He learned that he shouldn't lend money.</li>
        </ol>
      </Group>
    </>
  );
}
