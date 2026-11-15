import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function AdvancedLesson07Part2() {
  return (
    <>
      <h2>УРОК 7. ЧАСТЬ ВТОРАЯ</h2>
      <Group>
        <p>
          <strong>A.</strong> Дополните английские предложения недостающими словами:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Могут ли лошади стоять на передних ногах?",
              en: "Can horses stand on their {{forelegs}}?",
            },
            { ru: "Не наступи на того ежа!", en: "Don't step on that {{hedgehog}}!" },
            { ru: "У него слабое зрение.", en: "He has poor {{eyesight}}." },
            {
              ru: "Как это животное сломало себе задние ноги?",
              en: "How did this animal break its {{hind-legs}}?",
            },
            {
              ru: "Эти кусты будут хорошим местом для того, чтобы спрятаться.",
              en: "These {{bushes}} will be a good place to hide.",
            },
            {
              ru: "Наш зоопарк купил нового жирафа.",
              en: "Our zoo has purchased a new {{giraffe}}.",
            },
            {
              ru: "Несколько обезьян играют в клетке.",
              en: "Some {{monkeys}} are playing in the cage.",
            },
            {
              ru: "Кенгуру — большое австралийское животное, которое передвигается прыжками на задних лапах.",
              en: "A {{kangaroo}} is a large Australian animal which moves forward by jumping on its hind-legs.",
            },
            {
              ru: "Самый старый бегемот умер в нашем зоопарке вчера.",
              en: "The oldest {{hippopotamus}} died in our zoo yesterday.",
            },
            {
              ru: "У этого кактуса длинные красные шипы.",
              en: "This cactus has long red {{spines}}.",
            },
            {
              ru: "Существует пять чувств. Это — зрение, обоняние, слух, осязание и вкус.",
              en: "There are five {{senses}}. They are the {{senses}} of sight, smell, hearing, touch and taste.",
            },
            {
              ru: "Вам не разрешают подходить к тем животным.",
              en: "You are not allowed to {{approach}} those animals.",
            },
            {
              ru: "Кот лежал на диване, свернувшись клубком.",
              en: "The cat was lying {{curled up}} on the sofa.",
            },
            { ru: "Она очень любит поп-музыку.", en: "She's {{keen on}} pop music." },
            {
              ru: "Эти животные имеют острое зрение.",
              en: "These animals have a {{keen}} sense of sight.",
            },
            {
              ru: "Я почувствовал, что она не хочет со мной разговаривать.",
              en: "I {{sensed}} that she didn't want to talk to me.",
            },
            {
              ru: "Знаешь ли ты каких-нибудь животных, ведущих ночной образ жизни?",
              en: "Do you know any {{nocturnal}} animals?",
            },
            {
              ru: "Я услышал, как мой хозяин украдкой подходил к моей двери.",
              en: "I heard my landlord coming {{stealthily}} up to my door.",
            },
            {
              ru: "В этой стране (есть) три миллиона бездомных собак.",
              en: "In this country there are three million {{stray}} dogs.",
            },
            {
              ru: "Трудно управлять лошадью, когда она встала на дыбы.",
              en: "It's difficult to control a {{rearing}} horse.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          <strong>B.</strong> Еще одно упражнение посвятим грамматике. Повторим выражения с
          предлогом <strong>of</strong> и некоторые прилагательные, которые используются
          обычно после глаголов. Дополните английские предложения недостающими словами:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Этот друг моего отца погиб во время Второй мировой войны.",
              en: "{{This friend of my father's}} was killed in World War II.",
            },
            {
              ru: "Ты довольна своими уроками французского?",
              en: "Are you {{content with}} your French lessons?",
            },
            {
              ru: "Это не стоит твоих усилий.",
              en: "It's not {{worth}} your efforts.",
            },
            {
              ru: "Когда я видела его в последний раз, он был еще жив.",
              en: "When I saw him for the last time, he was still {{alive}}.",
            },
            {
              ru: "Когда мы вернулись домой, дети уже спали.",
              en: "When we returned home, the children were already {{asleep}}.",
            },
            {
              ru: "Я надеюсь, что ты осознаешь проблемы, которые перед нами стоят.",
              en: "I hope you are {{aware of}} the problems we are facing.",
            },
            {
              ru: "Я могу тебя заверить, что я не боюсь.",
              en: "I can assure you I'm not {{afraid}}.",
            },
            { ru: "С каких пор ты болен?", en: "Since when have you been {{ill}}?" },
            { ru: "Я не пойду туда сам.", en: "I won't go there {{alone}}." },
            {
              ru: "Я никогда не видел удовлетворенную улыбку на его лице.",
              en: "I have never seen {{a contented smile}} on his face.",
            },
            {
              ru: "Я всегда чувствую себя плохо, когда путешествую на корабле.",
              en: "I always feel {{sick}} when I travel by boat.",
            },
            {
              ru: "Больных детей скоро заберут в больницу.",
              en: "{{The sick children}} will soon be taken to hospital.",
            },
            {
              ru: "Два моих друга не пришли на встречу.",
              en: "{{Two friends of mine}} didn't come to the meeting.",
            },
            {
              ru: "Кто-нибудь из друзей твоей жены принес вино?",
              en: "Have {{any friends of your wife's}} brought any wine?",
            },
            {
              ru: "Несколько его гостей опьянели.",
              en: "{{A few guests of his}} got drunk.",
            },
            {
              ru: "Тот подчиненный моей мамы всегда опаздывает.",
              en: "{{That employee of my mother's}} always comes late.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          Познакомьтесь теперь с новыми словами, которые встретятся Вам в очередном диалоге. Они
          относятся к теме уличного движения и вождения автомобиля. Читайте их вслух:
        </p>
        <VocabList
          items={[
            { en: "gear", ru: "передача, скорость (в автомобиле)" },
            { en: "to indicate", ru: "здесь: включить указатель поворота" },
            { en: "to go off", ru: "стартовать, начинать" },
            { en: "steadily", ru: "равномерно, спокойно, систематически" },
            { en: "steering wheel", ru: "руль" },
            { en: "to change up into", ru: "здесь: включить, переключить передачу" },
            { en: "clutch", ru: "сцепление" },
            { en: "to ease off", ru: "здесь: уменьшать" },
            { en: "accelerator", ru: "педаль газа" },
            {
              en: "to keep a watch out for",
              ru: "остерегаться чего-то, наблюдать, обращать внимание на",
            },
            { en: "jaywalker", ru: "пешеход, переходящий дорогу в неположенном месте" },
            { en: "bloke", ru: "парень, малый (разговорное)" },
            { en: "kerb", ru: "обочина, край тротуара" },
            { en: "to pull up", ru: "остановить (автомобиль)" },
            { en: "vehicle", ru: "средство передвижения, автомобиль" },
            {
              en: "to watch out for",
              ru: "остерегаться чего-то, наблюдать, быть внимательным с чем-то",
            },
            { en: "to knock down", ru: "задеть, толкнуть, сбить" },
            { en: "crossing", ru: "пешеходный переход" },
            { en: "to calm down", ru: "успокоиться" },
            { en: "to pull over", ru: "съехать на обочину" },
          ]}
        />
      </Group>

      <Group>
        <p>Прочтите предложения с новыми словами и выражениями:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I prefer to drive a car with five **gears**.",
              ru: "Я предпочитаю водить автомобиль с пятью *передачами*.",
            },
            {
              en: "He **indicated** that he was turning right.",
              ru: "Он *включил правый указатель поворота*.",
            },
            {
              en: "You have forty minutes to do the task. **Off you go.**",
              ru: "У Вас есть сорок минут, чтобы выполнить эту задачу. *Начинайте*.",
            },
            {
              en: "I could hear him breathing **steadily**.",
              ru: "Я мог слышать, как он *ровно* дышал.",
            },
            {
              en: "Hold the **steering wheel**.",
              ru: "Держи *руль*.",
            },
            {
              en: "Now you must **change up into** third.",
              ru: "Сейчас ты должен *включить третью передачу*.",
            },
            {
              en: "Let out the **clutch** slowly.",
              ru: "Плавно отпускай *сцепление*.",
            },
            {
              en: "**Ease off** the **accelerator**.",
              ru: "Отпусти *педаль газа*.",
            },
            {
              en: "You'd better **keep a watch out for** these children.",
              ru: "На всякий случай *следи* за этими детьми.",
            },
            {
              en: "You're a **jaywalker**. You may cause an accident.",
              ru: "Ты *переходишь дорогу в неположенном месте*. Ты можешь стать причиной аварии.",
            },
            {
              en: "He's a very nice **bloke**.",
              ru: "Он очень приятный *парень*.",
            },
            {
              en: "Park the car closer to the **kerb**.",
              ru: "Запаркуй автомобиль ближе к *обочине*.",
            },
            {
              en: "It stopped snowing when we **pulled up** at the hotel.",
              ru: "Снег перестал идти, когда мы *остановились* у гостиницы.",
            },
            {
              en: "Is that strange **vehicle** yours?",
              ru: "Это странное *средство передвижения* твое?",
            },
            {
              en: "**Watch out for** the waves!",
              ru: "*Остерегайся* волн!",
            },
            {
              en: "The bus nearly **knocked** me **down**.",
              ru: "Этот автобус едва меня *не сбил*.",
            },
            {
              en: "This is a light-controlled **crossing**.",
              ru: "Это *пешеходный переход* со светофором.",
            },
            {
              en: "**Calm down!** He's going to be here soon.",
              ru: "*Успокойся!* Он скоро будет здесь.",
            },
            {
              en: "Don't **pull over**. That car will easily overtake us.",
              ru: "*Не съезжай на обочину*. Этот автомобиль легко нас обгонит.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          Джон, знакомый нам по предыдущему диалогу, учится водить автомобиль. Посмотрим, как идет
          его первый урок:
        </p>
        <div>
          <p>
            <strong>John is taking his first driving lesson.</strong>
          </p>
          <p>
            <strong>Instructor:</strong> Into first gear, and check your mirror. If there&apos;s
            nothing at the back... Don&apos;t forget to indicate, and off you go.
          </p>
          <p>
            <strong>John:</strong> That&apos;s quite easy.
          </p>
          <p>
            <strong>Instructor:</strong> Very good. Keep going steadily. Hold your hands on the
            steering wheel.
          </p>
          <p>
            <strong>John:</strong> Shall I change up into second? I don&apos;t think I&apos;m
            driving very fast.
          </p>
          <p>
            <strong>Instructor:</strong> Please, do. First, push down on the clutch and ease off the
            accelerator. You must at the same time keep a watch out for jaywalkers.
          </p>
          <p>
            <strong>John:</strong> I will.
          </p>
          <p>
            <strong>Instructor:</strong> Which of the cars has right of way?
          </p>
          <p>
            <strong>John:</strong> The one on the left.
          </p>
          <p>
            <strong>Instructor:</strong> Good. Can you see that bloke on the kerb? He&apos;s going
            to step off it.
          </p>
          <p>
            <strong>John:</strong> Shall I pull up for him?
          </p>
          <p>
            <strong>Instructor:</strong> Yes. Let him cross safely before we turn right.
          </p>
          <p>
            <strong>John:</strong> Shall I let that vehicle come first?
          </p>
          <p>
            <strong>Instructor:</strong> Yes. Indicate. And keep going steadily. Watch out for that
            pedestrian! You might have knocked him down.
          </p>
          <p>
            <strong>John:</strong> But he wasn&apos;t on a crossing.
          </p>
          <p>
            <strong>Instructor:</strong> Calm down. Pull over and stop the car.
          </p>
        </div>
        <p>
          Попробуйте самостоятельно перевести на русский язык те предложения диалога, в которых
          встретились новые слова:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Put the car into first gear, and check your mirror.",
              ru: "Включай первую передачу и посмотри в зеркало (заднего вида).",
            },
            {
              en: "Don't forget to indicate, and off you go.",
              ru: "Не забудь включить поворот и трогай.",
            },
            {
              en: "Keep going steadily. Hold your hands on the steering wheel.",
              ru: "Поезжай спокойно. Держи руки на руле.",
            },
            {
              en: "Shall I change up into second?",
              ru: "Должен ли я включить вторую передачу?",
            },
            {
              en: "First, push down on the clutch and ease off the accelerator.",
              ru: "Сначала выжми сцепление и отпусти педаль газа.",
            },
            {
              en: "You must at the same time keep a watch out for jaywalkers.",
              ru: "Одновременно ты должен следить за пешеходами, переходящими дорогу в неположенном месте.",
            },
            {
              en: "Which of the cars has right of way?",
              ru: "Какой из этих автомобилей имеет преимущество?",
            },
            {
              en: "Can you see that bloke on the kerb?",
              ru: "Видишь ли ты этого малого (, стоящего) на обочине?",
            },
            {
              en: "Shall I pull up for him?",
              ru: "Должен ли я остановиться из-за него?",
            },
            {
              en: "Yes. Let him cross safely before we turn right.",
              ru: "Да. Дай ему спокойно перейти дорогу, прежде чем мы повернём направо.",
            },
            {
              en: "Shall I let that vehicle come first?",
              ru: "Должен ли я пропустить этот автомобиль?",
            },
            {
              en: "Indicate. And keep going steadily.",
              ru: "Включи поворот. И поезжай спокойно.",
            },
            {
              en: "Watch out for that pedestrian! You might have knocked him down.",
              ru: "Следи за этим пешеходом! Ты едва его не сбил.",
            },
            {
              en: "But he wasn't on a crossing.",
              ru: "Но он не был на пешеходном переходе.",
            },
            {
              en: "Calm down. Pull over and stop the car.",
              ru: "Успокойся. Съедь на обочину и останови машину.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Очередные упражнения помогут проверить, запомнили ли Вы новые слова. Дополните английские
          предложения недостающими словами:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Включи первую передачу.", en: "Put the car into first {{gear}}." },
            {
              ru: "Не забывай включить поворот и трогай.",
              en: "Don't forget to {{indicate}} and {{off you go}}.",
            },
            { ru: "Едь спокойно.", en: "Keep going {{steadily}}." },
            {
              ru: "Держи руки на руле.",
              en: "Hold your hands on the {{steering wheel}}.",
            },
            {
              ru: "Должен ли я включить вторую передачу?",
              en: "Shall I {{change up into second}}?",
            },
            { ru: "Выжми сцепление.", en: "Push down on the {{clutch}}." },
            {
              ru: "Видишь ли ты того парня на обочине?",
              en: "Can you see that {{bloke}} on the {{kerb}}?",
            },
            {
              ru: "Какой из автомобилей имеет преимущество?",
              en: "Which of the cars has {{right of way}}?",
            },
            { ru: "Должен ли я пропустить его?", en: "Shall I {{pull up}} for him?" },
            {
              ru: "Должен ли я позволить вначале проехать тому автомобилю?",
              en: "Shall I let that {{vehicle}} come first?",
            },
            { ru: "Ты едва не сбил его.", en: "You might have {{knocked him down}}." },
            { ru: "Но он не был на переходе.", en: "But he wasn't on a {{crossing}}." },
            {
              ru: "Съедь на обочину и останови автомобиль.",
              en: "{{Pull over and stop the car.}}",
            },
          ]}
        />
        <p>Переведите на английский язык некоторые выражения, которые встретились в диалоге:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "выжать сцепление", en: "{{to push down on the clutch}}" },
            { ru: "сбросить газ", en: "{{to ease off the accelerator}}" },
            {
              ru: "обратить внимание на, быть осторожным с",
              en: "{{to keep a watch out for}}",
            },
            { ru: "иметь преимущество", en: "{{to have right of way}}" },
            { ru: "ехать дальше", en: "{{to keep going}}" },
            { ru: "повернуть направо", en: "{{to turn right}}" },
            { ru: "успокоиться", en: "{{to calm down}}" },
            { ru: "сбить", en: "{{to knock down}}" },
          ]}
        />
      </Group>

      <Group>
        <p>
          В грамматической части обсудим наречия с суффиксами <strong>-ward(s)</strong>,{" "}
          <strong>-ways</strong>, <strong>-wise</strong>.
        </p>
        <p>
          <strong>-WARD(S)</strong>
        </p>
        <VocabList
          items={[
            { en: "backward(s)", ru: "назад, задом, наоборот" },
            { en: "to know something backwards", ru: "хорошо знать что-то (о чем-то)" },
            { en: "forward(s)", ru: "вперед, передом" },
            { en: "northward(s)", ru: "на север, в северном направлении" },
            { en: "southward(s)", ru: "на юг, в южном направлении" },
            { en: "toward(s)", ru: "по направлению к, ближе к (например, ближе к вечеру)" },
            { en: "upward(s)", ru: "вверх" },
            { en: "downward(s)", ru: "вниз" },
          ]}
        />
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I can walk backward(s).", ru: "Я умею ходить задом наперед." },
            {
              en: "Can you read this word backward(s)?",
              ru: "Можете ли Вы прочесть это слово наоборот?",
            },
            { en: "Take a step forward(s).", ru: "Сделай шаг вперед." },
            { en: "The ship sailed northward(s).", ru: "Корабль плыл на север." },
            {
              en: "He started to run toward(s) his mother.",
              ru: "Он побежал (по направлению) к своей маме.",
            },
            {
              en: "You shouldn't look downward(s) but upward(s).",
              ru: "Тебе не следует смотреть вниз, а только вверх.",
            },
          ]}
        />
        <p>
          <em>
            Все приведенные наречия могут использоваться как с окончанием -s, так и без него.
            Обратите внимание, что суффикс произносится в словах: backward(s), forward(s),
            northward(s), southward(s), upward(s), downward(s). Ударение в этих словах падает на
            первый слог. В слове toward(s) ударение падает на второй слог.
          </em>
        </p>
      </Group>

      <Group>
        <p>
          <strong>-WAYS, -WISE</strong>
        </p>
        <VocabList
          items={[
            { en: "crossways / crosswise", ru: "поперек, крест-накрест" },
            { en: "lengthways / lengthwise", ru: "вдоль, в длину" },
            { en: "sideways", ru: "боком, в сторону, вкось" },
            { en: "moneywise", ru: "если речь идет о деньгах; кстати, говоря о деньгах" },
          ]}
        />
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "You must draw the line crossways.",
              ru: "Следует провести линию поперек.",
            },
            {
              en: "This log has to be cut lengthways.",
              ru: "Это бревно следует разрубить вдоль.",
            },
            {
              en: "She sat leaning sideways a little.",
              ru: "Она сидела, наклонившись немного в сторону.",
            },
            {
              en: "Moneywise, I think you owe me ten pounds.",
              ru: "Кстати, говоря о деньгах, я думаю, что ты должен мне десять фунтов.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Переведите предложения на английский язык, используя наречия, с которыми Вы сейчас
          познакомились:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Он знает этот рассказ очень хорошо.",
              en: "{{He knows the story backwards.}}",
            },
            {
              ru: "Все пассажиры сидят лицом вперед.",
              en: "{{All the passengers are facing forwards.}}",
            },
            {
              ru: "(Этот) Самолет летит на запад?",
              en: "{{Is the plane flying westwards?}}",
            },
            {
              ru: "Сможешь ли ты назвать эти числа наоборот?",
              en: "{{Can you say these numbers backwards?}}",
            },
            { ru: "Читай сверху вниз.", en: "{{Read from the top downwards.}}" },
            {
              ru: "Разрежь этот контейнер вдоль.",
              en: "{{Cut the container lengthways.}}",
            },
            { ru: "Он наклонился вперед.", en: "{{He leant forwards.}}" },
            {
              ru: "Он всегда идет от ответа к началу решения.",
              en: "{{He always works backwards from the answer.}}",
            },
            {
              ru: "Мы должны пронести этот стол боком через дверь.",
              en: "{{We have to carry this table sideways through the door.}}",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          Для повторения некоторых слов из последнего диалога переведите предложения на английский
          язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Вам следует внимательней наблюдать за этим мальчиком.",
              en: "{{You'd better watch out for this boy.}}",
            },
            {
              ru: "Та фабрика производит две тысячи автомобилей в год.",
              en: "{{That factory produces two thousand vehicles per year.}}",
            },
            {
              ru: "Это автомобиль с пятью скоростями.",
              en: "{{It's a car with five gears.}}",
            },
            {
              ru: "Его здоровье устойчиво ухудшается.",
              en: "{{His health is steadily getting worse.}}",
            },
            {
              ru: "Вы не включили указатель поворота, когда поворачивали направо.",
              en: "{{You didn't indicate when you were turning right.}}",
            },
            { ru: "Море успокоилось.", en: "{{The sea calmed down.}}" },
            {
              ru: "Он остановил автомобиль у входа.",
              en: "{{He pulled up the car at the entrance.}}",
            },
            {
              ru: "Съедь на обочину и проверь масло.",
              en: "{{Pull over and check the oil.}}",
            },
            {
              ru: "Он потерял контроль над рулевым управлением и врезался в дерево.",
              en: "{{He lost control of the car and crashed into a tree.}}",
            },
            {
              ru: "Я знаю этого парня много лет.",
              en: "{{I have known that bloke for many years.}}",
            },
            {
              ru: "Будь внимателен с детьми на пешеходном переходе.",
              en: "{{Watch out for the children on the crossing.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Потренируйтесь в произношении этого звука, читая слова и предложения:</p>
        <p>watch — rock — knock — lost — job — got — lot</p>
        <ul>
          <li>I&apos;m sorry that you lost your job.</li>
          <li>He got lost in the shop.</li>
          <li>I lost the clock in Tom&apos;s office.</li>
          <li>The cock broke the pot.</li>
          <li>He coughed a lot when he was in India.</li>
        </ul>
      </Group>
    </>
  );
}
