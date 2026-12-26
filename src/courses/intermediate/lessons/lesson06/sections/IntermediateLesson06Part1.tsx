import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function IntermediateLesson06Part1() {
  return (
    <>
      <h2>УРОК 6. ЧАСТЬ ПЕРВАЯ</h2>
      <ExerciseSection title="А.">
        <Group>
          <p>Вставьте в каждое из следующих предложений одно из данных слов:</p>
          <p>
            1. sister　2. hand　3. fish　4. animal　5. garden
            <br />
            6. question　7. money　8. suit　9. way　10. yesterday
            <br />
            11. Tuesday　12. Wednesday　13. dog
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Вы видели каких-либо животных в лесу?",
                en: "Did you see any {{animals}} in the forest?",
              },
              {
                ru: "Я ношу мой самый новый костюм по воскресеньям.",
                en: "I wear my newest {{suit}} on Sundays.",
              },
              {
                ru: "Его единственная сестра живет в Италии.",
                en: "His only {{sister}} lives in Italy.",
              },
              {
                ru: "В этом озере много рыбы.",
                en: "There is a lot of {{fish}} in this lake.",
              },
              {
                ru: "(Эти) Дети хотели бы иметь собаку.",
                en: "The children would like to have a {{dog}}.",
              },
              {
                ru: "Вторник - третий день недели.",
                en: "{{Tuesday}} is the third day of the week.",
              },
              {
                ru: "У нас нет цветов в нашем саду.",
                en: "We haven’t got any flowers in our {{garden}}.",
              },
              {
                ru: "Она держала руку за спиной.",
                en: "She held her {{hand}} behind her back.",
              },
              {
                ru: "Я не совсем понял Ваш вопрос.",
                en: "I haven’t quite understood your {{question}}.",
              },
              {
                ru: "Вчера они продали свой дом.",
                en: "They sold their house {{yesterday}}.",
              },
              { ru: "Мы встретимся в среду.", en: "We will meet on {{Wednesday}}." },
              {
                ru: "Вы можете нам сказать, как пройти (досл: рассказать дорогу) на почту?",
                en: "Can you tell us the {{way}} to the post-office?",
              },
              {
                ru: "Это все деньги, которые ты можешь потратить?",
                en: "Is this all the {{money}} you can spend?",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="Б.">
        <Group>
          <p>Вставьте в каждое английское предложение пропущенное слово:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Давайте пойдем туда вместе.",
                en: "Let us go there {{together}}.",
              },
              { ru: "Чему они тебя научили?", en: "What did they {{teach}} you?" },
              { ru: "Я ищу дешевую комнату.", en: "I’m looking for a {{cheap}} room." },
              { ru: "Они уже заплатили?", en: "Have they {{paid}} yet?" },
              {
                ru: "Иногда трудно продолжать.",
                en: "It is {{sometimes}} difficult to go on.",
              },
              {
                ru: "Они не были в столице.",
                en: "They {{haven’t been}} to the capital.",
              },
              {
                ru: "Гостей больше, чем на прошлой неделе.",
                en: "There are {{more}} guests {{than}} last week.",
              },
              {
                ru: "Где ты держишь (этих) кур?",
                en: "Where do you {{keep}} the hens?",
              },
              {
                ru: "Они слишком дорогие для нас.",
                en: "They are too {{expensive}} for us.",
              },
              { ru: "Он ничего не слышал.", en: "He has {{heard}} nothing." },
              { ru: "Ты попробовал?", en: "Have you {{tried}}?" },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Повторите разделы «Грамматического справочника» (пункты указаны на полях) и переведите с
          русского на английский:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Ты видел машину Петра?", en: "{{Have you seen Peter’s car?}}" },
            { ru: "Это брат моего друга.", en: "{{This is my friend’s brother.}}" },
            {
              ru: "Это - книги (этих) детей.",
              en: "{{These are the children’s books.}}",
            },
            { ru: "Они встретили маму Чарльза.", en: "{{They met Charles’ mother.}}" },
            {
              ru: "Дом моих родителей маленький.",
              en: "{{My parents’ house is small.}}",
            },
            {
              ru: "Мы каждый день встречались в бакалейной лавке.",
              en: "{{We met every day at the grocer’s.}}",
            },
            { ru: "Пошли со мной в булочную.", en: "{{Come with me to the baker’s.}}" },
            { ru: "Ты видел собор Св.Павла?", en: "{{Have you seen St.Paul’s?}}" },
            {
              ru: "Им не нужны газеты за прошлую (последнюю) неделю.",
              en: "{{They don’t need last week’s papers.}}",
            },
            {
              ru: "Вы слышали утренние новости (досл.: новости за сегодняшнее утро)?",
              en: "{{Have you heard this morning’s news?}}",
            },
            {
              ru: "Мы шли пешком милю (досл: расстояние в милю).",
              en: "{{We walked a mile’s distance.}}",
            },
            { ru: "Была часовая задержка.", en: "{{There was an hour’s delay.}}" },
            {
              ru: "Когда была шестидневная война?",
              en: "{{When was the six days’ war?}}",
            },
            {
              ru: "Озера этой страны прекрасны.",
              en: "{{The lakes of this country are beautiful.}}",
            },
            {
              ru: "Шторы этой комнаты нужно постирать (досл.: требуют стирки).",
              en: "{{The curtains of this room need washing.}}",
            },
            {
              ru: "Он стоял на крыше (этого) дома.",
              en: "{{He was standing on the roof of the house.}}",
            },
            { ru: "Это ручки (этих) девочек?", en: "{{Are these girls’ pens?}}" },
            {
              ru: "Одежда этих людей была очень старая.",
              en: "{{The clothes of these people were very old.}}",
            },
            {
              ru: "То - ошибка духовенства.",
              en: "{{That is a mistake of the clergy.}}",
            },
            {
              ru: "Он остановился (жил) у своего брата.",
              en: "{{He stayed at his brother’s.}}",
            },
            { ru: "Я потерял зарплату за неделю.", en: "{{I lost a week’s wages.}}" },
            {
              ru: "Это случилось перед мясной лавкой.",
              en: "{{It happened in front of the butcher’s.}}",
            },
            {
              ru: "Стены (этой) комнаты белые.",
              en: "{{The walls of the room are white.}}",
            },
            {
              ru: "Погода в прошлом месяце была плохой.",
              en: "{{Last month’s weather was bad.}}",
            },
            {
              ru: "Офис моего отца закрыт.",
              en: "{{My father’s office has been closed.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите новые существительные вслух, обращая внимание на перевод:</p>
        <VocabList
          items={[
            { en: "predator", ru: "хищник" },
            { en: "tiger", ru: "тигр" },
            { en: "lion", ru: "лев" },
            { en: "ostrich", ru: "страус" },
            { en: "whale", ru: "кит" },
            { en: "zoo", ru: "зоопарк" },
            { en: "amphibian", ru: "амфибия, земноводный" },
            { en: "snake", ru: "змея" },
            { en: "quadruped", ru: "четвероногое животное (особ. млекопитающее)" },
            { en: "flesh", ru: "плоть, тело, мясо" },
            { en: "elephant", ru: "слон" },
            { en: "mammal", ru: "млекопитающее" },
          ]}
        />
      </Group>
      <Group>
        <p>Эти же слова, но в другом порядке:</p>
        <VocabList
          items={[
            { en: "zoo", ru: "зоопарк" },
            { en: "mammal", ru: "млекопитающее" },
            { en: "lion", ru: "лев" },
            { en: "flesh", ru: "плоть, тело, мясо" },
            { en: "elephant", ru: "слон" },
            { en: "tiger", ru: "тигр" },
            { en: "predator", ru: "хищник" },
            { en: "amphibian", ru: "амфибия, земноводный" },
            { en: "ostrich", ru: "страус" },
            { en: "whale", ru: "кит" },
            { en: "quadruped", ru: "четвероногое животное (особ. млекопитающее)" },
            { en: "snake", ru: "змея" },
          ]}
        />
      </Group>
      <Group>
        <p>
          В следующих предложениях использованы новые слова. Прочтите эти предложения вслух и
          проанализируйте перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Lions** eat other animals.",
              ru: "Львы едят других животных.",
            },
            {
              en: "Some people do not eat **the flesh** of pigs.",
              ru: "Некоторые люди не едят свинину (досл.: мясо свиней).",
            },
            {
              en: "A **whale** is not a fish.",
              ru: "Кит - это не рыба.",
            },
            {
              en: "An **ostrich** is a bird that cannot fly.",
              ru: "Страус - это птица, которая не может летать.",
            },
            {
              en: "**Amphibians** can live on the land and in the water.",
              ru: "Земноводные могут жить на суше и в воде.",
            },
            {
              en: "They often go to **the zoo**.",
              ru: "Они часто ходят в зоопарк.",
            },
            {
              en: "**Elephants** have large ears.",
              ru: "У слонов большие уши.",
            },
            {
              en: "A rabbit is a **mammal**.",
              ru: "Кролик - млекопитающее.",
            },
            {
              en: "A **tiger** is a relative of the cat.",
              ru: "Тигр - родственник кошки.",
            },
            {
              en: "Most people don’t like **snakes**.",
              ru: "Большинству людей не нравятся змеи.",
            },
            {
              en: "The fox is a **predator**.",
              ru: "Лиса - это хищник.",
            },
            {
              en: "**Quadrupeds** have four legs.",
              ru: "У четвероногих четыре ноги.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь вставьте новые слова в английские предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Лягушки - земноводные.", en: "Frogs are {{amphibians}}." },
            {
              ru: "В городе, где ты живешь, есть зоопарк?",
              en: "Is there a {{zoo}} in the town you live in?",
            },
            {
              ru: "Остерегайся змей в траве.",
              en: "Watch out for {{snakes}} in the grass.",
            },
            {
              ru: "Хищники убивают других животных для еды.",
              en: "{{Predators}} kill other animals for food.",
            },
            {
              ru: "Люди - тоже млекопитающие.",
              en: "People are {{mammals}} too.",
            },
            {
              ru: "Большинство китов живет в холодных морях и океанах.",
              en: "Most {{whales}} live in cold seas and oceans.",
            },
            {
              ru: "Страус - это птица, которая очень быстро бегает.",
              en: "An {{ostrich}} is a bird that runs very fast.",
            },
            {
              ru: "Плоть козы была еще теплой.",
              en: "The {{flesh}} of the goat was still warm.",
            },
            {
              ru: "Льва иногда называют царем всех зверей.",
              en: "The {{lion}} is sometimes called the king of all animals.",
            },
            {
              ru: "Слоны могут помнить вещи долгое время.",
              en: "{{Elephants}} can remember things for a long time.",
            },
            {
              ru: "Тигр находится в родственных отношениях с котом и львом.",
              en: "The {{tiger}} is related to the cat and the lion.",
            },
            {
              ru: "Не говори мне, что утки - четвероногие!",
              en: "Don’t tell me that ducks are {{quadrupeds}}!",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите новые слова вслух, обращая внимание на перевод:</p>
        <VocabList
          items={[
            { en: "poisonous", ru: "ядовитый" },
            { en: "extinct", ru: "потухший (о вулкане), вымерший" },
            { en: "tame", ru: "ручной, прирученный" },
            { en: "wild", ru: "дикий" },
            { en: "migratory", ru: "кочующий, перелетный (о птице)" },
            { en: "to hunt", ru: "охотиться" },
            { en: "to tame", ru: "приручать" },
            { en: "to migrate", ru: "мигрировать, переселяться, совершать перелет (о птицах)" },
            { en: "to abound", ru: "изобиловать, быть (иметь) в большом количестве" },
            { en: "to hibernate", ru: "находиться в зимней спячке" },
            { en: "to bark", ru: "лаять" },
            { en: "cunning", ru: "хитрый" },
          ]}
        />
      </Group>
      <Group>
        <p>Еще раз повторите эти слова, но в другой последовательности:</p>
        <VocabList
          items={[
            { en: "to bark", ru: "лаять" },
            { en: "migratory", ru: "кочующий, перелетный (о птице)" },
            { en: "to abound", ru: "изобиловать, быть (иметь) в большом количестве" },
            { en: "extinct", ru: "потухший (о вулкане), вымерший" },
            { en: "to hibernate", ru: "находиться в зимней спячке" },
            { en: "cunning", ru: "хитрый" },
            { en: "to hunt", ru: "охотиться" },
            { en: "poisonous", ru: "ядовитый" },
            { en: "to migrate", ru: "мигрировать, переселяться, совершать перелет (о птицах)" },
            { en: "wild", ru: "дикий" },
            { en: "to tame", ru: "приручать" },
            { en: "tame", ru: "ручной" },
          ]}
        />
      </Group>

      <Group>
        <p>
          В следующих предложениях употреблены новые слова. Прочтите предложения вслух и посмотрите
          перевод.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Do sparrows **migrate**?",
              ru: "Воробьи совершают перелеты?",
            },
            {
              en: "Not all snakes are **poisonous**.",
              ru: "Не все змеи ядовиты.",
            },
            {
              en: "In what countries do tigers **abound**?",
              ru: "В каких странах тигры есть (водятся) в большом количестве?",
            },
            {
              en: "Have you ever seen a **tame** lion?",
              ru: "Ты когда-нибудь видел ручного льва?",
            },
            {
              en: "A dog **barked** in the distance.",
              ru: "Где-то вдалеке (досл: на расстоянии) лаяла собака.",
            },
            {
              en: "Animals that are **extinct** are no longer found on the Earth.",
              ru: "Животных, которые вымерли, больше нет на Земле.",
            },
            {
              en: "A **hibernating** animal eats hardly anything.",
              ru: "Животное, находящееся в зимней спячке, почти ничего не ест.",
            },
            {
              en: "The fox is said to be a **cunning** animal.",
              ru: "Говорят, что лиса - это хитрое животное.",
            },
            {
              en: "There are no **wild** horses in this country any more.",
              ru: "В этой стране больше нет диких лошадей.",
            },
            {
              en: "Do you know any **migratory** birds?",
              ru: "Ты знаешь каких-нибудь перелетных птиц?",
            },
            {
              en: "It is forbidden to **hunt** those animals.",
              ru: "Охотиться на тех животных - запрещено.",
            },
            {
              en: "Even a tiger can be **tamed**.",
              ru: "Даже тигра можно приручить.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь вставьте одно из слов в следующие предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Выдры всегда в изобилии водятся в этом озере.",
              en: "Otters have always {{abounded}} in this lake.",
            },
            {
              ru: "Многие виды животных вымерли (досл: стали вымершими).",
              en: "Many kinds of animals have become {{extinct}}.",
            },
            {
              ru: "Куда мигрируют эти дикие гуси?",
              en: "Where do these wild geese {{migrate}}?",
            },
            {
              ru: "Они ловят кроликов с ручным орлом.",
              en: "They catch rabbits with a {{tame}} eagle.",
            },
            {
              ru: "(Эти) Собаки начали лаять, когда увидели нас.",
              en: "The dogs started {{barking}} when they saw us.",
            },
            {
              ru: "Люди до сих пор охотятся на китов?",
              en: "Do people still {{hunt}} whales?",
            },
            {
              ru: "Мне нравится наблюдать за дикими животными.",
              en: "I like watching {{wild}} animals.",
            },
            {
              ru: "Почему некоторые виды животных находятся в зимней спячке?",
              en: "Why do some kinds of animals {{hibernate}}?",
            },
            {
              ru: "Не ешь это! Оно ядовитое.",
              en: "Don’t eat that! It is {{poisonous}}.",
            },
            {
              ru: "Мне не нравятся те люди. Они слишком хитрые.",
              en: "I don’t like those people. They are too {{cunning}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <div>
          <p>
            Неисчисляемые существительные <strong>business</strong> и <strong>property</strong>{" "}
            могут употребляться как исчисляемые, если они имеют следующие значения:
          </p>
          <p>
            business - коммерческое предприятие, учреждение
            <br />
            property - качество, характеристика, свойство
          </p>
        </div>
        <p>Например:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He has several **businesses** in town.",
              ru: "У него в городе несколько коммерческих предприятий.",
            },
            {
              en: "What are the **properties** of oxygen?",
              ru: "Каковы свойства кислорода?",
            },
          ]}
        />
      </Group>
      <Group>
        <div>
          <p>
            Неисчисляемые существительные <strong>furniture</strong> и <strong>information</strong>{" "}
            остаются неисчисляемыми. Чтобы обозначить отдельный предмет или порцию информации, можно
            использовать исчисляемые слова piece или bit:
          </p>
          <p>
            a piece of information　　один факт, одно сообщение
            <br />
            two pieces of information　　два факта, два сообщения
          </p>
        </div>
        <p>Например:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I want to sell a few articles/pieces of furniture.",
              ru: "Я хочу продать несколько предметов (единиц) мебели.",
            },
            {
              en: "That was the only piece/bit of information they gave to us.",
              ru: "То была единственная информация, которую они нам дали.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Существительное в составе словосочетания{" "}
            <strong>«числительное + существительное»</strong> остается в форме единственного числа,
            если это словосочетание является распространенным приложением по отношению к следующему
            за ним существительному.
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            {
              en: "a **five-year-old** girl",
              ru: "пятилетняя девочка",
            },
            { en: "a **100-page** book", ru: "книга в сто страниц" },
            {
              en: "a **ten-man** crew",
              ru: "команда из десяти человек",
            },
            {
              en: "the **eight-hour working** day",
              ru: "восьмичасовой рабочий день",
            },
            {
              en: "a **four-mile** walk",
              ru: "прогулка на расстояние в четыре мили",
            },
            {
              en: "a **five-seat** car",
              ru: "пятиместный автомобиль",
            },
          ]}
        />
        <p>
          <em>
            Однако не следует забывать, что слова и выражения, обозначающие время и расстояние,
            могут иметь форму притяжательного падежа:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            { en: "a six miles’ walk", ru: "прогулка на расстояние в шесть миль" },
            { en: "the hundred years’ war", ru: "столетняя война" },
            { en: "yesterday’s newspapers", ru: "вчерашние газеты" },
            { en: "last year’s hurricane", ru: "прошлогодний ураган" },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите следующие предложения на английский язык:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Семидесятилетний мужчина погиб в (этой) катастрофе.",
              en: "{{A seventy-year-old man lost his life in the accident.}}",
            },
            {
              ru: "Все его коммерческие предприятия были проданы.",
              en: "{{All his businesses have been sold.}}",
            },
            {
              ru: "Мы едем в отпуск на три недели (досл: в трехнедельный отпуск).",
              en: "{{We are going on a three-week holiday.}}",
            },
            {
              ru: "Свойства этой жидкости еще не известны.",
              en: "{{The properties of this liquid are not known yet.}}",
            },
            {
              ru: "Несколько предметов мебели были повреждены.",
              en: "{{Several articles of furniture have been damaged.}}",
            },
            {
              ru: "Этих единиц информации недостаточно.",
              en: "{{These pieces of information are not sufficient.}}",
            },
            {
              ru: "Они пересекли океан в самолете на триста пассажиров.",
              en: "{{They crossed the ocean in a 300-passenger plane.}}",
            },
            { ru: "У нее двухместная машина.", en: "{{She has a two-seat car.}}" },
            {
              ru: "Я получил от него письмо на пяти страницах.",
              en: "{{I got a five-page letter from him.}}",
            },
            {
              ru: "Ты собираешься смотреть завтрашний матч?",
              en: "{{Are you going to watch tomorrow’s match?}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Вот ряд географических названий:</p>
        <VocabList
          items={[
            { en: "Asia", ru: "Азия" },
            { en: "Africa", ru: "Африка" },
            { en: "America", ru: "Америка" },
            { en: "Europe", ru: "Европа" },
            { en: "Australia", ru: "Австралия" },
            { en: "The Baltic Sea", ru: "Балтийское море" },
            { en: "The North Sea", ru: "Северное море" },
            { en: "The Persian Gulf", ru: "Персидский залив" },
            { en: "The Carpathian Mountains", ru: "Карпаты (горы)" },
            { en: "The Mediterranean Sea", ru: "Средиземное море" },
            { en: "The Black Sea", ru: "Черное море" },
            { en: "Lake Baikal", ru: "озеро Байкал" },
            { en: "The Caspian Sea", ru: "Каспийское море" },
            { en: "The Azov Sea", ru: "Азовское море" },
            { en: "The Crimean Peninsula", ru: "Крымский полуостров" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Слова <strong>a few</strong> и <strong>several</strong> означают определенное количество
            лиц (предметов). Для обозначения количества употребляются также и следующие слова:
          </em>
        </p>
        <VocabList
          items={[
            { en: "dozen", ru: "дюжина" },
            { en: "gross", ru: "гросс (12 дюжин), множество" },
            { en: "score", ru: "два десятка (устар.); scores of — множество" },
            { en: "team", ru: "упряжка (лошадей)" },
          ]}
        />
        <p>
          <em>
            После числительного слова <strong>gross</strong>, <strong>dozen</strong> и{" "}
            <strong>score</strong> стоят в единственном числе, а <strong>team</strong> после
            числительных больше единицы — во множественном. После слов <strong>gross</strong> и{" "}
            <strong>team</strong> употребляется предлог <strong>of</strong>, а после слов{" "}
            <strong>dozen</strong> предлог <strong>of</strong> не употребляется. Без{" "}
            <strong>of</strong> встречается и старинная форма <strong>score</strong> с числительным.
            В обычной речи говорят <strong>sixty years</strong> вместо{" "}
            <strong>three score years</strong>:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            { en: "five gross of pens", ru: "720 ручек (5 гроссов ручек)" },
            { en: "two teams of horses", ru: "две упряжки лошадей" },
            { en: "a few gross of pens", ru: "несколько гроссов ручек" },
            { en: "several teams of horses", ru: "несколько упряжек лошадей" },
            { en: "three score years", ru: "шестьдесят лет" },
            { en: "six dozen eggs", ru: "шесть дюжин яиц" },
            { en: "a few score years", ru: "несколько двадцатилетий" },
            { en: "several dozen eggs", ru: "несколько дюжин яиц" },
          ]}
        />
        <p>
          <em>
            Если словам <strong>dozen</strong> и <strong>score</strong> не предшествуют
            числительные, то после этих слов употребляется предлог <strong>of</strong>, а сами слова
            принимают форму множественного числа.
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            { en: "dozens of ducks", ru: "дюжины уток" },
            { en: "scores of people", ru: "множество (десятки) людей" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Слова <strong>hundred сто</strong> и <strong>thousand тысяча</strong> стоят в форме
            единственного числа, если:
          </em>
        </p>
        <p>
          <em>1) перед ними находится числительное:</em>
        </p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            { en: "two hundred colleagues", ru: "двести коллег" },
            { en: "five hundred years", ru: "пятьсот лет" },
          ]}
        />
        <p>
          <em>
            2) перед ними стоит наречие <strong>some</strong> в значении{" "}
            <strong>примерно, приблизительно, около</strong>:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I have some thousand books in my room.",
              ru: "В моей комнате у меня около тысячи книг.",
            },
          ]}
        />
        <p>
          <em>
            Слова <strong>hundred сто</strong> и <strong>thousand тысяча</strong> стоят в форме
            множественного числа, если:
          </em>
        </p>
        <p>
          <em>
            1) они употреблены в значении <strong>сотни, тысячи</strong>:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            { en: "hundreds of people", ru: "сотни людей" },
            { en: "thousands of years", ru: "тысячи лет" },
          ]}
        />
        <p>
          <em>
            В этом случае после слов <strong>hundred</strong> и <strong>thousand</strong> обязателен
            предлог <strong>of</strong>.
          </em>
        </p>
        <p>
          <em>
            2) перед ними стоит слово <strong>some</strong> в значении <strong>несколько</strong>, а
            после них - предлог <strong>of</strong>:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            { en: "some hundreds of stamps", ru: "несколько сотен марок" },
            { en: "some thousands of guests", ru: "несколько тысяч гостей" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Слово <strong>million миллион</strong> обычно употребляется в форме множественного
            числа, если после него стоит предлог <strong>of</strong>:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            { en: "millions of birds", ru: "миллионы птиц" },
            { en: "millions of books", ru: "миллионы книг" },
            { en: "some millions of cars", ru: "несколько миллионов машин" },
          ]}
        />
        <p>
          <em>
            Без предлога <strong>of</strong> слово <strong>миллион</strong> употребляется в форме
            единственного числа:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            { en: "ten million buses", ru: "десять миллионов автобусов" },
            { en: "some million children", ru: "около миллиона детей" },
          ]}
        />
      </Group>
      <Group>
        <p>А вот еще несколько географических названий:</p>
        <VocabList
          items={[
            { en: "The Indian Ocean", ru: "Индийский океан" },
            { en: "The Pacific Ocean", ru: "Тихий океан" },
            { en: "The Arctic Ocean", ru: "Северный Ледовитый океан" },
            { en: "The Caspian Sea", ru: "Каспийское море" },
            { en: "The English Channel", ru: "Ла-Манш" },
            { en: "The Red Sea", ru: "Красное море" },
            { en: "Russia", ru: "Россия" },
            { en: "Czechia", ru: "Чехия" },
            { en: "Romania", ru: "Румыния" },
            { en: "Hungary", ru: "Венгрия" },
            { en: "Bulgaria", ru: "Болгария" },
            { en: "Croatia", ru: "Хорватия" },
          ]}
        />
      </Group>

      <Group>
        <p>
          Упражнение на этой странице содержит материал первой части данного урока. Переведите с
          русского на английский:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Где я могу получить информацию об этом зоопарке?",
              en: "{{Where can I get the information about this zoo?}}",
            },
            {
              ru: "Эти коммерческие предприятия продают диких животных.",
              en: "{{These businesses sell wild animals.}}",
            },
            {
              ru: "На этом авиалайнере экипаж из восьми человек.",
              en: "{{This airliner has an eight-man crew.}}",
            },
            {
              ru: "Ты знаешь свойства стекла?",
              en: "{{Do you know the properties of glass?}}",
            },
            {
              ru: "Места для еще одного предмета мебели нет.",
              en: "{{There is no room for another article of furniture.}}",
            },
            {
              ru: "Миллионы птиц регулярно совершают перелеты.",
              en: "{{Millions of birds migrate regularly.}}",
            },
            {
              ru: "Собрание на следующей неделе будет очень важным.",
              en: "{{Next week’s meeting will be very important.}}",
            },
            {
              ru: "Это работа всего на десять минут.",
              en: "{{It’s only a ten minutes’ job.}}",
            },
            {
              ru: "Ты когда-нибудь пересекал Балтийское море?",
              en: "{{Have you ever crossed the Baltic Sea?}}",
            },
            {
              ru: "Тысячи китов вылавливаются в Северном Ледовитом океане.",
              en: "{{Thousands of whales are caught in the Arctic Ocean.}}",
            },
            {
              ru: "В озере Байкал рыба водится в большом количестве.",
              en: "{{Fish abound in Lake Baikal.}}",
            },
            {
              ru: "В Африке все меньше и меньше львов и слонов.",
              en: "{{There are fewer and fewer lions and elephants in Africa.}}",
            },
            {
              ru: "Ты можешь это сделать только с упряжкой (командой) сильных лошадей.",
              en: "{{You can do it only with a team of strong horses.}}",
            },
            {
              ru: "Ожидается четыреста гостей.",
              en: "{{Four hundred guests are expected.}}",
            },
            {
              ru: "Несколько тысяч человек приехало из Венгрии.",
              en: "{{Several thousand people have come from Hungary.}}",
            },
            {
              ru: "Около десяти кораблей потерпели кораблекрушение в Каспийском море.",
              en: "{{Some ten ships were wrecked on the Caspian Sea.}}",
            },
            {
              ru: "Несколько миллионов лет назад те животные вымерли (досл: стали вымершими).",
              en: "{{A few million years ago those animals became extinct.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите вслух следующие цепочки слов, работая над произношением гласных:</p>
        <p>
          tiger — wild — child — time — I<br />
          zoo — moon — blue — through — you
          <br />
          tame — snake — break — day — name
          <br />
          mammal — can — and — planet — rat
        </p>
      </Group>
    </>
  );
}
