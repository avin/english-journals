import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson26Part1() {
  return (
    <>
      <h2>УРОК 26. ЧАСТЬ ПЕРВАЯ</h2>
      <Group>
        <p>
          В разговоре о погоде Вам помогут новые существительные данного урока. Повторяйте вслух и
          запоминайте значение новых английских слов:
        </p>
        <VocabList
          items={[
            { en: "frost", ru: "мороз" },
            { en: "rainbow", ru: "радуга" },
            { en: "thunder", ru: "гром" },
            { en: "heatwave", ru: "период сильной жары" },
            { en: "hailstone", ru: "град" },
            { en: "distance", ru: "расстояние, даль" },
            { en: "shelter", ru: "укрытие, приют" },
            { en: "ditch", ru: "ров, канава" },
            { en: "twilight", ru: "сумерки, сумрак" },
            { en: "sunset", ru: "заход солнца" },
            { en: "dawn", ru: "рассвет" },
            { en: "lightning", ru: "молния" },
          ]}
        />
      </Group>
      <Group>
        <p>Поменяем их порядок:</p>
        <VocabList
          items={[
            { en: "hailstone", ru: "град" },
            { en: "distance", ru: "расстояние, даль" },
            { en: "frost", ru: "мороз" },
            { en: "lightning", ru: "молния" },
            { en: "ditch", ru: "ров, канава" },
            { en: "shelter", ru: "укрытие, приют" },
            { en: "thunder", ru: "гром" },
            { en: "rainbow", ru: "радуга" },
            { en: "heatwave", ru: "период сильной жары" },
            { en: "dawn", ru: "рассвет" },
            { en: "sunset", ru: "заход солнца" },
            { en: "twilight", ru: "сумерки, сумрак" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Понаблюдайте за употреблением новых слов, продолжая работать над произношением. Будьте
          внимательны к переводу.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "There hasn't been much **frost** yet.",
              ru: "Большого мороза ещё не было.",
            },
            { en: "The **ditches** are frozen over.", ru: "Канавы замёрзли." },
            {
              en: "How many colours does a **rainbow** have?",
              ru: "Сколько цветов у радуги?",
            },
            { en: "**Thunder** scares many people.", ru: "Гром пугает многих людей." },
            {
              en: "We saw the village in the **distance**.",
              ru: "Мы видели деревню вдали.",
            },
            { en: "They found no **shelter**.", ru: "Они не нашли приюта." },
            {
              en: "He continued ploughing in the **twilight**.",
              ru: "Он продолжал пахать в сумерках.",
            },
            {
              en: "Can we work after **sunset**?",
              ru: "Мы можем работать после захода солнца?",
            },
            { en: "The **heatwave** started in June.", ru: "Период жары начался в июне." },
            {
              en: "The **hailstones** were very big.",
              ru: "Градины были очень большие.",
            },
            {
              en: "Farmers start working at **dawn**.",
              ru: "Фермеры начинают работу на рассвете.",
            },
            { en: "Did you see the **lightning**?", ru: "Ты видел молнию?" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь поработаем над употреблением новых слов самостоятельно: вставьте пропущенные слова
          в английские предложения:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Той зимой были небольшие морозы.",
              en: "There was little {{frost}} that winter.",
            },
            { ru: "Гром напугал детей.", en: "The {{thunder}} scared the children." },
            {
              ru: "Некоторые заходы солнца красивы.",
              en: "Some {{sunsets}} are beautiful.",
            },
            {
              ru: "Во время грозы мы нашли укрытие.",
              en: "We found {{shelter}} during the thunderstorm.",
            },
            { ru: "Мне нравится гулять на рассвете.", en: "I like going for a walk at {{dawn}}." },
            {
              ru: "Какие животные живут в (этой) канаве?",
              en: "What animals live in a {{ditch}}?",
            },
            { ru: "Мы не видели молнию.", en: "We didn't see the {{lightning}}." },
            {
              ru: "Здесь мы редко получаем периоды жары.",
              en: "We rarely get {{heatwaves}} here.",
            },
            {
              ru: "Градины были величиной с яйцо.",
              en: "The {{hailstones}} were as big as eggs.",
            },
            {
              ru: "После дождя часто бывает радуга.",
              en: "There is often a {{rainbow}} after a shower.",
            },
            {
              ru: "Какое расстояние между этими двумя деревнями?",
              en: "What is the {{distance}} between these two villages?",
            },
            {
              ru: "В сумерках мы никого не видели.",
              en: "We didn't see anyone at {{twilight}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь Вы уже сможете перевести с русского на английский самостоятельно:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "период сильной жары", en: "{{heatwave}}" },
            { ru: "рассвет", en: "{{dawn}}" },
            { ru: "мороз", en: "{{frost}}" },
            { ru: "град", en: "{{hailstone}}" },
            { ru: "молния", en: "{{lightning}}" },
            { ru: "ров", en: "{{ditch}}" },
            { ru: "заход солнца", en: "{{sunset}}" },
            { ru: "радуга", en: "{{rainbow}}" },
            { ru: "гром", en: "{{thunder}}" },
            { ru: "сумерки, сумрак", en: "{{twilight}}" },
            { ru: "расстояние, даль", en: "{{distance}}" },
            { ru: "приют, убежище", en: "{{shelter}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Возвратные местоимения употребляются также для усиления значения существительного или
            местоимения, соответствуя русскому местоимению <strong>сам (сама, само, сами).</strong>
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I **myself** have given it to you.", ru: "Я *сам* дал тебе это." },
            { en: "You have done it **yourself**.", ru: "Ты *сама* это сделала." },
            {
              en: "We will plough the fields **ourselves**.",
              ru: "Мы *сами* перепашем поля.",
            },
            {
              en: "He has heard it from the doctor **himself**.",
              ru: "Он услышал это от *самого* доктора.",
            },
          ]}
        />
        <p>
          В этом случае они могут стоять как в конце предложения, так и после слова, значение
          которого они усиливают, и являются ударными.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "You **yourself** have done it.", ru: "Ты *сам* это сделал." },
            { en: "You have done it **yourself**.", ru: "Ты сделал это *сам.*" },
          ]}
        />
      </Group>
      <Group>
        <p>Переходим к новой группе слов:</p>
        <VocabList
          items={[
            { en: "mild", ru: "мягкий, тихий, кроткий" },
            { en: "raw", ru: "сырой, промозглый" },
            { en: "piercing", ru: "пронизывающий, острый" },
            { en: "cool", ru: "прохладный" },
            { en: "gloomy", ru: "печальный, понурый, унылый" },
            { en: "unsettled", ru: "переменчивый, неустойчивый (о погоде)" },
            { en: "endless", ru: "бесконечный, без конца" },
          ]}
        />
      </Group>
      <Group>
        <p>Повторим ещё раз в другой последовательности:</p>
        <VocabList
          items={[
            { en: "piercing", ru: "пронизывающий, острый" },
            { en: "gloomy", ru: "печальный, понурый, унылый" },
            { en: "endless", ru: "бесконечный, без конца" },
            { en: "mild", ru: "мягкий, тихий, кроткий" },
            { en: "unsettled", ru: "переменчивый, неустойчивый (о погоде)" },
            { en: "raw", ru: "сырой, промозглый" },
            { en: "cool", ru: "прохладный" },
          ]}
        />

        <p>Рассмотрим их употребление в английских предложениях. Внимательно читайте вслух:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "In January the cold is often **piercing**.",
              ru: "В январе холод часто пронизывающий.",
            },
            {
              en: "December is **the gloomiest** month of the year.",
              ru: "Декабрь - самый унылый месяц года.",
            },
            { en: "That winter was **endless**.", ru: "Та зима была бесконечной." },
            {
              en: "March was very **mild** this year.",
              ru: "Март был очень мягкий в этом году.",
            },
            {
              en: "The weather has been **unsettled** for a long time.",
              ru: "Погода была переменчивой долгое время.",
            },
            { en: "The **raw** wind was blowing.", ru: "Дул сырой ветер." },
            { en: "In the shade it is **cool**.", ru: "В тени прохладно." },
          ]}
        />
      </Group>
      <Group>
        <p>Заполните пропуски в английских предложениях соответствующими новыми словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Март был мягче, чем май.", en: "March was {{milder}} than May." },
            { ru: "Он унылый человек.", en: "He is a {{gloomy}} man." },
            {
              ru: "Мне не нравится этот пронизывающий холод.",
              en: "I don't like this {{piercing}} cold.",
            },
            {
              ru: "В этой стране погода обычно переменчива.",
              en: "In this country the weather is usually {{unsettled}}.",
            },
            {
              ru: "Мы должны были работать на сыром ветру.",
              en: "We had to work in the {{raw}} wind.",
            },
            {
              ru: "В прохладную погоду мы работаем лучше.",
              en: "We work better when it is {{cool}}.",
            },
            {
              ru: "Для некоторых людей неделя может быть бесконечной.",
              en: "To some people a week can be {{endless}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вы уже запомнили новые слова? Попытайтесь перевести их с русского на английский
          самостоятельно:
        </p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "сырой, промозглый", en: "{{raw}}" },
            { ru: "неустойчивый, переменный", en: "{{unsettled}}" },
            { ru: "печальный, унылый", en: "{{gloomy}}" },
            { ru: "пронизывающий", en: "{{piercing}}" },
            { ru: "бесконечный, без конца", en: "{{endless}}" },
            { ru: "прохладный", en: "{{cool}}" },
            { ru: "мягкий, тихий, кроткий", en: "{{mild}}" },
          ]}
        />
      </Group>
      <Group>
        <p>Вернёмся к теме употребления времён.</p>
        <p>
          <em>
            <strong>Простое прошедшее время (Past Simple)</strong>, помимо других случаев,
            употребляется для выражения предположения или пожелания, часто нереального. При этом
            употребляются следующие выражения:
          </em>
        </p>
        <VocabList
          items={[
            { en: "It is time...", ru: "(Уже время) Пора ..." },
            { en: "I wish...", ru: "Я хотел бы, желал бы (себе), чтобы ..." },
            { en: "if...", ru: "если ..." },
            { en: "if only...", ru: "чтобы только ..." },
            { en: "Suppose...", ru: "Предположим, что ..." },
            { en: "Imagine...", ru: "Представь себе, что ..." },
          ]}
        />

        <p>
          Употребим в приводимых ниже примерах каждое из этих выражений с простым прошедшим
          временем:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**It is time** you **went** home.",
              ru: "*Пора (Уже время)* идти домой.",
            },
            { en: "**I wish I were** rich.", ru: "*Мне бы хотелось* быть богатым." },
            {
              en: "It would be better **if** we **didn't leave** early.",
              ru: "Было бы лучше, *если бы* мы не ушли так рано.",
            },
            {
              en: "**If only** there **were** enough time!",
              ru: "Только *бы* времени было достаточно!",
            },
            {
              en: "**Suppose** he **came** tonight.",
              ru: "*Предположим*, что он приехал бы сегодня вечером.",
            },
            {
              en: "**Suppose** the man you saw **wasn't** your father.",
              ru: "*Допустим*, что человек, которого ты видел, не был бы твоим отцом.",
            },
            {
              en: "**Imagine** you **had** no money.",
              ru: "*Представь себе*, что у тебя не было бы денег.",
            },
          ]}
        />
        <p>
          В нереальных ситуациях после <strong>if</strong> и <strong>wish</strong> можно употреблять
          <strong>were</strong> со всеми лицами. В разговорной речи с <strong>I</strong>,{" "}
          <strong>he</strong>, <strong>she</strong> и <strong>it</strong> также употребляется{" "}
          <strong>was</strong>.
        </p>
      </Group>
      <Group>
        <p>Употребите простое прошедшее время в следующих английских предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Хотел бы я знать, что делать.", en: "I wish I {{knew}} what to do." },
            {
              ru: "Пора было бы ему написать письмо тебе.",
              en: "It is time he {{wrote}} a letter to you.",
            },
            {
              ru: "Представь, что этот дом был бы моим.",
              en: "Imagine this house {{were}} mine.",
            },
            { ru: "Только бы он быстрее ехал!", en: "If only he {{drove}} faster!" },
            {
              ru: "Я рассказал бы тебе, если бы мог.",
              en: "I would tell you if I {{could}}.",
            },
            {
              ru: "Предположим, мы бы здесь остановились.",
              en: "Suppose we {{stopped}} here.",
            },
            {
              ru: "Представь себе продавца овощей, который бы не имел овощей.",
              en: "Imagine a greengrocer who {{had}} no vegetables.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Получилось? А теперь перейдём к новой группе глаголов. Все они правильные. Вот их основные
          формы:
        </p>
        <VocabList
          items={[
            { en: "to shiver — shivered — shivered", ru: "дрожать" },
            { en: "to rumble — rumbled — rumbled", ru: "громыхать, грохотать" },
            { en: "to seem — seemed — seemed", ru: "казаться" },
            { en: "to die — died — died", ru: "умирать" },
            { en: "to damage — damaged — damaged", ru: "вредить, наносить ущерб" },
            { en: "to suffer — suffered — suffered", ru: "страдать, терпеть" },
          ]}
        />

        <p>Рассмотрим примеры их употребления. Не забывайте читать предложения вслух:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "We **shivered** with cold.", ru: "Мы дрожали от холода." },
            {
              en: "The thunder was **rumbling** in the distance.",
              ru: "Вдали гремел гром.",
            },
            {
              en: "The ploughing **seemed** endless.",
              ru: "Пахота казалась бесконечной.",
            },
            { en: "Who has **died**?", ru: "Кто умер?" },
            {
              en: "The hailstones have **damaged** the crop.",
              ru: "Град нанёс ущерб урожаю.",
            },
            {
              en: "The cattle are **suffering** from the heat.",
              ru: "Скот страдает от жары.",
            },
            { en: "She entered **shivering**.", ru: "Она вошла, дрожа." },
            {
              en: "The traffic **rumbled** along the road.",
              ru: "Машины громыхали по дороге.",
            },
            {
              en: "For days it has **seemed** like it might snow.",
              ru: "Уже несколько дней кажется, что может пойти снег.",
            },
            {
              en: "His mother **died** last year.",
              ru: "Его мать умерла в прошлом году.",
            },
            {
              en: "The lightning **damaged** our house last week.",
              ru: "Молния повредила наш дом на прошлой неделе.",
            },
            {
              en: "Who has **suffered** most from the weather?",
              ru: "Кто больше всего пострадал от погоды?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь самостоятельно заполните пропуски соответствующей формой глагола.</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Кто повредил вчера вечером нашу машину?",
              en: "Who {{damaged}} our car last night?",
            },
            {
              ru: "До сих пор это казалось бессмысленным.",
              en: "It has {{seemed}} useless till now.",
            },
            {
              ru: "Мы дрожали в промозглом холоде.",
              en: "We {{shivered}} in the raw cold.",
            },
            {
              ru: "Они страдали уже слишком долго.",
              en: "They have already {{suffered}} too long.",
            },
            { ru: "Она умерла в аварии.", en: "She {{died}} in an accident." },
            {
              ru: "Мороз повредил много деревьев.",
              en: "The frost has {{damaged}} many trees.",
            },
            { ru: "Они казались довольными.", en: "They {{seemed}} to be satisfied." },
            { ru: "Я дрожала всё утро.", en: "I have {{shivered}} all morning." },
            {
              ru: "Животные страдали от жары.",
              en: "The animals {{suffered}} from the heatwave.",
            },
            {
              ru: "Много людей умерло на этой неделе.",
              en: "Many people have {{died}} this week.",
            },
            {
              ru: "Автобусы громыхали по сельской дороге.",
              en: "The buses {{rumbled}} along the country lane.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          После выполнения этих упражнений Вы сумеете записать три основные формы новых глаголов.
          Пожалуйста:
        </p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "казаться", en: "{{to seem}} — {{seemed}} — {{seemed}}" },
            {
              ru: "терпеть, страдать",
              en: "{{to suffer}} — {{suffered}} — {{suffered}}",
            },
            { ru: "умирать", en: "{{to die}} — {{died}} — {{died}}" },
            { ru: "дрожать", en: "{{to shiver}} — {{shivered}} — {{shivered}}" },
            {
              ru: "наносить ущерб, вредить",
              en: "{{to damage}} — {{damaged}} — {{damaged}}",
            },
            {
              ru: "громыхать, грохотать",
              en: "{{to rumble}} — {{rumbled}} — {{rumbled}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>И в конце этой части урока ещё три небольшие грамматические темы.</p>
        <p>Сначала вернёмся к правилу употребления времён.</p>
        <p>
          <em>
            Если говорящий хочет подчеркнуть свое намерение совершить какое-либо действие в
            ближайшем будущем, можно употребить следующую конструкцию:
          </em>
        </p>
        <p>
          <em>"личная форма</em> <strong>to be going to +</strong>{" "}
          <em>неопределённая форма основного глагола"</em>
        </p>
        <p>
          Эта конструкция переводится на русский язык как{" "}
          <em>намереваться, собираться (что-то сделать).</em> Проанализируйте примеры:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I **am going to visit** my brother.",
              ru: "Я *собираюсь навестить* своего брата.",
            },
            {
              en: "He **is going to buy** a new suit.",
              ru: "Он *собирается купить* новый костюм.",
            },
            {
              en: "They **are going to close** that shop.",
              ru: "Они *собираются закрыть* тот магазин.",
            },
            { en: "**Are** you **going to pay**?", ru: "Вы *собираетесь платить?*" },
          ]}
        />
        <p>
          <em>
            Эта конструкция также используется в предложениях, выражающих предчувствие, что скоро
            что-то наступит, произойдет. Подобные предложения при переводе на русский язык
            переводятся в будущем времени.
          </em>
        </p>
        <p>Примеры:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "It is going to rain.", ru: "Собирается пойти дождь." },
            {
              en: "She is not going to be satisfied with you.",
              ru: "Она не собирается быть довольной тобой.",
            },
            { en: "The boy is going to fall down.", ru: "Мальчик собирается упасть." },
            { en: "The rye is going to be harvested.", ru: "Рожь собираются убирать." },
          ]}
        />
      </Group>
      <Group>
        <p>Рассмотрим употребление относительного местоимения that.</p>
        <p>
          <em>
            Мы знаем, что определительные придаточные предложения могут присоединяться к главному с
            помощью союзного слова, выраженного местоимением <strong>that</strong>. Оно часто
            употребляется вместо <strong>which</strong> в следующих случаях:
          </em>
        </p>
        <p>
          <em>1) после превосходной степени прилагательного:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "It is the best film that I have seen.",
              ru: "Это самый лучший фильм, который я когда-либо видел.",
            },
            {
              en: "He bought the cheapest bicycle that was shown to him.",
              ru: "Он купил самый дешёвый велосипед из тех, что были ему показаны.",
            },
            {
              en: "These are the highest wages that any farm here pays.",
              ru: "Это самые высокие зарплаты, которые платит любая здешняя ферма.",
            },
            {
              en: "This is the fastest plane that has ever flown.",
              ru: "Это самый быстрый самолёт, который когда-либо летал.",
            },
          ]}
        />
        <p>
          <em>2) после следующих слов:</em> everything, anything, something, nothing, few, little,
          much или all (если речь идет о предметах)
        </p>
        <p>Примеры:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "Everything that you see is his.", ru: "Все, что ты видишь, его." },
            {
              en: "This is something that I don't understand.",
              ru: "Это то, чего я не могу понять.",
            },
            {
              en: "Is there anything that I have forgotten?",
              ru: "Есть ли что-то, что я забыл?",
            },
            {
              en: "Don't tell me anything that isn't true.",
              ru: "Не говори мне ничего, что не соответствует действительности.",
            },
            {
              en: "The few guests that were still there were leaving.",
              ru: "Те немногие гости, которые ещё оставались, уходили.",
            },
            {
              en: "There is little that I can do for you.",
              ru: "Есть мало того, что я могу сделать для Вас.",
            },
            {
              en: "There was much that was worth seeing there.",
              ru: "Там было много достойного внимания (досл.: чтобы посмотреть).",
            },
            {
              en: "All that we have bought is in the kitchen.",
              ru: "Все, что мы купили, находится в кухне.",
            },
          ]}
        />
        <p>
          <em>3) если перед определяемым словом стоит any или only:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Is there any information that you can give me?",
              ru: "Есть какая-нибудь информация, которую Вы можете мне дать?",
            },
            {
              en: "This is the only news that we have heard.",
              ru: "Это единственная новость, которую мы слышали.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Кроме уже изученных нами простых относительных местоимений, в английском языке есть
            также сложные относительные местоимения:
          </em>
        </p>
        <VocabList
          items={[
            { en: "whoever", ru: "кто бы ни; каждый, кто..." },
            { en: "whatever", ru: "что бы ни; всё, что..." },
            { en: "whichever", ru: "какой бы ни; любой" },
          ]}
        />

        <p>Вот примеры их употребления:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Whoever buys this will be satisfied.",
              ru: "Кто бы это ни купил, будет доволен.",
            },
            {
              en: "Whatever happens, I will help you.",
              ru: "Что бы ни случилось, я помогу тебе.",
            },
            {
              en: "Whichever of these cars you choose, it will be expensive.",
              ru: "Какую бы из этих машин ты ни выбрал, это будет дорогая (машина).",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Последнее итоговое упражнение этой части урока содержит и примеры на вышеизложенные
          правила. Просим перевести на английский:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Он хочет это сделать сам.", en: "{{He wants to do it himself.}}" },
            {
              ru: "Я сделаю всё, что необходимо.",
              en: "{{I will do everything that is necessary.}}",
            },
            {
              ru: "Что бы ты ни просил, у меня этого нет.",
              en: "{{Whatever you ask for, I haven't got it.}}",
            },
            {
              ru: "Пора тебе работать немного усерднее.",
              en: "{{It is time you worked a little harder.}}",
            },
            {
              ru: "Мы собираемся посеять ячмень.",
              en: "{{We are going to sow barley.}}",
            },
            {
              ru: "Единственной вещью, которая была повреждена, был мой велосипед.",
              en: "{{The only thing that was damaged was my bicycle.}}",
            },
            {
              ru: "Я собираюсь провести несколько дней в Париже.",
              en: "{{I am going to spend a few days in Paris.}}",
            },
            {
              ru: "Если бы только погода не была такой унылой!",
              en: "{{If only the weather weren't so gloomy!}}",
            },
            {
              ru: "Что бы она ни говорила, я не буду её слушать.",
              en: "{{Whatever she says, I will not listen to her.}}",
            },
            {
              ru: "Они сами видели град!",
              en: "{{They have seen the hailstones themselves!}}",
            },
            {
              ru: "Это был самый длительный период жары, который когда-либо у нас был.",
              en: "{{This was the longest heatwave that we have ever had.}}",
            },
            {
              ru: "Сегодня вечером будет прохладно.",
              en: "{{It is going to be cool tonight.}}",
            },
            { ru: "Хотел бы я не дрожать так!", en: "{{I wish I didn't shiver so!}}" },
            {
              ru: "Что бы они ни говорили, работай дальше.",
              en: "{{Whatever they say, go on working.}}",
            },
            {
              ru: "Хотел бы я, чтобы погода не была такой переменчивой.",
              en: "{{I wish the weather were not so unsettled.}}",
            },
            {
              ru: "Немногое было видно нам в сумерках.",
              en: "{{There was not much that we could see at twilight.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Эту часть урока мы снова завершаем упражнением на произношение. Читайте построчно:</p>
        <p>
          heat — seem — seed — feed
          <br />
          suffer — rumble — cut — but — sun
          <br />
          hail — rain — lane — grain
          <br />
          shiver — ditch — milk — fish — swim.
        </p>
      </Group>
    </>
  );
}
