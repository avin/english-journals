import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson21Part1() {
  return (
    <>
      <h2>УРОК 21. ЧАСТЬ ПЕРВАЯ</h2>
      <Group>
        <p>
          Выучите новые слова. Они посвящены теме "Театр и кино". Тщательно работайте над их
          произношением:
        </p>
        <VocabList
          items={[
            { en: "situation", ru: "ситуация" },
            { en: "scene", ru: "сцена" },
            { en: "film", ru: "фильм" },
            { en: "difference", ru: "разница" },
            { en: "disease", ru: "болезнь" },
            { en: "gesture", ru: "жест" },
            { en: "person", ru: "личность, человек" },
            { en: "invention", ru: "выдумка, изобретение" },
            { en: "play", ru: "представление, театральная пьеса" },
            { en: "task", ru: "задание" },
            { en: "struggle", ru: "борьба" },
            { en: "spy", ru: "шпион" },
          ]}
        />
      </Group>
      <Group>
        <p>Повторите их еще раз в другой последовательности:</p>
        <VocabList
          items={[
            { en: "invention", ru: "выдумка, изобретение" },
            { en: "film", ru: "фильм" },
            { en: "spy", ru: "шпион" },
            { en: "situation", ru: "ситуация" },
            { en: "disease", ru: "болезнь" },
            { en: "struggle", ru: "борьба" },
            { en: "gesture", ru: "жест" },
            { en: "scene", ru: "сцена" },
            { en: "person", ru: "личность, человек" },
            { en: "task", ru: "задание" },
            { en: "difference", ru: "разница" },
            { en: "play", ru: "представление, театральная пьеса" },
          ]}
        />
      </Group>
      <Group>
        <p>Проанализируйте употребление новых слов в предложениях. Читайте выразительно вслух:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "We are in a difficult situation.", ru: "Мы в трудной ситуации." },
            { en: "It was a beautiful scene.", ru: "Это была прекрасная сцена." },
            { en: "Have you seen that film?", ru: "Ты видел тот фильм?" },
            { en: "It is a dangerous disease.", ru: "Это опасная болезнь." },
            { en: "Do you see the difference?", ru: "Ты видишь разницу?" },
            { en: "This is a nice gesture.", ru: "Это милый жест." },
            { en: "Who are these people?", ru: "Кто эти люди?" },
            {
              en: "Is television a useful invention?",
              ru: "Телевидение полезное изобретение?",
            },
            { en: "Who has written this play?", ru: "Кто написал эту пьесу?" },
            { en: "It is a hard task.", ru: "Это тяжёлое задание." },
            { en: "Was it a long struggle?", ru: "Это была долгая борьба?" },
            {
              en: "There are spies in this country.",
              ru: "В этой стране есть шпионы.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Самостоятельно поработайте над употреблением новых слов: заполните пропуски в английских
          предложениях. Продолжайте работу над произношением:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "(Эта) Разница не важна.",
              en: "The {{difference}} is not important.",
            },
            { ru: "Эта пьеса очень короткая.", en: "This {{play}} is very short." },
            { ru: "Он знает их ситуацию?", en: "Does he know their {{situation}}?" },
            { ru: "Делай своё задание спокойно!", en: "Do your {{task}} quietly!" },
            {
              ru: "Это последняя сцена фильма.",
              en: "This is the last {{scene}} of the {{film}}.",
            },
            { ru: "Я не знаю той болезни.", en: "I don’t know that {{disease}}." },
            {
              ru: "Нет никаких новостей о борьбе.",
              en: "There is no news of the {{struggle}}.",
            },
            {
              ru: "Мы видели прибытие этих людей.",
              en: "We saw these {{people}} arrive.",
            },
            { ru: "Это был странный жест.", en: "It was a strange {{gesture}}." },
            { ru: "Ты знаешь каких-нибудь шпионов?", en: "Do you know any {{spies}}?" },
            {
              ru: "Это изобретение слишком дорого.",
              en: "This {{invention}} is too expensive.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Это не очень трудные слова: многие из них похожи на русские. Переведите с русского на
          английский:
        </p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "борьба", en: "{{struggle}}" },
            { ru: "личность, человек", en: "{{person}}" },
            { ru: "сцена", en: "{{scene}}" },
            { ru: "шпион", en: "{{spy}}" },
            { ru: "выдумка, изобретение", en: "{{invention}}" },
            { ru: "жест", en: "{{gesture}}" },
            { ru: "фильм", en: "{{film}}" },
            { ru: "представление, театральная пьеса", en: "{{play}}" },
            { ru: "задание", en: "{{task}}" },
            { ru: "разница", en: "{{difference}}" },
            { ru: "ситуация", en: "{{situation}}" },
            { ru: "болезнь", en: "{{disease}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Знакомая Вам конструкция ”<strong>to be + смысловой глагол с окончанием -ing</strong>”
            (Present Continuous) может употребляться и с другим значением. Смысловой глагол с
            окончанием -ing - это форма причастия настоящего времени (несовершенного вида).
            Употребляясь с глаголом <strong>to be</strong> в роли глагола-связки, причастие
            выполняет в предложении функцию прилагательного (<strong>to be</strong> в этом случае на
            русский язык не переводится). Сравните с употреблением причастия совершенного вида в
            этой же функции (см. урок 20).
          </em>
        </p>
        <p>Рассмотрите следующие примеры с описываемой конструкцией:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "This job is exhausting.", ru: "Эта работа утомительна." },
            { en: "The difference is striking.", ru: "Эта разница поразительна." },
            { en: "The work is tiring.", ru: "Эта работа утомительна." },
            { en: "His gesture was inviting.", ru: "Его жест был приглашающим." },
            { en: "This disease is catching.", ru: "Эта болезнь заразна." },
            { en: "This news is surprising.", ru: "Эта новость удивительна." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Большая часть глаголов, от которых мы образовали вышеприведенные причастия, Вам ещё не
          знакома. Запомните их три основные формы:
        </p>
        <p>
          <em>а) правильные:</em>
        </p>
        <table>
          <tbody>
            <tr>
              <td>to exhaust — исчерпывать, утолять</td>
              <td>exhausted</td>
              <td>exhausted</td>
            </tr>
            <tr>
              <td>to tire — утомлять, вызывать усталость</td>
              <td>tired</td>
              <td>tired</td>
            </tr>
            <tr>
              <td>to invite — приглашать</td>
              <td>invited</td>
              <td>invited</td>
            </tr>
            <tr>
              <td>to surprise — удивлять, быть неожиданным</td>
              <td>surprised</td>
              <td>surprised</td>
            </tr>
          </tbody>
        </table>
        <p>
          <em>б) неправильный:</em>
        </p>
        <table>
          <tbody>
            <tr>
              <td>to strike — поражать, производить впечатление</td>
              <td>struck</td>
              <td>struck</td>
            </tr>
          </tbody>
        </table>
      </Group>
      <Group>
        <p>
          Познакомимся с новыми прилагательными. Обратите особое внимание на прилагательные с -ing.
          Они образованы от глаголов. Читайте вслух, отрабатывая произношение:
        </p>
        <VocabList
          items={[
            { en: "alarming", ru: "тревожный" },
            { en: "exciting", ru: "эмоциональный, возбуждающий" },
            { en: "moving", ru: "волнующий, трогательный" },
            { en: "foreign", ru: "иностранный" },
            { en: "useless", ru: "бесцельный, ненужный" },
            { en: "remarkable", ru: "замечательный, выдающийся" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Употребим их в предложениях. Читайте английские предложения вслух, обращая внимание на
          русский перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I have heard alarming news.", ru: "Я слышал тревожные новости." },
            { en: "We saw an exciting match.", ru: "Мы видели волнующий матч." },
            { en: "His speech was moving.", ru: "Его речь была трогательной." },
            { en: "She is a foreign spy.", ru: "Она иностранный шпион." },
            { en: "This is a useless tool.", ru: "Это ненужный инструмент." },
            { en: "This is a remarkable story.", ru: "Это замечательная история." },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь дополните английские предложения соответствующими прилагательными:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Фильм был очень волнующим.", en: "The film was very {{exciting}}." },
            {
              ru: "Я видел (досл.: у меня был) замечательный сон.",
              en: "I had a {{remarkable}} dream.",
            },
            {
              ru: "У него нет никаких иностранных денег.",
              en: "He has no {{foreign}} money.",
            },
            {
              ru: "Эта сцена очень трогательна.",
              en: "This scene is very {{moving}}.",
            },
            {
              ru: "Эта книга для меня бесполезна.",
              en: "This book is {{useless}} to me.",
            },
            {
              ru: "Прогноз погоды тревожный.",
              en: "The weather forecast is {{alarming}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Вы уже знаете новые слова? Проверьте себя, переведя на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "заграничный, иностранный", en: "{{foreign}}" },
            { ru: "бесполезный, бесцельный", en: "{{useless}}" },
            { ru: "волнующий", en: "{{moving}}" },
            { ru: "тревожный", en: "{{alarming}}" },
            { ru: "замечательный, выдающийся", en: "{{remarkable}}" },
            { ru: "эмоциональный, возбуждающий", en: "{{exciting}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Местоимение <strong>one</strong> может заменять в предложении существительное в
            единственном числе, которое до этого упоминалось в тексте. Часто перед ним стоит
            прилагательное или неопределённый артикль, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I have two red chairs and a white one.",
              ru: "У меня два красных стула и один белый.",
            },
            {
              en: "They have two cars. He wants the big one.",
              ru: "У них две машины. Он хочет (ту) большую.",
            },
            {
              en: "Which of these cats do you want? Give me the black one.",
              ru: "Которого из этих котов ты хочешь? Дайте мне (того) чёрного.",
            },
            {
              en: "Which summer was that? The one we spent together.",
              ru: "Какое это было лето? То, что мы провели вместе.",
            },
          ]}
        />
        <p>
          <em>
            Понаблюдайте, как в этих предложениях <strong>one</strong> переводится на русский язык.
          </em>
        </p>
        <p>
          <em>
            Форма <strong>ones</strong> употребляется вместо существительного во множественном
            числе, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Have you ever seen cheaper ones?",
              ru: "Ты когда-нибудь видела более дешевые?",
            },
            { en: "I like these black ones.", ru: "Мне нравятся эти чёрные." },
            { en: "I will wrap up the green ones.", ru: "Я упакую те зелёные." },
            {
              en: "Please return the empty ones.",
              ru: "Пожалуйста, верните те пустые.",
            },
          ]}
        />
        <p>
          <em>
            Если <strong>one (ones)</strong> употребляется с определенным артиклем или указательным
            местоимением, то переводится местоимением тот, то, та, те.
          </em>
        </p>
      </Group>
      <Group>
        <p>
          Научимся употреблять <strong>one</strong> и <strong>ones</strong> в предложениях.
          Заполните пропуски в английских предложениях нужной формой:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "У меня много часов, но ни одних современных.",
              en: "I have many clocks, but no modern {{ones}}.",
            },
            {
              ru: "Он потерял часы и заплатил много денег за новые.",
              en: "He lost his watch and paid a lot of money for a new {{one}}.",
            },
            {
              ru: "Вы продаёте также заграничные?",
              en: "Do you also sell foreign {{ones}}?",
            },
            {
              ru: "Мне нравятся собаки, но эта не симпатична.",
              en: "I like dogs, but this {{one}} isn’t nice.",
            },
            {
              ru: "У меня немного журналов, я вышлю тот старый.",
              en: "I don’t have many magazines; I will send the old {{one}}.",
            },
            {
              ru: "Я знаю, что очки дорогие. Сколько ты заплатил за эти новые?",
              en: "I know that glasses are expensive. How much have you paid for these new {{ones}}?",
            },
            {
              ru: "Её последнее письмо было коротким.",
              en: "Her last letter was a short {{one}}.",
            },
            { ru: "Эта вилка дешёвая.", en: "This fork is a cheap {{one}}." },
            {
              ru: "Я получаю много писем и сохраняю трогательные.",
              en: "I get many letters and I keep the moving {{ones}}.",
            },
            {
              ru: "Из всех книг я хочу читать только волнующие.",
              en: "Of all books I want to read only the exciting {{ones}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Выучим шесть новых глаголов. Некоторые из них Вам уже знакомы из предыдущих упражнений:
        </p>
        <p>
          <em>а) правильные:</em>
        </p>
        <table>
          <tbody>
            <tr>
              <td>to disappoint — разочаровывать</td>
              <td>disappointed</td>
              <td>disappointed</td>
            </tr>
            <tr>
              <td>to excite — возбуждать, волновать</td>
              <td>excited</td>
              <td>excited</td>
            </tr>
            <tr>
              <td>to move — двигаться, переезжать</td>
              <td>moved</td>
              <td>moved</td>
            </tr>
            <tr>
              <td>to alarm — встревожить, поднять тревогу</td>
              <td>alarmed</td>
              <td>alarmed</td>
            </tr>
          </tbody>
        </table>
        <p>
          <em>б) неправильные:</em>
        </p>
        <table>
          <tbody>
            <tr>
              <td>to choose — выбирать</td>
              <td>chose</td>
              <td>chosen</td>
            </tr>
            <tr>
              <td>to hide — прятать(ся), скрывать(ся)</td>
              <td>hid</td>
              <td>hidden</td>
            </tr>
          </tbody>
        </table>
      </Group>
      <Group>
        <p>
          Понаблюдайте за их употреблением на примерах. Не забывайте о тренировке правильного
          произношения:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "You have disappointed me.", ru: "Ты разочаровал меня." },
            { en: "The film excited them.", ru: "(Этот) Фильм их взволновал." },
            { en: "We have moved to Moscow.", ru: "Мы переехали в Москву." },
            { en: "I can move again!", ru: "Я снова могу двигаться!" },
            { en: "Can you move that table?", ru: "Ты можешь передвинуть тот стол?" },
            { en: "The cars alarmed the animals.", ru: "Машины встревожили животных." },
            { en: "Which of these have you chosen?", ru: "Какой из них ты выбрал?" },
            { en: "The spy hid for a long time.", ru: "Шпион скрывался долгое время." },
            { en: "The news disappointed him.", ru: "(Эти) Новости его разочаровали." },
            { en: "It has excited us very much.", ru: "Это нас очень взволновало." },
            { en: "When did you move?", ru: "Когда Вы переехали?" },
            { en: "She cannot move her arm.", ru: "Она не может двинуть рукой." },
            {
              en: "They chose the largest carpet.",
              ru: "Они выбрали самый большой ковёр.",
            },
            { en: "Have we alarmed you?", ru: "Мы встревожили Вас?" },
            { en: "Where have you hidden that?", ru: "Куда ты это спрятал?" },
          ]}
        />
      </Group>
      <Group>
        <p>
          И ещё одно упражнение в этой части урока. Заполните пропуски в английских предложениях
          соответствующими формами глаголов:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Чем они были встревожены?", en: "What were they {{alarmed}} by?" },
            { ru: "Мужчина не двигался.", en: "The man didn’t {{move}}." },
            { ru: "Что Вас взволновало?", en: "What has {{excited}} you?" },
            {
              ru: "Она разочаровала своих родителей.",
              en: "She {{disappointed}} her parents.",
            },
            { ru: "Они всё спрятали?", en: "Have they {{hidden}} everything?" },
            {
              ru: "Я выбрала самую дорогую книгу.",
              en: "I {{chose}} the most expensive book.",
            },
            {
              ru: "Мальчик спрятался под столом.",
              en: "The boy {{hid}} under the table.",
            },
            {
              ru: "Они часто тебя разочаровывали?",
              en: "Have they often {{disappointed}} you?",
            },
            { ru: "Матч его взволновал.", en: "The match {{excited}} him." },
            { ru: "Они уже переехали?", en: "Have they {{moved}} yet?" },
            { ru: "Нас это всегда тревожило.", en: "It has always {{alarmed}} us." },
            {
              ru: "Какую новую машину Вы выбрали?",
              en: "What new car have you {{chosen}}?",
            },
          ]}
        />
      </Group>
    </>
  );
}
