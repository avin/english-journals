import { EnLine } from "@/components/common/EnLine/EnLine";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson06Part1() {
  return (
    <>
      <h2>УРОК 6. ЧАСТЬ ПЕРВАЯ</h2>
      <Group>
        <p>
          Начинаем урок с новых слов. Повторяйте, пожалуйста, вслух в соответствии с транскрипцией:
        </p>
        <VocabList
          items={[
            { en: "sister", ru: "сестра" },
            { en: "hand", ru: "рука" },
            { en: "money", ru: "деньги" },
            { en: "question", ru: "вопрос" },
            { en: "way", ru: "способ, дорога" },
            { en: "suit", ru: "костюм" },
            { en: "garden", ru: "сад" },
            { en: "fish", ru: "рыба, рыбы" },
            { en: "yesterday", ru: "вчера" },
            { en: "Tuesday", ru: "вторник" },
            { en: "Wednesday", ru: "среда" },
            { en: "animal", ru: "животное" },
            { en: "on Wednesday", ru: "в среду" },
          ]}
        />
      </Group>
      <Group>
        <p>Повторяем в другой последовательности:</p>
        <VocabList
          items={[
            { en: "the garden", ru: "(этот) сад" },
            { en: "the question", ru: "(этот) вопрос" },
            { en: "the fish", ru: "(эта) рыба, рыбы" },
            { en: "the money", ru: "(эти) деньги" },
            { en: "the animal", ru: "(это) животное" },
            { en: "a sister", ru: "сестра" },
            { en: "a hand", ru: "рука" },
            { en: "a suit", ru: "костюм" },
            { en: "Wednesday", ru: "среда" },
            { en: "yesterday", ru: "вчера" },
            { en: "Tuesday", ru: "вторник" },
            { en: "on Wednesday", ru: "в среду" },
            { en: "the way", ru: "(эта) дорога, способ" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Читайте английские слова и самостоятельно переводите их на русский, а затем проверьте
          правильность своего перевода:
        </p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            { en: "sister", ru: "{{сестра}}" },
            { en: "garden", ru: "{{сад}}" },
            { en: "Wednesday", ru: "{{среда}}" },
            { en: "question", ru: "{{вопрос}}" },
            { en: "money", ru: "{{деньги}}" },
            { en: "fish", ru: "{{рыба, рыбы}}" },
            { en: "suit", ru: "{{костюм}}" },
            { en: "animal", ru: "{{животное}}" },
            { en: "yesterday", ru: "{{вчера}}" },
            { en: "hand", ru: "{{рука}}" },
            { en: "way", ru: "{{дорога, способ}}" },
            { en: "Tuesday", ru: "{{вторник}}" },
            { en: "on Tuesday", ru: "{{во вторник}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Примечание:
          <br />
          Слово <strong>fish</strong> имеет форму ед. и мн. числа. Форма мн. числа{" "}
          <strong>fishes</strong> чаще употребляется в разговорной речи:
        </p>
        <VocabList
          items={[
            { en: "one fish", ru: "одна рыба" },
            { en: "five fish", ru: "пять рыб (рыбин)" },
            { en: "five fishes", ru: "пять рыб (рыбин)" },
          ]}
        />
      </Group>
      <Group>
        <p>В следующем упражнении вставьте пропущенные слова в предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Вчера я была в нашем саду.",
              en: "{{Yesterday}} I was in our {{garden}}.",
            },
            {
              ru: "Мы ходили во вторник и в среду.",
              en: "We went {{on Tuesday}} and {{Wednesday}}.",
            },
            {
              ru: "У твоей сестры в руке рыба.",
              en: "Your {{sister}} has a {{fish}} in her {{hand}}.",
            },
            {
              ru: "У него есть (досл.: Он имеет) деньги в костюме.",
              en: "He has {{money}} in his {{suit}}.",
            },
            {
              ru: "Я не понимаю твоего вопроса.",
              en: "I don’t understand your {{question}}.",
            },
            {
              ru: "Какой дорогой ты выходишь из сада?",
              en: "What {{way}} do you go out of the {{garden}}?",
            },
            {
              ru: "Это было третье животное, а не рыба.",
              en: "It was the third {{animal}} but not a {{fish}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Глагол <strong>to be</strong> - <strong>быть</strong> в настоящем завершённом времени
            имеет форму <strong>have been</strong>. Глагол в этом времени обозначает действие,
            которое началось в прошлом, но результат его связан с моментом речи. Подробнее о
            настоящем завершённом времени читайте в следующих уроках.
          </em>
        </p>
        <p>Проследим на примерах:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I **__have__** never been to Paris.",
              ru: "Я никогда не был в Париже. (*до сих пор*)",
            },
            {
              en: "I **__have__** always **__been__** a driver.",
              ru: "Я всегда был водителем. (*и остаюсь им сейчас*)",
            },
            { en: "I **__have been__** to London.", ru: "Я был в Лондоне." },
            {
              en: "I **__have been__** to the church, and he **__has been__** there.",
              ru: "Я был в церкви, и он был там.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Мы уже знаем слова:</p>
        <VocabList
          items={[
            { en: "some", ru: "несколько, немного" },
            { en: "times", ru: "времена, разы" },
          ]}
        />
        <p>Соединенные друг с другом, они образуют новое слово:</p>
        <VocabList items={[{ en: "sometimes", ru: "временами, иногда, неоднократно" }]} />
        <p>
          <em>Это слово часто стоит в начале или конце предложения.</em>
        </p>
      </Group>
      <Group>
        <p>Переведите на русский язык следующие предложения:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Sometimes I see their sisters.",
              ru: "{{Иногда я вижу их сестер.}}",
            },
            {
              en: "I have been to his house.",
              ru: "{{Я был в его доме (я знаю, как он живет).}}",
            },
            { en: "This is the right way.", ru: "{{Это правильный способ.}}" },
            { en: "So you have no money?", ru: "{{Так у тебя нет денег?}}" },
            {
              en: "We visit this garden sometimes.",
              ru: "{{Временами мы посещаем этот сад.}}",
            },
            {
              en: "Have you never been to Paris?",
              ru: "{{Ты никогда не был в Париже?}}",
            },
            {
              en: "It’s a good and short question.",
              ru: "{{Это хороший и короткий вопрос.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Обратите внимание на употребление английских слов <strong>many</strong> и{" "}
          <strong>much</strong>:
        </p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            { en: "**__much__** work", ru: "много работы" },
            { en: "**__much__** traffic", ru: "интенсивное уличное движение" },
            { en: "**__much__** money", ru: "много денег" },
            { en: "**__much__** time", ru: "много времени" },
            { en: "**__many__** animals", ru: "много зверей" },
            { en: "**__many__** desks", ru: "много столов" },
            { en: "**__many__** pens", ru: "много ручек" },
            { en: "**__many__** times", ru: "много раз" },
          ]}
        />
        <p>Обратите внимание:</p>
        <VocabList
          items={[
            { en: "much fish", ru: "много рыбы" },
            { en: "many fishes", ru: "много рыбы" },
          ]}
        />
        <p>
          <strong>much</strong> - <em>много</em> - употребляется с неисчисляемыми существительными
        </p>
        <p>
          <strong>many</strong> - <em>много</em> - употребляется с исчисляемыми существительными
        </p>
      </Group>
      <Group>
        <p>
          Потренируйтесь в употреблении <strong>many</strong> и <strong>much</strong>, вставив их на
          месте пропусков:
        </p>
        <p>
          <EnLine text={"Yes, I have been there for {{many}} days."} />
          <br />
          <EnLine text={"I think I have {{much}} shopping to do."} />
          <br />
          <EnLine text={"We don’t see {{much}} through the window."} />
          <br />
          <EnLine text={"In this town there are {{many}} hotels."} />
        </p>
      </Group>
      <Group>
        <p>
          <em>
            К существительным во мн. числе, оканчивающимся на глухие согласные{" "}
            <strong>s, sh</strong> или <strong>ch</strong>, добавляется окончание{" "}
            <strong>-es</strong> или <strong>-s</strong>, если слово оканчивается на{" "}
            <strong>-e</strong>:
          </em>
        </p>
        <p>
          bus - buses
          <br />
          church - churches
          <br />
          house - houses
          <br />
          office - offices
        </p>
        <p>
          Это правило относится и к глаголам 3 л. ед. ч. наст. вр.: в этой форме они имеют окончание{" "}
          <strong>-s</strong>:
        </p>
        <VocabList
          items={[
            { en: "to teach", ru: "учить, преподавать" },
            { en: "I teach", ru: "я учу" },
            { en: "he teaches", ru: "он учит" },
          ]}
        />
      </Group>
      <Group>
        <p>Выучим еще несколько глаголов:</p>
        <VocabList
          items={[
            { en: "to keep", ru: "держать" },
            { en: "to pay", ru: "платить" },
            { en: "to hear", ru: "слышать" },
            { en: "to try", ru: "пробовать, пытаться" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Прочтите предложения, проверяя свое произношение и обращая особое внимание на перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He tries to keep money in his hands.",
              ru: "Он пытается удержать деньги в (своих) руках.",
            },
            { en: "Her sister teaches them to read.", ru: "Её сестра учит их читать." },
            {
              en: "Who pays the money for this suit?",
              ru: "Кто платит деньги за этот костюм?",
            },
            {
              en: "Do you hear the animals in the garden?",
              ru: "Ты слышишь зверей в саду?",
            },
            {
              en: "They try to ask you a question.",
              ru: "Они пытаются задать тебе вопрос.",
            },
            {
              en: "I hear much traffic behind these houses.",
              ru: "Я слышу интенсивное уличное движение за этими домами.",
            },
            {
              en: "He keeps twenty fishes in his hands.",
              ru: "Он держит 20 рыбин в (своих) руках.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите на английский язык, используя новый материал:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я плачу тебе какие-то (немного) деньги.",
              en: "{{I pay you some money.}}",
            },
            { ru: "Вчера я пошел домой.", en: "{{Yesterday I went home.}}" },
            { ru: "Я задам много вопросов.", en: "{{I’ll ask many questions.}}" },
            { ru: "Он бывал в Париже.", en: "{{He has been to Paris.}}" },
            {
              ru: "Я слышу ее ребенка в саду.",
              en: "{{I hear her baby in the garden.}}",
            },
            {
              ru: "Ему нравится держать это животное.",
              en: "{{He likes to keep this animal.}}",
            },
            { ru: "Это неправильный путь.", en: "{{This is not the right way.}}" },
            {
              ru: "Иногда он посещает два почтамта.",
              en: "{{Sometimes he visits two post-offices.}}",
            },
            {
              ru: "Я также должен заплатить за много книг.",
              en: "{{I also have to pay for many books.}}",
            },
            {
              ru: "Они пробуют выйти из сада.",
              en: "{{They try to go out of the garden.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Запомните новое слово:</p>
        <VocabList items={[{ en: "together", ru: "вместе" }]} />
      </Group>
      <Group>
        <p>Прочитайте английские предложения, обращая внимание на произношение и перевод:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I go together with her sister.", ru: "Я иду вместе с ее сестрой." },
            {
              en: "On Wednesday they’ll come together.",
              ru: "В среду они придут вместе.",
            },
            {
              en: "I work together with your father.",
              ru: "Я работаю вместе с твоим отцом.",
            },
            {
              en: "They went together through the park.",
              ru: "Они вместе шли через парк.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>Больше чем</em> по-английски <strong>more than</strong>.
        </p>
        <p>
          Прочтите предложения, тщательно отрабатывая произношение и стараясь запомнить перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "There are more than eleven churches.",
              ru: "Церквей больше, чем одиннадцать.",
            },
            {
              en: "There are more buses than cars.",
              ru: "Автобусов больше, чем машин.",
            },
            {
              en: "I have more money than I have to pay.",
              ru: "У меня больше денег, чем я должен заплатить.",
            },
            { en: "This is more than I want.", ru: "Это больше, чем я хочу." },
            { en: "I was there for more than an hour.", ru: "Я был там больше часа." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Для запоминания новых слов выполним несколько упражнений. Они не простые, поэтому
          работайте внимательно.
        </p>
        <p>Переведите с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я не была на почте больше, чем двенадцать недель.",
              en: "{{I haven’t been to the post-office for more than twelve weeks.}}",
            },
            {
              ru: "Она пытается посетить ту часовню со своей мамой.",
              en: "{{She tries to visit that chapel together with her mother.}}",
            },
            {
              ru: "Они просят больше рыбы, чем я хочу им дать.",
              en: "{{They ask for more fish than I want to give them.}}",
            },
            {
              ru: "Эти парни должны вместе ждать денег, чтобы заплатить за свои костюмы.",
              en: "{{The boys have to wait for the money together to pay for their suits.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Еще два новых слова:</p>
        <VocabList
          items={[
            { en: "cheap", ru: "дешевый" },
            { en: "expensive", ru: "дорогой" },
          ]}
        />
        <p>Например:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Эта большая машина дорогая.", en: "This big car is expensive." },
            { ru: "Некоторые костюмы дешёвые.", en: "Some suits are cheap." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Переведите на английский, проверив правильность перевода и произношения с помощью фильтра:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "(Есть) Больше, чем пять рыбин.",
              en: "{{There are more than five fish.}}",
            },
            { ru: "(Эта) Рыба недорогая.", en: "{{The fish is not expensive.}}" },
            {
              ru: "В среду мы пойдем вместе.",
              en: "{{On Wednesday we’ll go together.}}",
            },
            {
              ru: "Я была в дешёвом магазине.",
              en: "{{I have been to a cheap shop.}}",
            },
            {
              ru: "Ты слышишь больше, чем двух животных?",
              en: "{{Do you hear more than two animals?}}",
            },
            {
              ru: "Дешёвый способ - пойти вместе.",
              en: "{{The cheap way is to go together.}}",
            },
            {
              ru: "Вчера я была в дорогой гостинице.",
              en: "{{Yesterday I was in an expensive hotel.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Глагол <strong>to be</strong> в простом прошедшем времени имеет формы{" "}
            <strong>was</strong> (ед. ч.) и <strong>were</strong> (мн. ч.) и соответствует в русском
            языке глаголам <strong>был, находился</strong>.
          </em>
        </p>
        <p>
          <em>единственное число</em>
        </p>
        <VocabList
          items={[
            { en: "I was", ru: "я был" },
            { en: "you were", ru: "ты был" },
            { en: "he was", ru: "он был" },
          ]}
        />
        <p>
          <em>множественное число</em>
        </p>
        <VocabList
          items={[
            { en: "we were", ru: "мы были" },
            { en: "you were", ru: "вы были" },
            { en: "they were", ru: "они были" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Употребите глагол <strong>to be</strong> в настоящем и прошедшем простом времени, выбрав
          нужную форму. Проверьте себя с помощью фильтра:
        </p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "это было", en: "{{it was}}" },
            { ru: "я есть", en: "{{I am}}" },
            { ru: "она была", en: "{{she was}}" },
            { ru: "мы есть", en: "{{we are}}" },
            { ru: "они есть", en: "{{they are}}" },
            { ru: "вы были", en: "{{you were}}" },
            { ru: "вы есть", en: "{{you are}}" },
            { ru: "он есть", en: "{{he is}}" },
            { ru: "они были", en: "{{they were}}" },
            { ru: "оно было", en: "{{it was}}" },
            { ru: "ты есть", en: "{{you are}}" },
            { ru: "мы были", en: "{{we were}}" },
          ]}
        />
      </Group>
      <Group>
        <p>Заполните пропуски в английских предложениях соответствующими словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "*Вчера* мы *были* в Париже.",
              en: "{{Yesterday}} we {{were}} in Paris.",
            },
            {
              ru: "*Это дорогой* город для покупок.",
              en: "It {{is}} an {{expensive}} town for shopping.",
            },
            {
              ru: "Девушки *поехали* автобусом *вместе*.",
              en: "The girls {{went}} by bus {{together}}.",
            },
            {
              ru: "*Было больше, чем* пять девушек.",
              en: "There {{were}} {{more}} {{than}} five girls.",
            },
            {
              ru: "*Вторник был* приятным днем.",
              en: "{{Tuesday}} {{was}} a nice day.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вспомним уже известные Вам притяжательные местоимения <strong>your, his, my</strong>,
          например:
        </p>
        <VocabList
          items={[
            { en: "my hand", ru: "моя рука" },
            { en: "your mouth", ru: "ваш рот" },
            { en: "his eyes", ru: "его глаза" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Переведите словосочетания с русского на английский, употребляя притяжательные местоимения:
        </p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "мое имя", en: "{{my}} name" },
            { ru: "их кухня", en: "{{their}} kitchen" },
            { ru: "ее спальня", en: "{{her}} bedroom" },
            { ru: "его костюм", en: "{{his}} suit" },
            { ru: "ваши дома", en: "{{your}} houses" },
            { ru: "твой стол", en: "{{your}} desk" },
            { ru: "наши книги", en: "{{our}} books" },
            { ru: "моя дочь", en: "{{my}} daughter" },
            { ru: "ваш сын", en: "{{your}} son" },
            { ru: "их бюро", en: "{{their}} office" },
          ]}
        />
      </Group>
      <Group>
        <p>Данные предложения переведите на русский язык, проверяя себя с помощью фильтра:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I’ll come tomorrow.", ru: "{{Я приду завтра.}}" },
            { en: "Today I’m at school.", ru: "{{Сегодня я в школе.}}" },
            { en: "Yesterday I was in Paris.", ru: "{{Вчера я был в Париже.}}" },
            {
              en: "I’ll visit you in half an hour.",
              ru: "{{Я тебя навещу через полчаса.}}",
            },
            {
              en: "I’ve been here for more than a day.",
              ru: "{{Я был здесь больше, чем один день.}}",
            },
            { en: "We’ll try to go together.", ru: "{{Мы попробуем пойти вместе.}}" },
            {
              en: "This week I’ll teach you to drive.",
              ru: "{{На этой неделе я буду учить тебя водить машину.}}",
            },
            {
              en: "This morning I was in the chapel.",
              ru: "{{Этим утром я был в часовне.}}",
            },
            {
              en: "On Sunday we’ll go to the church.",
              ru: "{{В воскресенье мы пойдем в церковь.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Простое будущее время <strong>Future Indefinite Tense</strong> образуется при помощи
            вспомогательного глагола
          </em>
        </p>
        <p>
          <strong>shall</strong> (с 1-м лицом ед. и мн. ч.)
          <br />и<br />
          <strong>will</strong> (с остальными лицами)
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I **shall be** there in time.", ru: "Я *буду* там вовремя." },
            { en: "You **will try** to come.", ru: "Ты *постараешься* прийти." },
          ]}
        />
        <p>
          <em>
            Но в разговорной речи как в Англии, так и в США обычно употребляют <strong>will</strong>{" "}
            вместо <strong>shall</strong>, и для обоих глаголов принята сокращенная форма{" "}
            <strong>’ll</strong>:
          </em>
        </p>
        <p>
          I <strong>shall</strong> write. = <strong>I’ll</strong> write.
          <br />
          You <strong>will</strong> write. = <strong>You’ll</strong> write.
          <br />I <strong>will</strong> be free tonight. = <strong>I’ll</strong> be free tonight.
        </p>
      </Group>
      <Group>
        <p>
          <em>
            Вы, вероятно, помните еще со школы термин ”условное (сослагательное) наклонение”? На
            всякий случай мы Вам напомним. Глаголы в английском языке, как и в русском, имеют три
            формы наклонения: <strong>изъявительное, условное</strong> и{" "}
            <strong>повелительное</strong>.
          </em>
        </p>
        <p>
          Например:
          <br />Я помогаю тебе. - <em>изъявит. накл.</em>
          <br />Я помог бы тебе. - <em>условное накл.</em>
          <br />
          Помоги мне. - <em>повелит. накл.</em>
        </p>
        <p>
          <em>
            Во втором предложении есть как бы скрытое условие, при выполнении которого действие
            могло бы произойти. Отсюда и название - <strong>условное наклонение</strong>. Для его
            образования используются два вспомогательных глагола:
          </em>
        </p>
        <p>
          <strong>should</strong> и <strong>would</strong>.
        </p>
        <p>
          <em>
            Они соответствуют глаголам <strong>shall</strong> и <strong>will</strong> в прошедшем
            времени. После этих вспомогательных глаголов частица <strong>to</strong> не
            употребляется. Запомните, что <strong>would</strong> передает значение бы, а{" "}
            <strong>should</strong> чаще используется для передачи значения следовало бы.
          </em>
        </p>
      </Group>
      <Group>
        <p>В конце этой части урока еще одно новое слово:</p>
        <VocabList items={[{ en: "dog", ru: "собака" }]} />
      </Group>
      <Group>
        <p>
          В последнем упражнении этой части урока обобщён весь новый материал. Оно проконтролирует
          усвоение Вами новых слов и правил. Ко второй части урока переходите лишь в том случае,
          если это упражнение не составит для Вас труда. Если же при его выполнении возникнут
          трудности, повторите материал урока еще раз.
        </p>
        <p>Переведите на английский язык:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Это моя сестра.", en: "{{This is my sister.}}" },
            { ru: "У нас есть зеленый сад.", en: "{{We have a green garden.}}" },
            {
              ru: "Имеется (существует) больше, чем три способа (пути).",
              en: "{{There are more than three ways.}}",
            },
            { ru: "Иногда они шли вместе.", en: "{{Sometimes they went together.}}" },
            { ru: "У этой собаки большой рот.", en: "{{The dog has a big mouth.}}" },
            { ru: "Я задаю тебе вопросы.", en: "{{I ask you questions.}}" },
            {
              ru: "Я храню этот дорогой костюм.",
              en: "{{I keep this expensive suit.}}",
            },
            { ru: "Он видит много рыбы (рыбин).", en: "{{He sees many fishes.}}" },
            {
              ru: "У меня нет денег, чтобы заплатить тебе.",
              en: "{{I have no money to pay you.}}",
            },
            { ru: "Кто был здесь во вторник?", en: "{{Who was here on Tuesday?}}" },
            { ru: "Животные не имеют рук.", en: "{{Animals have no hands.}}" },
            {
              ru: "Я много раз был в Париже.",
              en: "{{I have been to Paris many times.}}",
            },
            { ru: "Он учит Вас писать.", en: "{{He teaches you to write.}}" },
            { ru: "Вчера ты был в саду.", en: "{{Yesterday you were in the garden.}}" },
            {
              ru: "В среду они ездили автобусом.",
              en: "{{On Wednesday they went by bus.}}",
            },
            {
              ru: "В Париже интенсивное уличное движение.",
              en: "{{There is much traffic in Paris.}}",
            },
            { ru: "Он приедет завтра.", en: "{{He will come tomorrow.}}" },
            {
              ru: "Я буду пытаться выехать в пятницу.",
              en: "{{I shall try to go on Friday.}}",
            },
            { ru: "Эти дома дешёвые.", en: "{{These houses are cheap.}}" },
            { ru: "Мы часто ходили вместе.", en: "{{We often went together.}}" },
            { ru: "Мы часто были вместе.", en: "{{We were often together.}}" },
            {
              ru: "Я бы поехала третьим автобусом.",
              en: "{{I would take the third bus.}}",
            },
            { ru: "Первые два автобуса.", en: "{{The first two buses.}}" },
            { ru: "Ты слышишь мою сестру?", en: "{{Do you hear my sister?}}" },
          ]}
        />
      </Group>
      <Group>
        <p>И снова работаем над произношением:</p>
        <p>
          book, good, would;
          <br />
          way, pay, day, baby;
          <br />
          cheap, keep, teach, eat, read;
          <br />
          hand, man, animal, than;
          <br />
          try, my, I, five;
          <br />
          sister, office, this, visit;
        </p>
      </Group>
    </>
  );
}
