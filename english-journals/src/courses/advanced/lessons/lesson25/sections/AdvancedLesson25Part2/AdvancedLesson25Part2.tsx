import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function AdvancedLesson25Part2() {
  return (
    <>
      <h2>УРОК 25. ЧАСТЬ ВТОРАЯ</h2>
      <p>Очередную часть урока начнем с повторения слов.</p>
      <ExerciseSection title="A.">
        <Group>
          <p>Дополните английские предложения недостающими словами или выражениями:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Он всегда прислушивается к голосу рассудка.",
                en: "He always listens to {{reason.}}",
              },
              {
                ru: "Я сделаю это в память о моих родителях, которые погибли в автокатастрофе.",
                en: "I'll do that in {{memory}} of my parents who were killed in a car accident.",
              },
              {
                ru: "Я не нуждаюсь в напоминании, чтобы уплатить этот штраф.",
                en: "I don't need a {{reminder}} to pay the fine.",
              },
              {
                ru: "Как долго она находится в больнице для душевнобольных?",
                en: "How long has she been in a {{mental}} home?",
              },
              {
                ru: "Она известна своим безумием.",
                en: "She is known for her {{insanity.}}",
              },
              {
                ru: "Кто сейчас заботится об этих душевнобольных пациентах?",
                en: "Who'll take care of the {{mental}} patients now?",
              },
              {
                ru: "Я не верю в здравый смысл.",
                en: "I don't believe in {{common sense.}}",
              },
              {
                ru: "Почему он делает намеки на мой рост?",
                en: "Why is he making {{allusions}} about my height?",
              },
              {
                ru: "Твой совет был очень ценным для меня.",
                en: "Your {{hint}} was very precious for me.",
              },
              {
                ru: "После того, как его ударили камнем, он потерял сознание.",
                en: "After he was hit with a stone, he lost {{consciousness.}}",
              },
              {
                ru: "Я не люблю надоедливых людей.",
                en: "I don't like {{meddlesome}} persons.",
              },
              {
                ru: "Он не понимал того, что вокруг него происходило.",
                en: "He wasn't {{conscious}} of what was going around him.",
              },
              {
                ru: "Подсознательно он понимал, что ему не следует туда идти.",
                en: "He knew {{subconsciously}} he shouldn't go there.",
              },
              {
                ru: "Можешь ли ты припомнить, когда он прибыл на вокзал?",
                en: "Can you {{recollect}} when he arrived at the station?",
              },
              {
                ru: "Моя свадьба - один из самых памятных дней моей жизни.",
                en: "My wedding is one of the most {{memorable}} days of my life.",
              },
              {
                ru: "Ты напоминаешь мне моего покойного дядю.",
                en: "You {{remind}} me of my late uncle.",
              },
              {
                ru: "Он намекнул на мои замечания о том, как он выглядит.",
                en: "He {{alluded}} to my remarks about his looks.",
              },
              {
                ru: "Тяжело говорить с рассеянными людьми.",
                en: "It's hard to talk to {{absent-minded}} people.",
              },
              {
                ru: "Позаботься о том, чтобы он получил (эти) чеки завтра.",
                en: "{{Mind}} that he gets the cheques tomorrow.",
              },
              {
                ru: "Каждый знает, что у него очень хорошая память.",
                en: "Everybody knows he has a very {{retentive}} memory.",
              },
              {
                ru: "Ты не можешь сохранить все фотографии.",
                en: "You can't {{retain}} all the pictures.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>
            Повторим использование существительных в роли прилагательных; прилагательные,
            образованные от существительных, а также некоторые формы причастия прошедшего времени,
            используемые в качестве прилагательных. Переведите на английский:
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Не ешь эти гнилые яблоки.",
                en: "{{Don't eat these rotten apples.}}",
              },
              {
                ru: "Пьяные мужчины напали на молодую девушку.",
                en: "{{Drunken men attacked a young girl.}}",
              },
              {
                ru: "Они вскоре будут праздновать свою золотую свадьбу.",
                en: "{{They'll be soon celebrating their golden wedding.}}",
              },
              {
                ru: "В (этом) амбаре нет земляного пола.",
                en: "{{The barn has no earthen floor.}}",
              },
              {
                ru: "Он известен своими сладкими речами (досл.: словами).",
                en: "{{He is known for his silken words.}}",
              },
              {
                ru: "Мне не нравятся латунные пуговицы.",
                en: "{{I don't like brass buttons.}}",
              },
              {
                ru: "Его деревянное лицо не много скажет тебе.",
                en: "{{His wooden face won't tell you much.}}",
              },
              {
                ru: "Эта свинцовая защита должна защитить нас от радиоактивного излучения.",
                en: "{{The lead shield should protect us from radioactive radiation.}}",
              },
              {
                ru: "Мы должны купить несколько восковых свеч.",
                en: "{{We need to buy a few wax candles.}}",
              },
              {
                ru: "Как делаются эти латунные инструменты?",
                en: "{{How are these brass instruments made?}}",
              },
              { ru: "Это была бесстыдная ложь.", en: "{{That was a brazen lie.}}" },
              {
                ru: "Мне нравится прикасаться к ее шелковым волосам.",
                en: "{{I like touching her silken hair.}}",
              },
              {
                ru: "Шелковые платья можно купить в том магазине.",
                en: "{{Silk dresses can be bought in that shop.}}",
              },
              {
                ru: "У него всегда чисто выбритое лицо.",
                en: "{{He always has a clean-shaven face.}}",
              },
              {
                ru: "У него была вспухшая нога после укуса комара.",
                en: "{{He had a swollen leg after he was bitten by a mosquito.}}",
              },
              {
                ru: "Все любовались ее кожей цвета воска.",
                en: "{{Everybody admired her waxen skin.}}",
              },
              {
                ru: "Его впалые щеки выглядят очень плохо.",
                en: "{{His sunken cheeks look very bad.}}",
              },
              {
                ru: "Означают ли свинцовые тучи, что скоро будет дождь?",
                en: "{{Does the leaden sky mean that it'll be raining soon?}}",
              },
              {
                ru: "Эти жители деревни по-прежнему пользуются деревянными ложками.",
                en: "{{These villagers are still using wooden spoons.}}",
              },
              {
                ru: "Ей нравится носить шерстяные вязаные кофты.",
                en: "{{She likes wearing woollen jerseys.}}",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Познакомьтесь со словами, которые связаны со второй частью нашего текста. Прочтите их
          несколько раз и запомните перевод:
        </p>
        <VocabList
          items={[
            { en: "fluid", ru: "жидкость" },
            { en: "retention", ru: "задержка, удерживание; память" },
            { en: "to swell (up)", ru: "опухать, напухать" },
            { en: "to loosen", ru: "расшататься, ослабить, распустить" },
            { en: "to disembark", ru: "выйти, сойти (из самолета, с корабля)" },
            { en: "stopover", ru: "краткая остановка, привал во время путешествия" },
            { en: "terminal", ru: "конечная или начальная остановка, терминал" },
            { en: "circulation", ru: "циркуляция" },
            { en: "dehydration", ru: "обезвоживание" },
            { en: "moisturizer", ru: "увлажняющий крем" },
            { en: "exposed", ru: "подверженный воздействию, открытый" },
            { en: "balm", ru: "бальзам" },
            { en: "contact lenses", ru: "контактные линзы" },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите внимательно предложения с новыми словами:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He suffered from fluid retention.",
              ru: "Он страдал от накопления в организме (досл.: удержания) жидкости.",
            },
            {
              en: "My feet swell whenever I drink a lot of liquids.",
              ru: "У меня опухают ступни ног, когда я пью много жидкостей.",
            },
            {
              en: "Loosen your seat-belts.",
              ru: "Ослабьте (расстегните) ваши ремни безопасности.",
            },
            {
              en: "When do we disembark from the ship?",
              ru: "Когда мы сходим с корабля?",
            },
            {
              en: "How many stopovers will you have during your tour?",
              ru: "Сколько привалов у вас будет во время путешествия?",
            },
            {
              en: "A new terminal will be built at this airport.",
              ru: "Новый терминал будет построен в этом аэропорту.",
            },
            {
              en: "I exercise every morning to stimulate my circulation.",
              ru: "Я упражняюсь каждое утро, чтобы стимулировать свое кровообращение.",
            },
            {
              en: "Dehydration is particularly dangerous for infants.",
              ru: "Обезвоживание особенно опасно для младенцев.",
            },
            {
              en: "Could I have a moisturizer, please?",
              ru: "Могу ли я приобрести увлажняющий крем?",
            },
            {
              en: "Keep the substance away from exposed skin.",
              ru: "Держи это вещество подальше от открытой кожи.",
            },
            { en: "The balm will heal your wounds.", ru: "Бальзам залечит твои раны." },
            {
              en: "Contact lenses irritate my eyes.",
              ru: "Контактные линзы раздражают мои глаза.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Проверьте, запомнили ли Вы уже новые слова. Дополните ими английские предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Задержка жидкости - результат чрезмерного питья воды или иных жидкостей.",
              en: "Fluid {{retention}} results from excessive drinking water or other liquids.",
            },
            {
              ru: "(Этот) бальзам принес мне облегчение.",
              en: "The {{balm}} brought me relief.",
            },
            {
              ru: "Он прыгал вверх и вниз, чтобы стимулировать кровообращение.",
              en: "He jumped up and down to get the {{circulation}} going.",
            },
            {
              ru: "Почему ты не носишь контактные линзы?",
              en: "Why don't you wear {{contact lenses?}}",
            },
            {
              ru: "Я опухаю, когда меня кусают комары.",
              en: "I {{swell up}} when I am bitten by mosquito.",
            },
            {
              ru: "Я советую тебе использовать этот увлажняющий крем.",
              en: "I advise you to use this {{moisturizer.}}",
            },
            {
              ru: "Я посоветовал ей распустить ее волосы.",
              en: "I advised her to {{loosen}} her hair.",
            },
            {
              ru: "Это - одна из самых дальних (открытых) морских прогулок.",
              en: "This is one of the most {{exposed}} of the seaside promenades.",
            },
            {
              ru: "Сколько раз Вы выходили из самолета на остановках?",
              en: "How many times did you {{disembark}} from the plane during {{stopovers?}}",
            },
            {
              ru: "Наш щенок болен, и его следует кормить только жидкой пищей.",
              en: "Our puppy is sick and must be fed {{fluids}} only.",
            },
            {
              ru: "Один из трех терминалов аэропорта временно закрыт.",
              en: "One of the three {{terminals}} at the airport is temporarily closed.",
            },
            {
              ru: "Обезвоживание наступает в результате утраты жидкости.",
              en: "{{Dehydration}} results from the loss of fluid.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Знакомство с новыми словами позволит Вам понять вторую часть текста. Прочтите его
          внимательно:
        </p>
        <div>
          <h3>Effects of in-flight inactivity and dehydration</h3>
          <p>
            In-flight inactivity leads to fluid retention, which makes feet swell. Loosen clothes,
            remove shoes and, if possible, disembark at stopovers to walk around the terminal. Even
            in flight, exercise often to stimulate circulation. To avoid dehydration in the dry air
            of the cabin, drink water or juice. Use a moisturizer on exposed skin and a balm on your
            lips. Remove contact lenses to reduce dry-eye irritation.
          </p>
        </div>
      </Group>
      <Group>
        <p>Вначале переведем предложения текста с английского языка на русский:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "In-flight inactivity leads to fluid retention, which makes feet swell.",
              ru: "{{Неподвижность во время полета приводит к скапливанию в организме жидкости, которая вызывает опухание стоп.}}",
            },
            {
              en: "Loosen clothes, remove shoes and, if possible, disembark at stopovers to walk around the terminal.",
              ru: "{{Расстегните (досл.: ослабьте) одежду, снимите туфли и, если это возможно, выходите из самолета во время остановок, чтобы прогуляться по терминалу.}}",
            },
            {
              en: "Even in flight, exercise often to stimulate circulation.",
              ru: "{{Даже во время полета часто делайте упражнения, чтобы стимулировать кровообращение.}}",
            },
            {
              en: "To avoid dehydration in the dry air of the cabin, drink water or juice.",
              ru: "{{Чтобы избежать обезвоживания в сухом воздухе в салоне, пейте воду или сок.}}",
            },
            {
              en: "Use a moisturizer on exposed skin and a balm on your lips.",
              ru: "{{Нанесите увлажняющий крем на открытые части кожи и бальзам - на губы.}}",
            },
            {
              en: "Remove contact lenses to reduce dry-eye irritation.",
              ru: "{{Снимите контактные линзы, чтобы уменьшить раздражение из-за сухости глаз.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Сможете ли Вы ответить на вопросы? Попробуйте:</p>
        <TransExercise
          direction="en-en2"
          items={[
            {
              en: "What does in-flight inactivity lead to?",
              en2: "{{In-flight inactivity leads to fluid retention.}}",
            },
            {
              en: "What happens as a result of fluid retention?",
              en2: "{{As a result of fluid retention feet swell.}}",
            },
            {
              en: "What are travellers advised to do at stopovers?",
              en2: "{{At stopovers they are advised to disembark and to walk around the terminal.}}",
            },
            {
              en: "Why are they advised to exercise often even in flight?",
              en2: "{{Even in flight they are advised to exercise often in order to stimulate circulation.}}",
            },
            {
              en: "What are they supposed to do to avoid dehydration in the dry air of the cabin?",
              en2: "{{To avoid dehydration in the dry air of the cabin, they are supposed to drink water or juice and use a moisturizer on exposed skin and a balm on their lips.}}",
            },
            {
              en: "What should they do to reduce dry-eye irritation?",
              en2: "{{They should remove contact lenses to reduce dry-eye irritation.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите следующие словосочетания на английский язык:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            {
              ru: "отсутствие движений во время полета",
              en: "{{in-flight inactivity}}",
            },
            { ru: "задержка жидкости", en: "{{fluid retention}}" },
            { ru: "ослабить (расстегнуть) одежду", en: "{{to loosen clothes}}" },
            { ru: "прогуляться по терминалу", en: "{{to walk around the terminal}}" },
            {
              ru: "выйти из самолета во время стоянки",
              en: "{{to disembark at stopovers}}",
            },
            { ru: "стимулировать кровообращение", en: "{{to stimulate circulation}}" },
            {
              ru: "обезвоживание из-за (в результате) сухого воздуха кабины",
              en: "{{dehydration in the dry air of the cabin}}",
            },
            { ru: "открытая кожа", en: "{{exposed skin}}" },
            {
              ru: "раздражение из-за (в результате) сухости глаз",
              en: "{{dry-eye irritation}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В грамматической части займемся существительными, значение которых во множественном числе
          может отличаться от значения в единственном числе:
        </p>
        <VocabList
          items={[
            { en: "air", ru: "воздух" },
            { en: "airs", ru: "важничанье" },
            { en: "to give oneself airs", ru: "задирать нос, зазнаваться" },
          ]}
        />
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Why can't she help giving herself airs?",
              ru: "Почему она не может не задирать нос?",
            },
          ]}
        />
      </Group>
      <VocabList
        items={[
          { en: "ash", ru: "зола, пепел" },
          { en: "ashes", ru: "прах" },
        ]}
      />
      <TransExercise
        direction="en-ru"
        items={[
          {
            en: "They went to collect their parents' ashes from the crematorium.",
            ru: "Они пошли в крематорий забрать прах своих родителей.",
          },
        ]}
      />
      <VocabList
        items={[
          { en: "custom", ru: "привычка, обычай" },
          { en: "customs", ru: "таможня, таможенные органы, таможенный контроль" },
        ]}
      />
      <TransExercise
        direction="en-ru"
        items={[{ en: "I went through the customs.", ru: "Я прошел таможенный контроль." }]}
      />
      <VocabList
        items={[
          { en: "damage", ru: "повреждение" },
          { en: "damages", ru: "убытки, компенсация за убытки" },
        ]}
      />
      <TransExercise
        direction="en-ru"
        items={[
          {
            en: "Has the court awarded damages to you?",
            ru: "Присудил ли Вам суд компенсацию?",
          },
        ]}
      />
      <VocabList
        items={[
          { en: "fund", ru: "фонд (деньги, собранные для какой-то цели)" },
          { en: "funds", ru: "финансовые средства, наличные деньги" },
        ]}
      />
      <TransExercise
        direction="en-ru"
        items={[
          {
            en: "They set up a disaster fund.",
            ru: "Они основали фонд на случай стихийных бедствий.",
          },
          {
            en: "The government wants to cut back the funds for the program.",
            ru: "Правительство хочет уменьшить финансирование этой программы.",
          },
        ]}
      />
      <VocabList
        items={[
          { en: "glass", ru: "стекло" },
          { en: "glasses", ru: "очки" },
        ]}
      />
      <TransExercise
        direction="en-ru"
        items={[
          {
            en: "I need a new pair of sunglasses.",
            ru: "Мне нужна новая пара солнцезащитных очков.",
          },
        ]}
      />
      <VocabList
        items={[
          { en: "look", ru: "взгляд; модная одежда, силуэт (в моде)" },
          { en: "looks", ru: "вид (особенно хороший, привлекающий взгляд)" },
        ]}
      />
      <TransExercise
        direction="en-ru"
        items={[
          { en: "He had a very sad look.", ru: "У него был очень печальный взгляд." },
          {
            en: "This year's look is mini-skirts and trainers.",
            ru: "Модная одежда в этом году - миниюбки и кеды.",
          },
          {
            en: "I think of her looks a lot.",
            ru: "Я много думаю о том, как она выглядит.",
          },
        ]}
      />
      <VocabList
        items={[
          { en: "manner", ru: "способ" },
          { en: "manners", ru: "манеры; способ поведения в обществе" },
        ]}
      />
      <TransExercise
        direction="en-ru"
        items={[
          {
            en: "In this manner we discovered the truth.",
            ru: "Таким способом мы открыли правду.",
          },
          {
            en: "It's time you learnt manners.",
            ru: "Тебе пора научиться вести себя в обществе.",
          },
        ]}
      />
      <VocabList
        items={[
          { en: "minute", ru: "минута" },
          { en: "minutes", ru: "протокол (собрания)" },
        ]}
      />
      <TransExercise
        direction="en-ru"
        items={[
          {
            en: "You must learn how to take minutes.",
            ru: "Ты должен научиться тому, как вести протокол.",
          },
        ]}
      />
      <VocabList
        items={[
          { en: "pain", ru: "боль" },
          { en: "pains", ru: "усилия, труд, старания" },
          {
            en: "to take pains; to go to great pains",
            ru: "приложить все усилия; хорошо потрудиться",
          },
        ]}
      />
      <TransExercise
        direction="en-ru"
        items={[
          {
            en: "She always takes pains to look great.",
            ru: "Она всегда прилагает все усилия для того, чтобы выглядеть хорошо.",
          },
        ]}
      />
      <VocabList
        items={[
          { en: "scale", ru: "масштаб, размер" },
          { en: "scales; a pair of scales", ru: "весы" },
        ]}
      />
      <TransExercise
        direction="en-ru"
        items={[{ en: "Put it on the scales.", ru: "Положи это на весы." }]}
      />
      <VocabList
        items={[
          { en: "work", ru: "работа" },
          { en: "works", ru: "фабрика, предприятия (промышленные)" },
        ]}
      />
      <TransExercise
        direction="en-ru"
        items={[{ en: "I am on my way to the brick works.", ru: "Я еду на кирпичный завод." }]}
      />
      <Group>
        <p>
          Не следует также забывать о том, что некоторые из этих существительных сохраняют во
          множественном числе то же значение, что и в единственном, например:
        </p>
        <VocabList
          items={[
            { en: "customs", ru: "обычаи" },
            { en: "minutes", ru: "минуты" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Используем эти существительные в предложениях. Переведите несколько предложений на
          английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Воздух очень загрязнен в этом районе.",
              en: "{{The air is very polluted in this region.}}",
            },
            {
              ru: "В качестве компенсации он получил две тысячи фунтов.",
              en: "{{He got two thousand pounds in damages.}}",
            },
            {
              ru: "Они основали фонд для матерей-одиночек.",
              en: "{{They set up a fund for single mothers.}}",
            },
            {
              ru: "Наши средства недостаточны.",
              en: "{{Our funds are insufficient.}}",
            },
            {
              ru: "Я, должно быть, где-то затерял мои очки.",
              en: "{{I must have mislaid my glasses.}}",
            },
            {
              ru: "Она потеряла свой (прекрасный) вид.",
              en: "{{She has lost her looks.}}",
            },
            {
              ru: "Его манеры за столом ужасны.",
              en: "{{His table manners are awful.}}",
            },
            {
              ru: "Ты должен прочесть протокол нашей встречи.",
              en: "{{You must read the minutes of our meeting.}}",
            },
            {
              ru: "Он приложил большие усилия для того, чтобы организовать это представление.",
              en: "{{He took great pains to organize the performance.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В последнем упражнении повторим лексический материал, с которым Вы познакомились в этом
          уроке:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Что является причиной твоей усталости?",
              en: "{{What is the cause of your fatigue?}}",
            },
            {
              ru: "Он несколько раз спутал меня с моим братом.",
              en: "{{He has confused me with my brother several times.}}",
            },
            {
              ru: "Как я могу избежать опухания стоп?",
              en: "{{How can I stop my feet from swelling?}}",
            },
            {
              ru: "Я не имею понятия, как избавиться от этой проблемы.",
              en: "{{I have no idea how to shrug off the problem.}}",
            },
            {
              ru: "Этот увлажняющий крем ни к чему.",
              en: "{{This moisturizer is good for nothing.}}",
            },
            {
              ru: "Двадцатый век предлагает много удобств.",
              en: "{{The twentieth century offers many conveniences.}}",
            },
            {
              ru: "У меня будет несколько остановок по пути в Лондон.",
              en: "{{I am going to have a few stopovers on my way to London.}}",
            },
            {
              ru: "Его проблемы со здоровьем вызваны его плохим кровообращением.",
              en: "{{His health problems are brought about by his bad blood circulation.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В фонетической части поупражняемся со звуком <span data-transcription>[ŋ]</span>, который
          является довольно трудным в английском языке. В русском языке он не встречается. В
          английском слове он может располагаться как в середине, так и в конце слова, а после него
          могут быть звуки <span data-transcription>[k]</span> или{" "}
          <span data-transcription>[g]</span>.
        </p>
        <p>
          Поупражняемся с примерами вслух: nothing, something, swimming, singing, singer, bang,
          gong, thing, along.
        </p>
        <p>Поупражняемся с этим звуком в предложениях:</p>
        <div>
          <p>
            He wasn't singing anything.
            <br />
            The singer said “bang” and “gong”.
            <br />
            He put his finger on the lips.
            <br />I think he bought two things.
            <br />I saw him walking along the river bank.
          </p>
        </div>
      </Group>
    </>
  );
}
