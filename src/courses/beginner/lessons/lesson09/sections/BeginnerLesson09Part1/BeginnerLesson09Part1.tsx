import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson09Part1() {
  return (
    <>
      <h2>УРОК 9. ЧАСТЬ ПЕРВАЯ</h2>
      <Group>
        <p>Мы начнем изучение нового урока, как обычно, с группы новых слов.</p>
        <p>Читайте вслух и следите за значением слов:</p>
        <VocabList
          items={[
            { en: "bread", ru: "хлеб" },
            { en: "quarter", ru: "четверть" },
            { en: "husband", ru: "муж" },
            { en: "bookcase", ru: "книжный шкаф" },
            { en: "lamp", ru: "лампа" },
            { en: "plant", ru: "растение, завод" },
            { en: "tie", ru: "галстук" },
            { en: "dining-room", ru: "столовая" },
            { en: "breakfast", ru: "завтрак" },
            { en: "parents", ru: "родители" },
            { en: "shirt", ru: "рубашка" },
            { en: "hospital", ru: "больница" },
          ]}
        />
      </Group>
      <Group>
        <p>А вот эти слова в различных словосочетаниях:</p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            { en: "much **bread**", ru: "много хлеба" },
            { en: "a **quarter**", ru: "четверть" },
            { en: "this **plant**", ru: "это растение (завод)" },
            { en: "your **tie**", ru: "твой галстук" },
            { en: "her **husband**", ru: "ее муж" },
            { en: "my **parents**", ru: "мои родители" },
            { en: "the **hospital**", ru: "(эта) больница" },
            { en: "our **shirts**", ru: "наши рубашки" },
            { en: "these **lamps**", ru: "эти лампы" },
            { en: "a good **breakfast**", ru: "хороший завтрак" },
            { en: "our **dining-room**", ru: "наша столовая" },
            { en: "his **bookcase**", ru: "его книжный шкаф" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Употребим наши новые слова в предложениях. Старайтесь как можно лучше произносить слова и
          обращайте внимание на их перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "We have many **plants**.", ru: "У нас много растений." },
            { en: "Her **husband** is rich.", ru: "Ее муж богат." },
            { en: "These are expensive **lamps**.", ru: "Это дорогие лампы." },
            { en: "I want to buy a **shirt**.", ru: "Я хочу купить рубашку." },
            { en: "Do you often eat **bread**?", ru: "Вы часто едите хлеб?" },
            { en: "This is a tall **bookcase**.", ru: "Это высокий книжный шкаф." },
            { en: "It is a **quarter** to five.", ru: "Без четверти пять." },
            { en: "Do you know his **parents**?", ru: "Ты знаешь его родителей?" },
            { en: "I liked my **breakfast**.", ru: "Мне понравился мой завтрак." },
            { en: "She doesn’t like **ties**.", ru: "Ей не нравятся галстуки." },
            { en: "You have to go to **hospital**.", ru: "Ты должен идти в больницу." },
            { en: "We have a large **dining-room**.", ru: "У нас большая столовая." },
          ]}
        />
      </Group>
      <Group>
        <p>Вставьте английские слова на место пропусков. А затем поработайте над произношением.</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Мои рубашки дешевые.", en: "My {{shirts}} are cheap." },
            { ru: "Его родители тоже здесь?", en: "Are his {{parents}} also here?" },
            { ru: "Эти растения зеленые.", en: "These {{plants}} are green." },
            { ru: "На (этом) столе лампы.", en: "There are {{lamps}} on the table." },
            { ru: "Твой муж - мой брат.", en: "Your {{husband}} is my brother." },
            { ru: "Она ест слишком много хлеба.", en: "She eats too much {{bread}}." },
            { ru: "Они входят в столовую.", en: "They enter the {{dining-room}}." },
            { ru: "Сегодня нет завтрака.", en: "There is no {{breakfast}} today." },
            {
              ru: "У меня коричневый книжный шкаф.",
              en: "I have a brown {{bookcase}}.",
            },
            { ru: "Я живу рядом с больницей.", en: "I live near the {{hospital}}." },
            { ru: "Твой галстук слишком короткий.", en: "Your {{tie}} is too short." },
            {
              ru: "Я подожду четверть часа.",
              en: "I will wait for a {{quarter}} of an hour.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Давайте убедимся, помните ли Вы новые слова. Переведите на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "растение", en: "{{plant}}" },
            { ru: "больница", en: "{{hospital}}" },
            { ru: "четверть", en: "{{quarter}}" },
            { ru: "муж", en: "{{husband}}" },
            { ru: "хлеб", en: "{{bread}}" },
            { ru: "завтрак", en: "{{breakfast}}" },
            { ru: "книжный шкаф", en: "{{bookcase}}" },
            { ru: "родители", en: "{{parents}}" },
            { ru: "рубашка", en: "{{shirt}}" },
            { ru: "галстук", en: "{{tie}}" },
            { ru: "лампа", en: "{{lamp}}" },
            { ru: "столовая", en: "{{dining-room}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>Определенный артикль часто не употребляется:</em>
        </p>
        <p>
          <em>1) перед названиями приёмов пищи в их общем значении, например:</em>
        </p>
        <p>
          I will not wait for <strong>dinner</strong>. (dinner - обед)
          <br />
          She always makes <strong>breakfast</strong>.
        </p>
        <p>
          <em>
            2) перед названиями времен года в их общем значении; также возможно употребление the,
            например:
          </em>
        </p>
        <p>
          Do you like <strong>summer</strong>?<br />
          In <strong>winter</strong> there is snow.
        </p>
      </Group>
      <Group>
        <p>Запомните пять новых глаголов:</p>
        <VocabList
          items={[
            { en: "to park", ru: "парковать (машину)" },
            { en: "to get up", ru: "вставать (с постели)" },
            { en: "to put on", ru: "надевать на себя" },
            { en: "to stay", ru: "оставаться, пребывать" },
            { en: "to have breakfast", ru: "завтракать" },
          ]}
        />
        <p>Три из них неправильные. Вот их три основные формы:</p>
        <p>
          to get up　got up　got up
          <br />
          to put on　put on　put on
          <br />
          to have　had　had
        </p>
      </Group>

      <Group>
        <p>Повторим их еще раз в другой последовательности:</p>
        <VocabList
          items={[
            { en: "to have breakfast", ru: "завтракать" },
            { en: "to put on", ru: "надевать на себя" },
            { en: "to stay", ru: "оставаться, останавливаться" },
            { en: "to park", ru: "парковать" },
            { en: "to get up", ru: "вставать" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Составим простые предложения с этими словами. Читайте вслух и следите за английским
          произношением:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "They **stayed** at the hotel.",
              ru: "Они остановились в гостинице.",
            },
            { en: "I don’t like to **get up**.", ru: "Мне не нравится вставать." },
            {
              en: "You can **park** the car here.",
              ru: "Ты можешь припарковать машину здесь.",
            },
            { en: "Have you **had breakfast**?", ru: "Ты позавтракал?" },
            { en: "What shall I **put on**?", ru: "Что я надену?" },
            { en: "She **has breakfast** at school.", ru: "Она завтракает в школе." },
            {
              en: "Where have they **parked** the bus?",
              ru: "Где они припарковали автобус?",
            },
            {
              en: "Can I **stay** at your house?",
              ru: "Я могу остаться в твоем доме?",
            },
            { en: "He **got up** in the afternoon.", ru: "Он встал после полудня." },
            { en: "**Put on** this shirt.", ru: "Надень эту рубашку!" },
          ]}
        />
      </Group>
      <Group>
        <p>Если Вы помните все слова, то перевод следующих предложений будет для Вас легким:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "В котором часу ты встаешь летом?",
              en: "{{What time do you get up in summer?}}",
            },
            { ru: "Он надевает белую рубашку.", en: "{{He puts on a white shirt.}}" },
            { ru: "Они вместе завтракают.", en: "{{They have breakfast together.}}" },
            {
              ru: "Она оставалась здесь в течение часа.",
              en: "{{She stayed here for an hour.}}",
            },
            {
              ru: "Здесь трудно припарковаться.",
              en: "{{It is difficult to park here.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Множественное число имен существительных не всегда образуется добавлением окончания{" "}
          <strong>-s</strong>.
        </p>
        <p>Обратите внимание на незнакомые Вам слова, которые мы приводим в качестве примера.</p>
        <p>
          <em>
            У приведенных ниже существительных форма множественного числа образуется путем изменения
            корневых гласных на письме и в произношении:
          </em>
        </p>
        <VocabList
          items={[
            { en: "foot — feet", ru: "нога — ноги" },
            { en: "tooth — teeth", ru: "зуб — зубы" },
            { en: "goose — geese", ru: "гусь — гуси" },
            { en: "mouse — mice", ru: "мышь — мыши" },
          ]}
        />
        <p>
          <em>
            Некоторые существительные, оканчивающиеся на <strong>-f</strong> или{" "}
            <strong>-fe</strong>, образуют множественное число путем изменения <strong>-f</strong> и{" "}
            <strong>-fe</strong> на <strong>-ves</strong>:
          </em>
        </p>
        <VocabList
          items={[
            { en: "loaf — loaves", ru: "буханка (хлеба) — буханки" },
            { en: "shelf — shelves", ru: "полка — полки" },
            { en: "half — halves", ru: "половина — половины" },
            { en: "leaf — leaves", ru: "лист — листья" },
            { en: "wife — wives", ru: "жена — жены" },
            { en: "life — lives", ru: "жизнь — жизни" },
            { en: "knife — knives", ru: "нож — ножи" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь те же слова в различных словосочетаниях. Читайте их вслух, обращая внимание на
          произношение и стараясь запомнить их значение:
        </p>
        <VocabList
          items={[
            { en: "their wives", ru: "их жёны" },
            { en: "white teeth", ru: "белые зубы" },
            { en: "six loaves", ru: "шесть буханок (хлеба)" },
            { en: "those geese", ru: "те гуси" },
            { en: "our lives", ru: "наши жизни" },
            { en: "green leaves", ru: "зеленые листья" },
            { en: "three mice", ru: "три мыши" },
            { en: "the two halves", ru: "(эти) две половины" },
            { en: "books on shelves", ru: "книги на полках" },
            { en: "her feet", ru: "ее ноги" },
            { en: "ten knives", ru: "десять ножей" },
          ]}
        />
      </Group>
      <Group>
        <p>
          В конце данного урока выучим еще несколько часто употребляемых слов. Проследите за их
          произношением и переводом:
        </p>
        <VocabList
          items={[
            { en: "in front of", ru: "впереди, перед" },
            { en: "opposite", ru: "напротив" },
            { en: "after", ru: "после" },
            { en: "still", ru: "еще (все еще)" },
            { en: "when", ru: "когда, если" },
            { en: "downstairs", ru: "вниз (по лестнице)" },
          ]}
        />
      </Group>
      <Group>
        <p>Употребим эти слова в простых предложениях. Не забывайте о произношении:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The hotel is **opposite** our house.",
              ru: "(Эта) Гостиница напротив нашего дома.",
            },
            { en: "They came **after** us.", ru: "Они пришли после нас." },
            { en: "He is **still** here.", ru: "Он еще здесь." },
            { en: "**When** she goes I also go.", ru: "Когда она идет, я тоже иду." },
            {
              en: "The statue is **in front of** the hospital.",
              ru: "(Эта) Статуя перед (этой) больницей.",
            },
            { en: "Please go **downstairs**.", ru: "Иди, пожалуйста, вниз." },
          ]}
        />
      </Group>
      <Group>
        <p>Вставьте пропущенные слова в английские предложения. Читайте вслух:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я могу тут припарковаться после шести.",
              en: "I can park here {{after}} six.",
            },
            { ru: "Она идет вниз.", en: "She {{goes}} {{downstairs}}." },
            { ru: "Не ешь, когда работаешь.", en: "Don’t eat {{when}} you work." },
            {
              ru: "Мы не можем сидеть перед (этой) гостиницей.",
              en: "We cannot sit {{in front of}} the hotel.",
            },
            { ru: "Он тебя еще посещает?", en: "Does he {{still}} visit you?" },
            { ru: "Мы напротив (этого) офиса.", en: "We are {{opposite}} the office." },
          ]}
        />
      </Group>

      <Group>
        <p>
          Последнее упражнение этой части урока содержит весь материал, представленный в нём.
          Переведите с русского языка на английский. Если возникнут сомнения, вернитесь к
          соответствующему пункту урока или воспользуйтесь словариком в конце урока.
        </p>
        <p>Начинаем:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Это твои ножи?", en: "{{Are these your knives?}}" },
            {
              ru: "Я увижу тебя после завтрака.",
              en: "{{I will see you after breakfast.}}",
            },
            {
              ru: "Поставь лампу на книжный шкаф.",
              en: "{{Put the lamp on the bookcase.}}",
            },
            { ru: "Ты ешь много буханок (хлеба)?", en: "{{Do you eat many loaves?}}" },
            {
              ru: "Летом мы не ездим на машине.",
              en: "{{In summer we don’t go by car.}}",
            },
            { ru: "В котором часу он встал?", en: "{{What time did he get up?}}" },
            {
              ru: "Вы можете это купить, когда открыты магазины.",
              en: "{{You can buy it when the shops are open.}}",
            },
            { ru: "Пожалуйста, останься на обед!", en: "{{Please stay for dinner!}}" },
            { ru: "В доме есть мыши?", en: "{{Are there mice in the house?}}" },
            { ru: "Моему мужу нравится этот галстук.", en: "{{My husband likes this tie.}}" },
            {
              ru: "Ты надел красную рубашку?",
              en: "{{Have you put on the red shirt?}}",
            },
            {
              ru: "У нас растения на полках.",
              en: "{{We have plants on the shelves.}}",
            },
            {
              ru: "Они еще были в столовой.",
              en: "{{They were still in the dining-room.}}",
            },
            {
              ru: "Он держит гусей в своем саду.",
              en: "{{He keeps geese in his garden.}}",
            },
            { ru: "Твои родители высокие?", en: "{{Are your parents tall?}}" },
            {
              ru: "Почти без четверти пять.",
              en: "{{It’s almost a quarter to five.}}",
            },
            {
              ru: "На этом дереве есть листья?",
              en: "{{Are there leaves on this tree?}}",
            },
            { ru: "Мы живем напротив церкви.", en: "{{We live opposite a church.}}" },
            { ru: "Мне не нравится этот хлеб.", en: "{{I don’t like this bread.}}" },
            { ru: "Она встала?", en: "{{Has she got up?}}" },
            {
              ru: "Я завтракаю (У меня завтрак) после них.",
              en: "{{I have breakfast after them.}}",
            },
            {
              ru: "Я его видел перед фабрикой.",
              en: "{{I saw him in front of the factory.}}",
            },
            { ru: "Его зубы не белые.", en: "{{His teeth are not white.}}" },
          ]}
        />
      </Group>
    </>
  );
}
