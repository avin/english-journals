import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson27Part2() {
  return (
    <>
      <h2>УРОК 27. ЧАСТЬ ВТОРАЯ</h2>
      <Group>
        <p>
          Продолжим изучать лексику на юридическую тему. Вот несколько новых существительных.
          Читайте их вслух, работая над произношением.
        </p>
        <VocabList
          items={[
            { en: "sentence", ru: "приговор" },
            { en: "remorse", ru: "угрызения совести, раскаяние" },
            { en: "police-station", ru: "комиссариат, полицейский участок" },
            { en: "ticket", ru: "квитанция (здесь: штрафная)" },
            { en: "speeding", ru: "езда с максимальной скоростью, превышение скорости" },
            { en: "murder", ru: "убийство" },
            { en: "murderer", ru: "убийца" },
            { en: "evidence", ru: "доказательство, свидетельство" },
            { en: "behaviour", ru: "поведение" },
            { en: "blackmail", ru: "шантаж" },
            { en: "capital punishment", ru: "смертная казнь" },
            { en: "death sentence", ru: "смертный приговор" },
          ]}
        />
      </Group>
      <Group>
        <p>Повторите слова ещё раз в другой последовательности, стараясь запомнить перевод:</p>
        <VocabList
          items={[
            { en: "murderer", ru: "убийца" },
            { en: "speeding", ru: "езда с максимальной скоростью, превышение скорости" },
            { en: "sentence", ru: "приговор" },
            { en: "capital punishment", ru: "смертная казнь" },
            { en: "remorse", ru: "угрызения совести, раскаяние" },
            { en: "ticket", ru: "квитанция (здесь: штрафная)" },
            { en: "blackmail", ru: "шантаж" },
            { en: "murder", ru: "убийство" },
            { en: "evidence", ru: "доказательство, свидетельство" },
            { en: "death sentence", ru: "смертный приговор" },
            { en: "police-station", ru: "комиссариат, полицейский участок" },
            { en: "behaviour", ru: "поведение" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Прочтите вслух английские предложения, в которых употреблены новые слова, и проследите за
          их переводом:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "He got a light **sentence**.", ru: "Он получил мягкий приговор." },
            {
              en: "Does he feel any **remorse**?",
              ru: "Он чувствует какие-нибудь угрызения совести?",
            },
            {
              en: "They were taken to the **police-station**.",
              ru: "Их отвели в полицейский участок.",
            },
            {
              en: "Do you often get a **ticket**?",
              ru: "Ты часто получаешь штрафную квитанцию?",
            },
            {
              en: "Last week I got one for **speeding**.",
              ru: "На прошлой неделе я получил одну за превышение скорости.",
            },
            {
              en: "Is **murder** the most serious crime?",
              ru: "Убийство - самое тяжёлое преступление?",
            },
            {
              en: "Is it known who the **murderer** was?",
              ru: "Известно, кто был убийцей?",
            },
            {
              en: "There is enough **evidence**.",
              ru: "Есть достаточно доказательств.",
            },
            {
              en: "What do you think of her **behaviour**?",
              ru: "Что ты думаешь о её поведении?",
            },
            { en: "They are guilty of **blackmail**.", ru: "Они виновны в шантаже." },
            {
              en: "Do we need **capital punishment**?",
              ru: "Нам нужна смертная казнь?",
            },
            {
              en: "The **death sentence** did not scare him.",
              ru: "Смертный приговор не испугал его.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Заполните пропуски в английских предложениях, не забывая о произношении.</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "На этой неделе было (совершено) три убийства.",
              en: "There have been three {{murders}} this week.",
            },
            {
              ru: "Полицейский участок находится возле гостиницы.",
              en: "The {{police-station}} is next to the hotel.",
            },
            { ru: "Доказательств мало.", en: "There is little {{evidence}}." },
            {
              ru: "Их поведение очень странно.",
              en: "Their {{behaviour}} is very strange.",
            },
            {
              ru: "Убийцы были арестованы.",
              en: "The {{murderers}} have been arrested.",
            },
            { ru: "Шантаж часто прибылен.", en: "{{Blackmail}} is often profitable." },
            {
              ru: "Какой приговор они получили?",
              en: "What {{sentence}} have they got?",
            },
            {
              ru: "Некоторые люди считают смертную казнь ненужной (бесполезной).",
              en: "Some people think {{capital punishment}} useless.",
            },
            {
              ru: "Полицейский дал ему квитанцию.",
              en: "The policeman gave him a {{ticket}}.",
            },
            {
              ru: "Бывает ли смертная казнь за воровство?",
              en: "Is there a {{death sentence}} for theft?",
            },
            {
              ru: "Он не чувствовал угрызений совести.",
              en: "He felt no {{remorse}}.",
            },
            {
              ru: "Превышение скорости очень опасно и для тебя, и для других.",
              en: "{{Speeding}} is dangerous to yourself and to others.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь, вероятно, Вы сможете перевести новые слова с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "убийца", en: "{{murderer}}" },
            { ru: "смертный приговор", en: "{{death sentence}}" },
            { ru: "доказательство, свидетельство", en: "{{evidence}}" },
            { ru: "приговор", en: "{{sentence}}" },
            { ru: "шантаж", en: "{{blackmail}}" },
            { ru: "превышение скорости", en: "{{speeding}}" },
            { ru: "смертная казнь", en: "{{capital punishment}}" },
            { ru: "квитанция", en: "{{ticket}}" },
            { ru: "полицейский участок", en: "{{police-station}}" },
            { ru: "убийство", en: "{{murder}}" },
            { ru: "поведение", en: "{{behaviour}}" },
            { ru: "угрызения совести", en: "{{remorse}}" },
          ]}
        />
      </Group>
      <Group>
        <p>Вернёмся к теме употребления прошедшего завершённого времени.</p>
        <p>
          <em>
            Прошедшее завершённое время употребляется также для описания события, которое имело
            место, или действия, которое состоялось в прошлом прежде, чем окончился определённый
            отрезок времени в прошлом, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Many of our friends **had died** that year.",
              ru: "Много наших друзей *умерло* в тот год. (тот год закончился и после этого прошло время)",
            },
            {
              en: "Three accidents **had happened** that day.",
              ru: "В тот день *произошло* три несчастных случая.",
            },
            {
              en: "We were glad that we **had harvested** our barley that week.",
              ru: "Мы обрадовались, что *собрали* ячмень на той неделе.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Поставьте глаголы в данных предложениях в соответствующую форму в настоящем или прошедшем
          завершённом времени:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Сегодня после полудня мы встретили много друзей.",
              en: "We {{have met}} many friends this afternoon.",
            },
            {
              ru: "В том месяце они уволили с работы много людей.",
              en: "They {{had fired}} many people that month.",
            },
            {
              ru: "Я написал сегодня много писем.",
              en: "I {{have written}} many letters today.",
            },
            {
              ru: "В этом году он почти не видел никаких матчей.",
              en: "He {{has}} hardly {{seen}} any matches this year.",
            },
            {
              ru: "Тем летом у неё было четыре (места) работы.",
              en: "She {{had had}} four jobs that summer.",
            },
            {
              ru: "Мы обогнали в тот день много машин.",
              en: "We {{had overtaken}} many cars that day.",
            },
            {
              ru: "В ту зиму выпало мало снега.",
              en: "Little snow {{had fallen}} that winter.",
            },
            {
              ru: "Наш урожай в том году не удался.",
              en: "Our crop {{had failed}} that year.",
            },
            {
              ru: "Они показали нам в тот день их фабрики.",
              en: "They {{had shown}} their factories to us that day.",
            },
            { ru: "Сегодня шёл дождь.", en: "It {{has rained}} today." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Снова несколько новых слов. Это прилагательные. Читайте слова вслух и старайтесь запомнить
          их значение:
        </p>
        <VocabList
          items={[
            { en: "relieved", ru: "облегчённый" },
            { en: "sufficient", ru: "достаточный" },
            { en: "violent", ru: "сильный, жестокий" },
            { en: "decent", ru: "приличный, порядочный" },
            { en: "envious (of)", ru: "завистливый" },
            { en: "gentle", ru: "мягкий, добрый" },
          ]}
        />
      </Group>
      <Group>
        <p>А вот их употребление в предложениях:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He **was relieved** when he was not prosecuted.",
              ru: "Он почувствовал облегчение, когда (что) его не преследовали в судебном порядке.",
            },
            { en: "Is this **sufficient** for today?", ru: "Достаточно на сегодня?" },
            {
              en: "He has always been a **violent** man.",
              ru: "Он всегда был жестоким человеком.",
            },
            { en: "Most people are **decent**.", ru: "Большая часть людей порядочны." },
            {
              en: "The thief said he was **envious** of rich people.",
              ru: "Вор сказал, что завидовал богатым людям.",
            },
            { en: "What a **gentle** person she is!", ru: "Какой она мягкий человек!" },
          ]}
        />
      </Group>
      <Group>
        <p>В следующих предложениях самостоятельно подберите слова для английских предложений:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Это приличные люди.", en: "These are {{decent}} people." },
            {
              ru: "Ты тоже почувствовал облегчение?",
              en: "Were you {{relieved}} too?",
            },
            { ru: "Будь мягок с ними!", en: "Be {{gentle}} to them." },
            { ru: "Масла достаточно?", en: "Is there {{sufficient}} oil?" },
            { ru: "Они всегда такие жестокие?", en: "Are they always so {{violent}}?" },
            { ru: "Не стоит быть завистливым.", en: "It’s no use being {{envious}}." },
          ]}
        />
      </Group>
      <Group>
        <p>Ещё раз поработайте с новыми словами. Переведите на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "приличный, порядочный", en: "{{decent}}" },
            { ru: "завистливый", en: "{{envious}}" },
            { ru: "облегчённый, чувствующий облегчение", en: "{{relieved}}" },
            { ru: "милый", en: "{{gentle}}" },
            { ru: "сильный, жестокий", en: "{{violent}}" },
            { ru: "достаточный, настоящий", en: "{{sufficient}}" },
          ]}
        />
      </Group>
      <Group>
        <p>Вернёмся к прошедшему завершенному времени.</p>
        <p>
          <em>
            Как и настоящее завершенное время, прошедшее завершенное время в придаточных
            предложениях условия и времени передает действие, которое завершится к определенному
            моменту в будущем. В случае с настоящим завершенным временем будущее определяется по
            отношению к моменту речи в настоящем. А в случае с прошедшим завершенным временем - по
            отношению к точке, которая находится в прошлом (будущее в прошедшем). Сравните:
          </em>
        </p>
        <TransExercise
          direction="en-en2"
          items={[
            {
              en: "Настоящее завершенное время",
              en2: "Прошедшее (предпрошедшее) завершенное время",
            },
            {
              en: "1. She **will write** us as soon as she **has reached** her destination.",
              en2: "1A. She said she **would write** us as soon as she **had reached** her destination.",
            },
            {
              en: "2. He **will help** us after he **has repaired** his car.",
              en2: "2A. He said he **would help** us after he **had repaired** his car.",
            },
          ]}
        />
        <p>
          <em>
            Предложения 1 - 1А и 2 - 2А на русский язык переводятся одинаково (за исключением «он
            (она) сказал(а)». Сравните:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "1. Она напишет нам, как только доберется до места назначения.",
              ru: "1А. Она сказала, что напишет нам, как только доберется до места назначения.",
            },
            {
              en: "2. Он поможет нам, после того как отремонтирует свою машину.",
              ru: "2А. Он сказал, что поможет нам, после того как отремонтирует свою машину.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Для закрепления информации, изложенной выше, выполните упражнение на различение настоящего
          и прошедшего завершенных времен. Вставьте соответствующую форму на место пропусков в
          английских предложениях.
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Она просила, чтобы мы подождали, пока она вернётся.",
              en: "She asked us to wait till she {{had returned}}.",
            },
            {
              ru: "Я выйду, как только перестанет идти дождь.",
              en: "I will leave as soon as it {{has stopped}} raining.",
            },
            {
              ru: "Я выслушаю тебя, как только прочитаю это.",
              en: "I will listen to you when I {{have read}} this.",
            },
            {
              ru: "Он сказал, что ничего не сделает, пока мы не заплатим деньги.",
              en: "He said he would do nothing till we {{had paid}} the money.",
            },
            {
              ru: "Мы просили её вернуть книгу, как только она её прочитает.",
              en: "We asked her to return the book as soon as she {{had read}} it.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Примеры <strong>1А</strong> и <strong>2А</strong> являются предложениями в так называемой
          косвенной речи. В наших уроках это предложения, начинающиеся со слов: “They say...”, “She
          told us...”, “He said ...” и т. д.
        </p>
        <TransExercise
          direction="en-en2"
          items={[
            { en: "прямая речь", en2: "косвенная речь" },
            {
              en: "John says, “It is a nice evening“.",
              en2: "He says **it is a nice evening.**",
            },
            {
              en: "Ann tells us, “I cannot come.”",
              en2: "She tells us **she cannot come.**",
            },
            {
              en: "My parents say, “It will not be possible“.",
              en2: "They say **it will not be possible.**",
            },
          ]}
        />
        <p>
          <em>
            После слов, вводящих прямую речь, в английском языке, в отличие от русского, ставится не
            двоеточие, а запятая. Кавычки ставятся на линии верхнего среза строки как перед началом,
            так и после окончания прямой речи.
          </em>
        </p>
      </Group>
      <Group>
        <p>
          В английском языке образование предложений косвенной речи подчинено правилу согласования
          времён:
        </p>
        <p>
          <em>
            если сказуемое главного предложения выражено глаголом в одной из форм прошедшего времени
            (обычно в <strong>Past Indefinite</strong>), то глагол-сказуемое придаточного
            предложения не может употребляться в форме настоящего или будущего времени и имеет одну
            из форм прошедшего или будущего в прошедшем (<strong>Future in the Past</strong>).
          </em>
        </p>
        <p>Например:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "John **said it was** a nice evening.",
              ru: "Джон сказал, что это прекрасный вечер.",
            },
            {
              en: "Ann **told** us she **couldn’t** come.",
              ru: "Анна сказала нам, что не может прийти.",
            },
            {
              en: "My parents **said it would** not be possible.",
              ru: "Мои родители сказали, что это будет невозможно.",
            },
          ]}
        />
        <p>
          <strong>Внимание:</strong> в таких случаях <strong>will</strong> меняется на{" "}
          <strong>would</strong>. В утверждениях <strong>shall</strong> обычно тоже меняется на{" "}
          <strong>would</strong>, а в вопросах — на <strong>should</strong>.
        </p>
      </Group>
      <Group>
        <p>
          <em>
            Особым примером косвенной речи является уже известный Вам по нашим урокам так называемый{" "}
            <strong>косвенный вопрос</strong>. Обычно он начинается со слов: “He was asked...”, “She
            asked if ...”, “We don’t know if ...” и т. д.
          </em>
        </p>
        <p>
          <em>
            Характерной чертой косвенных вопросов является то, что придаточное предложение строится
            как утвердительное (в нем нет вспомогательных глаголов <strong>do, does</strong> и{" "}
            <strong>did</strong>, а в примерах с завершённым временем вспомогательный глагол{" "}
            <strong>to have</strong> стоит после подлежащего).
          </em>
        </p>
        <p>Рассмотрите несколько примеров для упражнения:</p>
        <TransExercise
          direction="en-en2"
          items={[
            {
              en: "1. I asked you, “Would you like something to drink?”",
              en2: "1. I asked **if you wanted something to drink.**",
            },
            {
              en: "2. I wonder, “Is John at home?”",
              en2: "2. I want to know **if John is at home.**",
            },
            {
              en: "3. I asked them, “How long have you used that room?”",
              en2: "3. They were asked **how long they had used that room.**",
            },
          ]}
        />
        <p>
          <em>
            Когда прямой вопрос начинается со вспомогательного или модального глагола (1 и 2
            предложения), косвенный вопрос присоединяется к главному предложению при помощи слов{" "}
            <strong>whether</strong> или <strong>if</strong> (не путать с условным союзом{" "}
            <strong>if если</strong>), имеющих значение частицы <strong>ли.</strong>
          </em>
        </p>
      </Group>
      <Group>
        <p>
          Поработайте с новыми глаголами (все они правильные). Запомните их произношение, основные
          формы и значение:
        </p>
        <VocabList
          items={[
            { en: "to accuse (of) — accused — accused", ru: "обвинять, осуждать" },
            { en: "to release — released — released", ru: "освобождать" },
            { en: "to murder — murdered — murdered", ru: "убивать" },
            { en: "to report — reported — reported", ru: "доносить, сообщать" },
            { en: "to convict (of) — convicted — convicted", ru: "признать виновным" },
            { en: "to punish — punished — punished", ru: "наказывать" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь понаблюдайте за их употреблением в предложениях. Вы найдёте здесь примеры косвенной
          речи:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We didn’t know what he was **accused of**.",
              ru: "Мы не знали, какое обвинение ему предъявили.",
            },
            { en: "They soon **released** them.", ru: "Они вскоре их освободили." },
            {
              en: "She has **reported** the theft of her bicycle.",
              ru: "Она сообщила о краже своего велосипеда.",
            },
            {
              en: "The butcher **murdered** his neighbour yesterday.",
              ru: "Мясник убил вчера своего соседа.",
            },
            {
              en: "They say he has been **convicted of** blackmail.",
              ru: "Говорят, что он признан виновным в шантаже.",
            },
            {
              en: "The parents **punished** their children severely.",
              ru: "Родители сурово наказали своих детей.",
            },
            {
              en: "The policeman **accused** me of speeding.",
              ru: "Полицейский обвинил меня в превышении скорости.",
            },
            {
              en: "Do you know when she was **released**?",
              ru: "Ты знаешь, когда она была освобождена?",
            },
            {
              en: "They didn’t tell us who had **reported** the murder.",
              ru: "Они не сказали нам, кто сообщил об убийстве.",
            },
            {
              en: "That man has **murdered** his own father.",
              ru: "Тот человек убил своего собственного отца.",
            },
            {
              en: "They **convicted** them of the theft.",
              ru: "Они признали их виновными в краже.",
            },
            {
              en: "Do you think he has been **punished** enough?",
              ru: "Ты думаешь, что он был достаточно наказан?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Самостоятельно заполните пропуски в английских предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мы сообщили в полицейском участке о краже.",
              en: "We {{reported}} the theft at the police-station.",
            },
            {
              ru: "Почему они его освободили?",
              en: "Why {{have}} they {{released}} him?",
            },
            {
              ru: "Он обвинил меня в краже его сапог.",
              en: "He {{accused}} me of stealing his boots.",
            },
            {
              ru: "Почему они их не наказали?",
              en: "Why {{haven’t}} they {{punished}} them?",
            },
            {
              ru: "За что они признали его виновным?",
              en: "What did they {{convict}} him of?",
            },
            {
              ru: "Он убил свою секретаршу.",
              en: "He {{has murdered}} his secretary.",
            },
            {
              ru: "Ты сообщил о грабеже?",
              en: "{{Have}} you {{reported}} the robbery?",
            },
            {
              ru: "Они скоро освободят (этого) невиновного человека.",
              en: "They’ll soon {{release}} the innocent man.",
            },
            {
              ru: "Кто был обвинён во взломе?",
              en: "Who {{has been accused}} of the burglary?",
            },
            {
              ru: "Они наказали их за преступление, которое они не совершали.",
              en: "They {{punished}} them for the crime which they had not committed.",
            },
            {
              ru: "Он уже был признан виновным (осужден)?",
              en: "{{Has}} he {{been convicted}} yet?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Последний раз возвращаемся в этом уроке к прошедшему завершённому времени.</p>
        <p>
          <em>
            Прошедшее завершённое время служит для выражения действия, которое произошло до
            определённого момента в прошлом, а в косвенной речи - для описания событий прошлого,
            имевших место в более раннем прошлом.
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "When we met her last week she told us that she **had met** an old friend two days before.",
              ru: "Когда мы встретили ее на прошлой неделе, она рассказала нам, что за два дня до этого встретила старого друга.",
            },
            {
              en: "They told him yesterday that they **had fired** two of his colleagues that morning.",
              ru: "Вчера ему сказали, что в то утро уволили двух его коллег.",
            },
            {
              en: "In his letter he said that he **had sold** his old car a week before.",
              ru: "В своем письме он рассказал, что за неделю до этого продал свой старый автомобиль.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В следующих предложениях употребите глаголы в соответствующей форме настоящего или
          прошедшего завершенного времени:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мы знаем их (уже) 25 лет.",
              en: "We {{have known}} them for 25 years.",
            },
            {
              ru: "Когда я его встретила, он мне сказал, что накануне вечером он написал мне письмо.",
              en: "When I met him he told me that he {{had written}} a letter to me the night before.",
            },
            { ru: "Мы вернули книги.", en: "We {{have returned}} the books." },
            {
              ru: "Когда они посетили нас, они хотели узнать, видели ли мы матч.",
              en: "When they visited us they wanted to know if we {{had seen}} the match.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Перед Вами итоговое упражнение урока, обобщающее изученный грамматический материал.
          Самостоятельно (пользуясь красным фильтром) переведите предложения на английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "В прошлом месяце исполнилось 5 лет, как преступник сидел в тюрьме.",
              en: "{{Last month that criminal had been in prison for five years.}}",
            },
            {
              ru: "Утром мы смогли увидеть, что снег шёл много часов.",
              en: "{{In the morning we could see that it had snowed for hours.}}",
            },
            {
              ru: "В ту неделю выпало уже много дождей.",
              en: "{{A lot of rain had already fallen that week.}}",
            },
            {
              ru: "Заключенный будет освобождён, как только заплатит штраф.",
              en: "{{The prisoner will be released as soon as he has paid a fine.}}",
            },
            {
              ru: "Нам вчера сообщили, что убийца признал свою вину накануне.",
              en: "{{We were told yesterday that the murderer had confessed the day before.}}",
            },
            {
              ru: "Он успокоился, когда не получил (штрафную) квитанцию за превышение скорости.",
              en: "{{He was relieved when he did not get a ticket for speeding.}}",
            },
            {
              ru: "Я никогда не понимал поведения жестоких людей.",
              en: "{{I have never understood the behaviour of violent people.}}",
            },
            {
              ru: "Достаточно ли доказательств, (чтобы) признать его виновным (осудить)?",
              en: "{{Is there sufficient evidence to convict him?}}",
            },
            {
              ru: "Мы думали, что он порядочный человек, но теперь мы услышали, что он был обвинён в шантаже.",
              en: "{{We thought that he was a decent person, but we have heard now that he had been accused of blackmail.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>И, наконец, фонетическое упражнение. Читайте вслух построчно:</p>
        <p>
          theft — death — envious — gentle — arrest
          <br />
          relived — decent — thief — release
          <br />
          fine — crime — time — rise — child
          <br />
          convict — criminal — fish — thick — guilty
        </p>
      </Group>
    </>
  );
}
