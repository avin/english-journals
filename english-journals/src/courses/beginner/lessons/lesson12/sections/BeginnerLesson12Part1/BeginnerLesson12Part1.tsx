import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson12Part1() {
  return (
    <>
      <h2>УРОК 12. ЧАСТЬ ПЕРВАЯ</h2>
      <Group>
        <p>
          Как всегда, мы начинаем с изучения новых слов. Они посвящены теме «Интерьер». Читайте
          вслух и следите за русским переводом:
        </p>
        <VocabList
          items={[
            { en: "floor", ru: "пол" },
            { en: "carpet", ru: "ковер" },
            { en: "curtains", ru: "шторы, занавес" },
            { en: "ceiling", ru: "потолок" },
            { en: "fireplace", ru: "камин" },
            { en: "wall-paper", ru: "обои" },
            { en: "ashtray", ru: "пепельница" },
            { en: "socket", ru: "розетка" },
            { en: "picture", ru: "картина" },
            { en: "table-lamp", ru: "настольная лампа" },
            { en: "easy chair", ru: "кресло" },
            { en: "settee", ru: "диван, софа" },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь в другой последовательности. Не забывайте о старательном произношении:</p>
        <VocabList
          items={[
            { en: "curtains", ru: "шторы, занавес" },
            { en: "settee", ru: "диван, софа" },
            { en: "ashtray", ru: "пепельница" },
            { en: "floor", ru: "пол" },
            { en: "fireplace", ru: "камин" },
            { en: "socket", ru: "розетка" },
            { en: "carpet", ru: "ковер" },
            { en: "ceiling", ru: "потолок" },
            { en: "wall-paper", ru: "обои" },
            { en: "easy chair", ru: "кресло" },
            { en: "table-lamp", ru: "настольная лампа" },
            { en: "picture", ru: "картина" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Используем наши новые слова в предложениях. Читайте их вслух. Вы увидите, что произношение
          представляет для Вас все меньшую трудность:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "The **carpet** is on the floor.", ru: "(Этот) Ковер на полу." },
            { en: "I like this **settee**.", ru: "Мне нравится этот диван." },
            { en: "The **curtains** are brown.", ru: "(Эти) Шторы коричневые." },
            { en: "We have a **fireplace**.", ru: "У нас есть камин." },
            { en: "This is cheap **wall-paper**.", ru: "Это дешевые обои." },
            { en: "I have bought an **ashtray**.", ru: "Я купил пепельницу." },
            {
              en: "Is the **table-lamp** on the floor?",
              ru: "(Эта) Настольная лампа на полу?",
            },
            { en: "We have two **easy chairs**.", ru: "У нас два кресла." },
            { en: "This **ceiling** is very high.", ru: "Этот потолок очень высокий." },
            { en: "Is there a **socket** here?", ru: "Тут есть розетка?" },
            {
              en: "The **pictures** are on the wall.",
              ru: "(Эти) Картины на (этой) стене.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь вставьте пропущенные в английских предложениях слова и прочитайте их вслух:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "(Эта) Розетка за тем стулом.",
              en: "The {{socket}} is behind that chair.",
            },
            { ru: "Ковры дорогие.", en: "{{Carpets}} are expensive." },
            { ru: "(Этот) Потолок белый.", en: "The {{ceiling}} is white." },
            { ru: "Ты видел их обои?", en: "Have you seen their {{wall-paper}}?" },
            { ru: "Это большое кресло.", en: "It is a big {{easy}} chair." },
            {
              ru: "В (этой) кухне нет настольной лампы.",
              en: "There is no {{table-lamp}} in the kitchen.",
            },
            { ru: "Посмотри на эту картину.", en: "Look at this {{picture}}." },
            { ru: "(Эта) Девушка купила шторы.", en: "The girl bought {{curtains}}." },
            { ru: "Мы сидели на их диване.", en: "We sat on their {{settee}}." },
            {
              ru: "Пожалуйста, дай мне ту пепельницу.",
              en: "Give me that {{ashtray}}, please.",
            },
            { ru: "Это на полу.", en: "It is on the {{floor}}." },
            { ru: "У тебя тоже есть камин?", en: "Have you got a {{fireplace}} too?" },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь Вы уже можете перевести новые слова с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "диван, софа", en: "{{settee}}" },
            { ru: "настольная лампа", en: "{{table-lamp}}" },
            { ru: "розетка", en: "{{socket}}" },
            { ru: "обои", en: "{{wall-paper}}" },
            { ru: "потолок", en: "{{ceiling}}" },
            { ru: "ковер", en: "{{carpet}}" },
            { ru: "пол", en: "{{floor}}" },
            { ru: "шторы", en: "{{curtains}}" },
            { ru: "камин", en: "{{fireplace}}" },
            { ru: "пепельница", en: "{{ashtray}}" },
            { ru: "картина", en: "{{picture}}" },
            { ru: "кресло", en: "{{easy chair}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Слово <strong>some</strong> в значении <strong>несколько</strong> с исчисляемыми
            существительными можно заменить выражением <strong>a few</strong>. Примеры:
          </em>
        </p>
        <p>
          Мы видели <em>несколько</em> парней на улице.
          <br />
          We saw <strong>some</strong> boys in the street. = We saw <strong>a few</strong> boys in
          the street.
        </p>
        <p>
          <em>Несколько</em> мужчин курило.
          <br />
          <strong>Some</strong> men smoked. = <strong>A few</strong> men smoked.
        </p>
      </Group>
      <Group>
        <p>
          Следующие пять слов для запоминания - это предлоги. Выучите их значения и запомните
          произношение:
        </p>
        <VocabList
          items={[
            { en: "under", ru: "под" },
            { en: "over", ru: "над" },
            { en: "by", ru: "при, через, по (с чем), (самое позднее) до" },
            { en: "from", ru: "с, от, из" },
            { en: "across", ru: "по другую сторону, через, поперек" },
          ]}
        />
      </Group>
      <Group>
        <p>Еще раз в другой последовательности:</p>
        <VocabList
          items={[
            { en: "by", ru: "при, через, по (с чем), (самое позднее) до" },
            { en: "across", ru: "по другую сторону, через, поперек" },
            { en: "over", ru: "над" },
            { en: "from", ru: "с, от, из" },
            { en: "under", ru: "под" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Употребим эти предлоги в предложениях. Проследите за их русским переводом. Отработайте
          произношение:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The letter is written **by** me.",
              ru: "(Это) Письмо написано мной.",
            },
            {
              en: "He will be ready **by** next week.",
              ru: "Он будет готов (самое позднее) к следующей неделе.",
            },
            { en: "They sat **by** the window.", ru: "Они сидели у (этого) окна." },
            { en: "Give them one **by** one.", ru: "Давай им по одной." },
            { en: "He is a Ukrainian.", ru: "Он - украинец." },
            { en: "We will go by train.", ru: "Мы поедем поездом." },
            { en: "He walks **across** the street.", ru: "Он переходит через улицу." },
            {
              en: "The office is **across** the square.",
              ru: "(Этот) Офис на другой стороне площади.",
            },
            {
              en: "The plane is **over** the town.",
              ru: "(Этот) Самолет над (этим) городом.",
            },
            {
              en: "I can’t see you **from** my chair.",
              ru: "С моего стула я не могу тебя увидеть.",
            },
            { en: "I walk **from** you to him.", ru: "Я иду от тебя к нему." },
            {
              en: "The dog is **under** the bookcase.",
              ru: "(Эта) Собака под (этим) книжным шкафом.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь заполните пропуски в английских предложениях соответствующими предлогами. Не
          забывайте о произношении:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "(Эта) Лампа висит над (этим) письменным столом.",
              en: "The lamp hangs {{over}} the desk.",
            },
            { ru: "(Этот) Кот под моим стулом.", en: "The cat is {{under}} my chair." },
            {
              ru: "Я вижу ее по другую сторону улицы.",
              en: "I see her {{across}} the street.",
            },
            {
              ru: "Мы работаем с девяти до пяти.",
              en: "We work {{from}} nine to five.",
            },
            {
              ru: "Из моей комнаты я могу видеть (эту) фабрику.",
              en: "{{From}} my room I can see the factory.",
            },
            { ru: "(Эта) Работа сделана им.", en: "The work is done {{by}} him." },
            { ru: "Она поедет автобусом.", en: "She will go {{by}} bus." },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь переведем наши предлоги в их разных значениях с русского языка на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "под", en: "{{under}}" },
            { ru: "от", en: "{{from}}" },
            { ru: "чем", en: "{{by}}" },
            { ru: "над", en: "{{over}}" },
            { ru: "через", en: "{{across}}" },
            { ru: "при", en: "{{by}}" },
            { ru: "на другой стороне", en: "{{across}}" },
            { ru: "(самое позднее) до", en: "{{by}}" },
            { ru: "с, из", en: "{{from}}" },
            { ru: "поперек", en: "{{across}}" },
            { ru: "через", en: "{{by}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            В 9-ом уроке Вы познакомились со словом <strong>when</strong> <strong>когда</strong> в
            роли союза. Примером могут служить предложения:
          </em>
          <br />
          He has dinner <strong>when</strong> he comes home.
          <br />I will go <strong>when</strong> she goes.
        </p>
        <p>
          <em>
            <strong>When</strong> может также выполнять роль вопросительного слова и стоять при этом
            в начале предложения:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "**When** will they come?", ru: "*Когда* они придут?" },
            { en: "**When** do you have breakfast?", ru: "*Когда* у Вас завтрак?" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Как мы уже знаем, слова <strong>many</strong> и <strong>much</strong> означают{" "}
            <strong>много</strong>. Примеры:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I see **many** sheep.", ru: "Я вижу *много* овец. *(исчисляемое)*" },
            {
              en: "He eats **much** bread.",
              ru: "Он ест *много* хлеба. *(неисчисляемое)*",
            },
          ]}
        />
        <p>
          <em>
            Вместо этих слов можно употребить <strong>a lot of</strong>, например:
          </em>
          <br />I see <strong>a lot of</strong> sheep.
          <br />
          He eats <strong>a lot of</strong> bread.
        </p>
      </Group>
      <Group>
        <p>
          Последнее упражнение этой части урока содержит повторение всех грамматических правил,
          включенных в неё.
        </p>
        <p>Переведите на английский:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Он вынес (эту) пепельницу из дома. (досл.: Он взял пепельницу на улицу.)",
              en: "{{He took the ashtray outside.}}",
            },
            {
              ru: "Когда ты принесешь (эту) картину?",
              en: "{{When will you bring the picture?}}",
            },
            {
              ru: "Мы сделали несколько кресел.",
              en: "{{We have made a few easy chairs.}}",
            },
            { ru: "У Вас много обоев.", en: "{{You have a lot of wall-paper.}}" },
            {
              ru: "Солнце светит на (этот) пол.",
              en: "{{The sun shines on the floor.}}",
            },
            {
              ru: "Она пошла через (эту) площадь.",
              en: "{{She walked across the square.}}",
            },
            {
              ru: "(Эта) Лампа висит над (этим) диваном.",
              en: "{{The lamp hangs over the settee.}}",
            },
            {
              ru: "Он когда-либо сидит возле (этого) окна?",
              en: "{{Does he ever sit by the window?}}",
            },
            { ru: "(Этот) Ковер куплен нами.", en: "{{The carpet is bought by us.}}" },
            {
              ru: "Мы пошли к дому от (этой) автобусной остановки.",
              en: "{{We walked home from the bus stop.}}",
            },
            {
              ru: "За (этим) письменным столом есть розетка?",
              en: "{{Is there a socket behind the desk?}}",
            },
            { ru: "До вечера будет идти дождь.", en: "{{It will rain till evening.}}" },
            { ru: "Он англичанин.", en: "{{He is an Englishman.}}" },
            { ru: "Эти шторы дорогие?", en: "{{Are these curtains expensive?}}" },
            {
              ru: "(Этот) Камин находится в (этом) углу.",
              en: "{{The fireplace is in the corner.}}",
            },
            { ru: "Это картина Ренуара?", en: "{{Is this picture by Renoir?}}" },
            {
              ru: "Когда ты будешь меня слушать?",
              en: "{{When will you listen to me?}}",
            },
            {
              ru: "Я видел ее в другой стороне комнаты.",
              en: "{{I saw her across the room.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>И снова слова для отработки произношения. Читайте вслух и четко:</p>
        <p>
          <u>ear</u>ly - c<u>ur</u>tains - b<u>ir</u>d - f<u>ir</u>st
          <br />
          kn<u>ow</u> - l<u>ow</u> - g<u>o</u> - <u>o</u>ver - <u>o</u>pen
          <br />f<u>i</u>replace - sh<u>i</u>ne - sk<u>y</u> - m<u>y</u> - beh<u>i</u>nd
          <br />t<u>oo</u> - bl<u>ue</u> - y<u>ou</u> - wh<u>o</u>
        </p>
      </Group>
    </>
  );
}
