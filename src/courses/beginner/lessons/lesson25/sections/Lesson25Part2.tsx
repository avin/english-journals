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
            { en: "country lane", ru: "сельская дорога" },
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
            { en: "country lane", ru: "сельская дорога" },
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
              en: "A **country lane** is a road through the fields.",
              ru: "Сельская дорога - это дорога через поля.",
            },
            { en: "There are usually **hedges** there.", ru: "Там обычно есть живые изгороди." },
            {
              en: "There are many **crows** in the fields.",
              ru: "На полях много ворон.",
            },
            {
              en: "What is a **scarecrow** for?",
              ru: "Для чего (нужно) огородное пугало?",
            },
            { en: "The **cattle** are grazing.", ru: "Крупный рогатый скот пасётся." },
            {
              en: "Is there much **cattle farming** in England?",
              ru: "В Англии много занимаются выращиванием крупного рогатого скота?",
            },
            {
              en: "**Arable farming** is more important.",
              ru: "Земледельческое хозяйство более важно.",
            },
            {
              en: "We practise **mixed farming**.",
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
              ru: "Смешанное хозяйство распространено в этом районе.",
              en: "{{Mixed}} farming is common in this region.",
            },
            {
              ru: "Тебе нравятся молочные продукты?",
              en: "Do you like {{dairy}} produce?",
            },
            {
              ru: "Мы шли сельской дорогой.",
              en: "We were walking along a {{country lane}}.",
            },
            {
              ru: "Ему не нравится земледелие.",
              en: "He doesn't like {{arable}} farming.",
            },
            { ru: "Живые изгороди не очень высокие.", en: "The {{hedges}} are not very high." },
            {
              ru: "Бесполезно иметь огородное пугало.",
              en: "It's no use having a {{scarecrow}}.",
            },
            {
              ru: "Ты знаешь, что такое грызуны?",
              en: "Do you know what {{rodents}} are?",
            },
            {
              ru: "Мы продали наш (крупный рогатый) скот в прошлом году.",
              en: "We sold our {{cattle}} last year.",
            },
            {
              ru: "Выращивание крупного рогатого скота здесь невозможно.",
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
            { ru: "сельская дорога", en: "{{country lane}}" },
            { ru: "смешанное хозяйство", en: "{{mixed farming}}" },
            { ru: "крупный рогатый скот", en: "{{cattle}}" },
            { ru: "огородное пугало", en: "{{scarecrow}}" },
            { ru: "земледельческое хозяйство", en: "{{arable farming}}" },
            { ru: "ворона", en: "{{crow}}" },
            { ru: "молочная ферма", en: "{{dairy}}" },
            { ru: "крыса", en: "{{rat}}" },
            { ru: "молочные продукты", en: "{{dairy produce}}" },
            { ru: "(живая) изгородь", en: "{{hedge}}" },
            { ru: "выращивание крупного рогатого скота", en: "{{cattle farming}}" },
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
          to introduce &gt; to introduce oneself — представлять(ся)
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
              ru: "Они уже *представились*.",
              en: "{{They have already introduced themselves.}}",
            },
            {
              ru: "Он не может *содержать себя.*",
              en: "{{He can't support himself.}}",
            },
            {
              ru: "Холодно. *Укройся* одеялом.",
              en: "{{It's cold. Cover yourself with a blanket.}}",
            },
            {
              ru: "*Если бы ты только мог увидеть себя!*",
              en: "{{If you could only see yourself!}}",
            },
            {
              ru: "Они старались *не смотреть на себя.*",
              en: "{{They tried not to look at themselves.}}",
            },
            {
              ru: "Ты *представился*?",
              en: "{{Did you introduce yourself?}}",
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
              ru: "Вдоль дороги есть живые изгороди.",
            },
            { en: "Is smoking **harmful**?", ru: "Курение вредно?" },
            {
              en: "Don't store corn in a **wet** place.",
              ru: "Не храни зерновые в сыром месте.",
            },
            {
              en: "This month has been very **dry**.",
              ru: "Этот месяц был очень сухой.",
            },
            {
              en: "Is agriculture **profitable**?",
              ru: "Сельское хозяйство выгодно?",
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
              ru: "Что более выгодно, земледелие или выращивание крупного рогатого скота?",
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
            { ru: "выгодный, полезный", en: "{{profitable}}" },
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
              en: "Look at **yourself**, not at me!",
              ru: "Смотри на *себя*, а не на меня!",
            },
            {
              en: "How can I support you when I can't even support **myself**!",
              ru: "Как я могу тебя содержать, когда не могу даже *себя* содержать!",
            },
            { en: "I was soon **myself** again.", ru: "Вскоре я снова был *собой.*" },
            {
              en: "You will only hurt **yourself**!",
              ru: "Ты только *себе* навредишь!",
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
            { en: "to plant — planted — planted", ru: "садить, сеять" },
            { en: "to dry — dried — dried", ru: "сушить, сохнуть" },
            { en: "to yield — yielded — yielded", ru: "производить, уступать" },
          ]}
        />
        <p>
          <em>б) неправильный:</em>
        </p>
        <VocabList
          items={[
            { en: "to shear — sheared — shorn", ru: "стричь" },
            { en: "to set — set — set", ru: "ставить, помещать, заходить (о солнце)" },
          ]}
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
              ru: "Мы остригли овец в марте.",
            },
            {
              en: "Have you **planted** the potatoes yet?",
              ru: "Ты уже посадила картофель?",
            },
            {
              en: "The corn **dried** for many weeks.",
              ru: "Зерновые сохли много недель.",
            },
            { en: "How much has the crop **yielded**?", ru: "Сколько принёс урожай?" },
            {
              en: "We asked him to do it, but he didn't want to **yield**.",
              ru: "Мы просили его сделать это, но он не хотел уступать.",
            },
            { en: "Has the sun **set** already?", ru: "Солнце уже зашло?" },
            {
              en: "She **set** the vase on the table.",
              ru: "Она поставила вазу на стол.",
            },
            { en: "The thunderstorm **scared** us.", ru: "Гроза напугала нас." },
            { en: "Have the sheep been **shorn**?", ru: "Овцы острижены?" },
            {
              en: "The farmhands **planted** the potatoes in time.",
              ru: "Сельскохозяйственные рабочие вовремя посадили картофель.",
            },
            { en: "Have my clothes **dried**?", ru: "Моя одежда высохла?" },
            {
              en: "He **yielded** when he saw it was useless.",
              ru: "Он уступил, когда увидел, что это было бесполезно.",
            },
            {
              en: "What have these fields **yielded**?",
              ru: "Что принесли эти поля?",
            },
            { en: "The moon **set** an hour ago.", ru: "Луна зашла час тому назад." },
            {
              en: "What time have you **set** the alarm clock for?",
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
            { ru: "Зерновые хорошо сохли.", en: "The corn {{dried}} well." },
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
          открывайте скрытый ответ только после собственного перевода. Это поможет Вам выработать
          навык самостоятельного использования изученных конструкций.
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Людям, которые усердно работают, не всегда хорошо платят.",
              en: "{{People who work hard are not always paid well.}}",
            },
            {
              ru: "То, что ты говоришь, - неправда.",
              en: "{{What you say is not true.}}",
            },
            { ru: "Завтра мы собираем урожай.", en: "{{We are harvesting tomorrow.}}" },
            {
              ru: "Она предложила сама подоить коров.",
              en: "{{She offered to milk the cows herself.}}",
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
              ru: "Только плодородные поля принесут хороший урожай.",
              en: "{{Only the fertile fields will yield a good crop.}}",
            },
            {
              ru: "Крупный рогатый скот пасся на пастбищах.",
              en: "{{The cattle grazed in the pastures.}}",
            },
            { ru: "В нашем амбаре крысы.", en: "{{There are rats in our barn.}}" },
            {
              ru: "Он может обеспечить только себя.",
              en: "{{He can support only himself.}}",
            },
            { ru: "Грызуны едят зерно.", en: "{{Rodents eat grain.}}" },
            {
              ru: "Мне нравится гулять по сельским дорогам.",
              en: "{{I like walking along the country lanes.}}",
            },
            {
              ru: "В вашей деревне есть молочная ферма?",
              en: "{{Is there a dairy in your village?}}",
            },
            {
              ru: "Конечно, мы уже остригли овец.",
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
