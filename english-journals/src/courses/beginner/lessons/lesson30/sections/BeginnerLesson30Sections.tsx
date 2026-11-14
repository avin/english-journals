import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson30Part1() {
  return (
    <>
      <h2>УРОК 30. ЧАСТЬ ПЕРВАЯ</h2>
      <Group>
        <p>
          А теперь новая группа существительных. Прочтите вслух английские слова и запомните их
          русское значение:
        </p>
        <VocabList
          items={[
            { en: "answer", ru: "ответ" },
            { en: "history", ru: "история" },
            { en: "subject", ru: "тема, предмет" },
            { en: "attempt", ru: "проба, попытка" },
            { en: "habit", ru: "привычка, обычай, обыкновение" },
            { en: "environment", ru: "окружение, среда (внешняя)" },
            { en: "promise", ru: "обещание" },
            { en: "collection", ru: "коллекция, собрание" },
            { en: "appearance", ru: "появление; наружность, внешний вид" },
            { en: "morning paper", ru: "утренняя газета" },
            { en: "headline", ru: "заголовок" },
            { en: "subscription", ru: "подписка" },
          ]}
        />
      </Group>
      <Group>
        <p>Перечислим их ещё раз в иной последовательности:</p>
        <VocabList
          items={[
            { en: "headline", ru: "заголовок" },
            { en: "history", ru: "история" },
            { en: "environment", ru: "окружение, среда (внешняя)" },
            { en: "subscription", ru: "подписка" },
            { en: "collection", ru: "коллекция, собрание" },
            { en: "attempt", ru: "проба, попытка" },
            { en: "morning paper", ru: "утренняя газета" },
            { en: "answer", ru: "ответ" },
            { en: "promise", ru: "обещание" },
            { en: "appearance", ru: "появление; наружность, внешний вид" },
            { en: "habit", ru: "привычка, обычай, обыкновение" },
            { en: "subject", ru: "тема, предмет" },
          ]}
        />
      </Group>
      <Group>
        <p>Используем новые слова в предложениях:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "She gave me no **answer**.", ru: "Она не дала мне ответа." },
            { en: "We learn from **history**.", ru: "Мы учимся у истории." },
            {
              en: "I like reading about that **subject**.",
              ru: "Я люблю читать на ту тему.",
            },
            { en: "The **attempt** was useless.", ru: "Попытка была бесполезной." },
            {
              en: "It is his **habit** to have a late breakfast.",
              ru: "Это его привычка поздно завтракать.",
            },
            {
              en: "We have to clean up our **environment**.",
              ru: "Мы должны очистить нашу среду.",
            },
            {
              en: "Would you like to see my stamp-**collection**?",
              ru: "Ты хочешь увидеть мою коллекцию марок?",
            },
            {
              en: "Their **appearance** excited us.",
              ru: "Их появление взволновало нас.",
            },
            {
              en: "You have to keep your **promise**.",
              ru: "Ты должен сдержать своё обещание.",
            },
            {
              en: "The news is in the **morning-papers**.",
              ru: "Новости в утренних газетах.",
            },
            { en: "I read only the **headlines**.", ru: "Я читаю только заголовки." },
            {
              en: "He has had a **subscription** for many years.",
              ru: "Он имеет подписку много лет.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Самостоятельно поработайте с новыми словами. Заполните пропуски в английских предложениях:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Наше окружение очень важно.",
              en: "Our {{environment}} is very important.",
            },
            {
              ru: "Его вторая попытка тоже не удалась.",
              en: "His second {{attempt}} also failed.",
            },
            {
              ru: "В школе ты считал историю приятным предметом?",
              en: "Did you think {{history}} a nice {{subject}} at school?",
            },
            { ru: "Подписка дешевле.", en: "The {{subscription}} is cheaper." },
            {
              ru: "Я всегда читаю утреннюю газету.",
              en: "I always read a {{morning-paper}}.",
            },
            {
              ru: "У них есть впечатляющая коллекция.",
              en: "They have an impressive {{collection}}.",
            },
            { ru: "Это плохие привычки.", en: "These are bad {{habits}}." },
            { ru: "Он не знает ответа.", en: "He doesn’t know the {{answer}}." },
            {
              ru: "Не давай слишком много обещаний.",
              en: "Don’t give too many {{promises}}.",
            },
            {
              ru: "Его внешний вид вызвал у нас улыбку.",
              en: "His {{appearance}} made us smile.",
            },
            { ru: "Ты прочитал заголовки?", en: "Have you read the {{headlines}}?" },
          ]}
        />
      </Group>
      <Group>
        <p>Вы уже запомнили новые слова? Переведите с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "утренняя газета", en: "{{morning-paper}}" },
            { ru: "проба, попытка", en: "{{attempt}}" },
            { ru: "внешний вид", en: "{{appearance}}" },
            { ru: "заголовок", en: "{{headline}}" },
            { ru: "обещание", en: "{{promise}}" },
            { ru: "подписка", en: "{{subscription}}" },
            { ru: "ответ", en: "{{answer}}" },
            { ru: "тема, предмет", en: "{{subject}}" },
            { ru: "обычай, привычка", en: "{{habit}}" },
            { ru: "среда", en: "{{environment}}" },
            { ru: "коллекция, собрание", en: "{{collection}}" },
            { ru: "история", en: "{{history}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Одним из значений слова <strong>time</strong> является <strong>раз</strong>. Но на
            практике выражения <strong>one time</strong> и <strong>two times</strong> часто
            заменяются другими словами.
          </em>
        </p>
        <p>
          <em>
            Один раз по-английски <strong>once</strong>, а <strong>два раза</strong> -{" "}
            <strong>twice</strong>. Затем следуют: <strong>three times, four times</strong> и далее
            по порядку.
          </em>
        </p>
      </Group>
      <Group>
        <p>Переходим к следующим новым словам и выражениям:</p>
        <VocabList
          items={[
            { en: "just in time", ru: "как раз вовремя, в самый раз" },
            { en: "presently", ru: "вскоре" },
            { en: "in the meantime", ru: "тем временем, между тем" },
            { en: "Wait a minute!", ru: "Сейчас, сейчас! (Подождите) Минутку!" },
            { en: "plenty of time", ru: "много времени" },
          ]}
        />
      </Group>
      <Group>
        <p>Употребим эти слова в предложениях:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The child saw the car **just in time**.",
              ru: "Ребёнок увидел машину как раз вовремя.",
            },
            { en: "She will sing **presently**.", ru: "Она вскоре будет петь." },
            {
              en: "**In the meantime** you can wrap it up.",
              ru: "Вы можете тем временем запаковать это.",
            },
            {
              en: "**Wait a minute**, I have forgotten something!",
              ru: "(Подождите) Минутку, я что-то забыла!",
            },
            { en: "There is still **plenty of time**.", ru: "Есть ещё много времени." },
          ]}
        />
      </Group>
      <Group>
        <p>Переходим к упражнению с новыми словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Минутку, а Ваши билеты?",
              en: "{{Wait a minute}}, and your tickets?",
            },
            {
              ru: "Мы были как раз вовремя, чтобы увидеть их вылет.",
              en: "We were {{just in time}} to see their departure.",
            },
            {
              ru: "Было много времени, чтобы вернуть книгу.",
              en: "There was {{plenty of time}} to return the book.",
            },
            {
              ru: "Он сейчас приедет тебе помочь.",
              en: "He will {{presently}} come to help you.",
            },
            {
              ru: "Тем временем мы почистили картофель.",
              en: "{{In the meantime}} we peeled the potatoes.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>И снова переводим с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "Минутку!", en: "{{Wait a minute!}}" },
            { ru: "тем временем, между тем", en: "{{in the meantime}}" },
            { ru: "вскоре", en: "{{presently}}" },
            { ru: "в самый раз, как раз вовремя", en: "{{just in time}}" },
            { ru: "много времени", en: "{{plenty of time}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Кроме прилагательных <strong>daily, weekly, monthly</strong> и др., которые, как мы уже
          видели, играют также роль наречий, есть ещё другие прилагательные, оканчивающиеся на{" "}
          <strong>-ly</strong>, например:
        </p>
        <VocabList
          items={[
            { en: "lovely", ru: "прелестный" },
            { en: "fatherly", ru: "отцовский" },
            { en: "silly", ru: "глупый" },
            { en: "friendly", ru: "дружеский" },
          ]}
        />
        <p>
          <em>
            Если мы хотим образовать от прилагательного, оканчивающегося на <strong>-ly</strong>,
            наречие, мы не можем добавить ещё один суффикс <strong>-ly</strong>. Это делается
            описательно:
          </em>
        </p>
        <VocabList
          items={[
            { en: "in a lovely way", ru: "отлично, прелестно, отличным образом" },
            { en: "in a fatherly manner", ru: "по-отцовски, по-отечески" },
            { en: "in a silly manner", ru: "глупо" },
            { en: "in a friendly way", ru: "по-дружески, по-приятельски" },
          ]}
        />
        <p>
          В переводе на русский язык можно использовать как простую, так и описательную форму
          образованного таким образом наречия.
        </p>
      </Group>
      <Group>
        <p>
          А теперь рассмотрим группу новых глаголов в их трёх основных формах (все они правильные):
        </p>
        <VocabList
          items={[
            { en: "to waste — wasted — wasted", ru: "тратить, расточать" },
            { en: "to smell — smelled — smelled", ru: "пахнуть" },
            { en: "to succeed — succeeded — succeeded", ru: "иметь успех, удаваться, преуспевать" },
            { en: "to sound — sounded — sounded", ru: "звучать, раздаваться" },
            { en: "to pollute — polluted — polluted", ru: "загрязнять, осквернять" },
            {
              en: "to neglect — neglected — neglected",
              ru: "пренебрегать, забросить, не обращать внимания",
            },
            { en: "to subscribe (to) — subscribed — subscribed", ru: "подписываться на что-либо" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Обратите внимание на их употребление в английских предложениях. Следите за переводом и не
          забывайте о произношении:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "You **have wasted** a lot of water.",
              ru: "Ты (зря) потратил много воды.",
            },
            { en: "She has **not succeeded**.", ru: "Она не преуспела." },
            {
              en: "This river is heavily **polluted**.",
              ru: "Эта река сильно загрязнена.",
            },
            { en: "Your words **sound** true.", ru: "Твои слова звучат правдиво." },
            {
              en: "They **neglected** their cats.",
              ru: "Они не обращали внимания на своих кошек.",
            },
            {
              en: "The news **sounded** very alarming.",
              ru: "Новость звучала очень тревожно.",
            },
            {
              en: "I **have subscribed** to a morning-paper.",
              ru: "Я подписался на утреннюю газету.",
            },
            { en: "It **smells** of spring.", ru: "Пахнет весной." },
            { en: "You **are wasting** my time.", ru: "Ты (зря) тратишь моё время." },
            {
              en: "She **succeeded** in parking the car.",
              ru: "Ей удалось припарковать машину.",
            },
            { en: "His clothes **smelled** of rain.", ru: "Его одежда пахла дождём." },
            { en: "We **have polluted** the Earth.", ru: "Мы загрязнили Землю." },
            {
              en: "Why **have** you **neglected** your appearance?",
              ru: "Почему ты пренебрегаешь своим внешним видом?",
            },
            {
              en: "She **subscribed** to two papers.",
              ru: "Она подписалась на две газеты.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь выберите соответствующие формы глаголов для английских предложений:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Нам не удалось вернуться вовремя.",
              en: "We {{have}} not {{succeeded}} in returning in time.",
            },
            {
              ru: "Они потратили полчаса на разговор.",
              en: "They {{wasted}} half an hour on talking.",
            },
            {
              ru: "Он подписался на еженедельник.",
              en: "He {{has subscribed}} to a weekly paper.",
            },
            {
              ru: "Эти дети много лет предоставлены сами себе (досл.: заброшены).",
              en: "These children {{have}} been neglected for years.",
            },
            { ru: "Как это пахнет?", en: "What does it {{smell}} like?" },
            {
              ru: "Это озеро ещё не загрязнено.",
              en: "This lake is not yet {{polluted}}.",
            },
            {
              ru: "Им удалось сократить безработицу?",
              en: "{{Did}} they {{succeed}} in reducing unemployment?",
            },
            {
              ru: "Музыка звучала очень красиво.",
              en: "The music {{sounded}} very beautiful.",
            },
            {
              ru: "Она растратила все свои деньги.",
              en: "She {{has wasted}} all her money.",
            },
            {
              ru: "Мы подписались на этот журнал в прошлом месяце.",
              en: "We {{subscribed}} to this magazine last month.",
            },
            {
              ru: "Те фермеры забросили свои поля.",
              en: "Those farmers {{neglected}} their fields.",
            },
            {
              ru: "Мы загрязнили также и океан?",
              en: "{{Have}} we also {{polluted}} the ocean?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Попробуйте ещё раз назвать все три основные формы новых глаголов:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            {
              ru: "подписаться на что-либо",
              en: "{{to subscribe (to)}} — {{subscribed (to)}} — {{subscribed (to)}}",
            },
            {
              ru: "забросить, пренебрегать",
              en: "{{to neglect}} — {{neglected}} — {{neglected}}",
            },
            {
              ru: "загрязнять, осквернять",
              en: "{{to pollute}} — {{polluted}} — {{polluted}}",
            },
            { ru: "пахнуть", en: "{{to smell}} — {{smelled}} — {{smelled}}" },
            { ru: "удаваться", en: "{{to succeed}} — {{succeeded}} — {{succeeded}}" },
            { ru: "звучать", en: "{{to sound}} — {{sounded}} — {{sounded}}" },
            { ru: "истратить", en: "{{to waste}} — {{wasted}} — {{wasted}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Некоторые глаголы в английском языке употребляются с прилагательным, выступающем в этом
            случае в роли наречия, являющегося в предложении обстоятельством. Запомните эти глаголы:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "to look: You **look beautiful**.", ru: "Вы *выглядите прекрасно*." },
            { en: "to feel: He **feels bad**.", ru: "Он *чувствует себя плохо*." },
            { en: "to smell: That **smells good**.", ru: "То *пахнет хорошо*." },
            { en: "to taste: It **tastes sweet**.", ru: "Это *сладкое на вкус*." },
            { en: "to sound: That **sounds nice**.", ru: "То *звучит хорошо*." },
          ]}
        />
      </Group>
      <Group>
        <p>Используем эти слова в предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "То здание *выглядит современно*.",
              en: "{{That building looks modern.}}",
            },
            { ru: "Он *чувствует себя счастливым*.", en: "{{He feels happy.}}" },
            { ru: "Мясо *пахло очень вкусно*.", en: "{{The meat smelled delicious.}}" },
            { ru: "Картофель *был невкусным*.", en: "{{The potatoes tasted bad.}}" },
            { ru: "Новость *звучала тревожно*.", en: "{{The news sounded alarming.}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вернёмся к грамматическим правилам, которые были более подробно изложены в предыдущем
          уроке.
        </p>
        <p>
          <em>
            Союзное слово, с которого начинается ограничительное определительное придаточное
            предложение, можно опустить в случае, если это придаточное предложение содержит оборот{" "}
            <strong>there is</strong> или <strong>there was</strong>, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "This is the only book **(there is)** on the subject.",
              ru: "Это единственная имеющаяся книга *(которая имеется) по этому предмету*.",
            },
            {
              en: "It was the best opportunity **(there was)** that year.",
              ru: "Это была наилучшая возможность, *которая только была в этом году*.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Поупражняемся в употреблении такого рода конструкций:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я тебе говорила, что это (был) единственный поезд, *который был в тот вечер*.",
              en: "{{I told you that was the only train (there was) that evening.}}",
            },
            {
              ru: "Мне было сказано, *что это единственный имеющийся магазин*.",
              en: "{{I’ve been told it’s the only shop there is.}}",
            },
            {
              ru: "Это был единственный фильм, *который показывали?*",
              en: "{{Was that the only film there was?}}",
            },
            {
              ru: "Он говорит, *что это единственное место (которое есть)*.",
              en: "{{He says this is the only place there is.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Обратимся снова к теме причастного оборота.</p>
        <p>
          <em>
            Конструкция с причастием настоящего времени может употребляться вместо определительного
            придаточного предложения в составе сложного предложения.
          </em>
        </p>
        <p>
          Обратимся к следующему примеру:
          <br />A man (<strong>who lives in this street</strong>) was injured in an accident
          yesterday.
          <br />
          Человек, (который живет на этой улице), был ранен в несчастном случае вчера.
        </p>
        <p>Определительное придаточное предложение взято в скобки.</p>
        <p>
          Теперь заменим его причастным оборотом (взят в прямые скобки):
          <br />A man [<strong>living in this street</strong>] was injured in an accident yesterday.
        </p>
        <p>
          Причастный оборот, употребляющийся вместо определительного придаточного предложения и
          выполняющий также роль определения, всегда стоит после определяемого слова, поэтому с него
          не может начинаться предложение.
        </p>
      </Group>
      <Group>
        <p>
          Потренируемся в переводе русских сложных предложений с определительным придаточным
          предложением, употребляя в английском варианте вместо придаточного предложения причастный
          оборот:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Ручка, *которая лежит на столе*, моя.",
              en: "{{The pen lying on the table is mine.}}",
            },
            {
              ru: "Женщина, *которая идёт там*, - секретарь.",
              en: "{{The woman walking there is a secretary.}}",
            },
            {
              ru: "Люди, *которые посещают наше село*, из Англии.",
              en: "{{The people visiting our village are from England.}}",
            },
            {
              ru: "Кто эти люди, *которые там сидят?*",
              en: "{{Who are the people sitting there?}}",
            },
            {
              ru: "Ты знаешь человека, *который идет к нам?*",
              en: "{{Do you know the man coming to us?}}",
            },
            {
              ru: "Люди, *которые пользуются этими инструментами*, очень довольны.",
              en: "{{The people using these tools are satisfied very much.}}",
            },
            {
              ru: "Картины, *которые тут висят*, будут проданы.",
              en: "{{The pictures hanging here will be sold.}}",
            },
            {
              ru: "Всегда есть много людей, *которые проводят здесь отпуск*.",
              en: "{{There are always many people spending their holidays here.}}",
            },
            {
              ru: "Там были люди, *которые продавали апельсины и виноград*.",
              en: "{{There were people selling oranges and grapes.}}",
            },
            {
              ru: "Люди, *которые хотят (получить) дополнительную информацию*, могут вернуться после пяти.",
              en: "{{People wanting more information can return after five.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Итоговое упражнение систематизирует использование всех правил этого урока. Переведите с
          русского на английский:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "На что ты подписался?", en: "{{What have you subscribed to?}}" },
            {
              ru: "Он самый плохой пекарь, который есть в нашем городе.",
              en: "{{He is the worst baker there is in our town.}}",
            },
            {
              ru: "Я просил её два раза, чтобы она тихо вышла.",
              en: "{{I have asked her twice to leave quietly.}}",
            },
            {
              ru: "Он говорил с нами по-отечески.",
              en: "{{He spoke to us in a fatherly way.}}",
            },
            {
              ru: "Этот виноград на вкус не очень сладкий.",
              en: "{{These grapes don’t taste very sweet.}}",
            },
            {
              ru: "Люди, которые пренебрегают своим внешним видом, считают, что не очень важно выглядеть хорошо.",
              en: "{{People who neglect their appearance think it is not very important to look good.}}",
            },
            {
              ru: "Животным, которые живут в лесах, удается найти достаточно корма.",
              en: "{{Animals living in the woods can find enough food.}}",
            },
            {
              ru: "Подождите, Вы не забыли зонтик?",
              en: "{{Wait a minute, haven’t you forgotten the umbrella?}}",
            },
            {
              ru: "Это лучшая машина, которая есть.",
              en: "{{It is the best car there is.}}",
            },
            { ru: "Я скажу это только один раз.", en: "{{I shall say it only once.}}" },
            {
              ru: "Они разговаривали по-приятельски.",
              en: "{{They were talking in a friendly manner.}}",
            },
            { ru: "Эти фрукты выглядят свежими.", en: "{{This fruit looks fresh.}}" },
            {
              ru: "Он пришёл как раз вовремя; нам не пришлось ждать.",
              en: "{{He came just in time; we didn’t have to wait.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>И ещё одно упражнение на произношение. Читайте громко вслух:</p>
        <p>
          neglect — spend — mend — met — set
          <br />
          habit — can — man — hand — land
          <br />
          sharp — hard — dark — ask — arm
          <br />
          sound — house — our — found — out
        </p>
      </Group>
    </>
  );
}
