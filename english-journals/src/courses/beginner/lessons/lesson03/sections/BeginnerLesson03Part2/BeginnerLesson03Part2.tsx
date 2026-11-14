import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson03Part2() {
  return (
    <>
      <h2>УРОК 3. ЧАСТЬ ВТОРАЯ</h2>
      <Group>
        <p>
          Следующие предложения содержат слово, которого Вы еще не знаете. Прочитайте вслух
          английский текст и обратите внимание на значение нового слова:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I look **through** the window.", ru: "Я смотрю *через* окно." },
            {
              en: "**Through** and **through**.",
              ru: "Основательно, насквозь, до конца.",
            },
            {
              en: "It’s a **through** train to Paris.",
              ru: "Это *прямой* поезд (экспресс) до Парижа.",
            },
            {
              en: "It is a street for **through** traffic.",
              ru: "Это улица для *беспересадочного* движения (движения без остановок).",
            },
          ]}
        />
        <VocabList
          items={[{ en: "through", ru: "через, по, сквозь; насквозь, от начала до конца;" }]}
        />
      </Group>
      <Group>
        <p>А теперь другое слово:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "She’s **behind** the building.", ru: "Она *за* зданием." },
            { en: "I look **behind** you.", ru: "Я смотрю *позади* тебя." },
            { en: "He walks **behind** Boris.", ru: "Он идет *за* Борисом." },
            {
              en: "The office is **behind** the school.",
              ru: "(Этот) Офис *за* школой.",
            },
          ]}
        />
        <VocabList items={[{ en: "behind", ru: "за, позади, после;" }]} />
      </Group>
      <Group>
        <p>
          Рассмотрим несколько примеров употребления слов <strong>through</strong> и{" "}
          <strong>behind</strong>. Читайте вслух, контролируя правильность своего произношения с
          помощью красного фильтра:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я должен быть *за* (этим) магазином.",
              en: "I have to be **behind** the shop.",
            },
            {
              ru: "Я *основательно* знаю (этот) город.",
              en: "I know the town **through and through**.",
            },
            {
              ru: "Она видит *через* окно красную машину.",
              en: "She sees a red car **through** the window.",
            },
            {
              ru: "Ты разговариваешь с (этой) женщиной *за* (этим) столом.",
              en: "You speak to the woman **behind** the table.",
            },
            {
              ru: "Он ездит *по* (этому) городу на велосипеде.",
              en: "He goes **through** the town by bicycle.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Глагол <em>делать</em> по-английски <strong>to do</strong>.
        </p>
        <p>
          <em>
            Сравним спряжение этого глагола со спряжением глагола <strong>to go</strong>:
          </em>
        </p>
        <VocabList
          items={[
            { en: "I go", ru: "я иду" },
            { en: "I do", ru: "я делаю" },
            { en: "we go", ru: "мы идем" },
            { en: "we do", ru: "мы делаем" },
            { en: "he goes", ru: "он идет" },
            { en: "he does", ru: "он делает" },
            { en: "she goes", ru: "она идет" },
            { en: "she does", ru: "она делает" },
          ]}
        />
        <p>
          <em>На письме они похожи, но обратите внимание на различие в произношении.</em>
        </p>
      </Group>
      <Group>
        <p>Повторите еще раз:</p>
        <VocabList
          items={[
            { en: "to do", ru: "делать" },
            { en: "I do", ru: "я делаю" },
            { en: "he does", ru: "он делает" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вопросительное предложение начинается обычно со <em>вспомогательного</em> глагола{" "}
          <strong>do</strong> или <strong>does</strong>. <em>Смысловой</em> глагол имеет форму
          инфинитива без частицы <strong>to</strong>.
        </p>
        <p>Например:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "**Do** you **open** the window?", ru: "Ты открываешь окно?" },
            { en: "**Do** we **wait** for Maria?", ru: "Мы ждем Марию?" },
            { en: "**Do** you **go** to the hotel?", ru: "Вы идете в гостиницу?" },
            { en: "**Does** he **want** to go?", ru: "Он хочет идти?" },
            { en: "**Does** she **live** in Paris?", ru: "Она живет в Париже?" },
            {
              en: "**Does** it **have** to be a red car?",
              ru: "Это должен быть красный автомобиль?",
            },
          ]}
        />
        <p>
          <em>
            Обратите внимание на то, что в вопросительных предложениях с подлежащим, выраженным
            существительным или местоимением 3 лица ед. ч. (he, she, it), на первом месте стоит{" "}
            <strong>does</strong>, а смысловой глагол употребляется без окончания -s, в форме
            инфинитива без <strong>to</strong>.
          </em>
        </p>
        <p>
          <em>Например:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[{ en: "**Does** he **live** in Kiev?", ru: "Он живет в Киеве?" }]}
        />
      </Group>
      <Group>
        <p>
          Переведите устно с русского языка на английский, а затем тщательно отработайте
          произношение, опираясь на транскрипцию:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "(Эта) Девушка тоже хочет ехать поездом?",
              en: "{{Does the girl also want to go by train?}}",
            },
            {
              ru: "Нет, она хочет увидеть (этот) большой автобус.",
              en: "{{No, she wants to see the big bus.}}",
            },
            {
              ru: "Она ждет за (этой) входной дверью.",
              en: "{{She waits behind the entrance door.}}",
            },
            {
              ru: "Она видит (этот) автобус через (это) окно?",
              en: "{{Does she see the bus through the window?}}",
            },
            {
              ru: "(Эти) Девушки знают (этого) шофера?",
              en: "{{Do the girls know the driver?}}",
            },
            {
              ru: "Вы входите в (эту) милую церковь?",
              en: "{{Do you enter the nice church?}}",
            },
            {
              ru: "Мы хотим попросить первый стол.",
              en: "{{We want to ask for the first table.}}",
            },
            {
              ru: "Ты знаешь (эту) гостиницу на (этой) торговой улице?",
              en: "{{Do you know the hotel in the shopping street?}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Если в повествовательном предложении сказуемое выражено глаголом <strong>to be</strong> в
          каком-либо лице, то в вопросительном предложении вспомогательный глагол{" "}
          <strong>do</strong> или <strong>does</strong> не употребляется. Для образования вопроса
          глагол <strong>to be</strong> в той форме, в какой он употребляется в предложении,
          ставится на первое место.
        </p>
        <p>Например:</p>
        <p>
          You <strong>are</strong> a driver. — <strong>Are</strong> you a driver?
          <br />
          Ты водитель. — Ты водитель?
        </p>
      </Group>
      <Group>
        <p>
          Повторим изученное, заполнив пропуски в английских предложениях. Проверьте себя с помощью
          красного фильтра. Если возникнут трудности, пользуйтесь словариком в конце урока 4.
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "*Есть* ли на этой улице магазин?",
              en: "{{Is}} there a shop in the street?",
            },
            {
              ru: "Я знаю *несколько приятных* магазинов.",
              en: "I know {{some}} {{nice}} shops.",
            },
            {
              ru: "*Ты хочешь* туда пойти *во второй половине дня*?",
              en: "{{Do you want}} to go there {{in the afternoon}}?",
            },
            {
              ru: "Нет, *ты думаешь* это *хорошо*?",
              en: "No, {{do you think}} it’s {{nice}}?",
            },
            {
              ru: "Я *жду прямой поезд* (экспресс).",
              en: "I {{wait for}} the {{through}} train.",
            },
            {
              ru: "*Вам нравится* ездить *автобусом*?",
              en: "{{Do you like}} to go {{by bus}}?",
            },
            {
              ru: "*Он хочет* получить *первый* столик?",
              en: "{{Does he want}} to get the {{first}} table?",
            },
            {
              ru: "Я хочу *быть два дня* в Киеве.",
              en: "I want {{to be}} in Kiev {{for}} two {{days}}.",
            },
            {
              ru: "*Ты видишь* Алекса *в* окно?",
              en: "{{Do you see}} Alex {{through}} the window?",
            },
            {
              ru: "Я *думаю*, ты должен посмотреть *за часами*.",
              en: "I {{think}} you have to look {{behind}} the {{clock}}.",
            },
            { ru: "*Они* (есть) *милые* ребята?", en: "{{Are they nice}} boys?" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>Где</em> и <em>куда</em> по-английски <strong>where</strong>.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "**Where** are the boys?", ru: "Где эти мальчики?" },
            { en: "**Where** do you go?", ru: "Куда ты идешь?" },
            { en: "**Where** is Ivan?", ru: "Где Иван?" },
          ]}
        />
        <p>Последнее предложение можно сократить: Where’s Ivan?</p>
      </Group>
      <Group>
        <p>Повторите еще раз:</p>
        <VocabList items={[{ en: "where", ru: "где, куда" }]} />
      </Group>
      <Group>
        <p>
          Понаблюдайте за употреблением <strong>where</strong> в предложениях:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "**Where** do you want to go?", ru: "*Куда* ты хочешь идти?" },
            {
              en: "**Where** is the through traffic?",
              ru: "*Где* (сквозное) движение?",
            },
            { en: "**Where** do you live?", ru: "*Где* ты живешь?" },
            { en: "**Where** do you think you are?", ru: "Как ты думаешь, *где* ты?" },
            { en: "**Where** is the big clock?", ru: "*Где* (эти) большие часы?" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Слово <em>его</em>, выражающее принадлежность и отвечающее на вопрос <em>чей?</em>,
          по-английски <strong>his</strong>.
        </p>
        <VocabList
          items={[
            { en: "his bicycle", ru: "его велосипед" },
            { en: "his house", ru: "его дом" },
            { en: "his table", ru: "его стол" },
            { en: "his tower", ru: "его башня" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Английский аналог слова <em>её</em>, выражающего принадлежность и отвечающего на вопрос{" "}
          <em>чья?</em>, звучит как <strong>her</strong>.
        </p>
        <VocabList
          items={[
            { en: "her room", ru: "её комната" },
            { en: "her country", ru: "её страна" },
            { en: "her town", ru: "её город" },
            { en: "her speech", ru: "её речь" },
            { en: "her apartment", ru: "её квартира" },
          ]}
        />
        <p>
          <em>
            <strong>His</strong> и <strong>her</strong> - притяжательные местоимения. Они образуются
            от личных местоимений <strong>he, she</strong> он, она, отвечают на вопрос{" "}
            <strong>чей?</strong> и выражают принадлежность.
          </em>
        </p>
      </Group>
      <Group>
        <p>
          Поработайте с новым материалом. Переведите с русского на английский и проверьте
          правильность произношения.
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Где *ее* школа?", en: "Where is her school?" },
            { ru: "Она идет к *его* дому?", en: "Does she go to his house?" },
            {
              ru: "Она идет позади *своей* матери.",
              en: "She walks behind her mother.",
            },
            {
              ru: "Вы идете *через* (эту) гостиницу?",
              en: "Do you go through the hotel?",
            },
            {
              ru: "Он часто любит ходить пешком на *свою* работу.",
              en: "He often likes to walk to his work.",
            },
            {
              ru: "Хочешь посмотреть *позади* ее часов?",
              en: "Do you want to look behind her clock?",
            },
            { ru: "*Где* она после полудня?", en: "Where is she in the afternoon?" },
            { ru: "*Где* его велосипеды?", en: "Where are his bicycles?" },
            { ru: "Вы *любите* водить машину?", en: "Do you like to drive a car?" },
            { ru: "Ты *знаешь*, где её мама?", en: "Do you know where her mother is?" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Повторим еще раз новые слова и конструкцию вопроса, которые мы выучили во второй части
          этого урока:
        </p>
        <VocabList
          items={[
            { en: "through", ru: "через, сквозь" },
            { en: "behind", ru: "за, с тыльной стороны" },
            { en: "Do you (go)?", ru: "Ты (идешь)?" },
            { en: "Does he (get)?", ru: "Он (получает)?" },
            { en: "to do", ru: "делать" },
            { en: "where", ru: "где" },
            { en: "his", ru: "его" },
            { en: "her", ru: "ее" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Выражение <strong>is not</strong> часто сокращают до формы <strong>isn’t</strong>. Подобно
          этому сокращают также выражение <strong>are not</strong>: оно приобретает форму{" "}
          <strong>aren’t</strong>.
        </p>
        <p>
          В сокращенном виде употребляются также отрицательные формы глаголов{" "}
          <strong>to have</strong> и <strong>to do</strong>:
        </p>
        <p>
          have not = <strong>haven’t</strong>
          <br />
          has not = <strong>hasn’t</strong>
          <br />
          do not = <strong>don’t</strong>
          <br />
          does not = <strong>doesn’t</strong>
        </p>
        <p>Примеры:</p>
        <p>
          Alex <strong>isn’t</strong> in his house.
          <br />
          They <strong>aren’t</strong> nice boys.
          <br />I <strong>haven’t</strong> a good car.
          <br />
          The church <strong>hasn’t</strong> a tower.
          <br />
          <strong>Don’t</strong> they know?
          <br />
          <strong>Doesn’t</strong> he wait?
        </p>
      </Group>
      <Group>
        <p>
          Мы уже знаем два числительных: <strong>two</strong> <em>два</em> и <strong>five</strong>{" "}
          <em>пять</em>. Теперь выучим еще несколько:
        </p>
        <VocabList
          items={[
            { en: "one", ru: "один" },
            { en: "two", ru: "два" },
            { en: "four", ru: "четыре" },
            { en: "five", ru: "пять" },
            { en: "seven", ru: "семь" },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите предложения на русский язык и проверьте правильность своего перевода:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "There aren’t four windows in his room.",
              ru: "{{В его комнате нет четырех окон.}}",
            },
            {
              en: "Where do the seven cars go?",
              ru: "{{Куда едут (эти) семь машин?}}",
            },
            {
              en: "Are there also two through trains?",
              ru: "{{Есть также два прямых поезда?}}",
            },
            {
              en: "She also gets one room in his office.",
              ru: "{{Она также получает одну комнату в его бюро.}}",
            },
            {
              en: "Doesn’t he often ask for seven nice bicycles?",
              ru: "{{Разве он не часто просит 7 красивых велосипедов?}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Употребим изученные числительные в словосочетаниях. Переведите их на английский язык, а
          затем проверьте правильность перевода и произношения:
        </p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "семь больших городов", en: "seven big towns" },
            { ru: "одни красивые часы", en: "one nice clock" },
            { ru: "четыре белых входа", en: "four white entrances" },
            { ru: "два плохих стола", en: "two bad tables" },
            { ru: "пять хороших матерей", en: "five good mothers" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Слова: <em>большой, красивый, плохой, белый, хороший</em> - обозначают признак предмета и
          отвечают на вопрос <em>какой?</em>. Это <strong>прилагательные</strong>. В английском
          языке прилагательные не изменяются по родам и числам:
        </p>
        <p>
          a <strong>nice</strong> girl — a <strong>nice</strong> boy
          <br />
          one <strong>bad</strong> car — seven <strong>bad</strong> cars
        </p>
      </Group>
      <Group>
        <p>
          <em>
            В этом уроке мы уже выучили, что слово <strong>time</strong> означает{" "}
            <strong>время</strong>. Но, используя в устойчивых выражениях, оно приобретает другое
            значение. Запомните некоторые из них:
          </em>
        </p>
        <VocabList
          items={[
            { en: "five times", ru: "пять раз" },
            { en: "to have a good time", ru: "приятно провести время" },
            { en: "It’s time to go.", ru: "Пора идти. Время идти." },
            { en: "She’s in time here.", ru: "Она здесь вовремя." },
          ]}
        />
      </Group>
      <Group>
        <p>Выучим еще несколько новых прилагательных:</p>
        <VocabList
          items={[
            { en: "green", ru: "зеленый" },
            { en: "blue", ru: "голубой" },
            { en: "short", ru: "короткий" },
            { en: "long", ru: "длинный" },
          ]}
        />
      </Group>
      <Group>
        <p>Понаблюдайте за употреблением этих слов в предложениях:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I don't like **green** and **blue**.",
              ru: "Я не люблю *зеленый* и *голубой*.",
            },
            {
              en: "There are also **short** streets there.",
              ru: "Там тоже *короткие* улицы.",
            },
            {
              en: "I have to wait for a **short** time.",
              ru: "Я должен *минутку* подождать.",
            },
            {
              en: "We have to wait for a **long** time.",
              ru: "Мы должны ждать *долгое* время.",
            },
            {
              en: "This **long** train is **green**.",
              ru: "Этот *длинный* поезд *зеленый*.",
            },
            { en: "A **Blue** bicycle is there.", ru: "Там есть *голубой* велосипед." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Слова <strong>often</strong> и <strong>also</strong> обычно стоят в предложении перед
          глаголом. Но, если в утвердительном предложении есть глагол <strong>to be</strong> в
          какой-либо форме (<strong>am, is</strong> или <strong>are</strong>), то слова (
          <strong>often</strong> и <strong>also</strong>) стоят непосредственно за этим глаголом.
        </p>
        <p>Например:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I **often** __go__ to school.", ru: "Я *часто* хожу в школу." },
            {
              en: "You **also** __like__ the girl.",
              ru: "Ты *тоже* любишь ту девушку.",
            },
            {
              en: "You __are__ **often** in the hotel.",
              ru: "Ты *часто* бываешь в гостинице.",
            },
            { en: "He __is__ **also** a nice boy.", ru: "Он *также* милый парень." },
          ]}
        />
      </Group>
      <Group>
        <p>
          В итоговом упражнении этого урока Вы встретитесь со всеми изученными словами. Поэтому,
          выполняя упражнение, Вы проверите, готовы ли Вы к выполнению домашней работы.
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Я ищу часы.", en: "{{I look for a clock.}}" },
            { ru: "одна большая страна", en: "{{one big country}}" },
            { ru: "прекрасные времена", en: "{{nice times}}" },
            { ru: "Где (эта) девушка?", en: "{{Where’s the girl?}}" },
            { ru: "Разве они не зеленые?", en: "{{Aren’t they green?}}" },
            { ru: "Я живу там.", en: "{{I live there.}}" },
            { ru: "несколько городов", en: "{{some towns}}" },
            { ru: "долгий день", en: "{{a long day}}" },
            { ru: "Ее комната голубая.", en: "{{Her room is blue.}}" },
            { ru: "Я смотрю позади тебя.", en: "{{I look behind you.}}" },
            { ru: "четыре хороших окна", en: "{{four good windows}}" },
            { ru: "Он идет первым?", en: "{{Does he go first?}}" },
            { ru: "Я жду его машину.", en: "{{I wait for his car.}}" },
            { ru: "Я хожу туда четыре раза.", en: "{{I go there four times.}}" },
            { ru: "Я люблю зеленый и белый.", en: "{{I like green and white.}}" },
            { ru: "Она его мама?", en: "{{Is she his mother?}}" },
            { ru: "Он хочет два стола.", en: "{{He wants two tables.}}" },
            { ru: "Я думаю, что я иду.", en: "{{I think I go.}}" },
            { ru: "Она просит машину.", en: "{{She asks for a car.}}" },
            { ru: "Я жду семь дней.", en: "{{I wait for seven days.}}" },
            { ru: "Это его ресторан.", en: "{{It’s his restaurant.}}" },
            { ru: "Он не там?", en: "{{Isn’t he there?}}" },
            { ru: "Я думаю, он первый.", en: "{{I think he’s the first.}}" },
            { ru: "Мы должны быть вовремя.", en: "{{We have to be in time.}}" },
            {
              ru: "сквозное движение (движение без остановок)",
              en: "{{through traffic}}",
            },
            { ru: "Куда ты идешь?", en: "{{Where do you go?}}" },
            { ru: "на столе", en: "{{on the table}}" },
            { ru: "после полудня", en: "{{in the afternoon}}" },
            { ru: "Я иду на короткую прогулку.", en: "{{I go for a short walk.}}" },
            {
              ru: "Хорошие времена, плохие времена.",
              en: "{{Good times, bad times.}}",
            },
            { ru: "Он часто работает.", en: "{{He often works.}}" },
            { ru: "Ты смотришь на часы.", en: "{{You look at the clock.}}" },
          ]}
        />
      </Group>
      <Group>
        <p>Поработайте над произношением гласных в данных словах:</p>
        <p>
          n<u>i</u>ce - t<u>i</u>me - f<u>i</u>ve - l<u>i</u>ke - wh<u>i</u>te - b<u>i</u>cycle - s
          <u>i</u>de - beh<u>i</u>nd
          <br />d<u>a</u>y - t<u>a</u>ble - w<u>ai</u>t - r<u>ai</u>lway - th<u>ey</u>
          <br />c<u>ar</u> - <u>ar</u>e - <u>a</u>fternoon - <u>a</u>sk
          <br />
          kn<u>ow</u> - wind<u>ow</u> - g<u>o</u>
          <br />d<u>o</u> - sch<u>oo</u>l - y<u>ou</u> - thr<u>ough</u> - tw<u>o</u> - bl<u>ue</u>
        </p>
      </Group>
    </>
  );
}
