import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function IntermediateLesson14Part1() {
  return (
    <>
      <h2>УРОК 14 ЧАСТЬ ПЕРВАЯ</h2>
      <p>В начале урока повторим слова.</p>
      <ExerciseSection title="А.">
        <Group>
          <p>Употребите одно из слов в английских предложениях.</p>
          <p>
            1. platform　2. glass　3. milk　4. accident　5. beer　6. hammer　7. vegetables　8.
            key　9. story　10. meat　11. news　12. wood
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Она всегда смотрит новости в 8 часов.",
                en: "She always watches the eight o’clock {{news}}.",
              },
              {
                ru: "Положи в костер ещё немного дров.",
                en: "Put some more {{wood}} on the fire.",
              },
              {
                ru: "Поезд отправится с пятой платформы.",
                en: "The train will leave from {{platform}} five.",
              },
              {
                ru: "На той дороге случается слишком много несчастных случаев.",
                en: "Too many {{accidents}} happen on that road.",
              },
              {
                ru: "В этом овощном магазине всегда есть свежие овощи.",
                en: "There are always fresh {{vegetables}} at the greengrocer’s.",
              },
              {
                ru: "Стакан воды поможет тебе почувствовать себя лучше.",
                en: "A {{glass}} of water will make you feel better.",
              },
              {
                ru: "Детям нравятся такие истории.",
                en: "Children like that kind of {{story}}.",
              },
              { ru: "Он не ест много мяса.", en: "He doesn’t eat much {{meat}}." },
              {
                ru: "Это-ключ от парадной двери?",
                en: "Is this the front door {{key}}?",
              },
              {
                ru: "Говорят, молоко полезно всем.",
                en: "They say {{milk}} is good for everybody.",
              },
              {
                ru: "Ты не должен продавать пиво очень молодым людям.",
                en: "You must not sell {{beer}} to very young people.",
              },
              {
                ru: "Для этой работы мне нужен молоток.",
                en: "I need a {{hammer}} for this job.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="В.">
        <Group>
          <p>Вставьте пропущенные слова:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Ты мог бы помочь тому старику.",
                en: "You could have helped that {{old}} man.",
              },
              {
                ru: "Пожалуйста, выключи это теперь.",
                en: "Please {{switch}} it {{off}} now.",
              },
              {
                ru: "Мы ничего не можем сделать.",
                en: "There is {{nothing}} we can do.",
              },
              { ru: "Я буду рад тебе помочь.", en: "I’ll be glad to {{help}} you." },
              {
                ru: "Разве нет никого, кто это видел?",
                en: "Is there {{nobody}} who has seen it?",
              },
              {
                ru: "Боюсь, что это распродано.",
                en: "I am afraid it is {{sold}} out.",
              },
              {
                ru: "Положи на стол несколько чистых салфеток.",
                en: "Put some {{clean}} napkins on the table.",
              },
              { ru: "Надеюсь, они это нашли.", en: "I hope they have {{found}} it." },
              { ru: "Мы купили новые шторы.", en: "We have bought {{new}} curtains." },
              {
                ru: "Они всё оставили (забыли).",
                en: "They have left {{everything}} behind.",
              },
              { ru: "Ты это ещё не вычистила.", en: "You haven’t {{cleaned}} it yet." },
              {
                ru: "Все думают, что это не имеет значения.",
                en: "{{Everybody}} thinks it doesn’t matter.",
              },
              { ru: "Генри ударил коленку.", en: "Henry has {{hurt}} his knee." },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Следующее упражнение содержит материал на повторение числительных. Заполните пропуски
          соответствующими английскими словами:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мой отец умер в возрасте 86-ти лет.",
              en: "My father died at the age of {{eighty-six}}.",
            },
            { ru: "В году 12 месяцев.", en: "There are {{twelve}} months in a year." },
            {
              ru: "Он поменял работу, когда ему было 35.",
              en: "He changed his job at the age of {{thirty-five}}.",
            },
            { ru: "Четыре дюжины-это 48.", en: "Four dozen is {{forty-eight}}." },
            {
              ru: "Его день рождения 20 мая.",
              en: "His birthday is on the {{twentieth}} of May.",
            },
            {
              ru: "В третий раз я встретил его в 8 часов вчера.",
              en: "I met him at eight o’clock yesterday for the {{third}} time.",
            },
            {
              ru: "Мы ей дважды сказали не делать это.",
              en: "We told her {{twice}} not to do it.",
            },
            {
              ru: "Мой дядя приедет 26-го.",
              en: "My uncle will come on the {{twenty-sixth}}.",
            },
            {
              ru: "У тебя не будет второго шанса.",
              en: "You won’t get a {{second}} chance.",
            },
            {
              ru: "Ты должен радоваться, что это случилось всего один раз.",
              en: "You ought to be glad that it happened only {{once}}.",
            },
            {
              ru: "На следующей неделе ему будет 18.",
              en: "He will be {{eighteen}} next week.",
            },
            {
              ru: "Три минус три - остаётся ноль.",
              en: "Three minus three is {{zero}}.",
            },
            {
              ru: "22 декабря-самый короткий день в году.",
              en: "The {{twenty-second}} of December is the shortest day of the year.",
            },
            {
              ru: "В четвёртый раз она ответила правильно.",
              en: "She answered correctly on the {{fourth}} attempt.",
            },
            { ru: "Мы посетили их 5 раз.", en: "We visited them {{five}} times." },
            { ru: "Результат был 2:0.", en: "The result was two to {{nil}}." },
            {
              ru: "Той зимой температура практически не опускалась ниже нуля.",
              en: "That winter the temperature hardly ever dropped below {{zero}}.",
            },
            {
              ru: "Что ты делал девятого числа?",
              en: "What did you do on the {{ninth}}?",
            },
            { ru: "В столетии сто лет.", en: "A century has {{one}} hundred years." },
            {
              ru: "Рождество-25 декабря.",
              en: "Christmas Day is on the {{twenty-fifth}} of December.",
            },
            {
              ru: "Забастовка закончилась на сороковый день.",
              en: "The strike ended on the {{fortieth}} day.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Познакомьтесь с новыми существительными. Они связаны с темой «Музыка»:</p>
        <VocabList
          items={[
            { en: "pianist", ru: "пианист" },
            { en: "keyboard", ru: "клавиатура, синтезатор" },
            { en: "success", ru: "успех" },
            { en: "recording-head", ru: "записывающая головка" },
            { en: "composition", ru: "композиция" },
            { en: "adaptation", ru: "аранжировка, адаптация, приспособление" },
            { en: "microphone", ru: "микрофон" },
            { en: "key", ru: "клавиша" },
            { en: "stage", ru: "сцена" },
            { en: "equipment", ru: "оборудование" },
            { en: "audience", ru: "аудитория, зрители" },
            { en: "achievement", ru: "достижение" },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь повторим в другом порядке:</p>
        <VocabList
          items={[
            { en: "keyboard", ru: "клавиатура, синтезатор" },
            { en: "audience", ru: "аудитория, зрители" },
            { en: "composition", ru: "композиция" },
            { en: "success", ru: "успех" },
            { en: "microphone", ru: "микрофон" },
            { en: "pianist", ru: "пианист" },
            { en: "key", ru: "клавиша" },
            { en: "recording-head", ru: "записывающая головка" },
            { en: "stage", ru: "сцена" },
            { en: "adaptation", ru: "аранжировка, адаптация, приспособление" },
            { en: "achievement", ru: "достижение" },
            { en: "equipment", ru: "оборудование" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Просим прочитать выразительно вслух английские предложения. Обратите внимание на перевод.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Do we need all this equipment?",
              ru: "Нам нужно всё это оборудование?",
            },
            {
              en: "The audience was not so large as on the first day.",
              ru: "Аудитория была не такой большой, как в первый день.",
            },
            {
              en: "The fans did not want to leave the stage.",
              ru: "Фанаты не хотели уходить со сцены.",
            },
            {
              en: "Writing all that music is quite an achievement.",
              ru: "Написать всю эту музыку-прямо достижение.",
            },
            { en: "The pianist is the youngest.", ru: "Пианист самый молодой." },
            {
              en: "Do you like this adaptation?",
              ru: "Тебе нравится эта аранжировка?",
            },
            {
              en: "He wrote that composition at the age of ten.",
              ru: "Он написал ту композицию в возрасте десяти лет.",
            },
            {
              en: "It has three recording-heads.",
              ru: "Он имеет три записывающих головки.",
            },
            { en: "Their success was enormous.", ru: "Их успех был огромен." },
            {
              en: "Why are there white and black keys?",
              ru: "Почему там есть белые и черные клавиши?",
            },
            {
              en: "You are standing too far from the microphone.",
              ru: "Ты стоишь слишком далеко от микрофона.",
            },
            {
              en: "Most modern groups have one or more keyboards.",
              ru: "У большинства современных групп есть один или несколько синтезаторов.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Употребите новые слова в следующих предложениях.</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мы желаем тебе всяческих успехов.",
              en: "We wish you lots of {{success}}.",
            },
            {
              ru: "Это классическая аранжировка той песни.",
              en: "This is a classical {{adaptation}} of that song.",
            },
            {
              ru: "Сцена достаточно велика для оркестра?",
              en: "Is the {{stage}} large enough for the orchestra?",
            },
            {
              ru: "Зрители все время кричали.",
              en: "The {{audience}} were screaming all the time.",
            },
            {
              ru: "Многие клавишные-портативные.",
              en: "Many {{keyboards}} are portable.",
            },
            {
              ru: "Кот ходил по клавишам пианино.",
              en: "The cat walked on the piano {{keys}}.",
            },
            {
              ru: "Вы слышали эту композицию раньше?",
              en: "Have you heard this {{composition}} before?",
            },
            {
              ru: "Микрофон слишком высок для ребенка.",
              en: "The {{microphone}} is too high for the child.",
            },
            {
              ru: "Тебе следует прочищать записывающую головку регулярно.",
              en: "You have to clean the {{recording-head}} regularly.",
            },
            {
              ru: "Пианист сел и начал играть.",
              en: "The {{pianist}} sat down and began to play.",
            },
            {
              ru: "Это оборудование слишком тяжелое для меня.",
              en: "This {{equipment}} is too heavy for me.",
            },
            {
              ru: "Расскажи мне о его достижениях.",
              en: "Tell me about his {{achievements}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Вот последняя группа слов этого урока. Прочтите их внимательно вслух:</p>
        <VocabList
          items={[
            { en: "successful", ru: "успешный, удачный" },
            { en: "to achieve", ru: "достигать" },
            { en: "frequently", ru: "часто" },
            { en: "to account for", ru: "объяснять" },
            { en: "by heart", ru: "наизусть" },
            { en: "to postpone", ru: "отложить, откладывать" },
            { en: "nervous", ru: "нервный" },
            { en: "to imitate", ru: "подражать, имитировать" },
            { en: "deaf", ru: "глухой" },
            { en: "to equip", ru: "оборудовать, снаряжать" },
            { en: "deafening", ru: "оглушительный, оглушающий" },
            { en: "to pick up", ru: "ловить, улавливать, подбирать, забирать" },
          ]}
        />
      </Group>
      <Group>
        <p>
          В следующих предложениях употреблены новые слова. Прочитайте эти предложения внимательно
          вслух:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "How does he account for his absence?",
              ru: "Как он объясняет своё отсутствие?",
            },
            {
              en: "That music makes me nervous.",
              ru: "Та музыка заставляет меня нервничать.",
            },
            {
              en: "I’ve achieved all I was going to do.",
              ru: "Я достиг всего, что хотел сделать.",
            },
            {
              en: "Many old people grow deaf.",
              ru: "Многие старики становятся глухими.",
            },
            {
              en: "You can imitate many musical instruments with it.",
              ru: "Ты можешь имитировать многие музыкальные инструменты с его помощью.",
            },
            {
              en: "They were well-equipped for the journey.",
              ru: "Они были хорошо снаряжены для этого путешествия.",
            },
            { en: "Pick me up at the hotel.", ru: "Подбери меня у гостиницы." },
            {
              en: "During that month the members of this group met frequently.",
              ru: "Во время того месяца члены этой группы часто встречались.",
            },
            {
              en: "She knows the lyrics of this song by heart.",
              ru: "Она знает стихи этой песни на память.",
            },
            {
              en: "In the factory the noise was deafening.",
              ru: "На фабрике стоял оглушительный шум.",
            },
            {
              en: "It can’t be postponed any longer.",
              ru: "Это больше нельзя откладывать.",
            },
            {
              en: "It was a successful adaptation of an old song.",
              ru: "Это была удачная обработка старой песни.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Употребите одно из новых слов в следующих упражнениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Они снарядили нас портативными радиоприемниками.",
              en: "They {{equipped}} us with portable radios.",
            },
            {
              ru: "Ты ничего не достигнешь таким способом.",
              en: "You will {{achieve}} nothing this way.",
            },
            {
              ru: "Я часто чищу записывающую головку.",
              en: "I {{frequently}} clean the recording-head.",
            },
            {
              ru: "Это объясняет их успех.",
              en: "That {{accounts}} for their success.",
            },
            { ru: "Почему ты так нервничаешь?", en: "Why are you so {{nervous}}?" },
            {
              ru: "Они хотят отложить фестиваль поп-музыки.",
              en: "They want to {{postpone}} the pop festival.",
            },
            {
              ru: "Оглушительную музыку слышно на большом расстоянии.",
              en: "The {{deafening}} music could be heard at a great distance.",
            },
            {
              ru: "Я за тобой заеду в семь.",
              en: "I will come to {{pick}} you {{up}} at seven.",
            },
            {
              ru: "Он знал её письмо наизусть.",
              en: "He knew her letter {{by heart}}.",
            },
            {
              ru: "Она может с легкостью подражать другим людям.",
              en: "She can easily {{imitate}} other people.",
            },
            {
              ru: "Громкая музыка может сделать тебя в конце концов глухим.",
              en: "Loud music can make you {{deaf}} in the end.",
            },
            {
              ru: "Он очень удачливый дирижер.",
              en: "He is a very {{successful}} conductor.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Познакомимся с правилами употребления глагола «<u>need</u>» и новыми модальными глаголами.
        </p>
        <p>
          <em>
            Глагол «<u>need</u>» в значении «<u>требоваться</u>» употребляется с <u>дополнением</u>.
            Вопросительные и отрицательные предложения образуются при помощи «do/does», например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Do you **need** this book now?",
              ru: "Тебе нужна сейчас эта книга?",
            },
            {
              en: "She **doesn’t need** a new coat.",
              ru: "Ей не требуется новое пальто.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            В этом значении «<u>need</u>» может употребляться в <u>простом прошедшем времени</u>,
            например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "They **needed** more information.",
              ru: "Им нужно было больше информации.",
            },
            {
              en: "We **didn’t need** this record player.",
              ru: "Нам не нужен был этот проигрыватель.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          «<u>Need</u>» может быть модальным глаголом перед инфинитивом без to.
          Форма <u>needn’t</u> обозначает отсутствие необходимости. Вопросы с модальным <u>need</u>{" "}
          звучат формальнее и встречаются реже. В обычной речи употребляют <u>do/does + need to</u>.
        </p>
        <p>Примеры:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "You **needn’t be** in such a hurry.",
              ru: "Тебе не нужно так торопиться.",
            },
            {
              en: "**Need** you **work** so hard? / **Do** you **need to work** so hard?",
              ru: "Тебе нужно так усердно работать?",
            },
          ]}
        />
        <p>
          Как модальный глагол «<u>need</u>» образует вопросительные и отрицательные предложения.
        </p>
      </Group>
      <Group>
        <p>
          <em>
            «<u>Need</u>» в функции модального глагола может употребляться в <u>косвенной речи</u>.
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We told her that she **needn’t write** that.",
              ru: "Мы сказали ей, что не нужно писать это.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            <u>«Needn’t have» + причастие прошедшего времени</u> обозначает действие, которое{" "}
            <u>не было необходимости</u> выполнять, но оно было выполнено.
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "She **needn’t have written** this letter.",
              ru: "Ей не нужно было писать это письмо, но она его написала.",
            },
            {
              en: "You **needn’t have bought** the tickets. I’ve already bought them.",
              ru: "Тебе не нужно было покупать билеты. Я уже купил их.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Глагол «<u>dare</u>» может быть <u>модальным</u> или <u>смысловым</u>.
          </em>
        </p>
        <p>
          <em>
            <u>Модальный</u> глагол «<u>dare</u>» употребляется в отрицательных и вопросительных
            предложениях как в простом настоящем, так и в простом прошедшем времени. Модальная
            форма употребляется реже, чем смысловая. Вопросы с модальным <u>dare</u> особенно редки,{" "}
            в том числе в прошедшем времени. В каждой строке после косой черты дан обычный вариант:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He **dare not say** it. / He **doesn’t dare to say** it.",
              ru: "Он не осмеливается сказать это.",
            },
            {
              en: "**Dare** he say it? / **Does** he **dare to say** it?",
              ru: "Он осмеливается это сказать?",
            },
            {
              en: "**Daren’t** he say it? / **Doesn’t** he **dare to say** it?",
              ru: "Не смеет ли он говорить это?",
            },
            {
              en: "He **dared not say** it. / He **didn’t dare to say** it.",
              ru: "Он не осмелился это сказать.",
            },
            {
              en: "**Dared** he say it? / **Did** he **dare to say** it?",
              ru: "Он осмелился это сказать?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            <u>Смысловой глагол «dare»</u> употребляется в настоящем простом, прошедшем простом и
            будущем времени. В третьем лице единственного числа настоящего времени к нему
            прибавляется окончание «-s», а отрицательные и вопросительные предложения образуются с
            помощью <u>вспомогательных глаголов</u>.
          </em>
        </p>
        <p>Примеры:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He **dares to** say it.",
              ru: "Он осмеливается сказать это.",
            },
            {
              en: "He **dared to** say it.",
              ru: "Он осмелился сказать это.",
            },
            {
              en: "He **will dare to** say it.",
              ru: "Он осмелится говорить это.",
            },
            {
              en: "He **doesn’t dare** (to) say it.",
              ru: "Он не осмеливается это сказать.",
            },
            {
              en: "**Does** he **dare** (to) say it?",
              ru: "Он осмеливается это сказать?",
            },
            {
              en: "He **didn’t dare** (to) say it.",
              ru: "Он не осмелился это сказать.",
            },
            {
              en: "**Did** he **dare** (to) say it?",
              ru: "Он не осмелился это сказать?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            В вопросительном предложении для выражения <u>негодования</u> «<u>dare</u>» выступает
            только как <u>модальный</u> глагол:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[{ en: "How dare he say it?", ru: "Как смеет он это говорить?" }]}
        />
      </Group>
      <Group>
        <p>Переведите на английский:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Ему не нужно менять это.", en: "{{He needn’t change it.}}" },
            {
              ru: "Нам не нужно тратить все те деньги.",
              en: "{{We needn’t spend all the money.}}",
            },
            {
              ru: "Тебе не нужно было меня ждать.",
              en: "{{You needn’t have waited for me.}}",
            },
            {
              ru: "Он сказал, что мне ещё не нужно платить.",
              en: "{{He said I needn’t pay yet.}}",
            },
            { ru: "Тебе нужно это завернуть?", en: "{{Do you need to wrap it up?}}" },
            {
              ru: "Ему нужно много путешествовать.",
              en: "{{He needs to travel a lot.}}",
            },
            { ru: "Им нужно было больше гвоздей.", en: "{{They needed more nails.}}" },
            {
              ru: "Он не смеет попросить меня.",
              en: "{{He doesn’t dare (to) ask me.}}",
            },
            {
              ru: "Они не смели дотронуться до этого.",
              en: "{{They didn’t dare (to) touch it.}}",
            },
            { ru: "Как ты смеешь приходить сюда?", en: "{{How dare you come here?}}" },
            {
              ru: "Он осмелился обогнать другую машину?",
              en: "{{Did he dare to overtake the other car?}}",
            },
            {
              ru: "Я говорил, что ему не было необходимости это делать.",
              en: "{{I said he needn’t have done it.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Глагол «<u>used to</u>» + <u>инфинитив</u> обозначают действие или состояние, которые
          когда-то имели место. В русском языке ему соответствуют выражения с наречием «
          <u>когда-то</u>», «<u>обычно</u>», «<u>бывало</u>».
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "There **used to be** farms where there are houses now.",
              ru: "Там, где сейчас дома, когда-то были фермы.",
            },
            {
              en: "I **used to** think that all people were good.",
              ru: "Когда-то я думал, что все люди-хорошие.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Очень часто эта конструкция выражает также действие <u>повторяющееся</u> или{" "}
          <u>привычное</u>:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He **used to** go for a walk every morning.",
              ru: "Он, бывало, каждое утро ходил на прогулку.",
            },
            {
              en: "She **used to** return by the last train.",
              ru: "Она часто возвращалась последним поездом.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            В старых текстах можно встретить вопросительную форму с «used» перед подлежащим и
            отрицательная «<u>used not</u>», например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Used** he **to** go for a walk every morning?",
              ru: "Он, бывало, ходил по утрам на прогулку?",
            },
            {
              en: "He **used not** to say much.",
              ru: "Он обычно не говорил много.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Обычно отрицательные и вопросительные предложения образуются с помощью
            «<u>did</u>» и «<u>use</u>»:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Did** he **use to** go for a walk every morning?",
              ru: "Он, бывало, ходил по утрам на прогулку?",
            },
            {
              en: "He **didn’t use to** say much.",
              ru: "Он обычно не говорил много.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Словосочетание «<u>to be used to</u>» обозначает «
          <u>привыкнуть (быть привычным) к чему-либо</u>». Если после этого словосочетания следует
          глагол, он употребляется с окончанием -ing.
        </p>
        <p>Например:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I **am not used to** it.",
              ru: "Я к этому не привык.",
            },
            {
              en: "He **is not used to walking** so much.",
              ru: "Он не привык так много ходить пешком.",
            },
            {
              en: "She **was used to getting up** early.",
              ru: "Она привыкла вставать рано.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Эта конструкция часто употребляется с глаголом «to get»: «to get used to»- «привыкнуть
            к», например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I **got used to** getting up early.",
              ru: "Я привык вставать рано.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Переходим к последнему заданию урока, в котором собран грамматический материал урока.
          Заполните пропуски соответствующими глаголами:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Ей не нужно об этом просить.", en: "She {{needn’t}} ask for it." },
            { ru: "Нам нужно их поблагодарить?", en: "{{Do}} we {{need}} to thank them?" },
            {
              ru: "Он сказал, что нам не нужно это возвращать.",
              en: "He said we {{needn’t}} return it.",
            },
            {
              ru: "Разве нам не нужно это записать?",
              en: "{{Don’t}} we need to write it down?",
            },
            {
              ru: "Нам нужно будет изменить курс.",
              en: "We {{will need}} to change course.",
            },
            { ru: "Мне нужна новая батарейка.", en: "I {{need}} a new battery." },
            { ru: "Ей пришлось там остаться.", en: "She {{had to}} stay there." },
            {
              ru: "Они не смеют навести справки.",
              en: "They {{don’t dare}} make enquiries.",
            },
            {
              ru: "Я не смел вести машину так быстро.",
              en: "I {{didn’t dare}} (to) drive so fast.",
            },
            {
              ru: "Они осмелились поговорить с ним?",
              en: "{{Did}} they {{dare}} (to) speak to him?",
            },
            { ru: "Мы осмелились их атаковать.", en: "We {{dared}} to attack them." },
            { ru: "Он смеет не соглашаться.", en: "He {{dares}} to refuse." },
            {
              ru: "Как она смеет приходить без денег?",
              en: "How {{dare}} she come without the money?",
            },
            {
              ru: "В этом городе когда-то было много фабрик.",
              en: "There {{used to}} be many factories in this town.",
            },
            {
              ru: "Там, бывало, играли дети.",
              en: "Children {{used to}} play there.",
            },
            {
              ru: "Тогда он всегда вставал рано.",
              en: "He {{used to}} get up early then.",
            },
            {
              ru: "Она обычно ходила за покупками днем.",
              en: "She {{used to}} go shopping in the afternoon.",
            },
            { ru: "Они обычно встречались там.", en: "They {{used}} to meet there." },
            { ru: "Они не зарабатывали много.", en: "They {{didn’t}} earn much." },
            { ru: "Он еще не привык к этому.", en: "He {{isn’t used to}} it yet." },
            {
              ru: "Мы не привыкли работать так поздно.",
              en: "We {{aren’t used to}} working that late.",
            },
            {
              ru: "Ей пришлось остаться там дольше.",
              en: "She {{had to}} stay there longer.",
            },
            {
              ru: "Неужели они не осмелились говорить с ним?",
              en: "{{Didn’t}} they {{dare}} (to) speak to him?",
            },
            {
              ru: "Мы видели ее не так часто, как раньше.",
              en: "We didn’t see her so often as we {{used to}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Еще одно упражнение на произношение. Прочитайте его выразительно вслух. В словах
          повторяется один и тот же звук:
        </p>
        <p>
          key - frequently - achieve - eighteen - seen
          <br />
          success - deaf - ten - remember - when
          <br />
          board - audience - taught - thought - dawn
          <br />
          postpone - home - alone - over - compose
        </p>
      </Group>
    </>
  );
}
