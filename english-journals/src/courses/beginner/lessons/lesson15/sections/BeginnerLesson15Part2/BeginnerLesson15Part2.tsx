import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson15Part2() {
  return (
    <>
      <h2>УРОК 15. ЧАСТЬ ВТОРАЯ</h2>
      <Group>
        <p>Познакомьтесь с группой новых слов. Читая, старайтесь запомнить их русское значение:</p>
        <VocabList
          items={[
            { en: "meeting", ru: "встреча, собрание" },
            { en: "loss", ru: "потеря, утрата" },
            { en: "sunrise", ru: "рассвет, восход солнца" },
            { en: "butcher", ru: "мясник" },
            { en: "grocer", ru: "бакалейщик" },
            { en: "greengrocer", ru: "владелец овощного магазина" },
            { en: "beard", ru: "борода" },
            { en: "van", ru: "микроавтобус" },
            { en: "airport", ru: "аэропорт" },
            { en: "homework", ru: "домашняя работа" },
            { en: "arrival", ru: "прибытие, прилёт" },
            { en: "departure", ru: "вылет, отъезд" },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь прочтите их в другой последовательности:</p>
        <VocabList
          items={[
            { en: "van", ru: "микроавтобус" },
            { en: "butcher", ru: "мясник" },
            { en: "meeting", ru: "встреча, собрание" },
            { en: "departure", ru: "вылет, отъезд" },
            { en: "grocer", ru: "бакалейщик, продавец бакалейных товаров" },
            { en: "arrival", ru: "прибытие, прилёт" },
            { en: "loss", ru: "потеря, утрата" },
            { en: "greengrocer", ru: "владелец овощного магазина" },
            { en: "homework", ru: "домашняя работа" },
            { en: "beard", ru: "борода" },
            { en: "sunrise", ru: "рассвет, восход солнца" },
            { en: "airport", ru: "аэропорт" },
          ]}
        />
      </Group>
      <Group>
        <p>
          А теперь рассмотрим их употребление в предложениях. Старательно произносите английские
          слова и следите за русским переводом:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Have you done your homework?",
              ru: "Ты уже сделал свою домашнюю работу?",
            },
            { en: "He has a long beard.", ru: "У него длинная борода." },
            { en: "It is a great loss to me.", ru: "Это для меня большая утрата." },
            { en: "The meeting will be at five.", ru: "Собрание состоится в 5 часов." },
            { en: "What time is their departure?", ru: "В котором часу их вылет?" },
            { en: "Our town has an airport.", ru: "В нашем городе есть аэропорт." },
            { en: "We were watching the sunrise.", ru: "Мы наблюдали восход солнца." },
            { en: "She drives a van.", ru: "Она водит микроавтобус." },
            {
              en: "You buy meat at the butcher’s.",
              ru: "Ты покупаешь мясо в (этой) мясной лавке.",
            },
            { en: "Nobody saw their arrival.", ru: "Никто не видел их прибытия." },
            { en: "The grocer is at the corner.", ru: "Бакалейщик на углу." },
            {
              en: "The greengrocer sells vegetables.",
              ru: "(Этот) Владелец овощного магазина продает овощи.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вставьте пропущенные новые слова в английские предложения. Не забывайте о произношении:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Вы владелец овощного магазина?", en: "Are you a {{greengrocer}}?" },
            {
              ru: "Их вылет был после полудня.",
              en: "Their {{departure}} was in the afternoon.",
            },
            {
              ru: "Мы живем возле мясного магазина.",
              en: "We live next to the {{butcher’s}}.",
            },
            { ru: "Это твой микроавтобус?", en: "Is this your {{van}}?" },
            {
              ru: "Он беспокоится о своей потере.",
              en: "He worries about his {{loss}}.",
            },
            {
              ru: "У тебя всегда была борода?",
              en: "Have you always had a {{beard}}?",
            },
            {
              ru: "Восход солнца был прекрасен.",
              en: "The {{sunrise}} was beautiful.",
            },
            { ru: "Я увижу тебя в аэропорту.", en: "I’ll see you at the {{airport}}." },
            {
              ru: "Его отец - владелец бакалейного магазина.",
              en: "His father is a {{grocer}}.",
            },
            {
              ru: "Это случилось перед ее приездом.",
              en: "It happened before her {{arrival}}.",
            },
            { ru: "Домашней работы много?", en: "Is there much {{homework}}?" },
            {
              ru: "В его офисе собрание.",
              en: "There is a {{meeting}} in his office.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Надеемся, что теперь Вы сможете перевести с русского на английский новые слова:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "мясник", en: "{{butcher}}" },
            { ru: "утрата, потеря", en: "{{loss}}" },
            { ru: "вылет, отъезд", en: "{{departure}}" },
            { ru: "аэропорт", en: "{{airport}}" },
            { ru: "собрание", en: "{{meeting}}" },
            { ru: "прилет, прибытие", en: "{{arrival}}" },
            { ru: "микроавтобус", en: "{{van}}" },
            { ru: "борода", en: "{{beard}}" },
            { ru: "домашняя работа", en: "{{homework}}" },
            { ru: "восход солнца", en: "{{sunrise}}" },
            { ru: "владелец бакалейного магазина", en: "{{grocer}}" },
            { ru: "владелец овощного магазина", en: "{{greengrocer}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            При образовании сравнительной и превосходной степени прилагательных на письме происходят
            следующие изменения:
          </em>
        </p>
        <p>
          <em>
            а) конечная согласная прилагательного удваивается, если ей предшествует ударная гласная,
            например:
          </em>
          <br />
          big — bigger — the biggest
          <br />
          большой — больше — самый большой
        </p>
        <p>
          <em>б) конечное -y заменяется на -i, если перед ним стоит согласная, например:</em>
          <br />
          easy — easier — the easiest
          <br />
          легкий — легче — самый легкий
        </p>
        <p>
          <em>
            в) если прилагательное оканчивается на -e, то прибавляется только -r и -st, например:
          </em>
          <br />
          large — larger — the largest
          <br />
          большой — больше — самый большой
        </p>
      </Group>
      <Group>
        <p>Переходим к следующей группе новых слов:</p>
        <VocabList
          items={[
            { en: "enough", ru: "достаточно" },
            { en: "light", ru: "светлый, легкий" },
            { en: "dark", ru: "темный" },
            { en: "heavy", ru: "тяжёлый" },
            { en: "strange", ru: "странный, чужой" },
            { en: "wide", ru: "широкий" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Ещё раз произнесите эти слова и постарайтесь самостоятельно перевести их на русский язык:
        </p>
        <VocabList
          items={[
            { en: "dark", ru: "темный" },
            { en: "strange", ru: "странный, чужой" },
            { en: "wide", ru: "широкий" },
            { en: "light", ru: "светлый, легкий" },
            { en: "heavy", ru: "тяжёлый" },
            { en: "enough", ru: "достаточно" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Понаблюдаем за употреблением этих слов в предложениях. Прочтите их вслух, следя за
          переводом.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "Are there enough lamps?", ru: "Ламп достаточно?" },
            { en: "This is a light room.", ru: "Это светлая комната." },
            { en: "December has dark days.", ru: "В декабре дни темные." },
            { en: "The bookcase is heavy.", ru: "(Этот) Книжный шкаф тяжёлый." },
            {
              en: "My parents’ chairs are light.",
              ru: "Стулья моих родителей легкие.",
            },
            { en: "It was a strange accident.", ru: "Это был странный случай." },
            { en: "We live on a wide street.", ru: "Мы живем на широкой улице." },
          ]}
        />
      </Group>
      <Group>
        <p>Заполните пропуски в английских предложениях и прочитайте их вслух:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Она купила легкое пальто.", en: "She bought a {{light}} coat." },
            {
              ru: "Я не могу читать в тёмной комнате.",
              en: "I can’t read in a {{dark}} room.",
            },
            { ru: "У него широкая машина.", en: "He has a {{wide}} car." },
            {
              ru: "Этого достаточно на один день?",
              en: "Is this {{enough}} for one day?",
            },
            {
              ru: "Ты прочитал ту странную книгу?",
              en: "Have you read that {{strange}} book?",
            },
            { ru: "Небо было очень ясное.", en: "The sky was very {{light}}." },
            {
              ru: "Эти часы слишком тяжёлые для меня.",
              en: "This clock is too {{heavy}} for me.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Проверим теперь, как Вы запомнили все слова. Переведите с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "тяжёлый", en: "{{heavy}}" },
            { ru: "легкий", en: "{{light}}" },
            { ru: "чужой", en: "{{strange}}" },
            { ru: "тёмный", en: "{{dark}}" },
            { ru: "широкий", en: "{{wide}}" },
            { ru: "светлый", en: "{{light}}" },
            { ru: "достаточно", en: "{{enough}}" },
            { ru: "странный", en: "{{strange}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Многосложные прилагательные образуют формы сравнительной и превосходной степени с
            помощью вспомогательных слов <strong>more</strong> и <strong>most</strong>, которые
            являются сравнительной и превосходной степенями слов <strong>many</strong> и{" "}
            <strong>much</strong>. Обратите внимание, что форма превосходной степени в большинстве
            случаев употребляется с определенным артиклем <strong>the</strong>.
          </em>
        </p>
        <p>
          many — more — the most
          <br />
          много — больше — больше всего
          <br />
          much — more — the most
          <br />
          много — больше — больше всего
        </p>
        <p>
          Еще несколько примеров:
          <br />
          expensive — more expensive — the most expensive
          <br />
          difficult — more difficult — the most difficult
          <br />
          delicious — more delicious — the most delicious
          <br />
          beautiful — more beautiful — the most beautiful
        </p>
        <p>
          <em>
            Двусложные прилагательные составляют промежуточную группу. Некоторые из них образуют
            степени сравнения с помощью суффиксов -er и -est, другие - с помощью вспомогательных
            слов <strong>more</strong> и <strong>the most</strong>. Понаблюдаем за прилагательными,
            образующими степени сравнения с помощью суффиксов. В эту группу входят прилагательные,
            оканчивающиеся на согласную + -le, -er, -ow, -ure, -te, -y, или прилагательные с
            ударением на втором слоге.
          </em>
        </p>
        <p>Проанализируйте примеры и одновременно выучите новые прилагательные:</p>
        <table>
          <tbody>
            <tr>
              <td>ugly — уродливый</td>
              <td>uglier — уродливее</td>
              <td>the ugliest — уродливейший</td>
            </tr>
            <tr>
              <td>heavy — тяжёлый</td>
              <td>heavier — тяжелее</td>
              <td>the heaviest — тяжелейший</td>
            </tr>
            <tr>
              <td>simple — простой</td>
              <td>simpler — проще</td>
              <td>the simplest — простейший</td>
            </tr>
            <tr>
              <td>clever — умный, одарённый</td>
              <td>cleverer — умнее</td>
              <td>the cleverest — умнейший</td>
            </tr>
            <tr>
              <td>narrow — узкий, тесный</td>
              <td>narrower — уже</td>
              <td>the narrowest — самый узкий</td>
            </tr>
            <tr>
              <td>polite — вежливый</td>
              <td>politer — вежливее</td>
              <td>the politest — самый вежливый</td>
            </tr>
            <tr>
              <td>obscure — мрачный, неясный</td>
              <td>obscurer — мрачнее</td>
              <td>the obscurest — самый мрачный</td>
            </tr>
          </tbody>
        </table>
      </Group>
      <Group>
        <p>
          Для лучшего запоминания разных форм образования степеней сравнения прилагательных выполним
          упражнения с ними. Заполните пропуски в английских предложениях:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Ее сестра милее.", en: "Her sister is {{nicer}}." },
            { ru: "Это самый короткий путь?", en: "Is this the {{shortest}} way?" },
            { ru: "Твоя машина дороже.", en: "Your car is {{more}} expensive." },
            { ru: "Эта книга легче?", en: "Is this book {{easier}}?" },
            {
              ru: "Это самая трудная песня.",
              en: "This is the {{most}} difficult song.",
            },
            { ru: "Его стакан полнее.", en: "His glass is {{fuller}}." },
            { ru: "Это был самый солнечный день.", en: "This was the sunniest day." },
            {
              ru: "Ты можешь приехать более ранним поездом?",
              en: "Can you come by an {{earlier}} train?",
            },
            {
              ru: "Какая еда самая вкусная?",
              en: "What is the {{most}} delicious food?",
            },
            { ru: "Он старше тебя?", en: "Is he {{older}} than you?" },
            { ru: "У них самый чистый пол.", en: "They have the {{cleanest}} floor." },
            {
              ru: "Это самая печальная история.",
              en: "This is the {{saddest}} story.",
            },
            { ru: "Эти фрукты свежее.", en: "This fruit is {{fresher}}." },
            { ru: "Здесь улицы шире.", en: "The streets are {{wider}} here." },
            {
              ru: "Она самый способный ребенок.",
              en: "She is the {{cleverest}} child.",
            },
            {
              ru: "Это проще, чем ты думаешь.",
              en: "It is {{simpler}} than you think.",
            },
            {
              ru: "Эти дети самые вежливые?",
              en: "Are these children {{the politest}}?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Перейдем к новым глаголам. Все они неправильные. Запомните три их основные формы:</p>
        <table>
          <tbody>
            <tr>
              <td>to lose — потерять, упустить</td>
              <td>lost</td>
              <td>lost</td>
            </tr>
            <tr>
              <td>to grow — расти, становиться</td>
              <td>grew</td>
              <td>grown</td>
            </tr>
          </tbody>
        </table>
        <table>
          <tbody>
            <tr>
              <td>to meet — встречать</td>
              <td>met</td>
              <td>met</td>
            </tr>
            <tr>
              <td>to rise — восходить, вставать</td>
              <td>rose</td>
              <td>risen</td>
            </tr>
            <tr>
              <td>to shut — закрывать, захлопывать</td>
              <td>shut</td>
              <td>shut</td>
            </tr>
            <tr>
              <td>to spend — тратить, расходовать</td>
              <td>spent</td>
              <td>spent</td>
            </tr>
          </tbody>
        </table>
      </Group>
      <Group>
        <p>
          Рассмотрите примеры их употребления. Читайте предложения вслух и следите за русским
          переводом:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "She has lost her purse.", ru: "Она потеряла свой кошелек." },
            { en: "His beard grew fast.", ru: "Его борода росла быстро." },
            { en: "We have met before.", ru: "Мы встречались раньше." },
            { en: "The sun rose at seven.", ru: "Солнце взошло в семь." },
            { en: "It was growing dark.", ru: "Становилось темно." },
            { en: "What time did you rise?", ru: "В котором часу ты встал?" },
            { en: "Shut the door, please.", ru: "Закрой, пожалуйста, дверь." },
            { en: "She shut her eyes.", ru: "Она закрыла (свои) глаза." },
            { en: "You have grown a lot.", ru: "Ты очень вырос." },
            {
              en: "We spent that week in Russia.",
              ru: "Ту неделю мы провели в России.",
            },
            {
              en: "The plane rose into a blue sky.",
              ru: "Самолет поднялся в голубое небо.",
            },
            { en: "I have spent all my money.", ru: "Я истратил все свои деньги." },
            { en: "We lost the keys yesterday.", ru: "Мы вчера потеряли (эти) ключи." },
            { en: "He met her in the street.", ru: "Он встретил её на улице." },
            { en: "Have they risen yet?", ru: "Они уже встали?" },
            { en: "She shut the window.", ru: "Она захлопнула (это) окно." },
            { en: "Where did you spend the day?", ru: "Где ты провел (этот) день?" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Чтобы лучше запомнить новые глаголы, выполните упражнение с ними. На месте пропусков
          вставьте нужную временную форму глаголов:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Они встретились в магазине.", en: "They {{met}} in a shop." },
            { ru: "Ты закрыл дверь?", en: "Have you {{shut}} the door?" },
            { ru: "Она потеряла свой билет.", en: "She {{lost}} her ticket." },
            { ru: "Трава не очень выросла.", en: "The grass hasn’t {{grown}} much." },
            { ru: "Я встал со своего стула.", en: "I {{rose}} from my chair." },
            { ru: "Ты всё истратил?", en: "Have you {{spent}} it all?" },
            {
              ru: "Мы всегда встречались в офисе.",
              en: "We always {{met}} at the office.",
            },
            {
              ru: "Они закрыли окна, прежде чем ушли.",
              en: "They {{shut}} the windows before they left.",
            },
            { ru: "Она всё потеряла.", en: "She has {{lost}} everything." },
            { ru: "Его волосы стали тёмными.", en: "His hair {{grew}} dark." },
            { ru: "Уже взошёл месяц.", en: "The moon has {{risen}} already." },
            {
              ru: "Они много истратили в тот день.",
              en: "They {{spent}} a lot that day.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Заканчивая урок, ознакомимся с английскими конструкциями, которые употребляются для
          выражения сравнения.
        </p>
        <VocabList
          items={[
            { en: "as...as", ru: "такой ..., как...; так..., как..." },
            { en: "not so...as", ru: "не такой..., как...; не так ..., как..." },
          ]}
        />
        <p>Например:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "My car is as expensive as yours.",
              ru: "Моя машина такая же дорогая, как и твоя.",
            },
            { en: "He is not so old as I am.", ru: "Он не такой старый, как я." },
            {
              en: "They are as good in it as you are.",
              ru: "Они в этом так же хороши, как и вы.",
            },
            {
              en: "This apple is not so sweet as that one.",
              ru: "Это яблоко не такое сладкое, как то.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Повторим ещё раз известную нам конструкцию с <strong>than</strong> <em>чем</em>:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The desk is heavier than the chair.",
              ru: "(Этот) Письменный стол тяжелее, чем (этот) стул. (или: (Этот) Письменный стол тяжелее (этого) стула.)",
            },
            {
              en: "He is taller than his father.",
              ru: "Он выше, чем его отец. (или: Он выше своего отца.)",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Перед тем, как приступать к домашнему заданию, выполните упражнение, обобщающее
          грамматический материал этого урока. Если Вы легко справились с ним, смело приступайте к
          новому материалу. Переведите с русского на английский:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Мы встретились у мясника.", en: "{{We met at the butcher’s.}}" },
            {
              ru: "(Эта) Гостиница не такая некрасивая, как (этот) офис.",
              en: "{{The hotel is not so ugly as the office.}}",
            },
            { ru: "Эти апельсины свежие?", en: "{{Are these oranges fresh?}}" },
            {
              ru: "Я помню, что это был прекрасный день.",
              en: "{{I remember it was a beautiful day.}}",
            },
            {
              ru: "Они спали во время перерыва.",
              en: "{{They slept during the break.}}",
            },
            { ru: "Это более приятный цвет.", en: "{{This is a nicer colour.}}" },
            {
              ru: "Я буду очень рад, если это случится.",
              en: "{{I shall be glad if it happens.}}",
            },
            { ru: "Микроавтобус кондитера шире.", en: "{{The baker’s van is wider.}}" },
            {
              ru: "Тебе понравился матч вчера?",
              en: "{{Did you enjoy the match yesterday?}}",
            },
            { ru: "Банкноты очень легкие.", en: "{{Bills are very light.}}" },
            {
              ru: "Я думаю, что ты истратил достаточно денег.",
              en: "{{I think you have spent enough money.}}",
            },
            {
              ru: "Она вернула письмо своих друзей.",
              en: "{{She has returned her friends’ letter.}}",
            },
            { ru: "Ещё не стемнело.", en: "{{It has not become dark yet.}}" },
            {
              ru: "(Этот) Владелец овощного магазина продает груши.",
              en: "{{The greengrocer sells pears.}}",
            },
            {
              ru: "Это был самый красивый восход солнца.",
              en: "{{It was the most beautiful sunrise.}}",
            },
            {
              ru: "Ваша домашняя работа проще нашей.",
              en: "{{Your homework is simpler than ours.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Как всегда, в заключение выполним упражнение на произношение (читаем построчно):</p>
        <p>
          fresh — spend — remember — when — then
          <br />
          glad — sad — bad — van
          <br />
          grow — grocer — old — know — go
          <br />
          rise — arrival — wide — behind — five
        </p>
      </Group>
    </>
  );
}
