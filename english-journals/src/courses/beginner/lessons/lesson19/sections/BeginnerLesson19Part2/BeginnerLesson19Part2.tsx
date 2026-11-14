import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson19Part2() {
  return (
    <>
      <h2>УРОК 19. ЧАСТЬ ВТОРАЯ</h2>
      <Group>
        <p>Погода в первой части урока навевает мысли о домашнем уюте. Перед нами спальня:</p>
        <VocabList
          items={[
            { en: "double bed", ru: "двуспальная кровать" },
            { en: "sheet", ru: "простыня" },
            { en: "blanket", ru: "одеяло" },
            { en: "pillow", ru: "подушка" },
            { en: "bedspread", ru: "покрывало" },
            { en: "alarm clock", ru: "будильник" },
            { en: "wardrobe", ru: "платяной шкаф" },
            { en: "rug", ru: "коврик" },
            { en: "dressing-gown", ru: "халат" },
            { en: "single bed", ru: "односпальная кровать" },
            { en: "dream", ru: "сон" },
            { en: "nightmare", ru: "кошмарный сон" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Повторите слова в другой последовательности. Поупражняйтесь в произношении и запомните
          русский перевод:
        </p>
        <VocabList
          items={[
            { en: "rug", ru: "коврик" },
            { en: "dream", ru: "сон" },
            { en: "bedspread", ru: "покрывало" },
            { en: "double bed", ru: "двуспальная кровать" },
            { en: "pillow", ru: "подушка" },
            { en: "nightmare", ru: "кошмарный сон" },
            { en: "blanket", ru: "одеяло" },
            { en: "wardrobe", ru: "платяной шкаф" },
            { en: "alarm clock", ru: "будильник" },
            { en: "sheet", ru: "простыня" },
            { en: "dressing-gown", ru: "халат" },
            { en: "single bed", ru: "односпальная кровать" },
          ]}
        />
      </Group>
      <Group>
        <p>А вот примеры их употребления в предложениях. Читайте вслух:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "There is a double bed in every bedroom.",
              ru: "В каждой спальне есть двуспальная кровать.",
            },
            { en: "There are large sheets on them.", ru: "На них большие простыни." },
            { en: "We have thirty woollen blankets.", ru: "У нас 30 шерстяных одеял." },
            { en: "There are twenty-two pillows here.", ru: "Здесь 22 подушки." },
            {
              en: "The bedspreads have many colours.",
              ru: "(Эти) Покрывала многих расцветок.",
            },
            {
              en: "We always hear the alarm clock.",
              ru: "Мы всегда слышим будильник.",
            },
            {
              en: "Our clothes are in the wardrobe.",
              ru: "Наша одежда в платяном шкафу.",
            },
            { en: "There’s a rug on the floor.", ru: "На полу коврик." },
            {
              en: "My wife likes to wear a dressing-gown.",
              ru: "Моя жена любит ходить в халате.",
            },
            {
              en: "The children sleep in single beds.",
              ru: "Дети спят в односпальных кроватях.",
            },
            { en: "Dreams are often nice.", ru: "Сны часто приятны." },
            { en: "But nightmares are not.", ru: "Но кошмарные сны - нет." },
          ]}
        />
      </Group>
      <Group>
        <p>Заполните пропуски в английских предложениях. Работайте над произношением:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "(Эта) Односпальная кровать узкая.",
              en: "The {{single bed}} is narrow.",
            },
            { ru: "У нас высокий платяной шкаф.", en: "We have a tall {{wardrobe}}." },
            { ru: "(Эти) Подушки белые.", en: "The {{pillows}} are white." },
            {
              ru: "(Эти) Двуспальные кровати очень широкие.",
              en: "{{The double beds}} are very wide.",
            },
            {
              ru: "(Эти) Простыни тоже должны быть широкими.",
              en: "The {{sheets}} have to be wide too.",
            },
            {
              ru: "Покрывала часто красивые.",
              en: "{{Bedspreads}} are often beautiful.",
            },
            {
              ru: "Этот будильник неисправен.",
              en: "The {{alarm}} clock is out of order.",
            },
            { ru: "(Эти) Коврики небольшие.", en: "{{The rugs}} are not large." },
            {
              ru: "Ей часто снятся кошмарные сны.",
              en: "She often has {{nightmares}}.",
            },
            { ru: "Сны обычно короткие.", en: "{{Dreams}} are usually short." },
            { ru: "(Этот) Халат дорогой?", en: "Is the {{dressing-gown}} expensive?" },
            {
              ru: "Зимой нам нужно больше одеял.",
              en: "In winter we need more {{blankets}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Слова не были для Вас трудными, правда? Переведите их с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "сон", en: "{{dream}}" },
            { ru: "одеяло", en: "{{blanket}}" },
            { ru: "халат", en: "{{dressing-gown}}" },
            { ru: "подушка", en: "{{pillow}}" },
            { ru: "будильник", en: "{{alarm clock}}" },
            { ru: "коврик", en: "{{rug}}" },
            { ru: "простыня", en: "{{sheet}}" },
            { ru: "покрывало", en: "{{bedspread}}" },
            { ru: "кошмарный сон", en: "{{nightmare}}" },
            { ru: "платяной шкаф", en: "{{wardrobe}}" },
            { ru: "двуспальная кровать", en: "{{double bed}}" },
            { ru: "односпальная кровать", en: "{{single bed}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>Вернёмся к теме действительного и страдательного залога.</em>
        </p>
        <p>
          <em>
            Если в предложении есть прямое дополнение, отвечающее на вопросы кого? что?, то глаголы
            употребляются в действительном залоге:
          </em>
        </p>
        <p>Запомните три основные формы следующих глаголов:</p>
        <p>
          <em>а) правильные</em>
        </p>
        <table>
          <tbody>
            <tr>
              <td>to kill — убить</td>
              <td>killed</td>
              <td>killed</td>
            </tr>
            <tr>
              <td>to drown — тонуть</td>
              <td>drowned</td>
              <td>drowned</td>
            </tr>
            <tr>
              <td>to wreck — разрушать</td>
              <td>wrecked</td>
              <td>wrecked</td>
            </tr>
          </tbody>
        </table>
        <p>
          <em>б) неправильные</em>
        </p>
        <table>
          <tbody>
            <tr>
              <td>to blow — веять</td>
              <td>blew</td>
              <td>blown *</td>
            </tr>
            <tr>
              <td>to burn — гореть</td>
              <td>burnt</td>
              <td>burnt</td>
            </tr>
          </tbody>
        </table>
        <p>Вот примеры употребления этих глаголов в действительном залоге:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "He killed his brother.", ru: "Он убил своего брата." },
            {
              en: "The man drowned his dog.",
              ru: "(Этот) Человек утопил свою собаку.",
            },
            {
              en: "He has wrecked his father’s car.",
              ru: "Он разбил машину своего отца.",
            },
            { en: "The wind blew very hard.", ru: "Ветер дул очень сильно." },
            { en: "Wood burns easily.", ru: "Дерево хорошо горит." },
            { en: "He burns a piece of paper.", ru: "Он сжигает клочок бумаги." },
          ]}
        />
        <p>* - глагол уже известен Вам (см. с. 9).</p>
      </Group>
      <Group>
        <p>
          <em>
            Однако некоторые глаголы почти всегда имеют форму страдательного залога, если при них
            нет прямого дополнения. В предложениях страдательного залога значение этих глаголов
            изменяется:
          </em>
        </p>
        <VocabList
          items={[
            { en: "to be killed", ru: "умереть, погибнуть" },
            { en: "to be drowned", ru: "утонуть" },
            { en: "to be wrecked", ru: "потерпеть катастрофу" },
            { en: "to be blown down", ru: "быть поваленным" },
            { en: "to be blown out", ru: "быть задутым, погашенным" },
            { en: "to be burnt down", ru: "быть сожжённым" },
          ]}
        />
      </Group>
      <Group>
        <p>Проанализируйте следующие предложения:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "Fifty two people were killed.", ru: "52 человека были убиты." },
            { en: "The soldier was killed.", ru: "Солдат погиб." },
            { en: "Her sister has been drowned.", ru: "Её сестра утонула." },
            {
              en: "The ship was wrecked in a hurricane.",
              ru: "Корабль потерпел крушение в ураган.",
            },
            { en: "The fire was blown out.", ru: "Огонь был погашен." },
            {
              en: "Many trees have been blown down.",
              ru: "Много деревьев было повалено.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Выберите необходимую форму глаголов и заполните пропуски в английских предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Ураган разрушил гостиницу.",
              en: "The hurricane {{wrecked}} the hotel.",
            },
            {
              ru: "Топить животных - это плохо.",
              en: "It is bad to {{drown}} animals.",
            },
            {
              ru: "Ребёнок погиб в аварии.",
              en: "A child {{was killed}} in the accident.",
            },
            {
              ru: "Наш дом был сожжён на прошлой неделе.",
              en: "Our house {{was burnt down}} last week.",
            },
            {
              ru: "Деревья были повалены в шторм.",
              en: "The trees {{were blown down}} in the gale.",
            },
            {
              ru: "Более ста человек утонуло, когда корабль потерпел крушение.",
              en: "More than a hundred people {{were drowned}} when the ship {{was wrecked}}.",
            },
            {
              ru: "Каждый день люди убивают других людей.",
              en: "People {{kill}} other people every day.",
            },
            { ru: "Вы сжигаете зимой дрова?", en: "Do you {{burn}} wood in winter?" },
            { ru: "Пожар был погашен.", en: "The fire {{has been blown out}}." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Поработаем над группой новых прилагательных. Познакомьтесь с их русским значением и
          потренируйтесь в произношении, опираясь на транскрипцию:
        </p>
        <VocabList
          items={[
            { en: "sleepy", ru: "сонный, спящий" },
            { en: "quiet", ru: "тихий, спокойный" },
            { en: "unpleasant", ru: "неприятный" },
            { en: "noisy", ru: "громкий, шумный" },
            { en: "dirty", ru: "грязный" },
            { en: "modern", ru: "современный" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Прочтите предложения с новыми прилагательными вслух и понаблюдайте за их употреблением в
          контексте:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I feel sleepy this morning.",
              ru: "Сегодня утром я чувствую себя сонным.",
            },
            { en: "Our street is very quiet.", ru: "Наша улица очень тихая." },
            { en: "Nightmares are unpleasant.", ru: "Кошмарные сны неприятны." },
            {
              en: "I can’t sleep when it is noisy.",
              ru: "Я не могу спать, когда шумно.",
            },
            {
              en: "Some stations are very dirty.",
              ru: "Некоторые станции очень грязные.",
            },
            {
              en: "Our town has modern offices.",
              ru: "В нашем городе современные офисы.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Заполните пропуски в английских предложениях, выбрав соответствующее прилагательное:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Женщина видела, что её ребёнок был сонным.",
              en: "The woman saw that her child was {{sleepy}}.",
            },
            { ru: "У нас шумные соседи.", en: "We have {{noisy}} neighbours." },
            {
              ru: "Посмотри на свои грязные руки!",
              en: "Look at your {{dirty}} hands!",
            },
            {
              ru: "Дети были очень спокойные.",
              en: "The children were very {{quiet}}.",
            },
            {
              ru: "Современная одежда дорога.",
              en: "{{Modern}} clothes are expensive.",
            },
            {
              ru: "Мы там неприятно провели время. (досл.: Мы провели там неприятное время.)",
              en: "We spent {{unpleasant}} time there.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите новые слова с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "спокойный, тихий", en: "{{quiet}}" },
            { ru: "современный", en: "{{modern}}" },
            { ru: "грязный", en: "{{dirty}}" },
            { ru: "сонный, спящий", en: "{{sleepy}}" },
            { ru: "шумный", en: "{{noisy}}" },
            { ru: "неприятный", en: "{{unpleasant}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            От прилагательных перейдем к существительным. Это будут названия предметов, образованных
            из двух одинаковых частей, но являющихся одним целым. Заметьте, что все они имеют форму
            множественного числа:
          </em>
        </p>
        <VocabList
          items={[
            { en: "trousers", ru: "брюки" },
            { en: "spectacles", ru: "очки" },
            { en: "scissors", ru: "ножницы" },
            { en: "binoculars", ru: "бинокль" },
            { en: "glasses", ru: "очки, стёкла очков" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Если перед таким существительным стоит неопределённый артикль или числительное, то перед
            этим существительным употребляется оборот <strong>pair of</strong> пара. Во
            множественном числе слово <strong>pair</strong> не имеет окончания -s.
          </em>
        </p>
        <p>Вот несколько примеров. Прочтите вслух:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I want to buy a pair of trousers.", ru: "Я хочу купить пару брюк." },
            {
              en: "Where are my binoculars? I don’t see them.",
              ru: "Где мой бинокль? Я его не вижу.",
            },
            { en: "She cannot find her glasses.", ru: "Она не может найти свои очки." },
            { en: "I need a pair of glasses.", ru: "Мне нужны очки." },
            {
              en: "We have sold three pair of spectacles.",
              ru: "Мы продали три пары очков.",
            },
            { en: "He has two pair of scissors.", ru: "У него две пары ножниц." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Слово <strong>pair</strong> употребляется также в значении <em>пара</em> относительно
          ”парных” предметов или лиц, объединенных по двое. В этих случаях слово{" "}
          <strong>pair</strong> во множественном числе имеет окончание -s:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "She has five pairs of shoes.", ru: "У неё пять пар обуви." },
            {
              en: "Ten pairs of children went for a walk.",
              ru: "Десять пар детей пошли на прогулку.",
            },
          ]}
        />
        <p>
          С другими примерами, иллюстрирующими это правило, Вы встретитесь в последнем упражнении
          этого урока.
        </p>
      </Group>
      <Group>
        <p>Запомните еще несколько новых глаголов:</p>
        <p>
          <em>а) правильные</em>
        </p>
        <table>
          <tbody>
            <tr>
              <td>to shave — бриться</td>
              <td>shaved</td>
              <td>shaved</td>
            </tr>
            <tr>
              <td>to undress — раздеваться</td>
              <td>undressed</td>
              <td>undressed</td>
            </tr>
          </tbody>
        </table>
        <p>
          <em>б) неправильные</em>
        </p>
        <table>
          <tbody>
            <tr>
              <td>to get — становиться, делаться</td>
              <td>got</td>
              <td>got</td>
            </tr>
            <tr>
              <td>to wake up — будить, проснуться</td>
              <td>woke</td>
              <td>woken</td>
            </tr>
            <tr>
              <td>to snore — храпеть</td>
              <td>snored</td>
              <td>snored</td>
            </tr>
            <tr>
              <td>to dream — сниться</td>
              <td>dreamt</td>
              <td>dreamt</td>
            </tr>
          </tbody>
        </table>
      </Group>
      <Group>
        <p>Рассмотрите примеры их употребления и поработайте над своим произношением:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I always get sleepy late at night.",
              ru: "Поздно ночью я всегда становлюсь сонным.",
            },
            { en: "They undressed in a hurry.", ru: "Они раздевались в спешке." },
            { en: "We woke up at seven.", ru: "Мы проснулись в семь." },
            {
              en: "He has snored for hours now.",
              ru: "Он храпит уже несколько часов.",
            },
            { en: "She dreamt of nice things.", ru: "Ей снились приятные вещи." },
            { en: "Have you shaved yet?", ru: "Ты уже побрился?" },
          ]}
        />
      </Group>
      <Group>
        <p>Заполните пропуски в английских предложениях соответствующими формами глаголов:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Становится туманно.", en: "It is {{getting}} foggy." },
            { ru: "Дети разделись.", en: "The children have {{undressed}}." },
            { ru: "Ей никогда ничего не снилось.", en: "She has never {{dreamt}}." },
            { ru: "Мы должны побриться раньше.", en: "We have to {{shave}} earlier." },
            { ru: "Ты обычно храпишь?", en: "Do you usually {{snore}}?" },
            { ru: "Мы еще толком не проснулись.", en: "We have hardly {{woken up}}." },
            { ru: "Они проснулись до шести.", en: "They {{woke up}} before six." },
            {
              ru: "Алекс всегда брился в (этой) спальне.",
              en: "Alex always {{shaved}} in the bedroom.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь переведите с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "храпеть", en: "{{to snore}}" },
            { ru: "раздеваться", en: "{{to undress}}" },
            { ru: "становиться, делаться", en: "{{to get}}" },
            { ru: "бриться", en: "{{to shave}}" },
            { ru: "сниться", en: "{{to dream}}" },
            { ru: "будить, проснуться", en: "{{to wake up}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Выполнение этого итогового упражнения покажет, как Вы усвоили весь материал урока 19.
          Переведите с русского на английский. Не забывайте о произношении:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "В прошлом месяце было четыре шторма.",
              en: "{{There were four gales last month.}}",
            },
            {
              ru: "Грозы всегда опасны.",
              en: "{{Thunderstorms are always dangerous.}}",
            },
            {
              ru: "В третьем шторме погибло шесть человек.",
              en: "{{In the third gale six people were killed.}}",
            },
            {
              ru: "Ты любишь эту переменчивую погоду?",
              en: "{{Do you like this changeable weather?}}",
            },
            {
              ru: "Твои брюки в шкафу для одежды.",
              en: "{{Your trousers are in the wardrobe.}}",
            },
            {
              ru: "Той суровой зимой было много льда.",
              en: "{{That severe winter there was a lot of ice.}}",
            },
            {
              ru: "В апреле много ливней.",
              en: "{{In April there are many showers.}}",
            },
            {
              ru: "Корабль потерпел крушение в густом тумане.",
              en: "{{The ship was wrecked in a dense fog.}}",
            },
            {
              ru: "Твои брюки должны быть почищены.",
              en: "{{Your trousers have to be cleaned.}}",
            },
            { ru: "Они грязные.", en: "{{They are dirty.}}" },
            {
              ru: "Он хорошо спит только тогда, когда тихо.",
              en: "{{He sleeps well only when it is quiet.}}",
            },
            {
              ru: "Она не хочет этот громкий будильник.",
              en: "{{She doesn’t want this noisy alarm clock.}}",
            },
            {
              ru: "Тебе нужна новая пара очков.",
              en: "{{You need a new pair of glasses.}}",
            },
            {
              ru: "Они погибли на скользкой дороге.",
              en: "{{They were killed on a slippery road.}}",
            },
            {
              ru: "Их дочь утонула в прошлом году.",
              en: "{{Their daughter was drowned last year.}}",
            },
            {
              ru: "Нам нужно пять пар ножниц.",
              en: "{{We need five pair of scissors.}}",
            },
            {
              ru: "Нам показали две пары обуви.",
              en: "{{We were shown two pairs of shoes.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Закончим наш урок упражнением на произношение одинаковых гласных. Читайте выразительно
          вслух построчно:
        </p>
        <p>
          shower — drown — brown — down
          <br />
          burn — dirty — third — bird
          <br />
          wreck — get — dense — set — met
          <br />
          fire — ice — nice — find — I
        </p>
      </Group>
    </>
  );
}
