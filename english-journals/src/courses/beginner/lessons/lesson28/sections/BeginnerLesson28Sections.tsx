import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson28Part1() {
  return (
    <>
      <h2>УРОК 28. ЧАСТЬ ПЕРВАЯ</h2>
      <Group>
        <p>
          Вернёмся к юридической терминологии, но в несколько ином аспекте. От уголовного кодекса
          перейдём к кодексу гражданскому.
        </p>
        <VocabList
          items={[
            { en: "wedding", ru: "брак, бракосочетание" },
            { en: "wedding day", ru: "день бракосочетания" },
            { en: "wedding ring", ru: "обручальное кольцо" },
            { en: "God", ru: "бог" },
            { en: "bride", ru: "невеста" },
            { en: "bridegroom", ru: "жених" },
            { en: "guest", ru: "гость" },
            { en: "bachelor", ru: "холостяк" },
            { en: "marriage", ru: "супружество, союз" },
            { en: "divorce", ru: "развод" },
            { en: "relatives", ru: "родственники, семья" },
            { en: "service", ru: "служба (здесь: церковная)" },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь в другой последовательности:</p>
        <VocabList
          items={[
            { en: "bachelor", ru: "холостяк" },
            { en: "bride", ru: "невеста" },
            { en: "God", ru: "бог" },
            { en: "guest", ru: "гость" },
            { en: "service", ru: "служба (здесь: церковная)" },
            { en: "wedding ring", ru: "обручальное кольцо" },
            { en: "divorce", ru: "развод" },
            { en: "wedding", ru: "брак, бракосочетание" },
            { en: "marriage", ru: "супружество, союз" },
            { en: "wedding day", ru: "день бракосочетания" },
            { en: "bridegroom", ru: "жених" },
            { en: "relatives", ru: "родственники, семья" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь Вы встретите новые слова в примерах. Понаблюдайте за их употреблением и отработайте
          произношение:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "When is their **wedding day**?",
              ru: "Когда у них бракосочетание (свадьба)?",
            },
            {
              en: "What a beautiful **wedding** that was!",
              ru: "Какое то было прекрасное венчание!",
            },
            {
              en: "He bought expensive **wedding rings**.",
              ru: "Он купил дорогие обручальные кольца.",
            },
            {
              en: "Do all people think there is a **God**?",
              ru: "Все люди считают (думают), что есть бог?",
            },
            {
              en: "The **bride** was dressed in white.",
              ru: "Невеста была одета в белое.",
            },
            { en: "The **bridegroom** is very tall.", ru: "Жених очень высокий." },
            { en: "How many **guests** were there?", ru: "Сколько было гостей?" },
            {
              en: "After his own wedding a man is no longer a **bachelor**.",
              ru: "После своего бракосочетания мужчина уже больше не холостяк.",
            },
            {
              en: "There are many **divorces** every year.",
              ru: "Каждый год (происходит) много разводов.",
            },
            {
              en: "They say **marriage** is forever.",
              ru: "Говорят, что брачный союз - это навсегда.",
            },
            {
              en: "Were all your **relatives** there?",
              ru: "Все твои родственники были там?",
            },
            {
              en: "**The service** was impressive.",
              ru: "Служба произвела глубокое впечатление.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Переходим к упражнениям. Заполните пропуски в английских предложениях соответствующими
          новыми словами:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Супружество не для меня.", en: "{{Marriage}} is not for me." },
            {
              ru: "Я не буду на их бракосочетании.",
              en: "I will not be at their {{wedding}}.",
            },
            { ru: "Я знаю, что есть Бог.", en: "I know there is a {{God}}." },
            {
              ru: "Все говорили об их разводе.",
              en: "Everybody talked about their {{divorce}}.",
            },
            {
              ru: "Ты уже купил обручальные кольца?",
              en: "Have you bought the {{wedding rings}} yet?",
            },
            {
              ru: "Он сказал, что никогда не забудет дня своего бракосочетания.",
              en: "He said he would never forget his {{wedding day}}.",
            },
            {
              ru: "Они опоздали (досл.: были опоздавшими) на службу в церковь.",
              en: "They were late for the {{service}}.",
            },
            {
              ru: "У невесты и жениха было мало родственников.",
              en: "The {{bride}} and the {{bridegroom}} had few {{relatives}}.",
            },
            { ru: "Вы были одним из гостей?", en: "Were you one of the {{guests}}?" },
            { ru: "Я доволен, что я холостяк.", en: "I’m glad I’m a {{bachelor}}" },
            {
              ru: "Как долго невеста его знает?",
              en: "How long has the {{bride}} known him?",
            },
            { ru: "Жених - мой брат.", en: "The {{bridegroom}} is my brother." },
          ]}
        />
      </Group>
      <Group>
        <p>Для запоминания новых слов попробуйте перевести их ещё раз с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "жених", en: "{{bridegroom}}" },
            { ru: "развод", en: "{{divorce}}" },
            { ru: "гость", en: "{{guest}}" },
            { ru: "обручальное кольцо", en: "{{wedding ring}}" },
            { ru: "невеста", en: "{{bride}}" },
            { ru: "служба (в церкви)", en: "{{service}}" },
            { ru: "бог", en: "{{God}}" },
            { ru: "родственники, семья", en: "{{relatives}}" },
            { ru: "день бракосочетания", en: "{{wedding day}}" },
            { ru: "брак", en: "{{wedding}}" },
            { ru: "холостяк", en: "{{bachelor}}" },
            { ru: "супружество", en: "{{marriage}}" },
          ]}
        />
      </Group>
      <Group>
        <p>Перейдем к грамматике.</p>
        <p>
          <em>Возьмем два простых предложения:</em>
        </p>
        <p>
          <strong>
            I saw the match yesterday.
            <br />
            The match was good.
          </strong>
        </p>
        <p>
          <em>Из этих двух простых предложений можно сделать одно сложное:</em>
        </p>
        <p>
          The match (<u>which/that</u> <strong>I saw yesterday</strong>) was good.
        </p>
        <p>
          <em>
            В этом предложении слово <strong>the match</strong> является подлежащим в главном
            предложении, но одновременно оно мыслится как дополнение к сказуемому (
            <strong>saw</strong>) в придаточном предложении (<strong>I saw yesterday</strong>). В
            таких случаях относительное местоимение, с которого начинается придаточное предложение (
            <strong>which/that</strong>), может быть опущено:
          </em>
        </p>
        <p>
          The match (<strong>I saw yesterday</strong>) was good.
        </p>
        <p>Вот еще несколько примеров, иллюстрирующих это правило:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The people (I visited) were very nice to me.",
              ru: "Люди, которых я посетил, были добры ко мне.",
            },
            {
              en: "Don’t lose the ticket (he has given to you).",
              ru: "Не потеряй билет, который он дал тебе.",
            },
            {
              en: "Do you like the book (you have read)?",
              ru: "Тебе нравится книга, которую ты прочитал?",
            },
            {
              en: "The news (we heard) was very bad.",
              ru: "Новости, которые мы услышали, были очень плохими.",
            },
            {
              en: "Is the car (you drove yesterday) expensive?",
              ru: "Машина, которую ты вел вчера, дорогая?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь переведите с русского на английский сложные предложения с определительными
          придаточными предложениями:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Эти люди, которых я знаю уже долгое время, были вчера уволены (с работы).",
              en: "{{These people, whom I have known for a long time, were fired yesterday.}}",
            },
            {
              ru: "Машина, которую я купил на прошлой неделе, очень быстрая.",
              en: "{{The car I bought last week is very fast.}}",
            },
            {
              ru: "Женщина, которая здесь прогуливается, - сестра моего отца.",
              en: "{{The woman who walks here is my father’s sister.}}",
            },
            {
              ru: "Где ты купила вещи, которые на тебе надеты?",
              en: "{{Where have you bought the clothes you are wearing?}}",
            },
            {
              ru: "Картофель, который мы выкопали, мелкий.",
              en: "{{The potatoes we have dug are small.}}",
            },
            {
              ru: "Этот стул, (который) очень старый, не для продажи.",
              en: "{{This chair, which is very old, is not for sale.}}",
            },
            {
              ru: "Дом, который мы построили, не очень высокий.",
              en: "{{The house we have built is not very high.}}",
            },
            {
              ru: "Полицейский, который арестовал преступника, сказал, что это было нелегко.",
              en: "{{The policeman that arrested the criminal said that it hadn’t been easy.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Запомните несколько новых прилагательных:</p>
        <VocabList
          items={[
            { en: "engaged", ru: "помолвленный" },
            { en: "happy", ru: "счастливый" },
            { en: "enormous", ru: "огромный" },
            { en: "single", ru: "одинокий (холостой, незамужняя)" },
            { en: "incredible", ru: "невероятный, неправдоподобный" },
            { en: "religious", ru: "религиозный" },
          ]}
        />
      </Group>
      <Group>
        <p>Вы найдёте эти слова в следующих примерах. Не забывайте о произношении:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Since when have they been **engaged**?",
              ru: "С какого времени они обручены?",
            },
            {
              en: "It was the **happiest** day of their lives.",
              ru: "Это был самый счастливый день в их жизни.",
            },
            {
              en: "They are going to live in an **enormous** house.",
              ru: "Они собираются жить в огромном доме.",
            },
            { en: "Are you still **single**?", ru: "Ты всё ещё холост?" },
            { en: "Their divorce is **incredible**.", ru: "Их развод невероятен." },
            {
              en: "These people are very **religious**.",
              ru: "Эти люди очень религиозны.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Заполните пропуски в следующих предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "В нашем городе есть огромный автомобильный завод.",
              en: "There is an {{enormous}} car factory in our town.",
            },
            {
              ru: "Это невероятно, что он уже здесь.",
              en: "It is {{incredible}} that he is already here.",
            },
            {
              ru: "Они только недавно были обручены.",
              en: "They had been {{engaged}} for only a short time.",
            },
            {
              ru: "Она сказала, что хочет остаться незамужней.",
              en: "She said that she wanted to stay {{single}}.",
            },
            {
              ru: "Большинство людей религиозно?",
              en: "Are most people {{religious}}?",
            },
            { ru: "Ты была счастлива в детстве?", en: "Were you {{happy}} as a child?" },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите новые слова с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "невероятный", en: "{{incredible}}" },
            { ru: "обручённый", en: "{{engaged}}" },
            { ru: "холостой, незамужняя", en: "{{single}}" },
            { ru: "огромный", en: "{{enormous}}" },
            { ru: "религиозный", en: "{{religious}}" },
            { ru: "счастливый", en: "{{happy}}" },
          ]}
        />
      </Group>
      <Group>
        <p>Вернёмся опять к грамматическим правилам.</p>
        <p>
          <em>
            Рассмотрим сложные предложения с придаточными условными. Такие предложения состоят из
            двух частей: условия и результата. Условия могут быть реальными, например:
          </em>
        </p>
        <p>
          <u>Если будет дождь, мы не поедем за город.</u>
          <br />А <em>условие</em>　　В <em>результат</em>
        </p>
        <p>
          <em>и нереальными, например:</em>
        </p>
        <p>
          <u>Если бы я был на твоем месте, я бы поехал за город.</u>
          <br />А <em>условие</em>　　В <em>результат</em>
        </p>
      </Group>
      <Group>
        <p>
          <em>
            Наиболее сложными для употребления являются предложения с нереальным условием.
            Употребление грамматических форм в них зависит от времени, к которому относятся условие
            и его результат. Здесь возможны такие варианты:
          </em>
        </p>
        <p>
          <em>1. И условие, и результат относятся к настоящему:</em>
        </p>
        <p>
          А: настоящее — <strong>If +</strong> прост. прош. вр.　,　Б: настоящее —{" "}
          <strong>would +</strong> осн. глагол
          <br />
          <strong>If I had money, I would buy a car.</strong>
          <br />
          Если бы у меня были деньги (сейчас), я бы купил машину (сейчас).
        </p>
        <p>
          <strong>Would</strong> передает значение <strong>бы</strong> в русском языке.{" "}
          <strong>Would</strong> часто сокращается как <strong>’d.</strong>
        </p>
        <p>
          <u>Примечание 1:</u>{" "}
          <em>
            глагол <strong>to be</strong> в придаточных нереального условия может иметь форму{" "}
            <strong>were</strong> для единственного и множественного числа; с I, he, she и it также употребляется was. Например:
          </em>
        </p>
        <p>
          <strong>If she were here, she’d see everything.</strong>
          <br />
          Если бы она была здесь (сейчас), она бы увидела все (сейчас).
        </p>
        <p>
          <u>Примечание 2:</u>{" "}
          <em>
            модальные глаголы в главном предложении употребляются без <strong>would</strong>, но в
            простом прошедшем времени. Например:
          </em>
        </p>
        <p>
          <strong>If I had money, I could buy a car.</strong>
          <br />
          Если бы у меня были деньги (сейчас), я мог бы купить машину (сейчас).
        </p>
        <p>
          <em>2. И условие, и результат относятся к прошедшему:</em>
        </p>
        <p>
          А: прошедшее — <strong>If +</strong> заверш. прош. вр.　,　Б: прошедшее —{" "}
          <strong>would + have +</strong> причастие прошедшего времени
          <br />
          <strong>If I had had money, I would have bought a car.</strong>
          <br />
          Если бы у меня были деньги (тогда), я бы купил машину (тогда).
        </p>
        <p>
          <em>3. Условие относится к прошедшему, а результат - к настоящему.</em>
          <br />
          А: прошедшее — <strong>If +</strong> заверш. прош. вр.　,　Б: настоящее —{" "}
          <strong>would +</strong> осн. глагол
          <br />
          <strong>If I had had money, I would buy a car.</strong>
          <br />
          Если бы у меня были деньги (тогда), я бы купил машину (сейчас).
        </p>
      </Group>
      <Group>
        <p>А теперь попробуйте перевести с русского языка на английский:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я бы знала теперь, если бы ты мне сказал (тогда).",
              en: "{{I would know that if you had told me.}}",
            },
            {
              ru: "Они бы подождали, если бы имели больше времени.",
              en: "{{They would have waited if they had had more time.}}",
            },
            {
              ru: "Мой отец понял бы, если бы ты это сделал.",
              en: "{{My father would have understood if you had done that.}}",
            },
            {
              ru: "Он был бы богатым, если бы усерднее работал.",
              en: "{{He would have been rich if he had worked harder.}}",
            },
            {
              ru: "Она бы купила мебель, если бы она не была такой дорогой.",
              en: "{{She would have bought the furniture if it had not been so expensive.}}",
            },
            {
              ru: "Я бы отправила письмо, если бы имела марку.",
              en: "{{I would have sent the letter if I had had a stamp.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Добавим к нашему словарному запасу группу новых глаголов:</p>
        <p>
          <em>а) правильные:</em>
        </p>
        <VocabList
          items={[
            { en: "to marry — married — married", ru: "жениться, выйти замуж" },
            { en: "to look — looked — looked", ru: "выглядеть, смотреть" },
            { en: "to divorce — divorced — divorced", ru: "разойтись, давать развод" },
            { en: "to attend — attended — attended", ru: "посещать, присутствовать" },
            { en: "to believe — believed — believed", ru: "верить, допускать" },
          ]}
        />
        <p>
          <em>б) неправильный:</em>
        </p>
        <VocabList items={[{ en: "to swear — swore — sworn", ru: "клясться, присягать" }]} />
      </Group>
      <Group>
        <p>
          Употребим эти глаголы в английских предложениях. Поработайте над произношением и обратите
          внимание на перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "They **married** last week.",
              ru: "Они поженились на прошлой неделе.",
            },
            {
              en: "You have **looked** tired all day.",
              ru: "Ты целый день выглядишь усталым.",
            },
            {
              en: "She **divorced** him after two years of marriage.",
              ru: "Она развелась с ним после двух лет супружества.",
            },
            {
              en: "I have **attended** a wedding this week.",
              ru: "На этой неделе я был на свадьбе.",
            },
            {
              en: "He **believed** everything she said.",
              ru: "Он верил всему, что она говорила.",
            },
            {
              en: "She has **sworn** never to leave him.",
              ru: "Она поклялась, что никогда не покинет его.",
            },
            { en: "How long have they been **married**?", ru: "Как долго они женаты?" },
            {
              en: "He **looked** older than he was.",
              ru: "Он выглядел старше, чем он был.",
            },
            { en: "Why have you **divorced** her?", ru: "Почему ты с ней развёлся?" },
            {
              en: "We **attended** the wedding service.",
              ru: "Мы присутствовали на венчании в церкви (досл.: на брачной церковной службе).",
            },
            {
              en: "I have never **believed** his stories.",
              ru: "Я никогда не верила его рассказам.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Выберите соответствующую форму одного из новых глаголов для каждого из английских
          предложений:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Ты можешь поклясться, что это правда?",
              en: "Can you {{swear}} that it is true?",
            },
            {
              ru: "Они всегда верили в бога.",
              en: "They {{have}} always {{believed}} in God.",
            },
            {
              ru: "Сколько человек присутствовало на бракосочетании?",
              en: "How many people {{attended}} the wedding?",
            },
            {
              ru: "Они разведены много лет.",
              en: "They {{have been divorced}} for many years.",
            },
            { ru: "Они выглядели счастливыми.", en: "They {{looked}} happy." },
            { ru: "За кого ты вышла замуж?", en: "Who {{have}} you {{married}}?" },
            {
              ru: "Он женился на моей сестре в прошлом месяце.",
              en: "He {{married}} my sister last month.",
            },
            {
              ru: "Я допускаю, что уже поздно.",
              en: "I {{believe}} it’s too late already.",
            },
            {
              ru: "Ты никогда не выглядела лучше.",
              en: "You {{have}} never {{looked}} better.",
            },
            {
              ru: "Почему она с ним развелась?",
              en: "Why {{did}} she {{divorce}} him?",
            },
            {
              ru: "Ты когда-нибудь был на венчании в церкви?",
              en: "{{Have}} you ever {{attended}} a wedding service?",
            },
            {
              ru: "Они верили тому, что люди говорят.",
              en: "They {{believed}} what people said.",
            },
            {
              ru: "Он поклялся найти убийцу.",
              en: "He {{has sworn}} to find the murderer.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Ещё раз повторите все три формы новых глаголов:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "выглядеть", en: "{{to look}} — {{looked}} — {{looked}}" },
            {
              ru: "жениться, выходить замуж",
              en: "{{to marry}} — {{married}} — {{married}}",
            },
            {
              ru: "верить, допускать",
              en: "{{to believe}} — {{believed}} — {{believed}}",
            },
            {
              ru: "давать развод, разойтись",
              en: "{{to divorce}} — {{divorced}} — {{divorced}}",
            },
            { ru: "клясться, присягать", en: "{{to swear}} — {{swore}} — {{sworn}}" },
            {
              ru: "посещать, присутствовать",
              en: "{{to attend}} — {{attended}} — {{attended}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь снова переходим к грамматическим правилам:</p>
        <p>
          <em>
            Модальный глагол <strong>can</strong> может употребляться в форме простого прошедшего
            времени (<strong>could</strong>) для придания большей вежливости вопросу:
          </em>
        </p>
        <p>
          <strong>Could</strong> you give me some information?
        </p>
      </Group>
      <Group>
        <p>
          <em>
            Как уже указывалось раньше (см. с. 24), в некоторых сложных предложениях относительное
            местоимение, которое присоединяет придаточное предложение, может быть опущено:
          </em>
        </p>
        <p>
          The match (<u>which/that</u>) <strong>I saw yesterday</strong> was good.
        </p>
        <p>
          <em>
            Если перед относительным местоимением стоит предлог, то при опускании местоимения
            предлог переносится и располагается после сказуемого относительного предложения:
          </em>
        </p>
        <TransExercise
          direction="en-en2"
          items={[
            {
              en: "He is the man for **whom** I have looked everywhere.",
              en2: "He is the man I have looked **for** everywhere.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Попробуем понять суть этого типа сложных предложений. Переведите с русского на английский:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Это новость, которую я ждал.",
              en: "{{This is the news I have waited for.}}",
            },
            {
              ru: "Мы дадим им деньги, которые они просили.",
              en: "{{We will give them the money they have asked for.}}",
            },
            {
              ru: "Кто эти люди, на которых ты смотришь?",
              en: "{{Who are these people you are looking at?}}",
            },
            {
              ru: "Машина, о которой ты говоришь, очень быстрая.",
              en: "{{The car you are talking about is very fast.}}",
            },
            {
              ru: "Тебе нравится музыка, которую мы слушаем?",
              en: "{{Do you like the music we are listening to?}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Относительные местоимения (союзные слова) в придаточном предложении можно опустить также
            в тех случаях, когда определяемое слово является обстоятельством времени, например
            (придаточные предложения взяты в скобки):
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "It happened __the day__ (we bought our house).",
              ru: "Это произошло __в тот день__, когда мы купили наш дом.",
            },
            {
              en: "It was __the year__ (my father died).",
              ru: "Это было __в тот год__, когда умер мой отец.",
            },
            {
              en: "What is __the time__ (he usually gets up)?",
              ru: "В котором часу он обычно встает? (досл.: Каково время, в которое он обычно встает?)",
            },
          ]}
        />
        <p>
          <em>
            Подчеркнутые слова <strong>day, year</strong> и <strong>time</strong> являются
            обстоятельствами времени.
          </em>
        </p>
        <p>
          <em>
            Вместо пропущенного союзного слова <strong>that</strong> мы можем соответственно
            записать <strong>on which, in which, at which:</strong>
          </em>
        </p>
        <p>
          It happened the day <strong>on which</strong> we bought our house.
          <br />
          It was the year <strong>in which</strong> my father died.
          <br />
          What is the time <strong>at which</strong> he usually gets up?
        </p>
      </Group>
      <Group>
        <p>
          <em>
            Относительные местоимения могут опускаться также в следующем случае. Рассмотрим два
            предложения:
          </em>
        </p>
        <p>
          1. I don’t like <strong>that kind of man.</strong>
          <br />
          2. He has become <strong>that kind of man.</strong>
        </p>
        <p>
          <em>
            Последний элемент (<strong>that kind of man</strong>) одинаковый в обоих предложениях.
            При соединении двух простых в одно сложное, предложение 2 становится придаточным и
            поэтому последний элемент в нем выпадает:
          </em>
        </p>
        <p>
          I don’t like the kind of man <strong>that</strong> he has become.
        </p>
        <p>
          <em>
            В таких предложениях, как и в случаях, рассматривавшихся выше, относительное местоимение
            может быть пропущено:
          </em>
        </p>
        <p>
          I don’t like the kind of man <strong>he has become.</strong>
        </p>
      </Group>
      <Group>
        <p>
          В нашем следующем упражнении уделим внимание повторению всех правил этой части урока. Если
          оно не составит особой трудности для Вас, то это означает, что Вы можете приступить к
          изучению второй части 28 урока.
        </p>
        <p>Переведите на английский язык:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мужчина, которого они арестовали, ещё не признал себя виновным.",
              en: "{{The man they have arrested has not confessed yet.}}",
            },
            {
              ru: "Они признали бы арестанта виновным, если бы было больше доказательств.",
              en: "{{They would have convicted the prisoner if there had been more evidence.}}",
            },
            {
              ru: "Я пришёл спросить, как ты себя чувствуешь?",
              en: "{{I came to ask how you are.}}",
            },
            {
              ru: "Холостяк, о котором она говорила, был одним из моих родственников.",
              en: "{{The bachelor she talked about was one of my relatives.}}",
            },
            {
              ru: "День, в который они поженились, был невероятно жарким.",
              en: "{{The day they married was incredibly hot.}}",
            },
            {
              ru: "Она уже больше не та счастливая женщина, какой она была в день своего бракосочетания.",
              en: "{{She is no longer the happy woman she was on her wedding day.}}",
            },
            {
              ru: "Жених знал невесту очень долгое время.",
              en: "{{The bridegroom had known the bride for a very long time.}}",
            },
            {
              ru: "На этой неделе было много венчаний в церкви.",
              en: "{{There have been many wedding services this week.}}",
            },
            {
              ru: "Почему он поклялся остаться холостяком?",
              en: "{{Why has he sworn to stay single?}}",
            },
            {
              ru: "Обручальные кольца, которые нам показали, были невероятно дорогими.",
              en: "{{The wedding rings we were shown were outrageously expensive.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>И снова упражнение на произношение. Читайте построчно:</p>
        <p>
          happy — marriage — bachelor — man — hat
          <br />
          wedding — guest — relatives — men — when
          <br />
          divorce — corn — enormous — dawn — sworn
          <br />
          engaged — outrageous — rate — late — gave
        </p>
      </Group>
    </>
  );
}
