import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson25Part2() {
  return (
    <>
      <h2>УРОК 25. ЧАСТЬ ВТОРАЯ</h2>
      <Group>
        <p>Можно бесконечно говорить о деревне. Запомните еще ряд слов на эту тему:</p>
        <VocabList
          items={[
            { en: "country-lane", ru: "сельская дорога" },
            { en: "hedge", ru: "(живая) изгородь, ограда" },
            { en: "crow", ru: "ворона" },
            { en: "scarecrow", ru: "пугало (огородное)" },
            { en: "cattle", ru: "крупный рогатый скот" },
            {
              en: "cattle farming",
              ru: "животноводческое хозяйство, выращивание крупного рогатого скота",
            },
            { en: "arable farming", ru: "земледельческое хозяйство, земледелие" },
            { en: "mixed farming", ru: "смешанное хозяйство" },
            { en: "rat", ru: "крыса" },
            { en: "rodent", ru: "грызун" },
            { en: "dairy", ru: "молочная ферма, маслобойня" },
            { en: "dairy produce", ru: "молочные продукты" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Повторите слова в другой последовательности, продолжая работать над их произношением и
          переводом:
        </p>
        <VocabList
          items={[
            { en: "arable farming", ru: "земледельческое хозяйство, земледелие" },
            { en: "dairy", ru: "молочная ферма, маслобойня" },
            { en: "crow", ru: "ворона" },
            { en: "country-lane", ru: "сельская дорога" },
            { en: "rodent", ru: "грызун" },
            { en: "dairy produce", ru: "молочные продукты" },
            { en: "rat", ru: "крыса" },
            { en: "hedge", ru: "(живая) изгородь, ограда" },
            { en: "cattle", ru: "крупный рогатый скот" },
            { en: "mixed farming", ru: "смешанное хозяйство" },
            { en: "scarecrow", ru: "пугало (огородное)" },
            {
              en: "cattle farming",
              ru: "животноводческое хозяйство, выращивание крупного рогатого скота",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Рассмотрите примеры употребления этих слов в английских предложениях:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "A **country-lane** is a road through the fields.",
              ru: "Сельская дорога - это дорога, проходящая через поля.",
            },
            { en: "There are usually **hedges** there.", ru: "Там обычные ограды." },
            {
              en: "There are many **crows** in the fields.",
              ru: "На полях много ворон.",
            },
            {
              en: "What is a **scarecrow** for?",
              ru: "Для чего (нужно) огородное пугало?",
            },
            { en: "The **cattle** are grazing.", ru: "Пасётся крупный рогатый скот." },
            {
              en: "Is there much **cattle farming** in England?",
              ru: "В Англии много животноводческих хозяйств?",
            },
            {
              en: "**Arable farming** is more important.",
              ru: "Земледельческое хозяйство более важно.",
            },
            {
              en: "We are in **mixed farming**.",
              ru: "Мы занимаемся смешанным хозяйством.",
            },
            { en: "A **rat** is bigger than a mouse.", ru: "Крыса крупнее мыши." },
            { en: "Do **rodents** eat corn?", ru: "Грызуны едят зерновые?" },
            {
              en: "We take the milk to the **dairy** regularly.",
              ru: "Мы регулярно отвозим молоко на молочную ферму.",
            },
            {
              en: "Butter and cheese are **dairy produce**.",
              ru: "Масло и сыр - это молочные продукты.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Поработайте с новыми словами: заполните ими пропуски в английских предложениях.</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Какого цвета ворона?", en: "What colour is a {{crow}}?" },
            {
              ru: "В нашей деревне есть молочная ферма.",
              en: "There is a {{dairy}} in our village.",
            },
            {
              ru: "В этом районе много смешанных хозяйств.",
              en: "There is much {{mixed}} farming in this region.",
            },
            {
              ru: "Ты любишь молочные продукты?",
              en: "Do you like {{dairy}} produce?",
            },
            {
              ru: "Мы шли сельской дорогой.",
              en: "We were walking along a {{country-lane}}.",
            },
            {
              ru: "Он не любит земледельческое хозяйство.",
              en: "He doesn't like {{arable}} farming.",
            },
            { ru: "Ограды не очень высокие.", en: "The {{hedges}} are not very high." },
            {
              ru: "Огородное пугало бесполезно.",
              en: "It's no use having a {{scarecrow}}.",
            },
            {
              ru: "Ты знаешь, кто такие грызуны?",
              en: "Do you know what {{rodents}} are?",
            },
            {
              ru: "Мы продали наш (крупный рогатый) скот в прошлом году.",
              en: "We sold our {{cattle}} last year.",
            },
            {
              ru: "Выращивание скота здесь невозможно.",
              en: "{{Cattle}} farming is not possible here.",
            },
            { ru: "Я поймал крысу.", en: "I have caught a {{rat}}." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вы, вероятно, уже запомнили новые слова? Проверьте себя при переводе с русского на
          английский:
        </p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "грызун", en: "{{rodent}}" },
            { ru: "сельская дорога", en: "{{country-lane}}" },
            { ru: "смешанное хозяйство", en: "{{mixed farming}}" },
            { ru: "скот", en: "{{cattle}}" },
            { ru: "огородное пугало", en: "{{scarecrow}}" },
            { ru: "земледельческое хозяйство", en: "{{arable farming}}" },
            { ru: "ворона", en: "{{crow}}" },
            { ru: "молочная ферма", en: "{{dairy}}" },
            { ru: "крыса", en: "{{rat}}" },
            { ru: "молочные продукты", en: "{{dairy produce}}" },
            { ru: "(живая) изгородь", en: "{{hedge}}" },
            { ru: "выращивание скота", en: "{{cattle farming}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>Теперь переходим к новой теме, касающейся местоимений.</em>
        </p>
        <p>
          <em>Познакомьтесь с разрядом возвратных местоимений:</em>
        </p>
        <p>
          ед. ч. — мн. ч.
          <br />
          1. myself — 1. ourselves
          <br />
          2. yourself — 2. yourselves
          <br />
          3. himself, herself, itself — 3. themselves
          <br />
          oneself
        </p>
        <p>
          <em>
            Все они, кроме <strong>oneself</strong>, образованы от уже известных нам форм личных и
            притяжательных местоимений путем добавления окончания <strong>self</strong> (к
            местоимениям ед. ч.) и <strong>selves</strong> (к местоимениям мн. ч.).
          </em>
        </p>
        <p>
          <em>
            Эти местоимения выполняют роль прямого дополнения в предложениях, в которых прямое
            дополнение относится к тому же лицу, что и подлежащее.
          </em>
        </p>
        <p>
          <em>
            Возвратные местоимения в английском языке стоят после многих глаголов и соответствуют в
            русском языке частице <strong>-ся (-сь)</strong>, присоединяемой к глаголу или
            местоимению <strong>себя (себе, собой).</strong> Возвратная частица{" "}
            <strong>-ся (oneself)</strong> будет изменяться по лицам:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "1. I see **myself** (in the mirror)",
              ru: "я вижу себя (в зеркале)",
            },
            { en: "2. you see **yourself**", ru: "ты видишь себя" },
            { en: "he sees **himself**", ru: "он видит себя" },
            { en: "3. she sees **herself**", ru: "она видит себя" },
            { en: "it sees **itself**", ru: "оно видит себя" },
            { en: "1. we see **ourselves**", ru: "мы видим себя" },
            { en: "2. you see **yourselves**", ru: "вы видите себя" },
            { en: "3. they see **themselves**", ru: "они видят себя" },
          ]}
        />
      </Group>
      <Group>
        <p>Можно таким же образом проспрягать известные Вам глаголы:</p>
        <p>
          to support &gt; to support oneself — поддерживать себя (обеспечивать себя материально)
          <br />
          to enjoy &gt; to enjoy oneself — наслаждаться
          <br />
          to look at &gt; to look at oneself — смотреть на себя
          <br />
          to offer &gt; to offer oneself — жертвовать собой (вызываться делать что-либо)
        </p>
        <p>или новые глаголы:</p>
        <VocabList
          items={[
            { en: "to cover", ru: "покрывать" },
            { en: "to cover oneself", ru: "накрываться" },
          ]}
        />
      </Group>
      <Group>
        <p>Выполните упражнение на употребление этих форм в английских предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Как она *себя обеспечивает* (за счет чего живет)?",
              en: "{{How does she support herself?}}",
            },
            {
              ru: "Он *накрылся* одеялами.",
              en: "{{He covered himself with blankets.}}",
            },
            {
              ru: "Попытайся *увидеть себя* так, как видят тебя другие.",
              en: "{{Try to see yourself as others see you.}}",
            },
            {
              ru: "*Посмотри на себя!* Что ты сделал!",
              en: "{{Look at yourself! What have you done!}}",
            },
            {
              ru: "Они *вызвались* сделать эту работу.",
              en: "{{They have offered themselves for this job.}}",
            },
            {
              ru: "Он не может *содержать себя.*",
              en: "{{He can't support himself.}}",
            },
            {
              ru: "Ты должен *укрыться:* холодно.",
              en: "{{You have to cover yourself; it is cold.}}",
            },
            {
              ru: "*Видели бы вы себя* со стороны!",
              en: "{{If you could only see yourself!}}",
            },
            {
              ru: "Они старались *не смотреть на себя.*",
              en: "{{They tried not to look at themselves.}}",
            },
            {
              ru: "Кто-нибудь *пожертвовал собой?*",
              en: "{{Did anybody offer himself?}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Переходим к очередным новым словам. Прочтите их вслух, работая над произношением и
          стараясь запомнить перевод:
        </p>
        <VocabList
          items={[
            { en: "of course", ru: "конечно, естественно" },
            { en: "along", ru: "вдоль, по" },
            { en: "harmful", ru: "вредный, опасный, пагубный" },
            { en: "wet", ru: "мокрый, сырой, влажный" },
            { en: "dry", ru: "сухой" },
            { en: "profitable", ru: "выгодный, полезный" },
          ]}
        />
      </Group>
      <Group>
        <p>Рассмотрим употребление новых слов в предложениях. Не забывайте о произношении:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "**Of course** it is true.", ru: "Конечно, это правда." },
            {
              en: "There are hedges **along** the road.",
              ru: "Вдоль дороги находятся ограды.",
            },
            { en: "Is smoking **harmful**?", ru: "Курение вредно?" },
            {
              en: "Don't store corn in a **wet** place.",
              ru: "Не храни зерновые в сыром месте!",
            },
            {
              en: "This month has been very **dry**.",
              ru: "Этот месяц был очень сухой.",
            },
            {
              en: "Is agriculture **profitable**?",
              ru: "Сельское хозяйство прибыльно?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Приступим к самостоятельной работе с новыми словами. Заполните ими пропуски в английских
          предложениях:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Улицы ещё не высохли (досл.: не сухие).",
              en: "The streets are not {{dry}} yet.",
            },
            {
              ru: "Что хорошо растёт вдоль дорог?",
              en: "What grows well {{along}} the roads?",
            },
            {
              ru: "Что более прибыльно, земледелие или животноводство?",
              en: "Which is more {{profitable}}, arable farming or cattle farming?",
            },
            { ru: "Грызуны очень вредны.", en: "Rodents are very {{harmful}}." },
            {
              ru: "Какой месяц в году самый влажный?",
              en: "Which is the {{wettest}} month of the year?",
            },
            {
              ru: "Конечно, он может водить машину.",
              en: "{{Of course}} he can drive a car.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь переведите новые слова с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "сухой", en: "{{dry}}" },
            { ru: "вдоль", en: "{{along}}" },
            { ru: "вредный", en: "{{harmful}}" },
            { ru: "конечно, естественно", en: "{{of course}}" },
            { ru: "прибыльный, доходный", en: "{{profitable}}" },
            { ru: "мокрый, сырой, влажный", en: "{{wet}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Английские возвратные местоимения в предложении могут быть выделены ударением при
            произношении, если необходимо подчеркнуть их значение.
          </em>
        </p>
        <p>
          Примеры употребления неударных возвратных местоимений мы приводили ранее. А теперь
          несколько предложений с их ударными формами. Сравните английский и русский варианты.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "You don't have to look at me, but at **yourself**!",
              ru: "Ты должен смотреть не на меня, а на *себя!*",
            },
            {
              en: "How can I support you when I can't even support **myself**!",
              ru: "Как же я могу тебя содержать, когда я даже *себя* обеспечить не могу?",
            },
            { en: "I was soon **myself** again.", ru: "Я быстро пришел в *себя.*" },
            {
              en: "This will not hurt the others, but **yourself**!",
              ru: "Это причинит боль не другим, а *тебе самому! (или: самому себе).*",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Далее рассмотрим группу новых глаголов этой части урока. Они представлены в своих трех
          основных формах:
        </p>
        <p>
          <em>а) правильные:</em>
        </p>
        <VocabList
          items={[
            { en: "to scare — scared — scared", ru: "пугать" },
            { en: "to shear — sheared — shorn", ru: "стричь" },
            { en: "to plant — planted — planted", ru: "садить, сеять" },
            { en: "to dry — dried — dried", ru: "сушить, сохнуть" },
            { en: "to yield — yielded — yielded", ru: "производить, уступать" },
          ]}
        />
        <p>
          <em>б) неправильный:</em>
        </p>
        <VocabList
          items={[{ en: "to set — set — set", ru: "ставить, помещать, заходить (о солнце)" }]}
        />
      </Group>
      <Group>
        <p>Приведём примеры их употребления:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "Have I **scared** you?", ru: "Я тебя напугал?" },
            {
              en: "We **sheared** the sheep in March.",
              ru: "Мы постригли овец в марте.",
            },
            {
              en: "Have you **planted** the potatoes yet?",
              ru: "Ты уже посадила картофель?",
            },
            {
              en: "The corn **dried** for many weeks.",
              ru: "Зерно сушилось много недель.",
            },
            { en: "How much has the crop **yielded**?", ru: "Сколько принёс урожай?" },
            {
              en: "We asked him to do it, but he didn't want to **yield**.",
              ru: "Мы просили его сделать это, но он не хотел уступать.",
            },
            { en: "Has the sun **set** already?", ru: "Солнце уже зашло?" },
            {
              en: "She **set** the flowers in water.",
              ru: "Она поставила цветы в воду.",
            },
            { en: "The thunderstorm **scared** us.", ru: "Буря напугала нас." },
            { en: "Have the sheep been **shorn**?", ru: "Овцы уже пострижены?" },
            {
              en: "The farmhands **planted** the potatoes in time.",
              ru: "Сельскохозяйственные рабочие вовремя посадили картофель.",
            },
            { en: "Have my clothes **dried**?", ru: "Моя одежда высохла?" },
            {
              en: "He **yielded** when he saw it was useless.",
              ru: "Он уступил, когда увидел, что это было бессмысленно.",
            },
            {
              en: "What have these fields **yielded**?",
              ru: "Сколько принесли эти поля?",
            },
            { en: "The moon **set** an hour ago.", ru: "Луна зашла час тому назад." },
            {
              en: "At what hour have you **set** the alarm clock?",
              ru: "На который час ты поставил будильник?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь дополните английские предложения соответствующей формой одного из новых глаголов.
          Продолжайте работать над произношением:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Они стригли овец в солнечный день.",
              en: "They {{sheared}} the sheep on a sunny day.",
            },
            {
              ru: "Поле принесло много ячменя?",
              en: "Has the field {{yielded}} much barley?",
            },
            {
              ru: "Мы посадили картофель вчера.",
              en: "We {{planted}} the potatoes yesterday.",
            },
            {
              ru: "Огородное пугало не пугает птиц.",
              en: "The scarecrow doesn't {{scare}} the birds.",
            },
            { ru: "Зерно хорошо сохло.", en: "The corn {{dried}} well." },
            { ru: "Солнце уже зашло?", en: "Has the sun {{set}} yet?" },
          ]}
        />
      </Group>
      <Group>
        <p>Завершая работу над группой новых глаголов, назовите их три основные формы.</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "(на)пугать", en: "{{to scare}} — {{scared}} — {{scared}}" },
            { ru: "садить, сеять", en: "{{to plant}} — {{planted}} — {{planted}}" },
            { ru: "(по)стричь", en: "{{to shear}} — {{sheared}} — {{shorn}}" },
            { ru: "сушить(ся), сохнуть", en: "{{to dry}} — {{dried}} — {{dried}}" },
            {
              ru: "производить, уступать",
              en: "{{to yield}} — {{yielded}} — {{yielded}}",
            },
            { ru: "помещать, ставить, заходить", en: "{{to set}} — {{set}} — {{set}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь приступим к последнему итоговому упражнению урока, обобщающему весь изученный
          материал. Как всегда это перевод с русского на английский. При выполнении упражнения
          обязательно используйте красный фильтр. Это поможет Вам выработать навык самостоятельного
          использования изученных конструкций.
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Тому, кто усердно работает, не всегда хорошо платят.",
              en: "{{He, who works hard, is not always paid well.}}",
            },
            {
              ru: "То, что ты говоришь, - неправда.",
              en: "{{What you say is not true.}}",
            },
            { ru: "Завтра мы собираем урожай.", en: "{{We are harvesting tomorrow.}}" },
            {
              ru: "Она предложила себя в качестве доярки. (досл.: Она взялась за дойку коров.)",
              en: "{{She offered herself for milking the cows.}}",
            },
            {
              ru: "Не делает ли плуг борозды слишком широкими?",
              en: "{{Doesn't the plough make the furrows too wide?}}",
            },
            {
              ru: "Где мы будем хранить ячмень?",
              en: "{{Where shall we store the barley?}}",
            },
            {
              ru: "Они всегда говорят о своих быстрых машинах.",
              en: "{{They are always talking about their fast cars.}}",
            },
            {
              ru: "Зерновые ещё не могут быть собраны.",
              en: "{{The corn cannot be harvested yet.}}",
            },
            {
              ru: "Только плодородные поля принесут большой урожай.",
              en: "{{Only the fertile fields will yield much.}}",
            },
            {
              ru: "Скот пасся на пастбищах.",
              en: "{{The cattle grazed in the pastures.}}",
            },
            { ru: "В нашем амбаре крысы.", en: "{{There are rats in our barn.}}" },
            {
              ru: "Он может обеспечить только себя.",
              en: "{{He can support only himself.}}",
            },
            { ru: "Грызуны едят зерновые.", en: "{{Rodents eat grains of corn.}}" },
            {
              ru: "Я люблю гулять по сельским дорогам.",
              en: "{{I like walking along the country-lanes.}}",
            },
            {
              ru: "В вашей деревне есть молочная ферма?",
              en: "{{Is there a dairy in your village?}}",
            },
            {
              ru: "Конечно, мы уже постригли овец.",
              en: "{{Of course we have already shorn the sheep.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>В конце урока - фонетическое упражнение. Читайте построчно вслух:</p>
        <p>
          shorn - corn - worn - forty
          <br />
          rat - cattle - cash - fat - flat
          <br />
          plough - cow - now - brown - mouth
          <br />
          farmer - barley - barn - car - father
          <br />
          rodent - crow - sow - show - blow
        </p>
      </Group>
    </>
  );
}
