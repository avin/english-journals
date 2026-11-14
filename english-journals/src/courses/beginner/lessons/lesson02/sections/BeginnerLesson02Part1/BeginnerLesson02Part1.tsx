import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson02Part1() {
  return (
    <>
      <h2>УРОК 2. ЧАСТЬ ПЕРВАЯ</h2>
      <Group>
        <p>
          Начинаем с новых слов. Будьте внимательны к их произношению. Старайтесь запомнить перевод.
        </p>
        <VocabList
          items={[
            { en: "hotel", ru: "гостиница" },
            { en: "room", ru: "комната" },
            { en: "window", ru: "окно" },
            { en: "restaurant", ru: "ресторан" },
            { en: "traffic", ru: "уличное движение" },
            { en: "bicycle", ru: "велосипед" },
            { en: "school", ru: "школа" },
            { en: "factory", ru: "фабрика" },
            { en: "office", ru: "офис, бюро, учреждение" },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь в другой последовательности:</p>
        <VocabList
          items={[
            { en: "school", ru: "школа" },
            { en: "office", ru: "офис, бюро, учреждение" },
            { en: "factory", ru: "фабрика" },
            { en: "restaurant", ru: "ресторан" },
            { en: "hotel", ru: "гостиница" },
            { en: "room", ru: "комната" },
            { en: "window", ru: "окно" },
            { en: "traffic", ru: "уличное движение" },
            { en: "bicycle", ru: "велосипед" },
          ]}
        />
      </Group>
      <Group>
        <p>Вы уже запомнили новые слова? Повторите их еще раз:</p>
        <VocabList
          items={[
            { en: "factory", ru: "фабрика" },
            { en: "room", ru: "комната" },
            { en: "window", ru: "окно" },
            { en: "traffic", ru: "уличное движение" },
            { en: "restaurant", ru: "ресторан" },
            { en: "office", ru: "офис, бюро" },
            { en: "school", ru: "школа" },
            { en: "hotel", ru: "гостиница" },
            { en: "bicycle", ru: "велосипед" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Составим предложения с новыми словами. Произнесите предложения по-английски, а затем
          проверьте правильность своего произношения по транскрипции:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Мы идем на (эту) фабрику.", en: "We go to the factory." },
            { ru: "(Эта) Комната имеет окно.", en: "The room has a window." },
            { ru: "У меня есть велосипед.", en: "I have a bicycle." },
            {
              ru: "Мы смотрим на (это) уличное движение.",
              en: "We look at the traffic.",
            },
            { ru: "Ты посещаешь ресторан.", en: "You visit a restaurant." },
            { ru: "Он видит гостиницу.", en: "He sees a hotel." },
            { ru: "Школа и учреждение.", en: "A school and an office." },
          ]}
        />
      </Group>
      <Group>
        <p>Следующее упражнение проверит Ваше знание новых слов. Переведите на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "фабрика", en: "{{factory}}" },
            { ru: "школа", en: "{{school}}" },
            { ru: "окно", en: "{{window}}" },
            { ru: "уличное движение", en: "{{traffic}}" },
            { ru: "ресторан", en: "{{restaurant}}" },
            { ru: "гостиница", en: "{{hotel}}" },
            { ru: "велосипед", en: "{{bicycle}}" },
            { ru: "офис, бюро", en: "{{office}}" },
            { ru: "комната", en: "{{room}}" },
            { ru: "ресторан", en: "{{restaurant}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>Приведем еще несколько примеров предложений.</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "**It is** a station.", ru: "*Это (есть)* станция." },
            { en: "**It is not** a station.", ru: "*Это (не есть)* станция." },
            {
              en: "The station is near the hotel.",
              ru: "(Эта) Станция (есть, находится) возле гостиницы.",
            },
            { en: "He is in the room.", ru: "Он (есть, находится) в (этой) комнате." },
            { en: "He is not in the room.", ru: "Он (не есть) в (этой) комнате." },
          ]}
        />
        <p>
          <em>
            Как видите, в русских предложениях этого типа отсутствует, хотя и подразумевается,
            глагол-сказуемое, что невозможно в английском языке, где его наличие обязательно. Роль
            сказуемого в таких предложениях выполняет глагол-связка <strong>to be</strong> быть,
            есть, находиться, являться, изменяющийся по лицам (<strong>am</strong> - 1 л. ед. ч.,{" "}
            <strong>is</strong> - 3 л. ед. ч., <strong>are</strong> - для остальных лиц).
          </em>
        </p>
        <p>
          <em>
            Как видно из примеров, Это (есть) по-английски <strong>It is</strong> (сокращ.:{" "}
            <strong>It's</strong>), а Это не есть - <strong>It is not</strong> (сокращ.:{" "}
            <strong>It isn't</strong>).
          </em>
        </p>
      </Group>
      <Group>
        <p>Прочитайте вслух английские предложения, обращая внимание на их перевод:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "**It is** an office.", ru: "*Это (есть)* учреждение." },
            { en: "**It is** a hotel.", ru: "*Это (есть)* гостиница." },
            { en: "It is a station.", ru: "Это (есть) станция." },
            { en: "**It is not** a hotel.", ru: "*Это (не есть)* гостиница." },
            { en: "It is not a station.", ru: "Это (не есть) станция." },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Познакомьтесь с еще одним новым словом - <strong>there</strong>. Мы будем употреблять
            его в двух значениях:
          </em>
        </p>
        <p>
          <em>
            1) <strong>there</strong> - местоимение; переводится как <strong>там, туда</strong>:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I go there by bus.", ru: "Я еду туда автобусом." },
            { en: "I see a shop there.", ru: "Там я вижу магазин." },
          ]}
        />
        <p>
          <em>
            2) <strong>there</strong> - составная часть конструкции <strong>there is</strong>,
            которая употребляется, чтобы назвать лицо (предмет), находящийся или отсутствующий в
            данном месте:
          </em>
        </p>
        <p>
          There is + подлежащее (что?) + обстоятельство места (где?) + обстоятельство времени
          (когда?)
        </p>
        <p>
          There is a boy at school.
          <br />
          There is a window in the room.
        </p>
        <p>
          <em>
            Предложения с конструкцией there is переводятся на русский язык с обстоятельства места
            (где?):
          </em>
        </p>
        <p>
          В школе находится мальчик.
          <br />В комнате есть окно.
        </p>
      </Group>
      <Group>
        <p>Прочитайте вслух английские предложения:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "**There is** a bicycle there.", ru: "Там *есть* велосипед." },
            { en: "**There is** an entrance there.", ru: "Там *есть* вход." },
            { en: "**There is** a factory there.", ru: "*Там есть* фабрика." },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>There is, также как и It is, сокращается до формы there’s:</em>
        </p>
        <p>
          It is = It’s
          <br />
          It is not = It isn’t
          <br />
          There is = There’s
        </p>
      </Group>
      <Group>
        <p>
          <em>
            После этих конструкций с исчисляемыми существительными в единственном числе
            употребляется неопределенный артикль a/an. Примеры:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "It’s a restaurant.", ru: "Это (есть) ресторан." },
            { en: "There’s a school there.", ru: "Там есть школа." },
            { en: "There’s a window there.", ru: "Там есть окно." },
            { en: "It’s an office.", ru: "Это (есть) контора." },
          ]}
        />
      </Group>
      <Group>
        <p>В предложениях, приведенных далее, Вы встретите несколько новых слов.</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "There’s a hotel near the station.",
              ru: "Возле станции есть гостиница.",
            },
            { en: "I often go to the office.", ru: "Я часто хожу в (тот) офис." },
            {
              en: "You also look at the car.",
              ru: "Ты также смотришь на (эту) машину.",
            },
            { en: "It’s not a school.", ru: "Это не (есть) школа." },
            { en: "There’s a boy in the house.", ru: "В (этом) доме есть мальчик." },
          ]}
        />
      </Group>
      <Group>
        <p>Запомните новые слова:</p>
        <VocabList
          items={[
            { en: "in", ru: "в" },
            { en: "also", ru: "также, тоже (=и)" },
            { en: "near", ru: "возле, рядом" },
            { en: "not", ru: "не" },
            { en: "often", ru: "часто" },
          ]}
        />
      </Group>
      <Group>
        <p>
          В следующих предложениях повторяются те же слова. Понаблюдайте за их употреблением в
          контексте. Прочитайте предложения вслух, обращая внимание на произношение:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "*В* (этом) доме есть велосипед.",
              en: "There’s a bicycle in the building.",
            },
            { ru: "Я *часто* вижу (тех) ребят.", en: "I often see the boys." },
            { ru: "Мы идем *возле* (этой) школы.", en: "We walk near the school." },
            {
              ru: "Она *тоже* посещает (эту) церковь.",
              en: "She also visits the church.",
            },
            {
              ru: "Это здание (есть) *не* бюро (офис).",
              en: "The building is not an office.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Он есть по-английски <strong>he is</strong>. Она есть по-английски{" "}
            <strong>she is</strong>.
          </em>
        </p>
        <p>Несколько примеров для упражнения:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "He is not in the room.", ru: "Он не (есть) в комнате." },
            {
              en: "She is often near the station.",
              ru: "Она часто бывает возле станции.",
            },
            { en: "He is also in Kiev.", ru: "Он также находится в Киеве." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Для <strong>he is</strong> и <strong>she is</strong>, как и для <strong>it is</strong> и{" "}
          <strong>there is</strong>, в разговорной речи употребляется сокращенная форма:
        </p>
        <p>he is = he’s; she is = she’s; it is = it’s; there is = there’s</p>
      </Group>
      <Group>
        <p>Выучите несколько новых глаголов:</p>
        <VocabList
          items={[
            { en: "to work", ru: "работать" },
            { en: "to get", ru: "получать" },
            { en: "to know", ru: "знать" },
            { en: "to wait", ru: "ждать" },
            { en: "to speak", ru: "говорить" },
            { en: "to like", ru: "любить, нравиться" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Постараемся сразу их употребить в предложениях. Заполните пропуски в английских
          предложениях и поработайте над произношением:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Она тоже *получает* машину.", en: "She also gets a car." },
            {
              ru: "Он часто *ждет* около школы.",
              en: "He often waits near the school.",
            },
            { ru: "Я *разговариваю* с (этим) мальчиком.", en: "I speak to the boy." },
            { ru: "Я *работаю* в Киеве.", en: "I work in Kiev." },
            { ru: "Мы тоже *знаем* (это) здание.", en: "We also know the building." },
            { ru: "Мне *нравится* (этот) велосипед.", en: "I like the bicycle." },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>Изученные глаголы часто употребляются с определенными предлогами:</em>
        </p>
        <VocabList
          items={[
            { en: "to work at/in", ru: "работать в ..." },
            { en: "to wait for", ru: "ждать кого-либо" },
            { en: "to speak to", ru: "говорить с кем-либо" },
            { en: "to like to", ru: "любить (что-то делать)" },
          ]}
        />
      </Group>
      <Group>
        <p>Дополните английские предложения нужными словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Она *любит* ходить.", en: "She likes to go." },
            { ru: "Мы *ждём* (этот) автобус.", en: "We wait for the bus." },
            { ru: "Он *работает* в (этом) бюро.", en: "He works at the office." },
          ]}
        />
      </Group>
      <Group>
        <p>Ещё раз повторите произношение и русское значение выражений:</p>
        <VocabList
          items={[
            { en: "to work at a factory", ru: "работать на фабрике" },
            { en: "to get a bicycle", ru: "получить велосипед" },
            { en: "to like to speak", ru: "нравиться говорить" },
            { en: "to wait for the bus", ru: "ждать автобус" },
            { en: "to speak to a woman", ru: "говорить с женщиной" },
            { en: "to know the entrance", ru: "знать вход" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Отсутствие кого-либо или чего-либо можно выразить, поставив отрицательную частицу{" "}
            <strong>not</strong> после глагола <strong>to be (am, is, are)</strong>:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He is not at work. (=He isn’t at work.)",
              ru: "Он не (есть) на работе.",
            },
            {
              en: "The boy is not at school. (=The boy isn’t at school.)",
              ru: "(Этот) Мальчик не (есть) в школе.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Переведите с русского на английский и проверьте правильность произношения и перевода с
          помощью красного фильтра:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Он идёт в (эту) гостиницу.", en: "{{He goes to the hotel.}}" },
            { ru: "Он в (той) комнате.", en: "{{He’s in the room.}}" },
            { ru: "Она смотрит на (это) окно.", en: "{{She looks at the window.}}" },
            { ru: "Я говорю с (тем) мальчиком.", en: "{{I speak to the boy.}}" },
            { ru: "Мы получаем (эту) машину.", en: "{{We get the car.}}" },
            { ru: "Она ждёт (этот) поезд.", en: "{{She waits for the train.}}" },
            {
              ru: "Я часто хожу в (эту) церковь.",
              en: "{{I often go to the church.}}",
            },
            { ru: "Это возле (той) школы.", en: "{{It’s near the school.}}" },
            { ru: "Это (есть) фабрика.", en: "{{It’s a factory.}}" },
            { ru: "Я люблю работать.", en: "{{I like to work.}}" },
            {
              ru: "Она также знает (эту) гостиницу.",
              en: "{{She also knows the hotel.}}",
            },
            { ru: "Он не (есть) в школе.", en: "{{He is not in the school.}}" },
            {
              ru: "Я также вхожу в (это) здание.",
              en: "{{I also enter the building.}}",
            },
            { ru: "Он едет на велосипеде.", en: "{{He goes by bicycle.}}" },
          ]}
        />
        <p>
          Обратите внимание на то, что слова <strong>also</strong> и <strong>often</strong> всегда
          стоят перед смысловым глаголом, но после глагола <strong>to be</strong>.
        </p>
      </Group>
      <Group>
        <p>
          <em>Существительные могут образовываться от глаголов. Например:</em>
        </p>
        <VocabList
          items={[
            { en: "a walk (to walk)", ru: "прогулка (прогуливаться пешком)" },
            { en: "the work (to work)", ru: "работа (работать)" },
            { en: "the driver (to drive)", ru: "шофер, водитель (водить автомобиль)" },
            { en: "a speech (to speak)", ru: "речь, выступление (разговаривать)" },
          ]}
        />
      </Group>
      <Group>
        <p>Прочитайте следующие предложения и проанализируйте их перевод:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The driver goes for a walk.",
              ru: "(Этот) Водитель идет на прогулку.",
            },
            { en: "He looks at the work.", ru: "Он смотрит на (эту) работу." },
            { en: "It is also a speech.", ru: "Это также речь." },
          ]}
        />
      </Group>
      <Group>
        <p>Ещё несколько новых слов:</p>
        <VocabList
          items={[
            { en: "morning", ru: "утро" },
            { en: "evening", ru: "вечер" },
            { en: "red", ru: "красный" },
            { en: "white", ru: "белый" },
            { en: "good", ru: "хороший" },
            { en: "bad", ru: "плохой, нехороший" },
            { en: "five", ru: "пять" },
            { en: "two", ru: "два" },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь в другой последовательности:</p>
        <VocabList
          items={[
            { en: "red", ru: "красный" },
            { en: "bad", ru: "плохой" },
            { en: "white", ru: "белый" },
            { en: "two", ru: "два" },
            { en: "evening", ru: "вечер" },
            { en: "good", ru: "хороший" },
            { en: "five", ru: "пять" },
            { en: "morning", ru: "утро" },
          ]}
        />
        <p>
          <strong>Заметьте:</strong> в выражениях <em>вечером</em> <strong>in the evening</strong>,{" "}
          <em>утром</em> <strong>in the morning</strong> всегда употребляется определенный артикль{" "}
          <strong>the</strong>. В роли обстоятельства времени (когда?) они могут употребляться в
          начале или в конце предложения.
        </p>
      </Group>
      <Group>
        <p>Заполните пропуски в английских предложениях. Тщательно работайте над произношением.</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "У (этого) водителя также есть *красная машина*.",
              en: "The driver also has a {{red}} car.",
            },
            { ru: "Итак, это *хорошая речь*.", en: "So it’s a {{good}} speech." },
            {
              ru: "Он часто идёт *вечером* на прогулку.",
              en: "He often goes for a walk {{in the evening}}.",
            },
            {
              ru: "Мы должны смотреть на эту *белую дверь*.",
              en: "We have to look at the {{white}} door.",
            },
            {
              ru: "Она *утром* не в Киеве.",
              en: "She’s not in Kiev {{in the morning}}.",
            },
            {
              ru: "Они также имеют *пять машин*.",
              en: "They also have {{five}} cars.",
            },
            {
              ru: "Я вижу возле офиса *двух парней*.",
              en: "I see {{two}} boys near the office.",
            },
            { ru: "Это *плохой велосипед*.", en: "It’s a {{bad}} bicycle." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Переведите словосочетания и предложения с русского языка на английский. Прочитайте их
          вслух, а затем проверьте своё произношение. Используйте красный фильтр.
        </p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "пять окон", en: "five windows" },
            { ru: "два вечера", en: "two evenings" },
            { ru: "хорошая школа", en: "a good school" },
            { ru: "плохая работа", en: "bad work" },
            { ru: "возле (этой) красной башни", en: "near the red tower" },
            { ru: "в (этом) белом магазине", en: "in the white shop" },
            { ru: "не утром", en: "not in the morning" },
            { ru: "хороший и плохой", en: "good and bad" },
            { ru: "не вечером", en: "not in the evening" },
            { ru: "работать в бюро", en: "to work in an office" },
          ]}
        />
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Я жду плохую машину.", en: "I wait for a bad car." },
            { ru: "Я должен иметь двух водителей.", en: "I have to have two drivers." },
            { ru: "Она часто ходит на работу.", en: "She often goes to work." },
            {
              ru: "Он также в (этом) белом здании.",
              en: "He is also in the white building.",
            },
            {
              ru: "В (этом) магазине есть хороший велосипед.",
              en: "There’s a good bicycle in the shop.",
            },
          ]}
        />
      </Group>
    </>
  );
}
