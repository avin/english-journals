import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function IntermediateLesson05Part2() {
  return (
    <>
      <h2>УРОК 5. ЧАСТЬ ВТОРАЯ</h2>
      <ExerciseSection title="А.">
        <Group>
          <p>Вставьте в следующие предложения одно из данных слов:</p>
          <p>
            1. daughter　2. baby　3. bed　4. bedroom　5. eyes
            <br />
            6. mouth　7. tomorrow　8. chapel　9. Sunday　10. Friday
            <br />
            11. month　12. plane　13. desk　14. name
          </p>
          <p>Используйте красный фильтр:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "У него всегда сигарета во рту.",
                en: "He always has a cigarette in his {{mouth}}.",
              },
              {
                ru: "Я еще успеваю на самолет в Лондон?",
                en: "Can I still catch the {{plane}} to London?",
              },
              {
                ru: "Он никогда не помнит имен.",
                en: "He can never remember people’s {{names}}.",
              },
              {
                ru: "В доме три больших спальни.",
                en: "The house has three large {{bedrooms}}.",
              },
              {
                ru: "У нее глаза, как у ее отца.",
                en: "She has the {{eyes}} of her father.",
              },
              {
                ru: "Пятница - шестой день недели.",
                en: "{{Friday}} is the sixth day of the week.",
              },
              {
                ru: "У нашей дочери уже есть приятель.",
                en: "Our {{daughter}} has a boy-friend already.",
              },
              {
                ru: "Остальное мы сделаем завтра.",
                en: "We shall do the rest {{tomorrow}}.",
              },
              {
                ru: "Каждое воскресенье мы ходим в церковь.",
                en: "Every {{Sunday}} we go to church.",
              },
              {
                ru: "Давай поставим кровать в тот угол.",
                en: "Let us put the {{bed}} in that corner.",
              },
              {
                ru: "Она пишет все письма за той партой.",
                en: "She writes all the letters at that {{desk}}.",
              },
              {
                ru: "Вы можете присмотреть за ребенком в течение дня?",
                en: "Can you look after the {{baby}} for a day?",
              },
              {
                ru: "Этой часовне двести лет.",
                en: "This {{chapel}} is two hundred years old.",
              },
              {
                ru: "В году двенадцать месяцев.",
                en: "There are twelve {{months}} in a year.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="Б.">
        <Group>
          <p>Вставьте в предложения пропущенные слова:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Ты можешь сделать (эту) работу с помощью этих инструментов.",
                en: "You can do the job {{with}} these tools.",
              },
              {
                ru: "(Эта) Кошка *не ела* неделю.",
                en: "The cat hasn’t {{eaten}} for a week.",
              },
              {
                ru: "Сделай это сегодня, *пожалуйста*.",
                en: "Do it today, {{please}}.",
              },
              {
                ru: "Они *выбежали из* здания.",
                en: "They ran {{out}} of the building.",
              },
              {
                ru: "Он больше *не улыбался*.",
                en: "He no longer {{smiled}}.",
              },
              {
                ru: "С каждой стороны имеется по *одиннадцать* игроков.",
                en: "There are {{eleven}} players on each side.",
              },
              {
                ru: "Не забудь *принести* деньги.",
                en: "Don’t forget to {{bring}} the money.",
              },
              {
                ru: "Мы можем разместить *двенадцать* человек.",
                en: "We can accomodate {{twelve}} people.",
              },
              {
                ru: "Мы будем *лететь* через океан.",
                en: "We shall {{fly}} across the ocean.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Перед выполнением упражнения повторите материал «Грамматического справочника» (пункты
          указаны в сноске на полях).
        </p>
        <p>Переведите с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мы поблагодарили их. (досл.: Мы дали им нашу благодарность.)",
              en: "{{We gave them our thanks.}}",
            },
            { ru: "(Эти) Окрестности приятны.", en: "{{The surroundings are nice.}}" },
            {
              ru: "Все ее сбережения были украдены.",
              en: "{{All her savings were stolen.}}",
            },
            {
              ru: "Он не может найти свои брюки.",
              en: "{{He can’t find his trousers.}}",
            },
            { ru: "Тебе нужны ножницы.", en: "{{You need a pair of scissors.}}" },
            { ru: "У нее две пары очков.", en: "{{She has two pair of glasses.}}" },
            { ru: "Эти очки дорогие.", en: "{{These spectacles are expensive.}}" },
            {
              ru: "Ты можешь увидеть это лучше с помощью бинокля.",
              en: "{{You can see it better with a pair of binoculars.}}",
            },
            {
              ru: "У нее двадцать пар туфель.",
              en: "{{She has twenty pairs of shoes.}}",
            },
            {
              ru: "Дела в этом году шли хорошо. (досл.: Бизнес в этом году был хороший.)",
              en: "{{Business has been good this year.}}",
            },
            { ru: "Эта мебель очень старая.", en: "{{This furniture is very old.}}" },
            {
              ru: "(Эта) Информация была дана слишком поздно.",
              en: "{{The information was given too late.}}",
            },
            {
              ru: "Какой прогресс был достигнут?",
              en: "{{How much progress has been made?}}",
            },
            { ru: "Ее силы были истощены.", en: "{{Her strength was exhausted.}}" },
            {
              ru: "Годовой доход был использован правильно.",
              en: "{{The revenue was used well.}}",
            },
            {
              ru: "Откуда прибыли эти товары?",
              en: "{{Where has this merchandise come from?}}",
            },
            {
              ru: "Он раздал всю свою собственность.",
              en: "{{He has given away all his property.}}",
            },
            {
              ru: "Это всего в полутора милях отсюда.",
              en: "{{It is only a mile and a half from here.}}",
            },
            {
              ru: "Пять человек погибло в том урагане.",
              en: "{{Five people lost their lives in that hurricane.}}",
            },
            {
              ru: "Мы все будем водить свои собственные машины.",
              en: "{{We shall all drive our own cars.}}",
            },
            {
              ru: "Все люди должны были оставаться в своих домах.",
              en: "{{All the people had to stay in their houses.}}",
            },
            {
              ru: "Они все должны были показать свои билеты.",
              en: "{{They all had to show their tickets.}}",
            },
            {
              ru: "Какой возраст этих детей?",
              en: "{{What are the children’s ages?}}",
            },
            {
              ru: "Сколько у тебя пар ботинок?",
              en: "{{How many pairs of shoes have you got?}}",
            },
            {
              ru: "(Эта) Война продолжалась шесть лет.",
              en: "{{The war lasted for six years.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите вслух новые слова, обращая внимание на перевод:</p>
        <VocabList
          items={[
            { en: "liquid", ru: "жидкость, жидкий" },
            { en: "solid", ru: "твердый" },
            { en: "silence", ru: "молчание, тишина" },
            { en: "radar", ru: "радар, радиолокатор" },
            { en: "heavenly body", ru: "небесное тело" },
            { en: "surface", ru: "поверхность" },
            { en: "missile", ru: "ракета, снаряд" },
            { en: "star", ru: "звезда" },
            { en: "radiation", ru: "радиация, излучение" },
            { en: "oxygen", ru: "кислород" },
            { en: "discovery", ru: "открытие" },
            { en: "Solar system", ru: "Солнечная система" },
          ]}
        />
      </Group>
      <Group>
        <p>Еще раз внимательно прочтите эти слова, теперь уже в другом порядке:</p>
        <VocabList
          items={[
            { en: "surface", ru: "поверхность" },
            { en: "liquid", ru: "жидкость, жидкий" },
            { en: "star", ru: "звезда" },
            { en: "discovery", ru: "открытие" },
            { en: "missile", ru: "ракета, снаряд" },
            { en: "solid", ru: "твердый" },
            { en: "Solar system", ru: "Солнечная система" },
            { en: "silence", ru: "молчание, тишина" },
            { en: "heavenly body", ru: "небесное тело" },
            { en: "radiation", ru: "радиация, излучение" },
            { en: "oxygen", ru: "кислород" },
            { en: "radar", ru: "радар, радиолокатор" },
          ]}
        />
      </Group>
      <Group>
        <p>
          В следующих предложениях употреблены новые слова. Прочтите эти предложения вслух, обращая
          внимание на перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Water is a **liquid**.",
              ru: "Вода - это жидкость.",
            },
            {
              en: "Glass is a **solid**.",
              ru: "Стекло - это нечто твердое.",
            },
            {
              en: "On the Moon there is complete **silence**.",
              ru: "На Луне полная тишина.",
            },
            {
              en: "**Radar** is a useful tool.",
              ru: "Радар - это полезный прибор.",
            },
            {
              en: "What **heavenly bodies** do you know?",
              ru: "Какие небесные тела Вы знаете?",
            },
            {
              en: "The **surface** of some planets is liquid.",
              ru: "Поверхность некоторых планет жидкая.",
            },
            {
              en: "The Sun is an average **star**.",
              ru: "Солнце - это обычная звезда.",
            },
            {
              en: "The plane is armed with **missiles**.",
              ru: "(Этот) Самолет вооружен ракетами.",
            },
            {
              en: "We need **oxygen** to live.",
              ru: "Нам нужен кислород, чтобы жить.",
            },
            {
              en: "Some kinds of **radiation** are dangerous.",
              ru: "Некоторые виды излучения опасны.",
            },
            {
              en: "Have you heard about the latest **discovery**?",
              ru: "Вы слышали о последнем открытии?",
            },
            {
              en: "Is ours the only **Solar system**?",
              ru: "Единственна ли наша Солнечная система?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь вставим новые слова в следующие предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Кислород - часть воздуха, которым мы дышим.",
              en: "{{Oxygen}} is part of the air we breathe.",
            },
            {
              ru: "С помощью радара можно видеть в темноте.",
              en: "With {{radar}} you can see in the dark.",
            },
            {
              ru: "Чтобы поразить цель, была нужна лишь одна ракета.",
              en: "Only one {{missile}} was necessary to destroy the target.",
            },
            {
              ru: "Какое ближайшее небесное тело?",
              en: "What is the nearest {{heavenly}} body?",
            },
            {
              ru: "В Солнечной системе девять планет.",
              en: "There are nine planets in the {{Solar system}}.",
            },
            {
              ru: "Доктор говорит, что я могу принимать только жидкость.",
              en: "The doctor says I can only take {{liquids}}.",
            },
            {
              ru: "Поверхность Венеры скрыта облаками.",
              en: "The {{surface}} of the Venus is hidden by clouds.",
            },
            { ru: "Они ели молча.", en: "They were eating in {{silence}}." },
            {
              ru: "При температуре ниже нуля вода становится твердой.",
              en: "At temperatures below zero water is a {{solid}}.",
            },
            {
              ru: "Первые звезды уже были видны в небе.",
              en: "The first {{stars}} were already visible in the sky.",
            },
            {
              ru: "Все виды излучений идут с Солнца.",
              en: "All kinds of {{radiation}} are coming from the Sun.",
            },
            {
              ru: "После обнаружения золота многие люди пришли в (этот) город.",
              en: "After the {{discovery}} of gold many people came to the town.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочитайте новые слова вслух, обращая внимание на перевод:</p>
        <VocabList
          items={[
            { en: "silent", ru: "молчаливый, молчащий" },
            { en: "to guide", ru: "направлять, управлять" },
            { en: "guided", ru: "управляемый" },
            { en: "to discover", ru: "обнаруживать, открывать" },
            { en: "weightless", ru: "невесомый" },
            { en: "to invent", ru: "изобретать" },
            { en: "radioactive", ru: "радиоактивный" },
            { en: "to explore", ru: "исследовать" },
            { en: "solar", ru: "солнечный" },
            { en: "to emit", ru: "излучать" },
            { en: "lunar", ru: "лунный" },
            { en: "to reflect", ru: "отражать" },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь те же слова, но уже в другом порядке:</p>
        <VocabList
          items={[
            { en: "to emit", ru: "излучать" },
            { en: "guided", ru: "управляемый" },
            { en: "to explore", ru: "исследовать" },
            { en: "silent", ru: "молчаливый, молчащий" },
            { en: "to reflect", ru: "отражать" },
            { en: "radioactive", ru: "радиоактивный" },
            { en: "to invent", ru: "изобретать" },
            { en: "weightless", ru: "невесомый" },
            { en: "to discover", ru: "обнаруживать, открывать" },
            { en: "solar", ru: "солнечный" },
            { en: "to guide", ru: "направлять, управлять" },
            { en: "lunar", ru: "лунный" },
          ]}
        />
      </Group>

      <Group>
        <p>
          В следующих предложениях употреблены новые слова. Прочтите эти предложения вслух, обращая
          внимание на произношение и перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The Moon **reflects** light from the Sun.",
              ru: "Луна отражает свет Солнца.",
            },
            {
              en: "During space travels people are **weightless**.",
              ru: "Во время космических путешествий люди невесомы.",
            },
            {
              en: "Missiles can be **guided** by radar.",
              ru: "Ракетами можно управлять с помощью радара.",
            },
            {
              en: "**Radioactive** radiation can make people ill.",
              ru: "Радиоактивное излучение может вызвать болезнь у людей (досл.: может сделать людей больными).",
            },
            {
              en: "That planet was **discovered** in the 19th century.",
              ru: "Та планета была открыта в девятнадцатом веке.",
            },
            {
              en: "In 1969 people walked on the **lunar** surface for the first time.",
              ru: "В 1969 году люди впервые ступили на поверхность Луны.",
            },
            {
              en: "Some parts of the Earth have not been **explored** yet.",
              ru: "Некоторые части Земли еще не были исследованы.",
            },
            {
              en: "The plane was brought down by a **guided** missile.",
              ru: "Самолет был сбит управляемой ракетой.",
            },
            {
              en: "Stars **emit** all kinds of radiation.",
              ru: "Звезды излучают различную радиацию.",
            },
            {
              en: "The Moon is a **silent** world.",
              ru: "Луна - это мир безмолвия.",
            },
            {
              en: "The **solar** surface is not solid.",
              ru: "Солнечная поверхность не твердая.",
            },
            {
              en: "When were rockets **invented**?",
              ru: "Когда изобрели ракеты? (Когда были изобретены ракеты?)",
            },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь вставьте одно из новых слов в следующие предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Пожалуйста, помолчите минуту.",
              en: "Please be {{silent}} for a minute.",
            },
            {
              ru: "Звук отражается той стеной.",
              en: "The sound is {{reflected}} by that wall.",
            },
            {
              ru: "Он проводит Вас через лес.",
              en: "He will {{guide}} you through the forest.",
            },
            {
              ru: "Самолет может уйти от управляемых ракет?",
              en: "Can a plane escape from {{guided}} missiles?",
            },
            {
              ru: "Свет, который Вы сейчас видите, был излучен сто лет тому назад.",
              en: "The light you see now was {{emitted}} a hundred years ago.",
            },
            {
              ru: "Мы обнаружили, что это было украдено.",
              en: "We {{discovered}} that it had been stolen.",
            },
            {
              ru: "Люди начинают использовать солнечное тепло.",
              en: "People are beginning to use {{solar}} heat.",
            },
            {
              ru: "Приятно быть невесомым?",
              en: "Is it pleasant to be {{weightless}}?",
            },
            {
              ru: "Осторожно! Тот материал все еще радиоактивный.",
              en: "Watch out! That material is still {{radioactive}}.",
            },
            {
              ru: "Тот район (уже) исследовали.",
              en: "That region has been {{explored}}.",
            },
            {
              ru: "Много новых вещей было изобретено во время войн.",
              en: "Many new things were {{invented}} during wars.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вот еще несколько существительных, которые имеют одинаковую форму единственного и
          множественного числа:
        </p>
        <VocabList
          items={[
            { en: "means", ru: "способ(-ы), средство(-а)" },
            { en: "series", ru: "серия(-и), сериал(-ы), ряд(-ы)" },
            { en: "barracks", ru: "барак(-и)" },
            { en: "craft", ru: "судно, суда" },
            { en: "aircraft", ru: "самолет(-ы)" },
            { en: "hovercraft", ru: "судно (суда) на воздушной подушке" },
          ]}
        />
        <p>Рассмотрите примеры употребления этих слов.</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We shall have to find another **means** of doing it.",
              ru: "Нам придется найти другой способ, чтобы сделать это.",
            },
            {
              en: "They have tried all possible **means**.",
              ru: "Они испробовали все возможные способы.",
            },
            {
              en: "I have got all the stamps of this **series**.",
              ru: "У меня есть все марки этой серии.",
            },
            {
              en: "These **series** are very expensive.",
              ru: "Эти серии очень дорогие.",
            },
            {
              en: "Is there a **barracks** in this town?",
              ru: "В этом городе есть барак?",
            },
            {
              en: "More **barracks** have been built there.",
              ru: "Там построено больше бараков.",
            },
            {
              en: "What kind of **craft** is this?",
              ru: "Это какой вид судна?",
            },
            {
              en: "The soldiers were transported by all kinds of **craft**.",
              ru: "Солдат перевозили всеми видами судов.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>А это - названия народов, населяющих европейские страны:</p>
        <VocabList
          items={[
            { en: "the Irish", ru: "ирландцы" },
            { en: "the Austrians", ru: "австрийцы" },
            { en: "the Spaniards", ru: "испанцы" },
            { en: "the Germans", ru: "немцы" },
            { en: "the Swedes", ru: "шведы" },
            { en: "the Finns", ru: "финны" },
            { en: "the Greeks", ru: "греки" },
            { en: "the Italians", ru: "итальянцы" },
            { en: "the Portuguese", ru: "португальцы" },
            { en: "the Belgians", ru: "бельгийцы" },
            { en: "the Danes", ru: "датчане" },
            { en: "the French", ru: "французы" },
            { en: "the Norwegians", ru: "норвежцы" },
            { en: "the Swiss", ru: "швейцарцы" },
            { en: "the Dutch", ru: "голландцы" },
            { en: "the English", ru: "англичане" },
            { en: "the Poles", ru: "поляки" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Собирательные существительные, обозначающие группу людей (животных) или предметов как
            целое, можно разделить на несколько групп:
          </em>
        </p>
        <p>
          <em>
            1. Собирательные существительные, употребляющиеся с глаголами как в единственном, так и
            во множественном числе в зависимости от того, рассматриваем ли мы данную группу как одно
            целое или как совокупность отдельных ее членов.
          </em>
        </p>
        <p>
          <em>К данной группе собирательных существительных относятся</em>
        </p>
        <VocabList
          items={[
            { en: "family", ru: "семья" },
            { en: "government", ru: "правительство" },
            { en: "army", ru: "армия" },
            { en: "public", ru: "общественность, публика" },
            { en: "crew", ru: "экипаж, команда" },
            { en: "team", ru: "команда" },
            { en: "enemy", ru: "враг, противник" },
            { en: "flock", ru: "отара (овец)" },
            { en: "herd", ru: "стадо (скота)" },
          ]}
        />
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "That **family has lived** here for two centuries.",
              ru: "Та семья живет здесь на протяжении уже двух столетий.",
            },
            {
              en: "The **family were enjoying** the sun after work.",
              ru: "Вся семья (имеется в виду: все члены семьи) наслаждалась солнцем после работы.",
            },
          ]}
        />
        <p>
          <em>
            2. Собирательные существительные, которые всегда употребляются с глаголами во
            множественном числе:
          </em>
        </p>
        <VocabList
          items={[
            { en: "cattle", ru: "скот" },
            { en: "people", ru: "люди" },
            { en: "police", ru: "полиция" },
            { en: "clergy", ru: "духовенство" },
            { en: "vermin", ru: "паразиты, вредители, хищники" },
          ]}
        />
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The **cattle are suffering** from cold.",
              ru: "Скот страдает от холода.",
            },
            {
              en: "**Vermin are** small animals that we do not like.",
              ru: "Паразиты - это маленькие существа (животные), которые нам не нравятся.",
            },
          ]}
        />
        <p>
          <em>
            3. Собирательные существительные, обозначающие вещи и предметы, которые употребляются с
            глаголами в единственном числе, если стоят в форме единственного числа, и с глаголами во
            множественном числе, если имеют форму множественного числа:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "This **merchandise has** not been insured.",
              ru: "Этот товар не был застрахован.",
            },
            {
              en: "The **contents** of this bottle **are** dangerous.",
              ru: "Содержимое этой бутылки опасно.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Упражнение на этой странице обобщает материал всего урока. Переведите с русского на
          английский:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Этого жеребца не стоит покупать.",
              en: "{{This stallion is not worth buying.}}",
            },
            { ru: "Кобыла - это самка лошади.", en: "{{A mare is a female horse.}}" },
            { ru: "Его невеста - певица.", en: "{{His fiancee is a singer.}}" },
            { ru: "Нам нужно больше санитаров.", en: "{{We need more male nurses.}}" },
            {
              ru: "Как эти канарейки шумят!",
              en: "{{What noise these canaries make!}}",
            },
            {
              ru: "Многие из женщин, находящихся здесь, - работницы фабрик.",
              en: "{{Many of the women here are factory workers.}}",
            },
            {
              ru: "В этой школе есть учителя - женщины?",
              en: "{{Are there any women-teachers at this school?}}",
            },
            {
              ru: "Его братья - женоненавистники.",
              en: "{{His brothers are woman-haters.}}",
            },
            {
              ru: "В прошлом году был ряд аварий космических кораблей.",
              en: "{{There was a series of accidents with spacecraft last year.}}",
            },
            {
              ru: "Каким образом (способом) ты намереваешься это сделать?",
              en: "{{By what means do you intend to do it?}}",
            },
            { ru: "Эти бараки грязные.", en: "{{These barracks are dirty.}}" },
            {
              ru: "Французы делают хорошее вино.",
              en: "{{The French make good wine.}}",
            },
            {
              ru: "Датчане живут в равнинной местности.",
              en: "{{The Danes live in a flat country.}}",
            },
            { ru: "Теперь (этот) экипаж полный.", en: "{{The crew is complete now.}}" },
            {
              ru: "Врага вынуждают сдаться.",
              en: "{{The enemy is forced to surrender.}}",
            },
            {
              ru: "(Эта) Команда (все ее члены) подготовилась хорошо.",
              en: "{{The team have prepared well.}}",
            },
            {
              ru: "(Это) Духовенство нас разочаровало.",
              en: "{{The clergy have disappointed us.}}",
            },
            {
              ru: "Люди говорят, что это неправда.",
              en: "{{People say it is not true.}}",
            },
            {
              ru: "Полиция его еще не поймала.",
              en: "{{The police haven’t caught him yet.}}",
            },
            {
              ru: "Эта мебель очень современная.",
              en: "{{This furniture is very modern.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите вслух следующие цепочки слов, работая над произношением гласных звуков:</p>
        <p>
          cousin — but — sun — bus — summer
          <br />
          orbit — call — all — door — more
          <br />
          hover — hot — not — rocket — stop
          <br />
          weigh — male — day — say — pay
        </p>
      </Group>
    </>
  );
}
