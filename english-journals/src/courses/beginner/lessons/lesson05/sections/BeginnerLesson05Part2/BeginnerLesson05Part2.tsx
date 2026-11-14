import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson05Part2() {
  return (
    <>
      <h2>УРОК 5. ЧАСТЬ ВТОРАЯ</h2>
      <Group>
        <p>Начинаем эту часть урока с новых слов:</p>
        <VocabList
          items={[
            { en: "an eye", ru: "глаз" },
            { en: "a mouth", ru: "рот" },
            { en: "Sunday", ru: "воскресенье" },
            { en: "Friday", ru: "пятница" },
            { en: "a daughter", ru: "дочь" },
            { en: "a baby", ru: "ребенок, младенец" },
            { en: "a month", ru: "месяц" },
            { en: "tomorrow", ru: "завтра" },
            { en: "a desk", ru: "письменный стол" },
            { en: "a bed", ru: "кровать" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Употребим новые слова в предложениях. Читайте английские предложения, следя за своим
          произношением и стараясь запомнить их перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "She has blue **eyes**.", ru: "У нее голубые глаза." },
            { en: "**Tomorrow** I’ll go home.", ru: "Завтра я пойду домой." },
            { en: "Is she your **daughter**?", ru: "Она твоя дочь?" },
            { en: "This is the third **month**.", ru: "Это третий месяц." },
            {
              en: "Our books are on **the desk**.",
              ru: "Наши книги на письменном столе.",
            },
            {
              en: "The baby has a big **mouth**.",
              ru: "У (этого) ребенка большой рот.",
            },
            { en: "Today it is **Sunday**.", ru: "Сегодня воскресенье." },
            { en: "A pen is on **the bed**.", ru: "Ручка на кровати." },
            { en: "**Friday** is not a nice day.", ru: "Пятница - неприятный день." },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь упражнения. Вставьте пропущенные слова в следующие английские предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Он разговаривает со своей дочерью.",
              en: "He talks to his {{daughter}}.",
            },
            {
              ru: "Он спрашивает: «Все ли в порядке с ребенком?»",
              en: "He asks, «Is the {{baby}} all right?»",
            },
            {
              ru: "Да. Ребенок в своей кровати.",
              en: "Yes, the {{baby}} is in its {{bed}}.",
            },
            {
              ru: "Я приду завтра тебя проведать.",
              en: "{{Tomorrow}} I’ll come to visit you.",
            },
            { ru: "Потом воскресенье.", en: "Then it’s {{Sunday}}." },
            {
              ru: "Некоторые письменные столы голубые.",
              en: "Some {{desks}} are blue.",
            },
            {
              ru: "Я поговорю с тобой в пятницу вечером.",
              en: "I’ll talk to you on {{Friday}} evening.",
            },
            { ru: "Сначала это занимает месяц.", en: "At first it takes a {{month}}." },
            { ru: "Два глаза и один рот.", en: "Two {{eyes}} and one {{mouth}}." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Конечно, Вы уже запомнили новые слова. Переведите их на английский и проверьте, не сделали
          ли Вы ошибок:
        </p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "завтра", en: "{{tomorrow}}" },
            { ru: "кровать", en: "{{a bed}}" },
            { ru: "глаз", en: "{{an eye}}" },
            { ru: "дочь", en: "{{a daughter}}" },
            { ru: "месяц", en: "{{a month}}" },
            { ru: "рот", en: "{{a mouth}}" },
            { ru: "воскресенье", en: "{{Sunday}}" },
            { ru: "письменный стол", en: "{{a desk}}" },
            { ru: "пятница", en: "{{Friday}}" },
            { ru: "ребенок, младенец", en: "{{a baby}}" },
          ]}
        />
      </Group>
      <Group>
        <p>Правильно ли Вы записали дни недели по-английски?</p>
        <p>
          <em>
            Запомните, что названия дней недели пишутся с большой буквы, как и имена собственные:
          </em>
        </p>
        <p>
          <em>Sunday, Monday, Friday</em>
        </p>
      </Group>
      <Group>
        <p>
          Вопросы о людях и одушевлённых предметах по-английски начинаются с вопросительного
          местоимения
        </p>
        <VocabList items={[{ en: "who", ru: "кто" }]} />
        <TransExercise
          direction="en-ru"
          items={[
            { en: "**Who** are those boys?", ru: "*Кто* те парни?" },
            { en: "**Who’s** there?", ru: "*Кто* там?" },
            { en: "**Who’s** that man?", ru: "*Кто* тот мужчина?" },
          ]}
        />
      </Group>
      <Group>
        <p>Вопросы о вещах и неодушевлённых предметах начинаются с вопросительного местоимения</p>
        <VocabList items={[{ en: "what", ru: "что, какой" }]} />
        <TransExercise
          direction="en-ru"
          items={[
            { en: "**What** time is it?", ru: "*Который* час?" },
            { en: "**What’s** there to see?", ru: "*Что* там смотреть?" },
            { en: "**What** is this?", ru: "*Что* это?" },
          ]}
        />
      </Group>
      <Group>
        <p>Поработаем над новым материалом. Переведите на английский язык предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "В пятницу я первый раз был в Берлине.",
              en: "{{On Friday I was in Berlin for the first time.}}",
            },
            {
              ru: "Я никогда не работаю в воскресенье.",
              en: "{{I never work on Sunday.}}",
            },
            {
              ru: "Завтра поеду автобусом в офис.",
              en: "{{Tomorrow I’ll take a bus to the office.}}",
            },
            { ru: "У его дочери есть ребенок.", en: "{{His daughter has a baby.}}" },
            {
              ru: "Кто на (этой) большой площади?",
              en: "{{Who is in the big square?}}",
            },
            {
              ru: "О чем она просит шофера?",
              en: "{{What does she ask the driver for?}}",
            },
            { ru: "(Эта) Кровать в той комнате.", en: "{{The bed is in that room.}}" },
            { ru: "(Этот) Младенец - ее сын.", en: "{{The baby is her son.}}" },
            { ru: "Здесь их белые столы.", en: "{{Here are their white desks.}}" },
            {
              ru: "Кто в этом месяце в Англии?",
              en: "{{Who is in England this month?}}",
            },
            {
              ru: "О чем ты всегда просишь своего отца?",
              en: "{{What do you always ask your father for?}}",
            },
            {
              ru: "У того младенца голубые глаза.",
              en: "{{That baby has blue eyes.}}",
            },
            {
              ru: "В котором часу ты приходишь завтра?",
              en: "{{At what time do you come tomorrow?}}",
            },
            { ru: "Он открывает свой рот.", en: "{{He opens his mouth.}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Уже знакомый Вам предлог <strong>into</strong> - <em>в, в середину</em> указывает
          направление действия внутрь чего-либо (употребляется при ответе на вопрос <em>куда?</em>).
        </p>
        <TransExercise
          direction="en-ru"
          items={[{ en: "He goes **into** the kitchen.", ru: "Он входит **в** кухню." }]}
        />
        <p>
          Предлог <strong>out of</strong> - <em>из, из середины</em> противоположен ему по значению
          и указывает направление действия изнутри чего-либо (употребляется при ответе на вопрос{" "}
          <em>откуда?</em>).
        </p>
        <TransExercise
          direction="en-ru"
          items={[{ en: "He goes **out of** the kitchen.", ru: "Он выходит **из** кухни." }]}
        />
        <p>
          Предлоги <strong>out of</strong> и <strong>into</strong> указывают на направление
          движения. Сравните:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "He walks into the station.", ru: "Он входит на станцию." },
            {
              en: "She takes the baby out of the car.",
              ru: "Она забирает ребенка из машины.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Множественное число имен существительных обычно образуется путем добавления окончания{" "}
            <strong>-s</strong>:
          </em>
        </p>
        <VocabList
          items={[
            { en: "school", ru: "школа" },
            { en: "schools", ru: "школы" },
            { en: "car", ru: "машина" },
            { en: "cars", ru: "машины" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Если существительное в единственном числе оканчивается на <strong>-y</strong>, перед
            которой стоит согласная, то <strong>-y</strong> меняется на <strong>-ie</strong>; если{" "}
            <strong>-y</strong> предшествует гласная, то множественное число образуется, как обычно,
            добавлением <strong>-s</strong>:
          </em>
        </p>
        <p>
          country - countries; boy - boys
          <br />
          baby - babies; day - days
          <br />
          factory - factories; railway - railways
        </p>
      </Group>
      <Group>
        <p>
          Английский глагол <strong>to go</strong> в прошедшем времени имеет форму{" "}
          <strong>went</strong>:
        </p>
        <VocabList
          items={[
            { en: "I went", ru: "я ходил(а)" },
            { en: "you went", ru: "ты ходил(а)" },
            { en: "he went", ru: "он ходил" },
            { en: "we went", ru: "мы ходили" },
            { en: "you went", ru: "вы ходили" },
            { en: "they went", ru: "они ходили" },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите на английский, используя последнее правило:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "(Эта) Мама и (эти) дети вышли из комнаты.",
              en: "{{The mother and the babies went out of the room.}}",
            },
            {
              ru: "В пятницу я ходил на две фабрики.",
              en: "{{On Friday I went to two factories.}}",
            },
            {
              ru: "В те дни я выехал из (этой) страны.",
              en: "{{Those days I went out of the country.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Выучим снова несколько глаголов:</p>
        <VocabList
          items={[
            { en: "to fly", ru: "летать" },
            { en: "to bring", ru: "приносить" },
            { en: "to smile", ru: "улыбаться" },
            { en: "to eat", ru: "есть" },
          ]}
        />
      </Group>
      <Group>
        <p>Читайте, тренируясь в произношении:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I fly to Berlin.", ru: "Я лечу в Берлин." },
            { en: "We bring you the letter.", ru: "Мы приносим тебе (это) письмо." },
            { en: "He smiles at you.", ru: "Он тебе улыбается." },
            { en: "Doesn’t she eat?", ru: "Разве она не ест?" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Запомните, что после существительных или местоимений 3 л. ед. ч. (he, she, it) к глаголу{" "}
            <strong>to fly</strong> не просто прибавляется окончание -s, а -y меняется на -ie:
          </em>
        </p>
        <VocabList
          items={[
            { en: "I fly", ru: "я лечу" },
            { en: "he flies", ru: "он летит" },
            { en: "she flies", ru: "она летит" },
            { en: "it flies", ru: "оно летит" },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите на русский язык и проверьте правильность своего перевода:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Who brings these pens to the post office?",
              ru: "{{Кто приносит эти ручки на почту?}}",
            },
            {
              en: "What time does she fly home?",
              ru: "{{В котором часу она летит домой?}}",
            },
            {
              en: "They always like to eat in the kitchen.",
              ru: "{{Они всегда любят есть на кухне.}}",
            },
            {
              en: "The first week a baby never smiles.",
              ru: "{{Первую неделю младенец никогда не улыбается.}}",
            },
            {
              en: "She flies to England for twenty days.",
              ru: "{{Она летит в Англию на двадцать дней.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "я ем", en: "{{I eat}}" },
            { ru: "он улыбается", en: "{{he smiles}}" },
            { ru: "мы приносим", en: "{{we bring}}" },
            { ru: "ты летишь", en: "{{you fly}}" },
            { ru: "ты приносишь", en: "{{you bring}}" },
            { ru: "вы летите", en: "{{you fly}}" },
            { ru: "мы едим", en: "{{we eat}}" },
            { ru: "я улыбаюсь", en: "{{I smile}}" },
          ]}
        />
      </Group>
      <Group>
        <p>Запомните новые слова и поработайте над их произношением:</p>
        <VocabList
          items={[
            { en: "with", ru: "с (предлог)" },
            { en: "please", ru: "пожалуйста" },
          ]}
        />
      </Group>
      <Group>
        <p>Употребим их в предложениях:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I go **with** you.", ru: "Я иду с тобой." },
            { en: "A house **with** four rooms.", ru: "Дом с четырьмя комнатами." },
            {
              en: "Bring me the book, **please**.",
              ru: "Пожалуйста, принеси мне эту книгу.",
            },
            {
              en: "**Please** take the baby home.",
              ru: "Пожалуйста, возьми ребенка домой.",
            },
            { en: "**Please** come in.", ru: "Пожалуйста, войдите." },
            { en: "Yes, **please**.", ru: "Да, пожалуйста." },
          ]}
        />
        <p>
          <em>
            Обратите внимание, что предложения, имеющие форму приказа или просьбы, начинаются с
            глагола. Слово <strong>please</strong> в начале или конце предложения придает ему
            вежливую форму.
          </em>
        </p>
      </Group>
      <Group>
        <p>
          <em>В данных предложениях личные местоимения выступают в роли дополнения:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I give the letter **to him**.", ru: "Я даю *ему* письмо." },
            { en: "I look **at them**.", ru: "Я смотрю *на них*." },
            { en: "I thank **you**.", ru: "Я *Вас* благодарю." },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>Составим таблицу местоимений, которые мы использовали до сих пор:</em>
        </p>
        <table>
          <thead>
            <tr>
              <th />
              <th>как подлежащее</th>
              <th>как определение принадлежности</th>
              <th>как дополнение</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>он</td>
              <td>he</td>
              <td>his</td>
              <td>him</td>
            </tr>
            <tr>
              <td>ты, Вы</td>
              <td>you</td>
              <td>your</td>
              <td>you</td>
            </tr>
            <tr>
              <td>они</td>
              <td>they</td>
              <td>their</td>
              <td>them</td>
            </tr>
          </tbody>
        </table>
      </Group>
      <Group>
        <p>Закрепите Ваши знания о местоимениях, заполнив пропуски в английских предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "**Он** хороший шофер?", en: "Is {{he}} a good driver?" },
            { ru: "Кто **твоя** дочь?", en: "Who’s {{your}} daughter?" },
            { ru: "Пожалуйста, посмотри **на них**!", en: "Please look at {{them}}." },
            {
              ru: "Я возьму **его** к **твоему** отцу.",
              en: "I’ll take {{him}} to {{your}} father.",
            },
            {
              ru: "Они любят **их (своих)** матерей.",
              en: "{{They}} love {{their}} mothers.",
            },
            { ru: "Мы ездили на **его** машине.", en: "We went in {{his}} car." },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь повторим числительные до 10 и прибавим к ним еще два:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "1.", en: "{{one}}" },
            { ru: "2.", en: "{{two}}" },
            { ru: "3.", en: "{{three}}" },
            { ru: "4.", en: "{{four}}" },
            { ru: "5.", en: "{{five}}" },
            { ru: "6.", en: "{{six}}" },
            { ru: "7.", en: "{{seven}}" },
            { ru: "8.", en: "{{eight}}" },
            { ru: "9.", en: "{{nine}}" },
            { ru: "10.", en: "{{ten}}" },
            { ru: "11.", en: "{{eleven}}" },
            { ru: "12.", en: "{{twelve}}" },
          ]}
        />
        <VocabList
          items={[
            { en: "eleven", ru: "одиннадцать" },
            { en: "twelve", ru: "двенадцать" },
          ]}
        />
      </Group>
      <Group>
        <p>Добавим еще четыре слова к словарю этого урока:</p>
        <VocabList
          items={[
            { en: "a plane, an aeroplane", ru: "самолет" },
            { en: "a chapel", ru: "часовня" },
            { en: "a name", ru: "имя" },
            { en: "a bedroom", ru: "спальня" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Прочитайте следующие предложения и проверьте, понятен ли Вам их перевод. Как всегда,
          обратите внимание на правильность произношения:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "Your first name is Alex.", ru: "Твое имя - Алекс." },
            { en: "There’s a little chapel here.", ru: "Тут есть маленькая часовня." },
            { en: "He flies by aeroplane.", ru: "Он летит на самолете." },
            { en: "There are eleven bedrooms there!", ru: "Там одиннадцать спален!" },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь переведем на английский язык. Знаете ли Вы уже все слова?</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "спальня", en: "{{a bedroom}}" },
            { ru: "двенадцать", en: "{{twelve}}" },
            { ru: "часовня", en: "{{a chapel}}" },
            { ru: "имя", en: "{{a name}}" },
            { ru: "одиннадцать", en: "{{eleven}}" },
            { ru: "самолет", en: "{{an aeroplane}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Выполнив заключительное упражнение урока, в котором обобщается весь новый материал,
          проверьте, хорошо ли он усвоен, чтобы перейти к домашней работе.
        </p>
        <p>Переведите на английский следующие предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "(Этот) Мужчина и его сын.", en: "{{The man and his son.}}" },
            { ru: "Я здесь всегда.", en: "{{I’m always here.}}" },
            { ru: "Посмотри направо!", en: "{{Look to the right!}}" },
            {
              ru: "Я понимаю (этого) маленького мальчика.",
              en: "{{I understand the little boy.}}",
            },
            { ru: "В котором часу ты приходишь?", en: "{{At what time do you come?}}" },
            { ru: "Я люблю их сына.", en: "{{I love their son.}}" },
            { ru: "Украинский почтамт.", en: "{{(The) Ukrainian post office.}}" },
            { ru: "Твой третий день.", en: "{{Your third day.}}" },
            { ru: "Я читаю эту книгу.", en: "{{I read this book.}}" },
            {
              ru: "Я никогда не разговариваю с тем мужчиной.",
              en: "{{I never talk to that man.}}",
            },
            { ru: "Да, я приду на этой неделе.", en: "{{Yes, I’ll come this week.}}" },
            { ru: "Письмо в кухне.", en: "{{The letter is in the kitchen.}}" },
            { ru: "Наш русский город.", en: "{{Our Russian town.}}" },
            {
              ru: "Ваша маленькая английская машина.",
              en: "{{Your little English car.}}",
            },
            { ru: "Двадцать понедельников.", en: "{{Twenty Mondays.}}" },
            { ru: "Она выходит из кухни.", en: "{{She goes out of the kitchen.}}" },
            { ru: "Я смотрю на них.", en: "{{I look at them.}}" },
            { ru: "(Этот) Самолет летает.", en: "{{The aeroplane flies.}}" },
            { ru: "(Этот) Младенец Вам улыбается.", en: "{{The baby smiles at you.}}" },
            {
              ru: "У них (досл.: Они имеют) двенадцать столов.",
              en: "{{They have twelve desks.}}",
            },
            {
              ru: "В три часа после полудня.",
              en: "{{At three o’clock in the afternoon.}}",
            },
            { ru: "Пожалуйста, приходите завтра.", en: "{{Please come tomorrow.}}" },
            { ru: "Кто смотрит на него?", en: "{{Who looks at him?}}" },
            {
              ru: "Что ты делаешь в этой часовне?",
              en: "{{What do you do in the chapel?}}",
            },
            {
              ru: "Младенцы в своих спальнях.",
              en: "{{The babies are in their bedrooms.}}",
            },
            {
              ru: "Мы ходили туда в этом месяце.",
              en: "{{We went there this month.}}",
            },
            {
              ru: "Приводи ее дочь в одиннадцать.",
              en: "{{Bring her daughter at eleven.}}",
            },
            {
              ru: "Я понимаю, что твое имя - Джон.",
              en: "{{I understand your name is John.}}",
            },
            { ru: "Разве ты не ешь в пятницу?", en: "{{Don’t you eat on Friday?}}" },
            { ru: "Младенец с большим ртом.", en: "{{A baby with a big mouth.}}" },
            {
              ru: "Они улетели в воскресенье самолетом.",
              en: "{{They went by aeroplane on Sunday.}}",
            },
            { ru: "У кого хорошие глаза?", en: "{{Who has good eyes?}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Как всегда в конце урока, поработайте над произношением гласных звуков. Каждое слово
          повторите несколько раз:
        </p>
        <p>
          Friday, fly, smile, behind, eye;
          <br />
          eat, we, please, read;
          <br />
          post, go, tomorrow;
          <br />
          eleven, seven, never;
          <br />
          man, understand;
        </p>
      </Group>
    </>
  );
}
