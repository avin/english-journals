import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson09Part2() {
  return (
    <>
      <h2>УРОК 9. ЧАСТЬ ВТОРАЯ</h2>
      <Group>
        <p>Выучим новые слова. Прочитайте их вслух и постарайтесь запомнить их русское значение:</p>
        <VocabList
          items={[
            { en: "moon (Moon)", ru: "Луна, месяц" },
            { en: "bird", ru: "птица" },
            { en: "cellar", ru: "подвал" },
            { en: "corner", ru: "угол" },
            { en: "television set", ru: "телевизор" },
            { en: "child", ru: "ребёнок" },
            { en: "thing", ru: "вещь" },
            { en: "cinema", ru: "кинотеатр" },
            { en: "shed", ru: "сарай" },
            { en: "sock", ru: "носок" },
            { en: "living-room", ru: "жилая комната, гостиная" },
            { en: "seat", ru: "сиденье, место для сидения" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Ещё раз повторим наши слова. Уделите должное внимание произношению. Постоянно выполняя
          упражнения, Вы вырабатываете устойчивые навыки:
        </p>
        <VocabList
          items={[
            { en: "television set", ru: "телевизор" },
            { en: "shed", ru: "сарай" },
            { en: "bird", ru: "птица" },
            { en: "seat", ru: "сиденье, место для сидения" },
            { en: "child", ru: "ребёнок" },
            { en: "sock", ru: "носок" },
            { en: "cellar", ru: "подвал" },
            { en: "thing", ru: "вещь" },
            { en: "moon (Moon)", ru: "Луна, месяц" },
            { en: "corner", ru: "угол" },
            { en: "living-room", ru: "жилая комната, гостиная" },
            { en: "cinema", ru: "кинотеатр" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Употребим наши слова в простых предложениях. Читайте вслух и следите за русским значением
          слов:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "A goose is a **bird**.", ru: "Гусь – птица." },
            { en: "We have a **cellar** at home.", ru: "У нас дома есть подвал." },
            {
              en: "She often goes to **the cinema**.",
              ru: "Она часто ходит в кинотеатр.",
            },
            { en: "Put your **socks** on.", ru: "Надень (свои) носки." },
            { en: "Take a **seat**.", ru: "Садитесь! (Займите место.)" },
            { en: "They see **the Moon**.", ru: "Они видят Луну." },
            { en: "I forget many **things**.", ru: "Я забываю многие вещи." },
            { en: "Is this your **child**?", ru: "Это твой ребенок?" },
            { en: "We don’t have a **television set**.", ru: "У нас нет телевизора." },
            {
              en: "I like a large **living-room**.",
              ru: "Мне нравится большая гостиная.",
            },
            { en: "Your bicycle is in the **shed**.", ru: "Твой велосипед в сарае." },
            { en: "I’m at the **corner** of the street.", ru: "Я на углу улицы." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вставьте пропущенные слова в английские предложения. Читайте английский текст вслух и
          выразительно:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "У птиц две ноги.", en: "{{Birds}} have two legs." },
            { ru: "Этот сарай слишком мал.", en: "This {{shed}} is too small." },
            { ru: "Тогда светила луна?", en: "Did the {{moon}} shine then?" },
            { ru: "Она вошла в гостиную.", en: "She entered the {{living-room}}." },
            { ru: "Имеется пять мест для сидения.", en: "There are five {{seats}}." },
            { ru: "Их носки белые.", en: "Their {{socks}} are white." },
            {
              ru: "Они живут рядом с (этим) кинотеатром.",
              en: "They live near the {{cinema}}.",
            },
            { ru: "Ребёнок посмотрел на нас.", en: "The {{child}} looked at us." },
            { ru: "Я не знаю этой вещи.", en: "I don’t know this {{thing}}." },
            { ru: "(Этот) Стул в углу.", en: "The chair is in the {{corner}}." },
            {
              ru: "В (этом) подвале есть мыши.",
              en: "There are mice in the {{cellar}}.",
            },
            { ru: "Телевизоры дорогие?", en: "Are the {{television sets}} expensive?" },
          ]}
        />
      </Group>

      <Group>
        <p>Чтобы закрепить знание новых слов, переведите слова с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "сарай", en: "{{shed}}" },
            { ru: "птица", en: "{{bird}}" },
            { ru: "сиденье", en: "{{seat}}" },
            { ru: "Луна, месяц", en: "{{moon}}" },
            { ru: "ребёнок", en: "{{child}}" },
            { ru: "вещь", en: "{{thing}}" },
            { ru: "жилая комната", en: "{{living-room}}" },
            { ru: "подвал", en: "{{cellar}}" },
            { ru: "угол", en: "{{corner}}" },
            { ru: "телевизор", en: "{{television set}}" },
            { ru: "носок", en: "{{sock}}" },
            { ru: "кинотеатр", en: "{{cinema}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            В некоторых выражениях с названиями учреждений артикль <strong>the</strong> опускается,
            когда говорится об их основном назначении. Например:
          </em>
        </p>
        <VocabList
          items={[
            { en: "prison", ru: "тюрьма" },
            { en: "church", ru: "церковь" },
            { en: "school", ru: "школа" },
            { en: "hospital", ru: "больница" },
            { en: "market", ru: "рынок" },
          ]}
        />
        <p>
          Слово <strong>market</strong> в значении «рынок» обычно употребляется с артиклем.
        </p>
        <p>
          The child goes to <strong>school</strong>.<br />
          On Sunday we go to <strong>church</strong>.<br />
          He will go to <strong>prison</strong>.
        </p>
        <p>
          <em>
            Если же в предложении речь идет о здании как строении, то артикль употребляется,
            например:
          </em>
          <br />
          We went to <strong>the prison</strong> to visit him.
          <br />
          <strong>The school</strong> is a tall building.
          <br />
          She works in <strong>the hospital</strong> near our house.
        </p>
      </Group>
      <Group>
        <p>Еще несколько новых слов. Отработайте их произношение и запомните русский перевод:</p>
        <VocabList
          items={[
            { en: "last", ru: "последний, прошлый" },
            { en: "every", ru: "каждый" },
            { en: "again", ru: "снова, опять, еще раз" },
            { en: "before", ru: "перед, раньше, до" },
          ]}
        />
      </Group>
      <Group>
        <p>
          И ещё раз в другой последовательности. Обращайте внимание на правильность своего
          произношения:
        </p>
        <VocabList
          items={[
            { en: "again", ru: "снова, опять" },
            { en: "before", ru: "перед, раньше, до" },
            { en: "every", ru: "каждый" },
            { en: "last", ru: "последний, прошлый" },
          ]}
        />
      </Group>
      <Group>
        <p>Употребим эти слова в простых предложениях. Читайте вслух, запоминая перевод:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "She got up **before six**.", ru: "Она встала до шести (часов)." },
            { en: "It has rained **again**.", ru: "Снова прошел дождь." },
            { en: "I saw them **last** year.", ru: "Я видел их в прошлом году." },
            { en: "He works **every** day.", ru: "Он работает каждый день." },
          ]}
        />
      </Group>
      <Group>
        <p>Заполните пропуски в английских предложениях. Читайте вслух:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Я снова слышу птиц.", en: "I hear the birds {{again}}." },
            { ru: "Это наша последняя буханка хлеба.", en: "This is our {{last}} loaf." },
            { ru: "Он вошел передо мной.", en: "He entered {{before}} me." },
            { ru: "Она приходит каждый месяц.", en: "She comes {{every}} month." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Конечно, Вы уже сможете повторить эти слова по-английски. Произносите вслух и
          выразительно:
        </p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "каждый", en: "{{every}}" },
            { ru: "перед, до", en: "{{before}}" },
            { ru: "последний", en: "{{last}}" },
            { ru: "снова", en: "{{again}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Вернёмся к теме образования множественного числа существительных. У разных групп
            существительных оно образуется по-разному. Первая из них нам уже знакома. Это группа с
            неправильной формой множественного числа:
          </em>
        </p>
        <p>
          man - <strong>men</strong>　 woman - <strong>women</strong>
          <br />
          <span data-transcription>[mæn]</span> - <span data-transcription>[men]</span>　{" "}
          <span data-transcription>[ˈwʊmən]</span> - <span data-transcription>[ˈwɪmɪn]</span>
        </p>
        <p>
          <em>Производные от них - это названия профессий:</em>
        </p>
        <VocabList
          items={[
            { en: "postman — postmen", ru: "почтальон(ы)" },
            { en: "policeman — policemen", ru: "полицейский(ие)" },
            { en: "fireman — firemen", ru: "пожарный (мужчина) — пожарные" },
            { en: "policewoman — policewomen", ru: "женщина(ы)-полицейский(ие)" },
          ]}
        />
        <p>
          Нейтральные названия профессий независимо от пола — <strong>firefighter</strong> и{" "}
          <strong>police officer</strong>.
        </p>
        <p>
          <em>
            Ко второй группе относятся некоторые существительные, оканчивающиеся в единственном
            числе на <strong>-o</strong>. При образовании множественного числа к ним добавляется
            окончание <strong>-es</strong>:
          </em>
        </p>
        <VocabList
          items={[
            { en: "potato — potatoes", ru: "картофелина - картофелины" },
            { en: "tomato — tomatoes", ru: "помидор - помидоры" },
          ]}
        />
        <p>
          <em>
            Следующая группа во множественном числе имеет окончание <strong>-en</strong>:
          </em>
        </p>
        <VocabList
          items={[
            { en: "child — children", ru: "ребёнок - дети" },
            { en: "ox — oxen", ru: "бык - быки" },
          ]}
        />
        <p>
          <em>
            И, наконец, последняя группа, в которой при образовании множественного числа форма
            существительного не подлежит никакому изменению:
          </em>
        </p>
        <VocabList
          items={[
            { en: "deer — deer", ru: "олень - олени" },
            { en: "sheep — sheep", ru: "овца - овцы" },
          ]}
        />
      </Group>
      <Group>
        <p>Приведем примеры с употреблением этих форм. Старайтесь произносить правильно:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "These **postmen** come every day.",
              ru: "Эти почтальоны приходят каждый день.",
            },
            { en: "My brother is a **policeman**.", ru: "Мой брат - полицейский." },
            { en: "Those **firemen** are tall.", ru: "Те пожарные высокие." },
            { en: "Her sister is a **policewoman**.", ru: "Её сестра - женщина-полицейский." },
            { en: "Do you like **potatoes**?", ru: "Тебе нравится картофель?" },
            { en: "**Tomatoes** are red.", ru: "Помидоры красные." },
            { en: "These are my **children**.", ru: "Это - мои дети." },
            { en: "We have four **oxen**.", ru: "У нас четыре быка." },
            { en: "Do you see those **deer**?", ru: "Ты видишь тех оленей?" },
            { en: "**Sheep** are nice animals.", ru: "Овцы - милые животные." },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Часть из известных нам глаголов образуют формы простого прошедшего времени и причастия
            прошедшего времени не по общим правилам. Вот они в трех основных формах:
          </em>
        </p>
        <table>
          <thead>
            <tr>
              <th>инфинитив</th>
              <th>прост. прош. вр.</th>
              <th>прич. прош. вр.</th>
              <th />
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>to see</td>
              <td>saw</td>
              <td>seen</td>
              <td>видеть</td>
            </tr>
            <tr>
              <td>to go</td>
              <td>went</td>
              <td>gone</td>
              <td>идти</td>
            </tr>
            <tr>
              <td>to drive</td>
              <td>drove</td>
              <td>driven</td>
              <td>водить</td>
            </tr>
            <tr>
              <td>to get</td>
              <td>got</td>
              <td>got</td>
              <td>получать</td>
            </tr>
            <tr>
              <td>to know</td>
              <td>knew</td>
              <td>known</td>
              <td>знать</td>
            </tr>
            <tr>
              <td>to speak</td>
              <td>spoke</td>
              <td>spoken</td>
              <td>говорить</td>
            </tr>
          </tbody>
        </table>
      </Group>

      <Group>
        <p>Некоторые из этих форм Вы встретите в приведенных ниже примерах:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "We **saw** many people.", ru: "Мы *видели* много людей." },
            { en: "They have **gone**.", ru: "Они *ушли*." },
            { en: "I **drove** the car.", ru: "Я *вёл* машину." },
            { en: "She **got** the books.", ru: "Она *получила* книги." },
            { en: "You **knew** her sister.", ru: "Ты *знал* её сестру." },
            { en: "They have **spoken** to me.", ru: "Они *поговорили* со мной." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Выражение <em>быть занятым</em> на английский переводится как <strong>to be busy</strong>,
          например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "You **are busy**.", ru: "Ты *занят*." },
            { en: "They **were busy**.", ru: "Они *были заняты*." },
          ]}
        />
      </Group>
      <Group>
        <p>
          В английских предложениях союз <strong>that</strong> <em>что</em> часто не употребляется:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I know (**that**) he is there.", ru: "Я знаю, *что* он там." },
            {
              en: "Does she know (**that**) it is time?",
              ru: "Она знает, *что* пора?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Слова <strong>тоже, также</strong> можно перевести на английский как{" "}
            <strong>also</strong> или как <strong>too</strong>. <strong>Too</strong> обычно стоит в
            конце предложения:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "He was there **too**.", ru: "Он *также* был там." },
            { en: "Shall I come **too**?", ru: "Мне *тоже* прийти?" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Следующее упражнение подводит итог изучению материала этой части урока. Переведите русские
          предложения на английский язык и прочтите их вслух:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Они пошли вниз.", en: "{{They went downstairs.}}" },
            { ru: "Мы видели подвал.", en: "{{We saw the cellar.}}" },
            {
              ru: "Он ходит в церковь каждое воскресенье.",
              en: "{{He goes to church every Sunday.}}",
            },
            { ru: "Мы живём на углу.", en: "{{We live at the corner.}}" },
            { ru: "Гусь - птица.", en: "{{A goose is a bird.}}" },
            { ru: "Она говорит по-английски?", en: "{{Does she speak English?}}" },
            {
              ru: "Я раньше не видел этой вещи.",
              en: "{{I have not seen this thing before.}}",
            },
            { ru: "Пожалуйста, навести меня снова!", en: "{{Please visit me again!}}" },
            {
              ru: "Мы знали, что он был в (этом) сарае.",
              en: "{{We knew he was in the shed.}}",
            },
            { ru: "Это Ваш телевизор?", en: "{{Is this your television set?}}" },
            { ru: "Они ушли в кино.", en: "{{They have gone to the cinema.}}" },
            {
              ru: "Для нас было пять мест (для сидения).",
              en: "{{There were five seats for us.}}",
            },
            { ru: "Он видел когда-нибудь оленей?", en: "{{Has he ever seen deer?}}" },
            { ru: "Они в тюрьме.", en: "{{They are in prison.}}" },
            { ru: "У всех детей есть зубы?", en: "{{Do all children have teeth?}}" },
            {
              ru: "Луна светит каждый вечер?",
              en: "{{Does the Moon shine every evening?}}",
            },
            { ru: "Она не знает.", en: "{{She doesn’t know.}}" },
            { ru: "Он тоже должен заплатить.", en: "{{He has to pay too.}}" },
            {
              ru: "Ты можешь работать в (этой) гостиной?",
              en: "{{Can you work in the living-room?}}",
            },
            {
              ru: "Те помидоры ещё зелёные.",
              en: "{{Those tomatoes are still green.}}",
            },
            {
              ru: "Это велосипед (этого) почтальона?",
              en: "{{Is this the postman’s bicycle?}}",
            },
            {
              ru: "Это его последняя сигарета.",
              en: "{{This is his last cigarette.}}",
            },
            { ru: "Не забудьте свои носки.", en: "{{Don’t forget your socks.}}" },
            { ru: "Я вёл машину.", en: "{{I drove the car.}}" },
            {
              ru: "Они ходили в школу вместе.",
              en: "{{They went to school together.}}",
            },
            {
              ru: "Она слишком занята, чтобы слушать.",
              en: "{{She is too busy to listen.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Перед тем, как приступать к домашней работе, Вы можете проверить, в какой степени Вы
          овладели материалом урока 9, выполнив перевод предложений с английского языка на русский,
          а затем наоборот:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I have a nice tie.", ru: "{{У меня красивый галстук.}}" },
            {
              en: "Has she spoken to you again?",
              ru: "{{Она снова поговорила с тобой?}}",
            },
            { en: "He gets up after eight.", ru: "{{Он встает после восьми.}}" },
            { en: "I want to buy a bookcase.", ru: "{{Я хочу купить книжный шкаф.}}" },
            { en: "We eat tomatoes in summer.", ru: "{{Мы едим помидоры летом.}}" },
            {
              en: "Our house is opposite the school.",
              ru: "{{Наш дом напротив (этой) школы.}}",
            },
            { en: "Are leaves always green?", ru: "{{Листья всегда зеленые?}}" },
            {
              en: "He knows it is your shirt.",
              ru: "{{Он знает, что это твоя рубашка.}}",
            },
            {
              en: "They park in front of the office.",
              ru: "{{Они паркуются перед (этим) офисом.}}",
            },
            { en: "These are short shelves.", ru: "{{Это короткие полки.}}" },
            { en: "The knives are in the kitchen.", ru: "{{Ножи в кухне.}}" },
          ]}
        />
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Ты ещё куришь?", en: "{{Do you still smoke?}}" },
            { ru: "Он зимой занят?", en: "{{Is he busy in winter?}}" },
            { ru: "Она всегда встаёт вовремя.", en: "{{She always gets up in time.}}" },
            {
              ru: "Эти растения в гостиной?",
              en: "{{Are these plants in the living-room?}}",
            },
            { ru: "Они снова (сидят) в тюрьме.", en: "{{They are in prison again.}}" },
            {
              ru: "Я пойду, когда ты меня попросишь.",
              en: "{{I will go when you ask me.}}",
            },
            { ru: "Её муж - полицейский.", en: "{{Her husband is a policeman.}}" },
            {
              ru: "У нас есть картофель в нашем подвале.",
              en: "{{We have potatoes in our cellar.}}",
            },
            {
              ru: "Это последние места (для сидения)?",
              en: "{{Are these the last seats?}}",
            },
            { ru: "Их жёны тоже придут?", en: "{{Will their wives come too?}}" },
            { ru: "Обед всегда в семь.", en: "{{Dinner is always at seven.}}" },
          ]}
        />
      </Group>
      <Group>
        <p>Поработайте над произношением подчеркнутых звуков:</p>
        <p>
          th<u>e</u>n - wh<u>e</u>n - p<u>e</u>n - g<u>e</u>t<br />t<u>a</u>ke - w<u>ai</u>t - d
          <u>ay</u> - b<u>a</u>by
          <br />l<u>i</u>ke - dr<u>i</u>ve - wr<u>i</u>te - wh<u>i</u>te
          <br />c<u>ar</u> - <u>a</u>sk - <u>are</u> - ap<u>ar</u>tment
        </p>
      </Group>
    </>
  );
}
