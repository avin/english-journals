import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson20Part1() {
  return (
    <>
      <h2>УРОК 20. ЧАСТЬ ПЕРВАЯ</h2>
      <Group>
        <p>Познакомьтесь с новыми словами на тему "Уличное движение":</p>
        <VocabList
          items={[
            { en: "zebra crossing", ru: "переход («зебра»)" },
            { en: "traffic lights", ru: "светофор" },
            { en: "pedestrian", ru: "пешеход" },
            { en: "right of way", ru: "преимущество проезда (в дорожном движении)" },
            { en: "timetable", ru: "расписание" },
            { en: "cab", ru: "такси" },
            { en: "destination", ru: "цель путешествия, место назначения" },
            { en: "underground", ru: "метро" },
            { en: "witness", ru: "свидетель, очевидец" },
            { en: "ambulance", ru: "скорая помощь, машина скорой помощи" },
            { en: "onlookers", ru: "наблюдатели, зрители" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Повторите их в другой последовательности, работая над произношением и следя за русским
          переводом.
        </p>
        <VocabList
          items={[
            { en: "destination", ru: "цель путешествия, место назначения" },
            { en: "pedestrian", ru: "пешеход" },
            { en: "witness", ru: "свидетель, очевидец" },
            { en: "zebra crossing", ru: "переход («зебра»)" },
            { en: "underground", ru: "метро" },
            { en: "timetable", ru: "расписание" },
            { en: "traffic lights", ru: "светофор" },
            { en: "onlookers", ru: "наблюдатели, зрители" },
            { en: "ambulance", ru: "скорая помощь, машина скорой помощи" },
            { en: "cab", ru: "такси" },
            { en: "right of way", ru: "преимущество проезда (в дорожном движении)" },
          ]}
        />
      </Group>
      <Group>
        <p>Прочитайте вслух английские предложения, в которых употреблены новые слова:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "There were many witnesses of that accident.",
              ru: "Было много свидетелей того несчастного случая.",
            },
            {
              en: "A boy was taken to hospital in an ambulance.",
              ru: "(Какого-то) Мальчика отвезли в больницу в машине скорой помощи.",
            },
            {
              en: "The onlookers wanted to see everything.",
              ru: "Зрители хотели всё видеть.",
            },
            {
              en: "Even a zebra crossing can be dangerous.",
              ru: "Даже пешеходный переход может быть опасным.",
            },
            { en: "Aren’t there any traffic lights there?", ru: "Там нет светофора?" },
            {
              en: "Some pedestrians do not look well enough.",
              ru: "Некоторые пешеходы недостаточно хорошо смотрят.",
            },
            {
              en: "Sometimes we have to give right of way.",
              ru: "Иногда мы должны уступить дорогу.",
            },
            {
              en: "Where can I get a timetable?",
              ru: "Где я могу получить расписание?",
            },
            {
              en: "I took a cab to my destination.",
              ru: "Я взял такси до места назначения.",
            },
            { en: "It is faster by underground.", ru: "На метро быстрее." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Дополните английские предложения новыми словами. Не забывайте о работе над произношением:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Это расписание старое.", en: "This {{timetable}} is old." },
            { ru: "Было мало пешеходов.", en: "There were few {{pedestrians}}." },
            { ru: "Зрители вскоре ушли.", en: "The {{onlookers}} soon left." },
            {
              ru: "Пешеходные переходы используются не всеми.",
              en: "The {{zebra crossings}} are not used by everybody.",
            },
            {
              ru: "Светофоры были неисправны.",
              en: "The {{traffic lights}} were out of order.",
            },
            {
              ru: "Машина скорой помощи приехала слишком поздно.",
              en: "The {{ambulance}} came too late.",
            },
            { ru: "Я часто езжу на метро.", en: "I often go by {{underground}}." },
            { ru: "Не было свидетелей.", en: "There were no {{witnesses}}." },
            {
              ru: "Куда Вы едете? (досл.: Каково Ваше место назначения?)",
              en: "What is your {{destination}}?",
            },
            { ru: "У нас преимущество проезда?", en: "Do we have {{right of way}}?" },
          ]}
        />
      </Group>
      <Group>
        <p>Проверим, как Вы запомнили новые слова. Переведите с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "такси", en: "{{cab}}" },
            { ru: "наблюдатель, зритель", en: "{{onlooker}}" },
            { ru: "расписание", en: "{{timetable}}" },
            { ru: "метро", en: "{{underground}}" },
            { ru: "преимущество проезда", en: "{{right of way}}" },
            { ru: "цель путешествия", en: "{{destination}}" },
            { ru: "пешеходный переход", en: "{{zebra crossing}}" },
            { ru: "скорая помощь, машина скорой помощи", en: "{{ambulance}}" },
            { ru: "пешеход", en: "{{pedestrian}}" },
            { ru: "свидетель", en: "{{witness}}" },
            { ru: "светофор", en: "{{traffic lights}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Вернёмся к выражению принадлежности с помощью окончания -s. Это окончание присоединяется
            к существительным, обозначающим людей, например:
          </em>
        </p>
        <VocabList
          items={[
            { en: "Irena’s dog", ru: "собака Ирины" },
            { en: "father’s bicycle", ru: "велосипед отца" },
          ]}
        />
        <p>
          <em>
            С существительными, обозначающими предметы, также возможен оборот с предлогом{" "}
            <strong>of</strong>, например:
          </em>
        </p>
        <VocabList
          items={[
            { en: "the windows of the office", ru: "окна офиса" },
            { en: "the months of the year", ru: "месяцы года" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Представляем Вам следующую группу новых слов. Читайте вслух и старайтесь запомнить русские
          значения:
        </p>
        <VocabList
          items={[
            { en: "injured", ru: "раненый" },
            { en: "unconscious", ru: "бессознательный, без сознания" },
            { en: "mainly", ru: "главным образом, преимущественно" },
            { en: "in vain", ru: "напрасно, тщетно" },
            { en: "serious", ru: "серьёзный, важный" },
            { en: "necessary", ru: "необходимый" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Проследим за их употреблением на примерах. Не пренебрегайте работой над произношением. Это
          придаст Вам уверенности в разговоре по-английски:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Many labourers of that factory were injured.",
              ru: "Много рабочих той фабрики было ранено.",
            },
            {
              en: "Some of them were unconscious.",
              ru: "Некоторые из них были без сознания.",
            },
            {
              en: "John’s brother works mainly at night.",
              ru: "Брат Джона работает преимущественно ночью.",
            },
            { en: "We tried to help in vain.", ru: "Мы напрасно пытались помочь." },
            { en: "It was a serious accident.", ru: "Это был серьёзный несчастный случай." },
            { en: "She is too serious for me.", ru: "Она слишком серьёзна для меня." },
            {
              en: "What is necessary to do that?",
              ru: "Что необходимо, чтобы это сделать?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          И снова упражнение для самостоятельной работы. Заполните пропуски в английских
          предложениях. Прочтите предложения вслух.
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мы напрасно задавали вопросы.",
              en: "We asked questions {{in vain}}.",
            },
            {
              ru: "Они продают главным образом овощи.",
              en: "They sell {{mainly}} vegetables.",
            },
            {
              ru: "Нет необходимости идти туда.",
              en: "It is not {{necessary}} to go there.",
            },
            {
              ru: "Она уже два дня без сознания.",
              en: "She has been {{unconscious}} for two days now.",
            },
            {
              ru: "Мой отец задал серьёзный вопрос.",
              en: "My father asked a {{serious}} question.",
            },
            {
              ru: "Семеро пешеходов было ранено.",
              en: "Seven pedestrians were {{injured}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Конечно, Вам уже знакомы новые слова. Переведите с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "серьёзный, важный", en: "{{serious}}" },
            { ru: "главным образом, преимущественно", en: "{{mainly}}" },
            { ru: "раненый", en: "{{injured}}" },
            { ru: "бессознательный", en: "{{unconscious}}" },
            { ru: "напрасно, тщетно", en: "{{in vain}}" },
            { ru: "необходимый", en: "{{necessary}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Из английских числительных мы ещё не представили Вам <strong>ноль</strong> (нуль).
            Рассмотрим четыре случая его употребления. Прочитайте примеры вслух:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "1. Her telephone number is nine, o (oh), two, one.",
              ru: "Её номер телефона - 9 0 2 1.",
            },
          ]}
        />
        <p>
          <em>
            При назывании цифр ноль передается как <span data-transcription>[əʊ]</span>.
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "2. The result of the match is four nil.",
              ru: "Результат матча - четыре-ноль.",
            },
          ]}
        />
        <p>
          <em>
            При назывании спортивных результатов ноль передается как <strong>nil</strong>.
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[{ en: "3. It is six degrees below zero.", ru: "Шесть градусов ниже нуля." }]}
        />
        <p>
          <em>
            При назывании мер, в т.ч. температуры, ноль передается как <strong>zero</strong>.
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "4. Two minus two is zero.", ru: "Два минус два равно нулю." },
            {
              en: "All her work was for nought.",
              ru: "Вся её работа была напрасной.",
            },
          ]}
        />
        <p>
          <em>
            В математике употребляется <strong>zero</strong>. В британском английском также
            встречается <strong>nought</strong>. В литературных выражениях употребляются{" "}
            <strong>nought</strong> и <strong>naught</strong>. Оба слова произносятся{" "}
            <span data-transcription>[nɔːt]</span>.
          </em>
        </p>
        <p>
          <em>
            Сравните <strong>zero</strong> и британский вариант <strong>nought</strong>:
          </em>
        </p>
        <p>
          You have to write it with 6 zeros.
          <br />
          You have to write it with 6 noughts. (англ.)
        </p>
      </Group>
      <Group>
        <p>
          В предыдущих примерах Вы встретили новые слова, три из которых будут для Вас лёгкими, так
          как они похожи на русские аналоги. Пожалуйста, прочитайте их вслух для выработки
          правильного произношения (которое в сходных словах отличается от русского).
        </p>
        <VocabList
          items={[
            { en: "number", ru: "номер" },
            { en: "result", ru: "результат" },
            { en: "minus", ru: "минус" },
          ]}
        />
      </Group>
      <Group>
        <p>И еще два новых слова:</p>
        <VocabList
          items={[
            { en: "below", ru: "ниже, под, внизу" },
            { en: "degree", ru: "градус, степень" },
          ]}
        />
      </Group>
      <Group>
        <p>Вот примеры их употребления:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "They live below us.", ru: "Они живут под нами." },
            { en: "It’s there, below.", ru: "Это там, внизу." },
            { en: "He has a doctor’s degree.", ru: "У него степень доктора." },
            {
              en: "I like it only to some degree.",
              ru: "Мне нравится это только до некоторой степени.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Запомните новые глаголы в их трёх основных формах:</p>
        <p>
          <em>а) правильные</em>
        </p>
        <table>
          <tbody>
            <tr>
              <td>to prevent — предотвращать</td>
              <td>prevented</td>
              <td>prevented</td>
            </tr>
            <tr>
              <td>to direct — руководить</td>
              <td>directed</td>
              <td>directed</td>
            </tr>
            <tr>
              <td>to cause — быть поводом, вызывать</td>
              <td>caused</td>
              <td>caused</td>
            </tr>
            <tr>
              <td>to travel — путешествовать</td>
              <td>travelled</td>
              <td>travelled</td>
            </tr>
          </tbody>
        </table>
        <p>
          <em>б) неправильные</em>
        </p>
        <table>
          <tbody>
            <tr>
              <td>to run over — переехать</td>
              <td>ran over</td>
              <td>run over</td>
            </tr>
            <tr>
              <td>to hit — ударять, попадать</td>
              <td>hit</td>
              <td>hit</td>
            </tr>
          </tbody>
        </table>
      </Group>
      <Group>
        <p>Познакомьтесь с их употреблением в предложениях. Читайте вслух, следя за переводом:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I could not prevent the accident.",
              ru: "Я не мог предотвратить (этот) несчастный случай.",
            },
            {
              en: "A boy was run over by a car.",
              ru: "Мальчика переехал автомобиль.",
            },
            {
              en: "The car hit him on a zebra crossing.",
              ru: "Машина ударила его на переходе («зебре»).",
            },
            {
              en: "Nobody knows what caused the accident.",
              ru: "Никто не знает, что вызвало несчастный случай.",
            },
            {
              en: "A policeman directed the traffic.",
              ru: "Полицейский руководил движением.",
            },
            {
              en: "Have you ever travelled in Russia?",
              ru: "Ты когда-нибудь путешествовала по России?",
            },
            { en: "The bus hit the building.", ru: "Автобус врезался в здание." },
            { en: "He often hits other cars.", ru: "Он часто ударяет другие машины." },
            {
              en: "The snow has caused a lot of accidents.",
              ru: "Снег вызвал много несчастных случаев.",
            },
            {
              en: "They travelled for six days.",
              ru: "Они путешествовали шесть дней.",
            },
            { en: "We have prevented a strike.", ru: "Мы предотвратили забастовку." },
            {
              en: "I ran over a cat last night.",
              ru: "Прошлой ночью я переехал кота.",
            },
            {
              en: "I think we have hit something.",
              ru: "Я думаю, что мы во что-то ударились.",
            },
            { en: "What caused their departure?", ru: "Что вызвало их отъезд?" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Существует три способа употребления в предложении вопросительных местоимений{" "}
            <strong>who, which</strong>.
          </em>
        </p>
        <p>
          <em>
            1. Если в вопросе речь идет о каком-либо лице, то возможны следующие варианты
            вопросительных предложений.
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "а) Who is that girl?", ru: "Кто та девушка?" },
            { en: "б) What man did you meet?", ru: "Какого мужчину ты встретил?" },
          ]}
        />
        <p>
          <em>
            (<strong>Who</strong> употребляется самостоятельно и имеет значение кто. Здесь
            местоимение <strong>what</strong> в сочетании с существительным переводится как какой,
            который.)
          </em>
        </p>
        <p>
          <em>
            2. Спрашивая о неодушевленном предмете, употребляем <strong>what</strong>.
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "а) What are you doing?", ru: "Что вы делаете?" },
            { en: "б) What music do you like?", ru: "Какая музыка вам нравится?" },
          ]}
        />
        <p>
          <em>
            (<strong>What</strong> употребляется самостоятельно и имеет значение что. В сочетании с
            существительным местоимение <strong>what</strong> переводится как какой).
          </em>
        </p>
        <p>
          <em>
            3. Если речь идет о выборе лица или предмета из конкретно названной группы, во всех
            случаях употребляется вопросительное местоимение <strong>which</strong> который, какой,
            кто, что.
          </em>
        </p>
        <p>Например:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Which of these boys is your son?",
              ru: "Кто из этих мальчиков ваш сын?",
            },
            {
              en: "Which girl is taller, Jane or Mary?",
              ru: "Какая девочка выше, Джейн или Мэри?",
            },
            {
              en: "Which car is faster, his or yours?",
              ru: "Какая (чья) машина быстрее, его или ваша?",
            },
            {
              en: "Which is the cheapest of these radios?",
              ru: "Какой из этих радиоприемников самый дешёвый?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            И ещё одно правило, связанное с употреблением вопросительных местоимений и образованием
            вопросительных предложений.
          </em>
        </p>
        <p>
          Если нужно поставить вопрос к подлежащему, то вопросительное слово ставится на первое
          место, а глагол следует за ним без вспомогательного do; другие вспомогательные глаголы
          сохраняются.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "Who comes today?", ru: "Кто приходит сегодня?" },
            {
              en: "What came with the post yesterday?",
              ru: "Что пришло с почтой вчера?",
            },
            {
              en: "Which of you went to the cinema this morning?",
              ru: "Кто из Вас ходил в кино сегодня утром?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Вы уже встречали раньше вопросительные предложения такого типа. В этом уроке их будет
            больше. Проанализируйте употребление в них вопросительных местоимений самостоятельно.
          </em>
        </p>
        <p>
          Заполните пропуски в английских предложениях соответствующими вопросительными
          местоимениями. Не забывайте о работе над произношением.
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Какой вид фруктов тебе нравится?",
              en: "{{What}} kind of fruit do you like?",
            },
            {
              ru: "Кто этот мужчина в коричневом пальто?",
              en: "{{Who}} is this man in the brown coat?",
            },
            {
              ru: "Кто старше: твой брат или твоя сестра?",
              en: "{{Which}} is older, your brother or your sister?",
            },
            {
              ru: "Что (принадлежит) Джону: пальто или шляпа?",
              en: "{{Which}} is John’s, the coat or the hat?",
            },
            {
              ru: "Кто был убит в том несчастном случае?",
              en: "{{Who}} was killed in that accident?",
            },
            {
              ru: "Каких друзей ты часто посещаешь?",
              en: "{{What}} friends do you often visit?",
            },
            { ru: "Что ты делаешь?", en: "{{What}} are you doing?" },
            {
              ru: "(Какая) Чья страна красивее: твоя или моя?",
              en: "{{Which}} country is more beautiful, yours or mine?",
            },
            {
              ru: "Какой из этих домов внизу самый старый?",
              en: "{{Which}} is the oldest of these houses below?",
            },
            {
              ru: "Какая из этих девушек самая умная?",
              en: "{{Which}} of these girls is the cleverest?",
            },
            {
              ru: "Какие животные живут на деревьях?",
              en: "{{What}} animals live in trees?",
            },
            {
              ru: "Какому рабочему не нравится повышение?",
              en: "{{What}} labourer doesn’t like a raise?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Переведите предложения с русского на английский, употребляя вопросительные местоимения:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Какая из этих улиц самая короткая?",
              en: "{{Which is the shortest of these streets?}}",
            },
            {
              ru: "Кто из этих людей богаче?",
              en: "{{Which of these people are richer?}}",
            },
            { ru: "Что ты пишешь?", en: "{{What are you writing?}}" },
            { ru: "Кто твои коллеги?", en: "{{Who are your colleagues?}}" },
            {
              ru: "Какое животное тяжелее: лошадь или кот?",
              en: "{{Which animal is heavier, a horse or a cat?}}",
            },
            {
              ru: "Который из мужчин (или какой из мужчин) твой отец: пекарь или мясник?",
              en: "{{Which man is your father, the baker or the butcher?}}",
            },
            {
              ru: "Какие овощи теперь дешёвые?",
              en: "{{What vegetables are cheap now?}}",
            },
            {
              ru: "Какой клиент недоволен?",
              en: "{{What customer is not satisfied?}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>Возвратимся к теме страдательного залога. Вот примеры, в которых конструкция:</em>
        </p>
        <p>
          форма <strong>to be</strong> + причастие прошедшего времени
        </p>
        <p>
          <em>может описывать состояние.</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "We are tired.", ru: "Мы устали (досл.: уставшие)." },
            { en: "That shop is closed.", ru: "Тот магазин закрыт." },
            { en: "The table is made of wood.", ru: "Стол сделан из дерева." },
            { en: "This seat is taken.", ru: "Это место занято." },
            { en: "It is known to everybody.", ru: "Это известно каждому." },
          ]}
        />
        <p>
          <em>
            В этих примерах конструкция описывает состояние; причастие может выполнять функцию
            прилагательного. В другом контексте подобная форма может описывать действие в
            страдательном залоге.
          </em>
        </p>
      </Group>
      <Group>
        <p>
          Последнее упражнение этой части содержит весь новый материал 20 урока. Переведите с
          русского языка на английский, не забывая о произношении:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Эти свидетели видели несчастный случай лучше всего.",
              en: "{{These witnesses saw the accident best.}}",
            },
            {
              ru: "Было 5 градусов ниже нуля.",
              en: "{{It was five degrees below zero.}}",
            },
            { ru: "Я вижу дверь гостиницы.", en: "{{I see the door of the hotel.}}" },
            { ru: "Это велосипед Джеймса?", en: "{{Is this James’ bicycle?}}" },
            {
              ru: "Кто из пешеходов это видел?",
              en: "{{Which of the pedestrians has seen it?}}",
            },
            {
              ru: "Каков результат матча?",
              en: "{{What is the result of the match?}}",
            },
            {
              ru: "Необходимо предотвратить эти вещи.",
              en: "{{It is necessary to prevent these things.}}",
            },
            {
              ru: "Какая из машин скорой помощи приехала первой?",
              en: "{{Which of the ambulances came first?}}",
            },
            {
              ru: "Мы путешествовали к нашему месту назначения.",
              en: "{{We travelled to our destination.}}",
            },
            {
              ru: "Мой номер - 19-05-20.",
              en: "{{My number is one nine o five two o.}}",
            },
            {
              ru: "У них было преимущество проезда?",
              en: "{{Did they have right of way?}}",
            },
            {
              ru: "Эти люди напрасно пытались помочь.",
              en: "{{These people tried to help in vain.}}",
            },
            {
              ru: "Он ездит преимущественно на метро.",
              en: "{{He travels mainly by underground.}}",
            },
            {
              ru: "Кто сделал это расписание?",
              en: "{{Who has made this timetable?}}",
            },
            {
              ru: "Какие люди это вызвали?",
              en: "{{Which people caused it?}}",
            },
            { ru: "Ее ударил (сбил) автобус.", en: "{{She has been hit by a bus.}}" },
            { ru: "Он серьёзно ранен?", en: "{{Is he seriously injured?}}" },
            {
              ru: "Что тебе обещано? (2 варианта)",
              en: "{{What has been promised to you?}} {{What have you been promised?}}",
            },
            {
              ru: "Что более шумно: такси или автобус?",
              en: "{{Which is noisier, a cab or a bus?}}",
            },
            {
              ru: "40 минус 40 равно нулю.",
              en: "{{Forty minus forty is zero.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Поработайте над произношением гласных в разных словах. Читайте отчетливо вслух.</p>
        <p>
          vain — rain — train — mainly
          <br />
          cause — nought — brought — thought — taught
          <br />
          degree — least — leave — sleeve
          <br />
          direct — right — minus — light — find
          <br />
          serious — zero.
        </p>
      </Group>
    </>
  );
}
