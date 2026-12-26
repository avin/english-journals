import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function IntermediateLesson05Part1() {
  return (
    <>
      <h2>УРОК 5. ЧАСТЬ ПЕРВАЯ</h2>
      <ExerciseSection title="А.">
        <Group>
          <p>Вставьте в данные предложения одно из слов:</p>
          <p>
            1. man　2. son　3. Ukraine　4. England　5. night
            <br />
            6. what time　7. letter　8. book　9. pen　10. post office
            <br />
            11. week　12. Monday　13. kitchen
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Какой третий день недели?",
                en: "What’s the third day of the {{week}}?",
              },
              {
                ru: "Почтовое отделение закрывается в шесть.",
                en: "The {{post office}} closes at six.",
              },
              {
                ru: "В котором часу он встает?",
                en: "{{What}} time does he get up?",
              },
              {
                ru: "Лондон - столица Англии.",
                en: "London is the capital of {{England}}.",
              },
              { ru: "Зимой ночи длинные.", en: "{{Nights}} are long in winter." },
              {
                ru: "Страна, в которой мы живем, - Украина.",
                en: "The country we live in is {{Ukraine}}.",
              },
              { ru: "Я напишу им письмо.", en: "I will write a {{letter}} to them." },
              {
                ru: "Мы были там в прошлый понедельник.",
                en: "We were there last {{Monday}}.",
              },
              {
                ru: "Вы не можете писать той ручкой.",
                en: "You can’t write with that {{pen}}.",
              },
              {
                ru: "Пищу готовят на кухне.",
                en: "The food is cooked in the {{kitchen}}.",
              },
              { ru: "Мы узнаем многое из книг.", en: "We learn a lot from {{books}}." },
              {
                ru: "Он сын моего лучшего друга.",
                en: "He is the {{son}} of my best friend.",
              },
              {
                ru: "Вы видели женщину или мужчину?",
                en: "Did you see a woman or a {{man}}?",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="Б.">
        <Group>
          <p>Заполните пропуски в английских предложениях:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Они *не поняли*.",
                en: "They didn’t {{understand}}.",
              },
              {
                ru: "Мы *всегда* уходим рано.",
                en: "We {{always}} leave early.",
              },
              {
                ru: "Ты с ним *поговорил*?",
                en: "Have you {{talked}} to him?",
              },
              {
                ru: "Это приятный *маленький садик*.",
                en: "It’s a nice {{little}} garden.",
              },
              {
                ru: "Ты пойдешь? - *Да, пойду*.",
                en: "Will you go? - {{Yes}}, I will.",
              },
              {
                ru: "Я не мог *прийти* раньше.",
                en: "I couldn’t {{come}} earlier.",
              },
              {
                ru: "Это *третий раз*.",
                en: "This is the {{third}} time.",
              },
              {
                ru: "Она *немного устала*.",
                en: "She’s {{a little}} tired.",
              },
              {
                ru: "Присядем *здесь*?",
                en: "Shall we sit down {{here}}?",
              },
              {
                ru: "Я *никогда* их не видел.",
                en: "I have {{never}} seen them.",
              },
              { ru: "Он все еще любит ее?", en: "Does he still {{love}} her?" },
              {
                ru: "Он это еще *не прочитал*.",
                en: "He hasn’t {{read}} it yet.",
              },
              {
                ru: "Он *понял* все.",
                en: "He {{understood}} everything.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Повторите разделы «Грамматического справочника», указанные на полях, и переведите с
          русского на английский следующие предложения:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Это случилось пять лет назад.",
              en: "{{It happened five years ago.}}",
            },
            { ru: "Там много фабрик?", en: "{{Are there many factories there?}}" },
            { ru: "Многие автобусы опоздали.", en: "{{Many buses were late.}}" },
            { ru: "Мы посещали старые церкви.", en: "{{We visited old churches.}}" },
            { ru: "Эти офисы новые.", en: "{{These offices are new.}}" },
            { ru: "Дома слишком маленькие.", en: "{{The houses are too small.}}" },
            {
              ru: "Нам нужно четверо мужчин, чтобы выполнить работу.",
              en: "{{We need four men to do the job.}}",
            },
            { ru: "Кто те женщины?", en: "{{Who are those women?}}" },
            { ru: "Мои ноги (ступни) болят.", en: "{{My feet hurt.}}" },
            { ru: "Ее зубы очень белые.", en: "{{Her teeth are very white.}}" },
            { ru: "Тебе нравятся гуси?", en: "{{Do you like geese?}}" },
            { ru: "Под полом есть мыши.", en: "{{There are mice under the floor.}}" },
            {
              ru: "Они съедают две буханки хлеба в день.",
              en: "{{They eat two loaves of bread a day.}}",
            },
            { ru: "Книги на полках.", en: "{{The books are on the shelves.}}" },
            {
              ru: "Ты сохранил две половинки?",
              en: "{{Have you kept the two halves?}}",
            },
            { ru: "Все листья опали.", en: "{{All the leaves have fallen.}}" },
            {
              ru: "Мы можем привести своих жен?",
              en: "{{Can we bring our wives?}}",
            },
            { ru: "Шесть человек погибли.", en: "{{Six people lost their lives.}}" },
            { ru: "Давайте воспользуемся ножами.", en: "{{Let’s use knives.}}" },
            {
              ru: "Как тебе нравятся эти картофелины?",
              en: "{{How do you like these potatoes?}}",
            },
            {
              ru: "Эти помидоры все еще зеленые.",
              en: "{{These tomatoes are still green.}}",
            },
            { ru: "Те дети - ее.", en: "{{Those children are hers.}}" },
            { ru: "На ферме есть волы.", en: "{{There are oxen at the farm.}}" },
            {
              ru: "Олени - прекрасные животные.",
              en: "{{Deer are beautiful animals.}}",
            },
            {
              ru: "Овец держат ради их шерсти.",
              en: "{{Sheep are kept for their wool.}}",
            },
            { ru: "Нашу зарплату поднимут.", en: "{{Our wages will be raised.}}" },
            {
              ru: "Содержимое этой бутылки опасно.",
              en: "{{The contents of this bottle are dangerous.}}",
            },
            {
              ru: "В Вашей стране выращивают овес?",
              en: "{{Are oats grown in your country?}}",
            },
            {
              ru: "Этих процедур недостаточно.",
              en: "{{These procedures are not sufficient.}}",
            },
            {
              ru: "Откуда взялось его богатство?",
              en: "{{Where have his riches come from?}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочитайте вслух новые существительные, обращая внимание на перевод:</p>
        <VocabList
          items={[
            { en: "balloon", ru: "шар, воздушный шарик" },
            { en: "satellite", ru: "спутник" },
            { en: "to fly", ru: "летать" },
            { en: "fly", ru: "муха" },
            { en: "butterfly", ru: "бабочка" },
            { en: "orbit", ru: "орбита" },
            { en: "spacecraft", ru: "космический корабль" },
            { en: "rocket", ru: "ракета" },
            { en: "hovercraft", ru: "судно на воздушной подушке" },
            { en: "kite", ru: "воздушный змей" },
            { en: "planet", ru: "планета" },
            { en: "gravity", ru: "сила тяжести" },
            { en: "atmosphere", ru: "атмосфера" },
          ]}
        />
      </Group>
      <Group>
        <p>Повторим еще раз все слова, но уже в другом порядке:</p>
        <VocabList
          items={[
            { en: "planet", ru: "планета" },
            { en: "spacecraft", ru: "космический корабль" },
            { en: "satellite", ru: "спутник" },
            { en: "atmosphere", ru: "атмосфера" },
            { en: "balloon", ru: "воздушный шарик, шар" },
            { en: "rocket", ru: "ракета" },
            { en: "kite", ru: "воздушный змей" },
            { en: "butterfly", ru: "бабочка" },
            { en: "orbit", ru: "орбита" },
            { en: "to fly", ru: "летать" },
            { en: "gravity", ru: "сила тяжести" },
            { en: "hovercraft", ru: "судно на воздушной подушке" },
            { en: "fly", ru: "муха" },
          ]}
        />
      </Group>

      <Group>
        <p>
          В следующих предложениях употреблены новые слова. Прочитайте эти предложения вслух,
          обращая внимание на перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Gravity causes things to fall.",
              ru: "Из-за силы тяжести предметы падают.",
            },
            {
              en: "What are the names of **the planets**?",
              ru: "Каковы названия планет?",
            },
            {
              en: "**Balloons** are lighter than air.",
              ru: "Воздушные шары легче воздуха.",
            },
            {
              en: "The earth moves in **an orbit** round the Sun.",
              ru: "Земля движется по орбите вокруг Солнца.",
            },
            {
              en: "The cat has caught **a fly**.",
              ru: "Кошка поймала муху.",
            },
            {
              en: "Can you make **a kite**?",
              ru: "Ты можешь сделать воздушного змея?",
            },
            {
              en: "The Earth is one of **the planets**.",
              ru: "Земля - одна из планет.",
            },
            {
              en: "**Rockets** need no air.",
              ru: "Ракетам не нужен воздух.",
            },
            {
              en: "A **hovercraft** is much faster than a ship.",
              ru: "Судно на воздушной подушке гораздо быстрее корабля.",
            },
            {
              en: "We need **the atmosphere** to breathe.",
              ru: "Нам нужна атмосфера, чтобы дышать.",
            },
            {
              en: "A **butterfly** lives for only a short time.",
              ru: "Бабочка живет только недолгое время.",
            },
            {
              en: "A lot of **satellites** are moving round the Earth.",
              ru: "Вокруг Земли движется много спутников.",
            },
            {
              en: "The **spacecraft** reached the Moon after three days.",
              ru: "Космический корабль достиг Луны через три дня.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь вставьте одно из новых слов в каждое предложение:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Земля совершает оборот по своей орбите вокруг Солнца за один год.",
              en: "The Earth makes its {{orbit}} round the Sun in one year.",
            },
            {
              ru: "Дети играют с воздушными змеями.",
              en: "The children are playing with {{kites}}.",
            },
            {
              ru: "Воздушный шар можно заполнить горячим воздухом.",
              en: "A {{balloon}} may be filled with hot air.",
            },
            {
              ru: "Луна - спутник Земли.",
              en: "The Moon is a {{satellite}} of the Earth.",
            },
            {
              ru: "Юпитер - крупнейшая планета.",
              en: "Jupiter is the largest {{planet}}.",
            },
            {
              ru: "Гравитация удерживает Луну на орбите.",
              en: "{{Gravity}} keeps the Moon in its orbit.",
            },
            {
              ru: "Бабочки перемещаются с цветка на цветок.",
              en: "{{Butterflies}} go from flower to flower.",
            },
            {
              ru: "Люди загрязняют атмосферу.",
              en: "People pollute the {{atmosphere}}.",
            },
            {
              ru: "Военный самолет может быть вооружен ракетами.",
              en: "A military aircraft may be armed with {{rockets}}.",
            },
            {
              ru: "На судне на воздушной подушке было много пассажиров.",
              en: "There were many passengers on the {{hovercraft}}.",
            },
            {
              ru: "Космический корабль благополучно возвратился с Луны.",
              en: "The {{spacecraft}} has safely returned from the Moon.",
            },
            { ru: "В моем кофе муха.", en: "There is a {{fly}} in my coffee." },
          ]}
        />
      </Group>

      <Group>
        <p>Прочитайте вслух новые слова, обращая внимание на перевод:</p>
        <VocabList
          items={[
            { en: "solid", ru: "твердый, крепкий, прочный, целый, основательный" },
            { en: "to accommodate", ru: "поселять, вмещать" },
            { en: "liquid", ru: "жидкость, жидкий" },
            { en: "to weigh", ru: "взвешивать, весить" },
            { en: "powerful", ru: "мощный, могущественный" },
            { en: "to hover", ru: "парить" },
            { en: "natural", ru: "естественный" },
            { en: "to launch", ru: "запускать (на орбиту)" },
            { en: "artificial", ru: "искусственный" },
            { en: "to put into orbit", ru: "выводить на орбиту" },
            { en: "red-hot", ru: "раскаленный докрасна" },
            { en: "to re-enter", ru: "вновь входить" },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь те же слова, но в другом порядке:</p>
        <VocabList
          items={[
            { en: "artificial", ru: "искусственный" },
            { en: "to hover", ru: "парить" },
            { en: "liquid", ru: "жидкий, жидкость" },
            { en: "to re-enter", ru: "вновь входить" },
            { en: "powerful", ru: "мощный, могущественный" },
            { en: "to weigh", ru: "весить, взвешивать" },
            { en: "solid", ru: "твердый" },
            { en: "to put into orbit", ru: "выводить на орбиту" },
            { en: "natural", ru: "естественный" },
            { en: "to accommodate", ru: "поселять, вмещать" },
            { en: "red-hot", ru: "раскаленный докрасна" },
            { en: "to launch", ru: "запускать (на орбиту)" },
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
              en: "Some rockets use **solid** fuel.",
              ru: "Некоторые ракеты используют твердое топливо.",
            },
            {
              en: "The hovercraft **accommodates** a hundred passengers.",
              ru: "Судно на воздушной подушке вмещает сто пассажиров.",
            },
            {
              en: "Air can be made **liquid**.",
              ru: "Воздух можно сделать жидким.",
            },
            {
              en: "On the Moon things **weigh** less than on the Earth.",
              ru: "На Луне предметы весят меньше, чем на Земле.",
            },
            {
              en: "We need a more **powerful** rocket.",
              ru: "Нам нужна более мощная ракета.",
            },
            {
              en: "A helicopter can **hover** in one place.",
              ru: "Вертолет может зависать (парить) на одном месте.",
            },
            {
              en: "The Moon is a **natural** satellite of the Earth.",
              ru: "Луна - естественный спутник Земли.",
            },
            {
              en: "When was the rocket **launched**?",
              ru: "Когда была запущена (эта) ракета?",
            },
            {
              en: "There are many **artificial** satellites.",
              ru: "Существует много искусственных спутников.",
            },
            {
              en: "A spacecraft will be **put into orbit**.",
              ru: "Космический корабль будет выведен на орбиту.",
            },
            {
              en: "It gets **red-hot** in the atmosphere.",
              ru: "Он раскаляется докрасна в атмосфере.",
            },
            {
              en: "The crew **re-entered** their spacecraft.",
              ru: "Экипаж вновь вошел в свой космический корабль.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Вставьте новые слова в данные предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Сколько людей может вместить эта гостиница?",
              en: "How many people can this hotel {{accommodate}}?",
            },
            {
              ru: "Мне не нравятся искусственные цветы.",
              en: "I don’t like {{artificial}} flowers.",
            },
            {
              ru: "Космический корабль вновь вошел в атмосферу.",
              en: "The spacecraft has {{re-entered}} the atmosphere.",
            },
            {
              ru: "Мы были рады вновь оказаться на твердой почве.",
              en: "We were glad to be on {{solid}} ground again.",
            },
            {
              ru: "Железо раскалили докрасна.",
              en: "The iron was made {{red-hot}}.",
            },
            {
              ru: "Судно на воздушной подушке парит на небольшом расстоянии над водой.",
              en: "A hovercraft {{hovers}} a little distance over the water.",
            },
            {
              ru: "Он очень могущественный мужчина (человек).",
              en: "He is a very {{powerful}} man.",
            },
            {
              ru: "Спутники были выведены на орбиту.",
              en: "The satellites have been {{put}} into orbit.",
            },
            {
              ru: "Ракета не будет запущена сегодня.",
              en: "The rocket will not be {{launched}} today.",
            },
            {
              ru: "При температуре ниже нуля вода больше не жидкая.",
              en: "At temperatures below zero water is no longer {{liquid}}.",
            },
            {
              ru: "Сколько бы я весил на Луне?",
              en: "How much would I {{weigh}} on the Moon?",
            },
            {
              ru: "Некоторые планеты имеют много естественных спутников.",
              en: "Some planets have many {{natural}} satellites.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          <em>
            В ряде случаев для различения представителей мужского и женского пола людей или животных
            используются два различных существительных:
          </em>
        </p>
        <p>
          <strong>
            man　　boy　　brother
            <br />
            woman　girl　　sister
            <br />
            son　　father
            <br />
            daughter　mother
          </strong>
        </p>
        <VocabList
          items={[
            { en: "uncle", ru: "дядя" },
            { en: "aunt", ru: "тетя" },
            { en: "nephew", ru: "племянник" },
            { en: "niece", ru: "племянница" },
            { en: "actor", ru: "актер" },
            { en: "actress", ru: "актриса" },
            { en: "host", ru: "хозяин" },
            { en: "hostess", ru: "хозяйка" },
            { en: "widower", ru: "вдовец" },
            { en: "widow", ru: "вдова" },
            { en: "fiance", ru: "жених" },
            { en: "fiancee", ru: "невеста" },
            { en: "bull", ru: "бык" },
            { en: "cow", ru: "корова" },
            { en: "stallion", ru: "жеребец" },
            { en: "mare", ru: "кобыла" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Во многих случаях существует только одно существительное, обозначающее лиц как женского,
            так и мужского пола:
          </em>
        </p>
        <VocabList
          items={[
            { en: "friend", ru: "друг, подруга" },
            { en: "teacher", ru: "учитель, учительница" },
            { en: "doctor", ru: "доктор (он, она)" },
            { en: "singer", ru: "певец, певица" },
            { en: "nurse", ru: "медицинская сестра, медбрат" },
            { en: "worker", ru: "рабочий, работница" },
            { en: "baby", ru: "ребенок, малыш, малышка" },
            { en: "guest", ru: "гость, гостья" },
            { en: "writer", ru: "писатель, писательница" },
            { en: "driver", ru: "водитель (он, она)" },
            { en: "cousin", ru: "двоюродный брат (сестра)" },
            { en: "servant", ru: "слуга, служанка" },
            { en: "journalist", ru: "журналист, журналистка" },
            { en: "canary", ru: "кенар, канарейка" },
          ]}
        />
        <p>
          <em>
            Узнать пол подобных существительных помогают слова, употребляющиеся до или после этих
            существительных:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "This is my **female friend**.",
              ru: "Это моя подруга.",
            },
            {
              en: "Come and have a look at our **baby boy**.",
              ru: "Приходите и посмотрите на нашего малыша.",
            },
            {
              en: "There are many **women workers** in this factory.",
              ru: "На этой фабрике много работниц.",
            },
            {
              en: "There were hardly any **male guests**.",
              ru: "Гостей-мужчин почти не было.",
            },
            {
              en: "He is a **male nurse**.",
              ru: "Он медбрат.",
            },
            {
              en: "This book is by a **woman writer**.",
              ru: "Эта книга написана писательницей.",
            },
            {
              en: "I was helped by a **female nurse**.",
              ru: "Мне помогла медсестра.",
            },
            {
              en: "He has a **male canary**.",
              ru: "У него есть самец канарейки (кенар).",
            },
            {
              en: "His **female cousin** has a **female canary**.",
              ru: "У его двоюродной сестры есть самка канарейки.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Если сложное существительное, в первой части которого имеется слово <strong>man</strong>{" "}
            или <strong>woman</strong>, стоит во множественном числе, то обе части данного
            существительного употребляются во множественном числе (при условии, что первая часть
            такого существительного обозначает пол). Первые варианты ниже встречаются реже.{" "}
            В обычной речи используют <strong>male</strong> и <strong>female</strong>:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            {
              en: "a **man** doctor — three **men** doctors / a **male** doctor — three **male** doctors",
              ru: "врач-мужчина - три врача-мужчины",
            },
            {
              en: "a **woman** teacher — these **women** teachers / a **female** teacher — these **female** teachers",
              ru: "учительница - эти учительницы",
            },
          ]}
        />
        <p>
          <em>
            Если же слово <strong>man</strong> или <strong>woman</strong>, стоящее в первой части
            сложного существительного, не указывает на род данного существительного, то только его
            вторая часть ставится в форму множественного числа:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We know that certain kinds of fish are **maneaters**.",
              ru: "Мы знаем, что некоторые виды рыб - людоеды.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите следующие предложения с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мой отец вдовец пять лет.",
              en: "{{My father has been a widower for five years.}}",
            },
            {
              ru: "Многие работницы были уволены.",
              en: "{{Many women workers have been fired.}}",
            },
            {
              ru: "Моя двоюродная сестра вышла замуж за булочника на прошлой неделе.",
              en: "{{My cousin married a baker last week.}}",
            },
            {
              ru: "Моя сестра хочет быть актрисой.",
              en: "{{My sister wants to be an actress.}}",
            },
            { ru: "(Эти) Гостьи ушли рано.", en: "{{The female guests left early.}}" },
            {
              ru: "Ты думаешь, что этот бык опасен?",
              en: "{{Do you think this bull is dangerous?}}",
            },
            { ru: "Эта кобыла очень быстрая.", en: "{{This mare is very fast.}}" },
            {
              ru: "Его сестра - водитель автобуса.",
              en: "{{His sister is a bus-driver.}}",
            },
            {
              ru: "Кто муж той писательницы?",
              en: "{{Who is that writer’s husband?}}",
            },
            {
              ru: "Говорят, что поют только самцы канареек (кенары).",
              en: "{{They say that only male canaries sing.}}",
            },
            {
              ru: "Одна из наших учительниц потеряла свою работу.",
              en: "{{One of our teachers has lost her job.}}",
            },
            {
              ru: "(Какая-то) журналистка хотела меня видеть.",
              en: "{{A female journalist wanted to see me.}}",
            },
            {
              ru: "Хорошо иметь много друзей.",
              en: "{{It is good to have many friends.}}",
            },
            {
              ru: "Он может привести свою невесту?",
              en: "{{Can he bring his fiancee?}}",
            },
          ]}
        />
      </Group>
    </>
  );
}
