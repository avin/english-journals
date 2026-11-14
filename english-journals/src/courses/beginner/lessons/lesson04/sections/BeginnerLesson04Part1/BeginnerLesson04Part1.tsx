import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson04Part1() {
  return (
    <>
      <h2>УРОК 4. ЧАСТЬ ПЕРВАЯ</h2>
      <Group>
        <p>Начнем, как обычно, с новых слов. Повторите их, тщательно работая над произношением:</p>
        <VocabList
          items={[
            { en: "an hour", ru: "час" },
            { en: "a minute", ru: "минута" },
            { en: "the father", ru: "(этот) отец" },
            { en: "the chair", ru: "(этот) стул" },
            { en: "today", ru: "сегодня" },
            { en: "six o’clock", ru: "шесть часов" },
            { en: "the second", ru: "второй" },
            { en: "the square", ru: "(эта) площадь" },
            { en: "a statue", ru: "статуя" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Повторите их еще раз в другой последовательности и попробуйте по памяти перевести их на
          русский язык:
        </p>
        <VocabList
          items={[
            { en: "a father", ru: "отец" },
            { en: "a square", ru: "площадь" },
            { en: "an hour", ru: "час" },
            { en: "six o’clock", ru: "шесть часов" },
            { en: "a statue", ru: "статуя" },
            { en: "a chair", ru: "стул" },
            { en: "second", ru: "второй" },
            { en: "today", ru: "сегодня" },
            { en: "a minute", ru: "минута" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вы помните, что неопределенный артикль <strong>a</strong> приобретает форму{" "}
          <strong>an</strong>, если он ставится перед словом, которое в произношении начинается с
          гласного звука:
        </p>
        <p>
          <strong>an</strong> hour
        </p>
      </Group>
      <Group>
        <p>
          Употребим новые слова в предложениях. Следите за произношением и обратите внимание на
          русский перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "It’s **six o’clock** in the morning.", ru: "Шесть часов утра." },
            {
              en: "There’s **a statue** in the square.",
              ru: "На (этой) площади есть памятник.",
            },
            {
              en: "Today **the father** sees a chair.",
              ru: "Сегодня (этот) отец видит стул.",
            },
            {
              en: "The mother waits for seven **minutes**.",
              ru: "(Эта) Мать ждет семь минут.",
            },
            {
              en: "Some boys go for **the second** time.",
              ru: "Некоторые парни идут второй раз.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Убедитесь, что Вы уже усвоили наши новые слова. Переведите на английский язык:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "сегодня", en: "{{today}}" },
            { ru: "(та) площадь", en: "{{the square}}" },
            { ru: "стул", en: "{{a chair}}" },
            { ru: "шесть часов", en: "{{six o’clock}}" },
            { ru: "второй", en: "{{the second}}" },
            { ru: "минута", en: "{{a minute}}" },
            { ru: "(этот) отец", en: "{{the father}}" },
            { ru: "(этот) час", en: "{{the hour}}" },
            { ru: "(эта) минута", en: "{{the minute}}" },
            { ru: "сегодня", en: "{{today}}" },
            { ru: "(этот) стул", en: "{{the chair}}" },
            { ru: "статуя", en: "{{a statue}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь употребим эти слова в предложениях. Переведите их на английский язык. Опираясь на
          транскрипцию, тщательно поработайте над произношением, а затем проверьте правильность
          выполнения упражнения с помощью красного фильтра.
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Второй автобус идет на (эту) площадь?",
              en: "{{Does the second bus go to the square?}}",
            },
            {
              ru: "Сегодня (этот) отец ищет свой стул.",
              en: "{{Today the father looks for his chair.}}",
            },
            {
              ru: "Я жду два часа и одну минуту.",
              en: "{{I wait for two hours and one minute.}}",
            },
            { ru: "Шесть часов вечера.", en: "{{It’s six o’clock in the evening.}}" },
            {
              ru: "Есть (эта) статуя за (этим) зданием?",
              en: "{{Is the statue behind the building?}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>В предыдущих уроках мы уже выучили несколько числительных от 1 до 10. Повторите их:</p>
        <VocabList
          items={[
            { en: "one", ru: "1 (один)" },
            { en: "two", ru: "2 (два)" },
            { en: "three", ru: "3 (три)" },
            { en: "four", ru: "4 (четыре)" },
            { en: "five", ru: "5 (пять)" },
            { en: "six", ru: "6 (шесть)" },
            { en: "seven", ru: "7 (семь)" },
            { en: "eight", ru: "8 (восемь)" },
            { en: "nine", ru: "9 (девять)" },
            { en: "ten", ru: "10 (десять)" },
          ]}
        />
      </Group>
      <Group>
        <p>Выполним упражнения с числительными. Считайте вслух:</p>
        <p>
          1 - 2 - 3: one - two - three
          <br />4 - 5 - 6: four - five - six
          <br />7 - 8 - 9 - 10: seven - eight - nine - ten
        </p>
      </Group>
      <Group>
        <p>
          Убедимся, все ли числительные запомнились. Переведите на английский язык, следя за
          произношением:
        </p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "2 - 4 - 6 - 8", en: "{{two - four - six - eight}}" },
            { ru: "1 - 3 - 5 - 7", en: "{{one - three - five - seven}}" },
            { ru: "1 - 2 - 9 - 10", en: "{{one - two - nine - ten}}" },
            { ru: "3 - 1 - 8 - 4", en: "{{three - one - eight - four}}" },
            { ru: "7 - 2 - 6 - 9", en: "{{seven - two - six - nine}}" },
            { ru: "10 - 8 - 3 - 6", en: "{{ten - eight - three - six}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Уже имея в словарном запасе несколько числительных, мы можем выучить и несколько
          английских выражений, касающихся времени. Для этого нам понадобится ещё несколько новых
          слов:
        </p>
        <VocabList
          items={[
            { en: "half", ru: "половина" },
            { en: "past", ru: "после" },
            { en: "half an hour", ru: "полчаса" },
            { en: "half past one", ru: "половина второго" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Обратите внимание, что в английском языке <em>половина второго</em> - это дословно{" "}
          <em>половина после первого</em>:
        </p>
        <p>
          half (an hour) past one — <strong>half past one</strong>
        </p>
      </Group>
      <Group>
        <p>Прочитайте, следя за русским переводом:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "It’s ten (minutes) past six.", ru: "Десять минут седьмого." },
            {
              en: "**I’ll visit** you at six (o’clock).",
              ru: "Я *навещу* тебя в шесть часов.",
            },
            {
              en: "**I’ll wait** for you for half an hour.",
              ru: "Я *подожду* тебя полчаса.",
            },
            {
              en: "She wants to go in half an hour.",
              ru: "Она хочет идти через полчаса.",
            },
            { en: "Is it half past three?", ru: "Половина четвертого?" },
            {
              en: "She thinks it’s nine (o’clock).",
              ru: "Она думает, что девять (часов).",
            },
          ]}
        />

        <p>
          <em>
            Во втором и третьем предложении глагол употребляется в будущем времени, то есть со
            вспомогательными глаголами <strong>shall, will</strong>, в сокращенной форме{" "}
            <strong>’ll</strong>.
          </em>
        </p>
        <p>
          При образовании будущего времени (<strong>Future Indefinite Tense</strong>) в английском
          языке часто используется вспомогательный глагол <strong>shall (will)</strong>, часто
          сокращаемый до <strong>’ll</strong>:
        </p>
        <p>
          <strong>I’ll</strong> <u>go</u>... — Я <em>пойду</em>...
          <br />
          <strong>I’ll</strong> <u>wait</u>... — Я <em>подожду</em>...
        </p>
      </Group>
      <Group>
        <p>Еще раз повторим выражения, которые встретились нам в предыдущем упражнении:</p>
        <VocabList
          items={[
            { en: "(to wait) for half an hour", ru: "полчаса (ждать)" },
            { en: "(to visit) at six o’clock", ru: "в шесть часов (посетить)" },
            { en: "(to go) in half an hour", ru: "через полчаса (идти)" },
            { en: "ten minutes past six", ru: "десять минут седьмого" },
            { en: "half past three", ru: "половина четвертого" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Выражение <strong>o’clock</strong> в разговорной речи часто опускается. Например:
          </em>
        </p>
        <p>
          We are there at two o’clock. <em>или</em> We are there at two.
        </p>
      </Group>
      <Group>
        <p>
          Поработаем с новыми выражениями самостоятельно. Переведите на английский язык, используя
          выученные обороты. Не забывайте о красном фильтре.
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мы смотрим на уличное движение полчаса.",
              en: "{{We look at the traffic for half an hour.}}",
            },
            {
              ru: "Он едет в восемь в Москву?",
              en: "{{Does he go to Moscow at eight (o’clock)?}}",
            },
            {
              ru: "Через 10 минут половина седьмого.",
              en: "{{In ten minutes it’s half past six (o’clock).}}",
            },
            {
              ru: "Я думаю, что сейчас три часа.",
              en: "{{I think it’s three o’clock.}}",
            },
            { ru: "Они пойдут через полчаса.", en: "{{They’ll go in half an hour.}}" },
            { ru: "Пять минут седьмого.", en: "{{It’s five past six.}}" },
            {
              ru: "Ресторан открывается в два часа.",
              en: "{{The restaurant opens at two (o’clock).}}",
            },
            {
              ru: "Автобус будет в Харькове через 5 минут.",
              en: "{{The bus will be in Kharkov in five minutes.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Познакомьтесь с еще одним словом: это предлог <strong>into</strong>. Он обозначает
          направление движения <em>внутрь, в середину</em>.
        </p>
        <VocabList items={[{ en: "into", ru: "внутрь, в середину" }]} />
      </Group>
      <Group>
        <p>
          Проследите за значением этого предлога в предложениях. Читайте, проверяя правильность
          своего произношения:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "They go **into** the house.", ru: "Они входят *в* (этот) дом." },
            { en: "I walk **into** the station.", ru: "Я вхожу *на* (эту) станцию." },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>Into</strong> стоит в предложении непосредственно после глагола, который выражает
          описываемое действие:
        </p>
        <p>
          to <u>go</u> <strong>into</strong> — входить в ...
          <br />
          to <u>walk</u> <strong>into</strong> — входить в ...
        </p>
      </Group>
      <Group>
        <p>
          Теперь внимательно прочитайте следующие предложения и повторите их, обращая особое
          внимание на значение четырех новых выделенных в них слов:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "That boy **goes into** the building.",
              ru: "Тот парень *входит в* (это) здание.",
            },
            {
              en: "Those girls **wait for** half an hour.",
              ru: "Те девушки *ждут* полчаса.",
            },
            {
              en: "This father **walks into** the station.",
              ru: "Этот отец *входит на* (эту) станцию.",
            },
            {
              en: "These mothers **go at** eight o’clock.",
              ru: "Эти матери *идут в* восемь часов.",
            },
          ]}
        />

        <p>
          <em>
            В этих предложениях Вы встретились с новыми словами:{" "}
            <strong>this, that, these, those</strong>. Это указательные местоимения.
          </em>
        </p>
        <p>
          <em>
            Указательные местоимения <strong>this</strong> - этот, эта, это и <strong>these</strong>{" "}
            - эти употребляются при указании на предмет, расположенный вблизи говорящего (тут).
          </em>
        </p>
        <p>
          <em>
            Указательные местоимения <strong>that</strong> - тот, та, то и <strong>those</strong> -
            те употребляются при указании на предмет, находящийся вдали от говорящего (там).
          </em>
        </p>
      </Group>
      <Group>
        <p>
          <em>
            В предложении <strong>this, that, these, those</strong> могут быть:
          </em>
        </p>
        <p>
          <em>а) подлежащим (кто? что?)</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "**This (That)** __is__ a boy.", ru: "Это (То) (есть) мальчик." },
            {
              en: "**These (Those)** __are__ __boys__.",
              ru: "Это (То) (есть) мальчики.",
            },
          ]}
        />
        <p>
          <em>
            Заметьте, если <strong>these</strong> эти и <strong>those</strong> те являются в
            предложении подлежащими, глагол <strong>to be</strong> и следующее за ним
            существительное употребляются во множественном числе.
          </em>
        </p>
        <p>
          <em>б) определением (какой? чей?) существительного:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**This (That) boy** __is__ a pupil.",
              ru: "Этот (Тот) мальчик (есть) ученик.",
            },
            {
              en: "**These (Those) boys** __are__ __pupils__.",
              ru: "Эти (Те) мальчики (есть) ученики.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Не путайте, пожалуйста, местоимения <strong>этот (-а, о)</strong> со словами{" "}
            <strong>этот, эта, это</strong>, взятыми в скобки: так в русском переводе мы обозначаем
            определенный артикль. Сравните:
          </em>
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "(*Эта*) Мать ищет (*эту*) девочку.",
              en: "**The** mother looks for **the** girl.",
            },
            { ru: "*Это* (есть) мальчик.", en: "**This** is a boy." },
            { ru: "*Эта девочка* (есть) ученица.", en: "**This girl** is a pupil." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Следующее упражнение покажет, было ли понятным наше объяснение. Заполните пропуски в
          английских предложениях:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "*Это* милый парень.", en: "{{This}} is a nice boy." },
            { ru: "*Это* один из тех дней.", en: "{{This}} is one of {{those}} days." },
            {
              ru: "Сегодня *это* первый час.",
              en: "Today {{this}} is the first hour.",
            },
            { ru: "*То* вторая статуя.", en: "{{That}} is the second statue." },
            {
              ru: "Они будут часто посещать *эту гостиницу*.",
              en: "They’ll often visit {{this}} hotel.",
            },
            {
              ru: "Вы знаете *эти короткие улицы*?",
              en: "Do you know {{these}} short streets?",
            },
            { ru: "*Тот стол* голубой?", en: "Is {{that}} table blue?" },
            { ru: "Я думаю, это *тот автобус*.", en: "I think it’s {{that}} bus." },
            { ru: "*Те стулья* зеленые?", en: "Are {{those}} chairs green?" },
          ]}
        />
      </Group>
      <p>Получилось? Если нет, ещё раз изучите эту часть урока.</p>
      <Group>
        <p>Сравните два слова. Переводятся они одинаково, но употребляются с разным значением.</p>
        <VocabList
          items={[
            { en: "home", ru: "дом (семейный очаг)" },
            { en: "house", ru: "дом (здание) (это слово Вы уже знаете)" },
          ]}
        />

        <p>Примеры употребления:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "He likes to be **at home**.", ru: "Он любит бывать *дома*." },
            { en: "This is the second **house**.", ru: "Это второй *дом*." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Мы уже второй раз встречаем в упражнениях предлог <strong>at</strong>. Вспомните:
        </p>
        <VocabList
          items={[
            { en: "at six o’clock", ru: "в шесть" },
            { en: "at home", ru: "дома" },
          ]}
        />

        <p>
          Ещё несколько примеров с <strong>at</strong>:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "This boy is **at** school in time.",
              ru: "Этот мальчик *в* школе вовремя.",
            },
            {
              en: "This girl works **at** the office.",
              ru: "Эта девушка работает *в* (том) бюро.",
            },
          ]}
        />

        <p>
          <em>
            Предлог <strong>at</strong> означает в, но не только. В различных выражениях он имеет
            разные значения:
          </em>
        </p>
        <VocabList
          items={[
            { en: "at six o’clock", ru: "в шесть часов" },
            { en: "to look at", ru: "смотреть на" },
            { en: "at work", ru: "на работе" },
            { en: "one at a time", ru: "по одному за раз" },
            { en: "at first", ru: "сначала, во-первых" },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь поработаем с новыми глаголами. Прочитайте вслух:</p>
        <VocabList
          items={[
            { en: "to thank (for)", ru: "благодарить (за)" },
            { en: "to write (to)", ru: "писать (кому-то)" },
            { en: "to take", ru: "брать" },
            { en: "to give (to)", ru: "давать (кому-то)" },
            { en: "to take for", ru: "принимать за кого-либо" },
          ]}
        />
      </Group>
      <Group>
        <p>Прочитаем их ещё раз в другой последовательности:</p>
        <VocabList
          items={[
            { en: "to take", ru: "брать" },
            { en: "to thank (for)", ru: "благодарить (за)" },
            { en: "to give (to)", ru: "давать (кому-то)" },
            { en: "to write (to)", ru: "писать (кому-то)" },
            { en: "to take for", ru: "принимать за кого-либо" },
          ]}
        />
      </Group>
      <Group>
        <p>Повторите и дайте русский перевод:</p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            { en: "to take", ru: "{{брать}}" },
            { en: "to give", ru: "{{давать}}" },
            { en: "to write", ru: "{{писать}}" },
            { en: "to thank", ru: "{{благодарить}}" },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите на английский язык. Убедитесь в правильности своего произношения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Я даю эту машину Анне.", en: "{{I give this car to Ann.}}" },
            { ru: "Ты пишешь той девушке.", en: "{{You write to that girl.}}" },
            { ru: "Он берет тот велосипед.", en: "{{He takes that bicycle.}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          В контексте предложений глагол <strong>to take</strong> может приобретать другие значения.
          Рассмотрите следующие примеры и проанализируйте перевод. Не забывайте о постоянной работе
          над произношением.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "It **takes** an hour to go home.",
              ru: "Это *занимает* час, чтобы дойти домой.",
            },
            {
              en: "**I’ll take the bus** to her office.",
              ru: "Я *поеду* (этим) автобусом к ее офису.",
            },
            { en: "It **takes** some time.", ru: "Это *занимает* какое-то времени." },
            {
              en: "He **takes** you for a driver.",
              ru: "Он *принимает* тебя за шофера.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Последнее упражнение этой части контролирует усвоение Вами всех новых слов и
          словосочетаний. Если оно не представит для Вас трудности, то можете смело переходить к
          следующему уроку.
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Он идет первым.", en: "{{He goes first.}}" },
            { ru: "Он берет второй стул.", en: "{{He takes the second chair.}}" },
            { ru: "Она идет в шесть часов.", en: "{{She goes at six o’clock.}}" },
            { ru: "Мы напишем сегодня.", en: "{{We’ll write today.}}" },
            { ru: "(Это есть) Половина десятого.", en: "{{It’s half past nine.}}" },
            { ru: "Это займет час.", en: "{{It’ll take an hour.}}" },
            { ru: "Я войду в тот дом.", en: "{{I’ll go into that house.}}" },
            { ru: "Эти площади большие?", en: "{{Are these squares big?}}" },
            { ru: "Он дома.", en: "{{He’s at home.}}" },
            { ru: "Я благодарю Вас.", en: "{{I thank you.}}" },
            { ru: "Мы ждем полчаса.", en: "{{We wait for half an hour.}}" },
            { ru: "Я сяду в тот автобус.", en: "{{I’ll take that bus.}}" },
            { ru: "Они на работе?", en: "{{Are they at work?}}" },
            { ru: "Я отдам это Джону.", en: "{{I’ll give this to John.}}" },
            {
              ru: "Те 10 девушек (есть) ученицы.",
              en: "{{Those ten girls are pupils.}}",
            },
            { ru: "Сегодня он в офисе.", en: "{{Today he’s at the office.}}" },
            { ru: "Я пойду через час.", en: "{{I’ll go in an hour.}}" },
            { ru: "по одному за раз", en: "{{one at a time}}" },
            { ru: "через 5 минут", en: "{{in five minutes}}" },
            { ru: "3 минуты девятого", en: "{{three minutes past eight}}" },
            { ru: "идти домой", en: "{{to go home}}" },
          ]}
        />
      </Group>
    </>
  );
}
