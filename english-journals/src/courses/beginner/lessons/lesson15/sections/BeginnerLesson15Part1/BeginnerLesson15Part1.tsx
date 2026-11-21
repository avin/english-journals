import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson15Part1() {
  return (
    <>
      <h2>УРОК 15. ЧАСТЬ ПЕРВАЯ</h2>
      <Group>
        <p>
          Выучите новые слова. Тщательно работайте над их произношением и старайтесь запомнить
          перевод.
        </p>
        <VocabList
          items={[
            { en: "bill", ru: "счёт, банкнота" },
            { en: "change", ru: "обмен, мелочь" },
            { en: "library", ru: "библиотека" },
            { en: "colour", ru: "цвет" },
            { en: "fruit", ru: "фрукт, фрукты" },
            { en: "neighbour", ru: "сосед" },
            { en: "pear", ru: "груша" },
            { en: "grape", ru: "виноград, (одна ягода)" },
            { en: "orange", ru: "апельсин, апельсиновый" },
            { en: "break", ru: "перерыв" },
            { en: "grass", ru: "трава" },
            { en: "food", ru: "еда, пища, продукты" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь повторите их в другой последовательности. Читайте каждое слово несколько раз,
          отрабатывая правильное произношение.
        </p>
        <VocabList
          items={[
            { en: "fruit", ru: "фрукт" },
            { en: "grape", ru: "виноград, (одна ягода)" },
            { en: "grass", ru: "трава" },
            { en: "bill", ru: "счёт, банкнота" },
            { en: "library", ru: "библиотека" },
            { en: "colour", ru: "цвет" },
            { en: "break", ru: "перерыв" },
            { en: "food", ru: "еда, пища, продукты" },
            { en: "orange", ru: "апельсин, апельсиновый" },
            { en: "pear", ru: "груша" },
            { en: "neighbour", ru: "сосед" },
            { en: "change", ru: "обмен" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь проследим за употреблением этих слов в предложениях. Обратите внимание на русский
          перевод, работайте над произношением:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "We buy food every day.", ru: "Каждый день мы покупаем продукты." },
            { en: "These pears are sweet.", ru: "Эти груши сладкие." },
            {
              en: "There is a change in the weather.",
              ru: "Погода меняется. (досл.: В погоде есть изменение.)",
            },
            { en: "Grapes are delicious.", ru: "Виноград вкусный." },
            {
              en: "Give me the bill, please.",
              ru: "Дай мне, пожалуйста, (этот) счёт.",
            },
            { en: "What colour is her coat?", ru: "Какого цвета её пальто?" },
            { en: "There are two breaks.", ru: "Два перерыва." },
            {
              en: "Taste one of those oranges.",
              ru: "Попробуй один из тех апельсинов.",
            },
            {
              en: "Have you seen your new neighbours yet?",
              ru: "Ты видел уже своих новых соседей?",
            },
            { en: "They eat much fruit.", ru: "Они едят много фруктов." },
            { en: "There is grass in our garden.", ru: "В нашем саду есть трава." },
            {
              en: "Is the library open all day?",
              ru: "Библиотека открыта целый день?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Заполните пропуски в английских предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "В твоём кошельке много банкнот?",
              en: "Are there many {{bills}} in your purse?",
            },
            {
              ru: "В прошлом году они продавали фрукты.",
              en: "They sold {{fruit}} last year.",
            },
            { ru: "Апельсины дорогие?", en: "Are {{oranges}} expensive?" },
            {
              ru: "Оранжевый - красивый цвет.",
              en: "{{Orange}} is a nice {{colour}}.",
            },
            { ru: "Мы оставили продукты (еду).", en: "We have left the {{food}}." },
            { ru: "Изменений немного.", en: "There isn’t much {{change}}." },
            { ru: "У Вас хорошие соседи?", en: "Do you have nice {{neighbours}}?" },
            { ru: "Мне не нравятся груши.", en: "I don’t like {{pears}}." },
            { ru: "У нас был долгий перерыв.", en: "We had a long {{break}}." },
            {
              ru: "Вы можете мне указать (рассказать) дорогу к (этой) библиотеке?",
              en: "Can you tell me the way to the {{library}}?",
            },
            { ru: "Она съела много винограда.", en: "She ate a lot of {{grapes}}." },
            {
              ru: "Эта трава бывает иногда коричневой.",
              en: "This {{grass}} is sometimes brown.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Надеемся, что Вы уже владеете новыми словами и без особых трудностей справитесь с их
          переводом с русского языка на английский:
        </p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "библиотека", en: "{{library}}" },
            { ru: "трава", en: "{{grass}}" },
            { ru: "перерыв", en: "{{break}}" },
            { ru: "фрукт, фрукты", en: "{{fruit}}" },
            { ru: "пища, продукты", en: "{{food}}" },
            { ru: "сосед", en: "{{neighbour}}" },
            { ru: "обмен, мелочь", en: "{{change}}" },
            { ru: "груша", en: "{{pear}}" },
            { ru: "апельсин", en: "{{orange}}" },
            { ru: "цвет", en: "{{colour}}" },
            { ru: "счёт, банкнота", en: "{{bill}}" },
            { ru: "виноград, (одна ягода)", en: "{{grape}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь остановимся на образовании{" "}
          <strong>простого прошедшего времени (Past Simple)</strong>.
        </p>
        <p>
          <em>
            Форма большинства глаголов в простом прошедшем времени одинакова для всех лиц; исключение — to be: was и were. Например:
          </em>
        </p>
        <p>
          I <strong>walked</strong> — we <strong>walked</strong> — I <strong>sent</strong> — we{" "}
          <strong>sent</strong>
          <br />
          she <strong>walked</strong> — they <strong>walked</strong> — he <strong>sent</strong> —
          you <strong>sent</strong>
        </p>
      </Group>
      <Group>
        <p>
          <em>
            Если глагол оканчивается в инфинитиве на -e, то при образовании простого прошедшего
            времени к нему добавляется только -d (вместо -ed), например:
          </em>
          <br />
          to change — the weather changed
        </p>
        <p>
          <em>
            Конечная согласная, перед которой стоит одна краткая гласная под ударением, удваивается
            при добавлении окончания -ed, например:
          </em>
          <br />
          to stop — he stopped
        </p>
        <p>
          <em>Сравните:</em>
          <br />
          to visit — we visited (гласная перед t не стоит под ударением)
          <br />
          to look — they looked (перед k стоят две гласные)
        </p>
        <p>
          <em>
            Если неопределённая форма глагола оканчивается на -y, перед которым стоит согласная, то
            при образовании формы простого прошедшего времени y меняется на i, и затем к глаголу
            прибавляется окончание -ed, например:
          </em>
          <br />
          to worry — she worried
        </p>
        <p>
          <em>Для сравнения:</em>
          <br />
          to stay — they stayed (перед y стоит гласная)
        </p>
      </Group>

      <Group>
        <p>Перед Вами еще шесть новых слов. Произнесите их вслух и запомните русский перевод:</p>
        <VocabList
          items={[
            { en: "glad", ru: "радостный, веселый, довольный" },
            { en: "sad", ru: "печальный, грустный" },
            { en: "beautiful", ru: "прекрасный, красивый" },
            { en: "ugly", ru: "уродливый, некрасивый" },
            { en: "fresh", ru: "свежий" },
            { en: "during", ru: "во время, в течение" },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь поупражняйтесь в произношении, читая слова в другой последовательности:</p>
        <VocabList
          items={[
            { en: "beautiful", ru: "прекрасный" },
            { en: "during", ru: "во время, в течение" },
            { en: "sad", ru: "печальный, грустный" },
            { en: "fresh", ru: "свежий" },
            { en: "glad", ru: "радостный, веселый, довольный" },
            { en: "ugly", ru: "уродливый, некрасивый, безобразный" },
          ]}
        />
      </Group>
      <Group>
        <p>Употребим новые слова в предложениях. Читайте, обращая внимание на перевод.</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "These are beautiful flowers.", ru: "Это красивые цветы." },
            { en: "We worked during the night.", ru: "Мы работали в течение ночи." },
            { en: "It was a sad day.", ru: "Это был печальный день." },
            { en: "Are these vegetables fresh?", ru: "Эти овощи свежие?" },
            { en: "I am glad you are ready.", ru: "Я рад, что ты готов." },
            {
              en: "The hotel is an ugly building.",
              ru: "(Эта) Гостиница - уродливое здание.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Не забывая о работе над произношением, используйте новые слова в английских предложениях,
          заполнив ими пропуски.
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Мне нравятся свежие фрукты.", en: "I like {{fresh}} fruit." },
            {
              ru: "Что ты делал (этим) вечером?",
              en: "What did you do {{during}} the evening?",
            },
            {
              ru: "Ты думаешь, что он некрасивый?",
              en: "Do you think he is {{ugly}}?",
            },
            { ru: "Он был рад, что я была там.", en: "He was {{glad}} I was there." },
            { ru: "Почему ты печален?", en: "Why are you {{sad}}?" },
            { ru: "Это красивая картина.", en: "This is a {{beautiful}} picture." },
          ]}
        />
      </Group>
      <Group>
        <p>Эти слова Вы уже выучили. Переведите с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "печальный, грустный", en: "{{sad}}" },
            { ru: "веселый, довольный", en: "{{glad}}" },
            { ru: "уродливый, безобразный", en: "{{ugly}}" },
            { ru: "свежий", en: "{{fresh}}" },
            { ru: "во время, в течение", en: "{{during}}" },
            { ru: "красивый", en: "{{beautiful}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Окончание <strong>-ed</strong> глаголов в простом прошедшем времени произносится тремя
            способами:
          </em>
        </p>
        <p>
          <em>
            1. Как <span data-transcription>[t]</span> после глухих согласных, например:
          </em>
          <br />
          talked — walked — liked
        </p>
        <p>
          <em>
            2. Как <span data-transcription>[d]</span> после гласной или других звонких согласных,
            например:
          </em>
          <br />
          opened — lived — stayed
        </p>
        <p>
          <em>
            3. Как <span data-transcription>[id]</span> после t или d:
          </em>
          <br />
          wanted — visited — waited
        </p>
      </Group>
      <Group>
        <p>
          Теперь запомним ещё несколько новых глаголов. Прочитайте вслух три их формы и запомните
          перевод:
        </p>
        <table>
          <tbody>
            <tr>
              <td>to sleep — спать</td>
              <td>slept</td>
              <td>slept</td>
            </tr>
            <tr>
              <td>to enjoy — наслаждаться, нравиться, получать удовольствие</td>
              <td>enjoyed</td>
              <td>enjoyed</td>
            </tr>
            <tr>
              <td>to remember — помнить</td>
              <td>remembered</td>
              <td>remembered</td>
            </tr>
            <tr>
              <td>to change — менять(ся), разменять</td>
              <td>changed</td>
              <td>changed</td>
            </tr>
            <tr>
              <td>to return — возвращаться</td>
              <td>returned</td>
              <td>returned</td>
            </tr>
            <tr>
              <td>to become — становиться</td>
              <td>became</td>
              <td>become</td>
            </tr>
            <tr>
              <td>to happen — случаться, происходить</td>
              <td>happened</td>
              <td>happened</td>
            </tr>
          </tbody>
        </table>
      </Group>
      <Group>
        <p>
          А теперь примеры с их употреблением. Как всегда, читайте вслух, обращая внимание на
          русский перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I slept four hours.", ru: "Я спал четыре часа." },
            { en: "We have enjoyed this day.", ru: "Нам понравился этот день." },
            { en: "She remembered the match.", ru: "Она помнила (этот) матч." },
            { en: "You have changed.", ru: "Вы изменились." },
            {
              en: "Can you change this bill?",
              ru: "Ты можешь разменять эту банкноту?",
            },
            { en: "They returned before six.", ru: "Они вернулись до шести." },
            { en: "The grass has become brown.", ru: "(Эта) Трава стала коричневой." },
            { en: "What happened yesterday?", ru: "Что случилось вчера?" },
            { en: "I haven’t slept for two days.", ru: "Я не спал два дня." },
            { en: "He enjoyed the book.", ru: "Ему понравилась (эта) книга." },
            {
              en: "The weather soon changed.",
              ru: "Погода в скором времени изменилась.",
            },
            {
              en: "We have returned the books to the library.",
              ru: "Мы вернули (эти) книги в библиотеку.",
            },
            { en: "He became rich.", ru: "Он стал богатым." },
            { en: "An accident has happened.", ru: "Произошёл несчастный случай." },
          ]}
        />
      </Group>
      <Group>
        <p>Вставьте глаголы в английские предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Небо стало голубым.", en: "The sky has {{become}} blue." },
            { ru: "Она разменяла две банкноты.", en: "She {{changed}} two bills." },
            { ru: "Он спал на полу.", en: "He {{slept}} on the floor." },
            {
              ru: "Что случилось во время (этого) матча?",
              en: "What {{happened}} during the match?",
            },
            { ru: "Она вернулась.", en: "She has {{returned}}." },
            {
              ru: "Они радовались осеннему солнцу.",
              en: "They {{enjoyed}} the autumn sun.",
            },
            { ru: "Ты помнишь тот день?", en: "Do you {{remember}} that day?" },
            {
              ru: "На прошлой неделе он стал отцом.",
              en: "He {{became}} a father last week.",
            },
            { ru: "Вы сменили этот костюм?", en: "Have you {{changed}} this suit?" },
            { ru: "Она еще не сделала этого.", en: "She hasn’t {{done}} it yet." },
            { ru: "Что случилось?", en: "What {{happened}}?" },
            {
              ru: "Ты поздно вернул эту книгу.",
              en: "You {{returned}} this book late.",
            },
            {
              ru: "У Вас был приятный вечер? (Вам понравился вечер?)",
              en: "Have you {{enjoyed}} the evening?",
            },
            { ru: "Мы всё запомнили.", en: "We have {{remembered}} everything." },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>Простое прошедшее время</strong> используется для обозначения действия, которое
          произошло в прошлом; причем период времени, в котором оно произошло, уже закончился.
        </p>
        <p>
          Для указания времени совершения действия в предложении часто употребляются обстоятельства
          времени:
          <br />
          <strong>last week — 2 days ago — in 1956 — yesterday</strong>
        </p>
        <p>
          Эта временная форма сообщает о событии в завершённом прошлом.
          Например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "A bad accident happened yesterday.",
              ru: "Вчера произошёл несчастный случай.",
            },
            {
              en: "I bought this coat last week.",
              ru: "Я купил это пальто на прошлой неделе.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Английское слово <strong>if</strong> можно перевести на русский язык следующим образом:
            <br />
            1. Как <strong>если</strong>, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Don’t leave the door open if you go out.",
              ru: "Не оставляй дверь открытой, если уходишь.",
            },
            {
              en: "If you go out I will go with you.",
              ru: "Если ты уходишь, я пойду с тобой.",
            },
          ]}
        />
        <p>
          <em>
            2. Как частицу <strong>ли</strong>, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[{ en: "I don’t know if he will come.", ru: "Я не знаю, придет ли он." }]}
        />
        <p>
          <em>
            В первом случае, как и после союзов{" "}
            <strong>when, as soon as, before, after, till, until</strong>, после союза{" "}
            <strong>if</strong> в придаточном условном предложении вместо будущего времени
            употребляется настоящее.
          </em>
        </p>
        <p>
          <em>
            Во втором случае <strong>if</strong> вводит косвенный вопрос; для будущего действия в нём возможно <strong>will</strong>.
          </em>
        </p>
      </Group>
      <Group>
        <p>
          <em>
            В английском языке некоторые притяжательные формы существительных превратились в
            устойчивые выражения и утратили свое первоначальное значение принадлежности:
          </em>
        </p>
        <VocabList
          items={[
            { en: "hairdresser’s", ru: "парикмахерская" },
            { en: "greengrocer’s", ru: "овощной магазин" },
            { en: "at the baker’s", ru: "у кондитера, в кондитерской, в булочной" },
            { en: "at my brother’s", ru: "у моего брата" },
          ]}
        />
        <p>
          <em>Например:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "We buy bread at the baker’s.", ru: "Мы покупаем хлеб в булочной." },
            { en: "I saw him at my brother’s.", ru: "Я видел его у моего брата." },
            {
              en: "Have you ever been to St.John’s?",
              ru: "Ты когда-нибудь бывал в соборе Св. Джона?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Произношение -’s сходно с произношением окончаний правильных форм множественного числа,
            например:
          </em>
        </p>
        <p>
          1. Как <span data-transcription>[s]</span> оно произносится после глухой согласной, кроме свистящих и шипящих,
          например:
          <br />
          Jack’s books
          <br />
          Pat’s bicycle
        </p>
        <p>
          2. Как <span data-transcription>[z]</span> - после гласной или других звонких согласных,
          например:
          <br />
          Henry’s wrist-watch
          <br />
          my brother’s table
          <br />
          3. Как <span data-transcription>[ɪz]</span> — после свистящих и шипящих: the horse’s owner.
        </p>
      </Group>
    </>
  );
}
