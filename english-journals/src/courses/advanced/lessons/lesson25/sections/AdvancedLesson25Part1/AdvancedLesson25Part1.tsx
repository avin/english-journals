import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function AdvancedLesson25Part1() {
  return (
    <>
      <h2>УРОК 25. ЧАСТЬ ПЕРВАЯ</h2>
      <p>Урок начнем с повторения некоторых слов из области медицины:</p>
      <ExerciseSection title="A.">
        <Group>
          <p>Дополните английские предложения недостающими словами или словосочетаниями:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Его язва вскоре будет удалена.",
                en: "His {{ulcer}} will soon be removed.",
              },
              {
                ru: "Взболтай микстуру перед употреблением.",
                en: "Shake the {{mixture}} before use.",
              },
              {
                ru: "Как долго у тебя эта сыпь?",
                en: "How long have you had this {{rash?}}",
              },
              {
                ru: "Вчера ночью у него был сердечный приступ.",
                en: "Last night he suffered a {{heart attack.}}",
              },
              {
                ru: "У нее был еще один удар сегодня утром.",
                en: "She had another {{stroke}} this morning.",
              },
              {
                ru: "Кто оказал ей первую помощь?",
                en: "Who applied {{first aid}} to her?",
              },
              {
                ru: "Почему ты это сказал при моей маме (досл.: в области слышимости мамы)?",
                en: "Why did you say that within my mother's {{hearing?}}",
              },
              {
                ru: "В результате пищевого отравления его забрали в больницу.",
                en: "As a result of {{food poisoning}} he was taken to hospital.",
              },
              {
                ru: "Ему нужен новый слуховой аппарат.",
                en: "He needs a new {{hearing aid.}}",
              },
              {
                ru: "Он не может смириться (досл.: принять) со своей немощью.",
                en: "He is unable to accept his {{infirmities.}}",
              },
              {
                ru: "Они должны были начинать с самого начала.",
                en: "They had to start from {{scratch.}}",
              },
              {
                ru: "Она была жертвой обстоятельств.",
                en: "She was a {{victim}} of the circumstances.",
              },
              { ru: "У него волчий аппетит.", en: "He has a {{hearty}} appetite." },
              {
                ru: "Рана должна быть забинтована.",
                en: "The wound needs to be {{bandaged.}}",
              },
              {
                ru: "Некоторые домашние животные любят, когда их ласкают.",
                en: "Some domestic animals like being {{stroked.}}",
              },
              {
                ru: "Где ты растянул свою лодыжку?",
                en: "Where did you {{sprain}} your ankle?",
              },
              {
                ru: "Кто-то царапается в дверь.",
                en: "Someone's {{scratching}} at the door.",
              },
              {
                ru: "Эти звуки не слышны для людей.",
                en: "The sounds are {{inaudible}} to human beings.",
              },
              {
                ru: "Когда я его видел в последний раз, он выглядел очень бледным.",
                en: "When I saw him last time, he looked very {{pale.}}",
              },
              {
                ru: "Его левая рука парализована.",
                en: "His left hand is {{paralysed.}}",
              },
              {
                ru: "Эти звуки слышны только для летучих мышей.",
                en: "The sounds are {{audible}} to bats only.",
              },
              {
                ru: "Нельзя (досл.: Вы не должны) смеяться над косоглазыми детьми.",
                en: "You mustn't laugh at {{squinting}} children.",
              },
              { ru: "Он очень сильно хромает.", en: "He is {{limping}} badly." },
              {
                ru: "Мы не сделали бы это без помощи, которую вы нам оказали.",
                en: "We wouldn't have done that without the aid you {{rendered}} to us.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>
            Повторим употребление прошедшего простого и длительного времени для описания
            повторяющихся действий и существительных в функции прилагательных. Переведите
            предложения:
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "В те времена он покупал и продавал дома очень часто.",
                en: "{{In those days he bought and sold houses very often.}}",
              },
              {
                ru: "После ужина он ходил на прогулку.",
                en: "{{After supper he went for a walk.}}",
              },
              {
                ru: "По вечерам мы ходили в дискотеки.",
                en: "{{At night we went to discos.}}",
              },
              {
                ru: "Он всегда пытался убедить меня в том, что он был прав.",
                en: "{{He was always trying to convince me that he was right.}}",
              },
              {
                ru: "Я не люблю деревенскую жизнь.",
                en: "{{I don't like country life.}}",
              },
              {
                ru: "Это офисное здание было воздвигнуто два года тому назад.",
                en: "{{This office building was erected two years ago.}}",
              },
              {
                ru: "Он привык к городской жизни очень быстро.",
                en: "{{He got used to town life very quickly.}}",
              },
              {
                ru: "Мне не нужен перронный билет.",
                en: "{{I don't need a platform ticket.}}",
              },
              {
                ru: "Она купила несколько льняных простыней.",
                en: "{{She bought a few linen sheets.}}",
              },
              {
                ru: "Он собирает золотые и серебряные монеты.",
                en: "{{He collects gold and silver coins.}}",
              },
              {
                ru: "Ты когда-нибудь видел амстердамские каналы своими глазами?",
                en: "{{Have you ever seen the Amsterdam canals with your own eyes?}}",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>
            Переведите на английский язык выражения и фразы, которые используются в разговорной
            речи.
          </p>
          <TransExercise
            direction="ru-en"
            excludeFromPractice
            items={[
              {
                ru: "У меня ужасная головная боль.",
                en: "{{I have a splitting headache.}}",
              },
              { ru: "Она больна гриппом.", en: "{{She is down with flu.}}" },
              {
                ru: "Через минуту я спущусь вниз.",
                en: "{{I'll be down in a minute.}}",
              },
              {
                ru: "Давайте надеяться на лучшее.",
                en: "{{Let's hope for the best.}}",
              },
              {
                ru: "У него немного болит голова.",
                en: "{{He's got a slight headache.}}",
              },
              {
                ru: "Это значительное улучшение.",
                en: "{{That's a great improvement.}}",
              },
              {
                ru: "Она потеряла голову от страха.",
                en: "{{She was scared out of her wits.}}",
              },
              {
                ru: "Ситуация почти безнадежна.",
                en: "{{The situation is rather helpless.}}",
              },
              {
                ru: "Они справлялись о твоем здоровье.",
                en: "{{They inquired after your health.}}",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Познакомьтесь со словами, которые встречаются в тексте этой части урока. Прочтите их
          несколько раз:
        </p>
        <VocabList
          items={[
            { en: "convenience", ru: "удобство, выгода" },
            { en: "ailment", ru: "нездоровье, недомогание" },
            { en: "to wreak", ru: "давать выход (чувству), давать волю" },
            { en: "to wreak vengeance (on/upon)", ru: "отомстить (кому-либо)" },
            { en: "zone", ru: "зона, пояс, полоса" },
            { en: "internal", ru: "внутренний" },
            { en: "rhythm", ru: "ритм" },
            { en: "long-haul", ru: "далекое (о путешествии), дальний" },
            { en: "to shrug off", ru: "избавиться, сбросить, игнорировать" },
            {
              en: "jet lag",
              ru: "нарушение суточного ритма организма в связи с перелетом через несколько часовых поясов",
            },
            { en: "fatigue", ru: "усталость" },
            { en: "to confuse", ru: "путать, спутывать" },
            { en: "en route", ru: "в дороге, во время путешествия" },
            { en: "low in", ru: "содержащий немного (чего-то)" },
            { en: "ingredient", ru: "ингредиент, составная часть" },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите внимательно предложения с новыми словами:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We use these tools for **convenience**.",
              ru: "Мы используем эти инструменты для *удобства*.",
            },
            {
              en: "When did this **ailment** begin?",
              ru: "Когда началось это *недомогание*?",
            },
            {
              en: "Don't **wreak** your rage upon us.",
              ru: "Не *срывай* (досл.: давай выход) свою злость на нас.",
            },
            {
              en: "They've got a lot of **internal** problems.",
              ru: "У них много *внутренних* проблем.",
            },
            {
              en: "She rocked with the **rhythm** of the music.",
              ru: "Она раскачивалась в *ритме* музыки.",
            },
            {
              en: "**Long-haul** travellers like using first class.",
              ru: "Путешественники на *длинные расстояния* любят пользоваться первым классом.",
            },
            {
              en: "I admire the way they can **shrug off** their problems.",
              ru: "Я восхищаюсь тем, как (досл.: способом, с помощью которого) они могут избавляться от своих проблем.",
            },
            {
              en: "I usually suffer **jet lag** after a long air trip.",
              ru: "Обычно я плохо переношу (досл.: страдаю *ощущением усталости* после) длительные путешествия самолетом.",
            },
            {
              en: "He was pale with **fatigue**.",
              ru: "Он был бледным от *усталости*.",
            },
            {
              en: "This medicine shouldn't be **confused** with that one.",
              ru: "Это лекарство не следует *путать* с тем.",
            },
            {
              en: "**En route** you shouldn't eat much.",
              ru: "*Во время путешествия* не следует много есть.",
            },
            {
              en: "This food is **low in** vitamines.",
              ru: "Эта пища бедна (досл.: содержит немного) витаминами.",
            },
            {
              en: "How many **ingredients** should I use to bake this cake?",
              ru: "Как много ингредиентов я должен использовать, чтобы приготовить этот торт?",
            },
            {
              en: "How many time **zones** are there in the United States?",
              ru: "Сколько часовых *поясов* в Соединенных Штатах?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Закрепим новые слова, дополняя ими английские предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я всегда испытываю усталость после того, как попадаю в другой климатический и часовой пояс.",
              en: "I always experience {{jet lag}} after dropping into a different climate and time {{zone.}}",
            },
            {
              ru: "Это молоко содержит мало жира.",
              en: "This milk is {{low in}} fat.",
            },
            {
              ru: "Они не знают, как справиться со своими внутренними проблемами.",
              en: "They don't know how to cope with their {{internal}} problems.",
            },
            {
              ru: "Эта усталость - результат тяжелой работы.",
              en: "This {{fatigue}} is a result of hard work.",
            },
            {
              ru: "Мне нравится ритм этой музыки.",
              en: "I love the {{rhythm}} of this music.",
            },
            {
              ru: "Это недомогание очень болезненное.",
              en: "This {{ailment}} is very painful.",
            },
            {
              ru: "В путешествии я встречаю много людей.",
              en: "{{En route}} I meet many people.",
            },
            {
              ru: "Бизнесмены - путешественники на длинные расстояния.",
              en: "Businessmen are {{long-haul}} travellers.",
            },
            {
              ru: "Мы делаем это для удобства клиентов.",
              en: "We're doing that for the {{convenience}} of our customers.",
            },
            {
              ru: "Она решила игнорировать критику.",
              en: "She decided to {{shrug off}} criticism.",
            },
            {
              ru: "Вы, должно быть, меня путаете с кем-то другим.",
              en: "You must be {{confusing}} me with someone else.",
            },
            {
              ru: "Какие ингредиенты есть в этом соке?",
              en: "What {{ingredients}} are there in this juice?",
            },
            {
              ru: "Мы должны отомстить нашему врагу.",
              en: "We must {{wreak vengeance}} on our enemy.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Весь наш текст посвящен проблемам, связанным с длительными путешествиями. Прочтите его
          внимательно:
        </p>
        <div>
          <h3>Long-haul travelling</h3>
          <p>
            Today, despite all the modern conveniences, we can still experience the disastrous
            effects a small ailment can wreak on an air trip. Dropping suddenly into a different
            time zone throws many internal body functions out of rhythm. As a result, one third of
            all long-haul travellers suffer jet lag. To shrug off jet lag, physicians recommend
            protein-rich breakfasts and lunches and heavy evening meals. When it comes to travel
            fatigue, not to be confused with jet lag, there is much flyers can do. En route they
            should avoid pre-dinner drinks, heavy meals and cigarettes. Alcohol is twice as
            dangerous in flight. Instead, they are advised to eat light, balanced food low in salt
            and dairy products with top-quality organic ingredients.
          </p>
        </div>
      </Group>
      <Group>
        <p>Переведите самостоятельно предложения текста на русский язык:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Today, despite all the modern conveniences, we can still experience the disastrous effects a small ailment can wreak on an air trip.",
              ru: "{{Сегодня, несмотря на все современные удобства, мы по-прежнему испытываем катастрофические последствия, которые могут быть вызваны небольшим недомоганием во время путешествия самолетом.}}",
            },
            {
              en: "Dropping suddenly into a different time zone throws many internal body functions out of rhythm.",
              ru: "{{Резкий (досл.: неожиданный) переход в другой часовой пояс выбивает многие внутренние функции организма из ритма.}}",
            },
            {
              en: "As a result, one third of all long-haul travellers suffer jet lag.",
              ru: "{{В результате одна треть путешественников, которые преодолевают большое расстояние, испытывают нарушение суточного ритма организма после перелета.}}",
            },
            {
              en: "To shrug off jet lag, physicians recommend protein-rich breakfasts and lunches and heavy evening meals.",
              ru: "{{Чтобы избавиться от нарушения суточного ритма организма, врачи рекомендуют богатые белками завтраки и обеды и обильный ужин (досл.: вечернюю пищу).}}",
            },
            {
              en: "When it comes to travel fatigue, not to be confused with jet lag, there is much flyers can do.",
              ru: "{{Что касается усталости от путешествия, которую не следует путать с нарушением суточного ритма организма от перелета через несколько часовых поясов, существует много вещей, которые путешественники могут предпринять.}}",
            },
            {
              en: "En route they should avoid pre-dinner drinks, heavy meals and cigarettes.",
              ru: "{{Во время путешествия им не следует употреблять спиртное перед едой (ужином), есть обильную пищу и курить.}}",
            },
            {
              en: "Alcohol is twice as dangerous in flight.",
              ru: "{{Алкоголь в два раза опаснее в полете.}}",
            },
            {
              en: "They are advised to eat light, balanced food low in salt and dairy products with top-quality organic ingredients.",
              ru: "{{Им советуют принимать легкую, сбалансированную, несоленую пищу и молочные продукты, содержащие органические вещества самого высокого качества.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Английское слово <strong>dinner</strong> можно перевести двумя способами:
          </em>
        </p>
        <p>
          <em>
            1) <strong>обед</strong> - с точки зрения разновидности приема пищи;
          </em>
        </p>
        <p>
          <em>
            2) <strong>ужин</strong> - с точки зрения времени приема пищи в англоязычных странах.
          </em>
        </p>
        <p>
          <em>
            Слово <strong>lunch</strong> уже стало интернациональным, и его тоже можно перевести как{" "}
            <strong>обед</strong>.
          </em>
        </p>
      </Group>
      <Group>
        <p>Прочтите текст еще раз, а затем ответьте на вопросы:</p>
        <TransExercise
          direction="en-en2"
          items={[
            {
              en: "What can we still experience despite all the modern conveniences?",
              en2: "{{Despite all the modern conveniences, we can still experience the disastrous effects a small ailment can wreak on an air trip.}}",
            },
            {
              en: "What happens after dropping suddenly into a different time zone?",
              en2: "{{Dropping suddenly into a different time zone throws many internal body functions out of rhythm.}}",
            },
            {
              en: "What happens as a result of it?",
              en2: "{{As a result, one third of all long-haul travellers suffer jet lag.}}",
            },
            {
              en: "What do physicians recommend to shrug off jet lag?",
              en2: "{{To shrug off jet lag, physicians recommend protein-rich breakfasts and lunches and heavy evening meals.}}",
            },
            {
              en: "What can flyers do to avoid travel fatigue?",
              en2: "{{En route they should avoid pre-dinner drinks, heavy meals and cigarettes.}}",
            },
            {
              en: "What are they advised to eat?",
              en2: "{{They are advised to eat light, balanced food low in salt and dairy products with top-quality organic ingredients.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь переведите следующие выражения на английский язык:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "катастрофические последствия", en: "{{disastrous effects}}" },
            { ru: "небольшое недомогание", en: "{{a small ailment}}" },
            { ru: "часовой пояс", en: "{{time zone}}" },
            {
              ru: "путешественники, которые преодолевают большие расстояния",
              en: "{{long-haul travellers}}",
            },
            {
              ru: "испытывать усталость от длительного путешествия самолетом",
              en: "{{to suffer jet lag}}",
            },
            { ru: "во время путешествия", en: "{{en route}}" },
            {
              ru: "молочные продукты, содержащие органические ингредиенты самого высокого качества",
              en: "{{dairy products with top-quality organic ingredients}}",
            },
            {
              ru: "Что касается усталости от путешествия...",
              en: "{{When it comes to travel fatigue...}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            В грамматической части займемся использованием предлогов <strong>in</strong> и{" "}
            <strong>on</strong>, когда речь идет о частях тела и когда их русские аналоги{" "}
            <strong>в</strong> и <strong>на</strong> не всегда точно им соответствуют.
          </em>
        </p>

        <p>
          <em>
            Вот несколько примеров использования предлога <strong>on</strong>:
          </em>
        </p>
        <VocabList
          items={[
            { en: "on the ear", ru: "в ухо" },
            { en: "on the jaw", ru: "в челюсть" },
            { en: "on the neck", ru: "в шею" },
            { en: "on the nose", ru: "в нос" },
            { en: "on the shoulder", ru: "в плечо" },
          ]}
        />
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He kissed me **on the neck**.",
              ru: "Он поцеловал меня *в шею*.",
            },
            {
              en: "He touched me **on the ear**.",
              ru: "Он прикоснулся *к моему уху*.",
            },
            {
              en: "She hit me **on the shoulder**.",
              ru: "Она ударила меня *в плечо*.",
            },
          ]}
        />

        <p>
          <em>
            А теперь словосочетания с предлогом <strong>in</strong>:
          </em>
        </p>
        <VocabList
          items={[
            { en: "in the eye", ru: "в глаз, в глазу" },
            { en: "in the mouth", ru: "в рот, во рту" },
            { en: "in the ribs", ru: "в ребра, в ребрах" },
            { en: "in the stomach", ru: "в желудок, в желудке" },
          ]}
        />
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He hit me **in the eye**.",
              ru: "Он ударил меня *в глаз*.",
            },
          ]}
        />

        <p>
          <em>
            Заметим, что <strong>on the face</strong> и <strong>in the face</strong> так же, как и в
            русском языке обозначают <strong>на лице</strong> и <strong>в лицо</strong>.
          </em>
        </p>
      </Group>
      <Group>
        <p>Переведите несколько предложений на английский язык:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Она нежно прикоснулась к его шее.",
              en: "{{She gently touched him on the neck.}}",
            },
            {
              ru: "Он не любит, когда прикасаются к его ушам.",
              en: "{{He doesn't like being touched on the ears.}}",
            },
            {
              ru: "Он нанес такой сильный удар мне в живот, что я едва мог дышать.",
              en: "{{He delivered such a severe blow in my belly that I could hardly breathe.}}",
            },
            { ru: "Мяч ударил его в нос.", en: "{{The ball hit him on the nose.}}" },
            {
              ru: "Ты не должен был бить его в челюсть.",
              en: "{{You shouldn't have struck him on the jaw.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Познакомимся теперь с существительными, которые относятся к группам предметов, животных,
          людей или к неисчисляемым понятиям:
        </p>
        <VocabList
          items={[
            { en: "an article of", ru: "статья; предмет, изделие, вещь" },
            { en: "an article/articles of clothing", ru: "предмет одежды (туалета)" },
          ]}
        />
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "This article of clothing is missing.",
              ru: "Этого предмета одежды не хватает.",
            },
          ]}
        />
      </Group>
      <VocabList
        items={[
          { en: "an assembly of", ru: "собрание, сбор" },
          { en: "an assembly of senators", ru: "собрание сенаторов" },
          { en: "an assembly of Churchmen", ru: "собрание верующих" },
        ]}
      />
      <TransExercise
        direction="en-ru"
        items={[
          {
            en: "This assembly of senators is cancelled.",
            ru: "Это собрание сенаторов отменяется.",
          },
          {
            en: "He delivered a speech to an assembly of Churchmen.",
            ru: "Он произнес речь перед собранием верующих.",
          },
        ]}
      />
      <VocabList
        items={[
          { en: "a batch of", ru: "партия (буханок) хлеба; пачка, группа" },
          { en: "a batch of letters", ru: "пачка писем" },
          { en: "a batch of loaves", ru: "партия буханок хлеба" },
          { en: "a batch of samples", ru: "партия образцов" },
          { en: "a batch of students", ru: "группа студентов" },
        ]}
      />
      <TransExercise
        direction="en-ru"
        items={[
          {
            en: "Every day he has to read a batch of letters.",
            ru: "Он ежедневно должен прочитывать (читать) пачку писем.",
          },
          {
            en: "The next batch of loaves will be baked soon.",
            ru: "Следующая партия буханок хлеба вскоре будет выпечена.",
          },
          {
            en: "This batch of samples isn't reliable.",
            ru: "Эта партия образцов не заслуживает доверия.",
          },
          {
            en: "Another batch of students will be camping here.",
            ru: "Еще одна группа студентов будет располагаться здесь лагерем.",
          },
        ]}
      />
      <VocabList
        items={[
          { en: "a bevy of", ru: "стая; общество, собрание" },
          { en: "a bevy of experts", ru: "группа/состав экспертов" },
          { en: "a bevy of beautiful girls", ru: "группа/компания прекрасных девушек" },
        ]}
      />
      <TransExercise
        direction="en-ru"
        items={[
          {
            en: "A bevy of experts will analyse the problem.",
            ru: "Группа экспертов проанализирует эту проблему.",
          },
          {
            en: "A bevy of beautiful girls joined us yesterday.",
            ru: "Группа прекрасных девушек вчера присоединилась к нам",
          },
        ]}
      />
      <VocabList
        items={[
          { en: "a board of", ru: "правление, совет, коллегия, министерство" },
          { en: "a board of directors", ru: "руководство, совет директоров" },
        ]}
      />
      <TransExercise
        direction="en-ru"
        items={[
          {
            en: "The board of directors will make the final decision.",
            ru: "Совет директоров вынесет окончательное решение.",
          },
        ]}
      />
      <VocabList
        items={[
          { en: "a bunch of", ru: "связка, пучок, пачка; группа, компания" },
          { en: "a bunch of grapes", ru: "гроздь винограда" },
          { en: "a bunch of bananas", ru: "кисть бананов" },
          { en: "a bunch of keys", ru: "связка ключей" },
          { en: "a bunch of flowers", ru: "букет цветов (для установки в вазу)" },
          { en: "a bunch of people/friends", ru: "группа людей/друзей (в разговорной речи)" },
        ]}
      />
      <TransExercise
        direction="en-ru"
        items={[
          {
            en: "I'd like to buy this bunch of grapes.",
            ru: "Я хотел бы купить эту виноградную гроздь.",
          },
          {
            en: "How much does this bunch of bananas weigh?",
            ru: "Сколько весит эта кисть бананов?",
          },
          {
            en: "Did you happen to see a bunch of big keys?",
            ru: "Ты случайно не видел связку больших ключей?",
          },
          {
            en: "I'll buy a bunch of flowers to put in the vase.",
            ru: "Я куплю букет цветов, чтобы поставить в вазу.",
          },
          {
            en: "He came to me with a bunch of friends.",
            ru: "Он пришел ко мне с компанией друзей.",
          },
        ]}
      />
      <VocabList
        items={[
          { en: "a bundle of", ru: "узел, связка, вязанка; пучок; пакет, сверток" },
          { en: "a bundle of banknotes", ru: "пачка банкнот" },
          { en: "a bundle of nerves", ru: "клубок нервов" },
          {
            en: "a bundle of laundry",
            ru: "белье для стирки (приготовленное для того, чтобы отдать в стирку)",
          },
        ]}
      />
      <TransExercise
        direction="en-ru"
        items={[
          {
            en: "I saw a bundle of banknotes in his suitcase.",
            ru: "Я видел пачку банкнот в его чемоданчике.",
          },
          {
            en: "She has been a bundle of nerves since her husband walked out on her.",
            ru: "Она клубок нервов с тех пор, как от нее ушел муж.",
          },
          {
            en: "How much do you charge for this bundle of laundry?",
            ru: "Какую оплату Вы берете за такое количество белья для стирки?",
          },
        ]}
      />
      <VocabList
        items={[
          { en: "a clump of", ru: "группа (деревьев)" },
          { en: "a clump of bushes", ru: "группа (небольшие заросли) кустарника" },
          { en: "a clump of flowers", ru: "группа цветов/ цветы" },
        ]}
      />
      <TransExercise
        direction="en-ru"
        items={[
          {
            en: "Don't damage this clump of bushes.",
            ru: "Не повредите этот кустарник.",
          },
          {
            en: "Don't step into this clump of flowers.",
            ru: "Не наступи на эти (досл.: группу) цветы.",
          },
        ]}
      />
      <VocabList
        items={[
          { en: "a drove of", ru: "толпа; стадо; масса" },
          { en: "a drove of tourists", ru: "масса туристов" },
          { en: "a drove of sightseers", ru: "масса посетителей" },
          { en: "a drove of citizens", ru: "группа/масса граждан" },
        ]}
      />
      <TransExercise
        direction="en-ru"
        items={[
          {
            en: "In summer there are droves of tourists and sightseers in our town.",
            ru: "Летом в нашем городе толпы туристов и посетителей",
          },
          {
            en: "Yesterday a drove of citizens gathered in the square to protest against the new tax law.",
            ru: "Вчера группа граждан собралась на (этой) площади, чтобы выразить протест против нового закона о налогах.",
          },
        ]}
      />
      <VocabList
        items={[
          { en: "a flock of", ru: "группа; стадо; стая" },
          { en: "a flock of birds", ru: "стая птиц" },
          { en: "a flock of sheep", ru: "стадо овец" },
        ]}
      />
      <TransExercise
        direction="en-ru"
        items={[
          { en: "I saw a flock of birds in the sky.", ru: "Я видел стаю птиц в небе." },
          {
            en: "Every year our flocks of sheep are driven to remote pastures.",
            ru: "Каждый год наши стада овец уводятся на дальние пастбища.",
          },
        ]}
      />
      <VocabList
        items={[
          { en: "a heap of", ru: "куча, груда; масса, множество" },
          { en: "a heap of books", ru: "груда книг (разбросанных)" },
        ]}
      />
      <TransExercise
        direction="en-ru"
        items={[
          {
            en: "I can't find the map in this heap of books.",
            ru: "Я не могу найти карту в этой груде книг.",
          },
        ]}
      />
      <VocabList
        items={[
          { en: "a herd of", ru: "стадо" },
          { en: "a herd of cows", ru: "стадо коров" },
          { en: "a herd of elephants", ru: "стадо слонов" },
        ]}
      />
      <TransExercise
        direction="en-ru"
        items={[
          { en: "How large is this herd of cows?", ru: "Как велико это стадо коров?" },
          {
            en: "In the distance I spotted a herd of elephants drinking water in the river.",
            ru: "Вдалеке я увидел стадо слонов, пьющих воду в реке.",
          },
        ]}
      />
      <VocabList
        items={[
          { en: "a litter of", ru: "помет" },
          { en: "a litter of kittens", ru: "помет котят" },
          { en: "a litter of puppies", ru: "помет щенков" },
        ]}
      />
      <TransExercise
        direction="en-ru"
        items={[
          {
            en: "There were as many as eight puppies in the litter.",
            ru: "В помете было целых восемь щенков.",
          },
        ]}
      />
      <VocabList
        items={[
          { en: "a pack of", ru: "пакет, связка, кипа; свора, стая" },
          { en: "pack of cards", ru: "колода карт" },
          { en: "a pack of lies", ru: "сплошная ложь" },
          { en: "a pack of wolves", ru: "стая волков" },
        ]}
      />
      <TransExercise
        direction="en-ru"
        items={[
          {
            en: "All we need is a pack of cards.",
            ru: "Все, что нам нужно, - это колода карт.",
          },
          {
            en: "That's a pack of lies. I don't believe any word of yours.",
            ru: "Это - сплошная ложь. Я не верю ни одному твоему слову.",
          },
          {
            en: "I wouldn't like to meet a pack of wolves in the forest.",
            ru: "Я не хотел бы встретить стаю волков в лесу.",
          },
        ]}
      />
      <VocabList
        items={[
          { en: "a pile of", ru: "кипа, куча, груда, штабель" },
          {
            en: "a pile of books",
            ru: "пачка книг (сложенных так, что их можно переносить - сравните с heap)",
          },
        ]}
      />
      <TransExercise
        direction="en-ru"
        items={[{ en: "Books are lying in piles.", ru: "Книги лежат в пачках." }]}
      />
      <VocabList
        items={[
          { en: "a range of", ru: "ряд, линия, цепь; диапазон" },
          { en: "a range of mountains", ru: "горная цепь" },
          { en: "a range of products", ru: "разнообразие продуктов" },
          { en: "a range of subjects", ru: "набор предметов" },
          { en: "a range of possibilities", ru: "целый ряд (диапазон) возможностей" },
        ]}
      />
      <TransExercise
        direction="en-ru"
        items={[
          {
            en: "In winter it's hard to climb this range of mountains.",
            ru: "Зимой трудно взбираться на эту горную цепь.",
          },
          {
            en: "Our range of products is very wide.",
            ru: "Выбор наших продуктов очень широк.",
          },
          {
            en: "The academy offers a wide range of subjects.",
            ru: "Академия предлагает широкий набор предметов.",
          },
          {
            en: "They have a wide range of possibilities.",
            ru: "У них широкий диапазон возможностей.",
          },
        ]}
      />
      <VocabList
        items={[
          { en: "a set of", ru: "набор, комплект" },
          { en: "a set of teacups", ru: "набор чайных чашек" },
        ]}
      />
      <TransExercise
        direction="en-ru"
        items={[
          {
            en: "This set of teacups is very expensive.",
            ru: "Этот набор чайных чашек очень дорогой.",
          },
        ]}
      />
      <VocabList
        items={[
          { en: "a shoal of", ru: "стая, косяк" },
          { en: "a shoal of fish", ru: "косяк рыбы" },
        ]}
      />
      <TransExercise
        direction="en-ru"
        items={[
          {
            en: "A large shoal of fish was spotted near the shore.",
            ru: "Большой косяк рыбы был обнаружен (наблюдался) около побережья.",
          },
        ]}
      />
      <VocabList
        items={[
          { en: "a swarm", ru: "рой, стая, толпа" },
          { en: "a swarm of bees/insects", ru: "рой пчел (насекомых)" },
        ]}
      />
      <TransExercise
        direction="en-ru"
        items={[
          {
            en: "A swarm of bees is hovering over the garden.",
            ru: "Рой пчел носится над садом.",
          },
        ]}
      />
      <VocabList
        items={[
          { en: "a tuft of", ru: "пучок" },
          { en: "a tuft of grass", ru: "пучок травы" },
          { en: "a tuft of hair", ru: "прядь волос" },
        ]}
      />
      <TransExercise
        direction="en-ru"
        items={[
          {
            en: "This tuft of grass is to be cut.",
            ru: "Этот пучок травы должен быть срезан.",
          },
          {
            en: "This tuft of your hair looks great.",
            ru: "Эта прядь твоих волос выглядит великолепно.",
          },
        ]}
      />
      <Group>
        <p>А теперь упражнение для Вас. Переведите предложения на английский язык:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "То, что он тебе сказал, - сплошная ложь.",
              en: "{{What he has told you is a pack of lies.}}",
            },
            {
              ru: "Не пытайся с ней разговаривать. Она клубок нервов.",
              en: "{{Don't try to talk to her. She is a bundle of nerves.}}",
            },
            {
              ru: "На стадо коров напали голодные волки.",
              en: "{{A herd of cows was attacked by hungry wolves.}}",
            },
            {
              ru: "Новая группа студентов вскоре будет послана в вашу страну.",
              en: "{{A new batch of students will soon be dispatched to your country.}}",
            },
            {
              ru: "Совет директоров должен вскоре собраться.",
              en: "{{The board of directors is due to meet soon.}}",
            },
            {
              ru: "Он вошел в заросли (досл.: группу) кустарника.",
              en: "{{He walked into a clump of bushes.}}",
            },
            {
              ru: "Эта трава (досл.: этот пучок травы) очень высокая.",
              en: "{{This tuft of grass is very high.}}",
            },
            {
              ru: "Стадо овец пасется на пастбище.",
              en: "{{A flock of sheep is grazing on the pasture.}}",
            },
            {
              ru: "Он обратился к собранию сенаторов.",
              en: "{{He addressed an assembly of senators.}}",
            },
            {
              ru: "Я разбил весь набор чайных чашек.",
              en: "{{I broke the whole set of teacups.}}",
            },
            {
              ru: "Он хочет продать весь помет щенков.",
              en: "{{He wants to sell the whole litter of puppies.}}",
            },
            {
              ru: "Эта горная цепь находится на юге страны.",
              en: "{{This range of mountains is in the south of the country.}}",
            },
            {
              ru: "Не дразни (не провоцируй) этот пчелиный рой.",
              en: "{{Don't provoke this swarm of bees.}}",
            },
            {
              ru: "Вся их одежда (части гардероба) была потеряна во время путешествия.",
              en: "{{All their articles of clothing were lost during the journey.}}",
            },
            {
              ru: "Эта фирма предлагает широкий ассортимент продуктов.",
              en: "{{This company offers a wide range of products.}}",
            },
            {
              ru: "Я вчера отлично провел время в компании прекрасных девушек.",
              en: "{{I had a good time with a bevy of beautiful girls yesterday.}}",
            },
            {
              ru: "В нашем городе сейчас находится масса туристов.",
              en: "{{In our town there are droves of tourists now.}}",
            },
            {
              ru: "Положи эту гроздь бананов на стол рядом с апельсинами.",
              en: "{{Put the bunch of bananas on the table next to the oranges.}}",
            },
            {
              ru: "Вскоре здесь будет еще один косяк рыб.",
              en: "{{Soon there will be another shoal of fish here.}}",
            },
            {
              ru: "На полу лежит куча (разбросанных) книг.",
              en: "{{There is a heap of books on the floor.}}",
            },
          ]}
        />
      </Group>
    </>
  );
}
