import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function IntermediateLesson11Part1() {
  return (
    <>
      <h2>УРОК 11. ЧАСТЬ ПЕРВАЯ</h2>
      <ExerciseSection title="А.">
        <Group>
          <p>Дополните предложения одним из следующих слов:</p>
          <p>
            1. cold　2. sky　3. cloud　4. fog　5. wind　6. heat　7. temperature　8. weather
            forecast　9. shawl　10. coat　11. boots　12. rain
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Я никогда не ношу ботинки. Я предпочитаю туфли.",
                en: "I never wear {{boots}}. I prefer shoes.",
              },
              {
                ru: "Какая сегодня была самая высокая температура?",
                en: "What has been today’s highest {{temperature}}?",
              },
              {
                ru: "В небе не было ни облачка.",
                en: "There wasn’t a {{cloud}} in the sky.",
              },
              {
                ru: "Видно, дождь прекратился (остановился).",
                en: "The {{rain}} has stopped, I see.",
              },
              { ru: "Ветер сдул с нее шляпу.", en: "The {{wind}} blew her hat off." },
              {
                ru: "Прогноз погоды довольно надежен.",
                en: "The {{weather forecast}} is rather reliable.",
              },
              {
                ru: "Небо было полностью голубым.",
                en: "The {{sky}} was completely blue.",
              },
              {
                ru: "Обмотай эту шаль вокруг шеи.",
                en: "Put this {{shawl}} around your neck.",
              },
              {
                ru: "Самый сильный (досл.: плохой) холод был в феврале.",
                en: "The {{cold}} was worst in February.",
              },
              {
                ru: "Ты не можешь носить джемпер в такую жару!",
                en: "You can’t wear a jersey in this {{heat}}!",
              },
              {
                ru: "Надень пальто перед тем, как выходить на улицу.",
                en: "Put your {{coat}} on before you go out.",
              },
              {
                ru: "Туман был такой густой (досл.: плохой), что мы заблудились.",
                en: "The {{fog}} was so bad that we lost our way.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="В.">
        <Group>
          <p>Вставьте в английские предложения пропущенные слова:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Большинство людей чувствует себя лучше в солнечный день.",
                en: "Most people feel better on a {{sunny}} day.",
              },
              {
                ru: "Сколько ты за это заплатил?",
                en: "How much have you {{paid}} for it?",
              },
              {
                ru: "Облачное небо заставило меня почувствовать себя мрачным.",
                en: "The {{cloudy}} sky made me feel gloomy.",
              },
              {
                ru: "Ты слышал новости в 6 часов?",
                en: "Did you {{hear}} the six o’clock news?",
              },
              {
                ru: "В туманную погоду ведите машину осторожно.",
                en: "Drive carefully in {{foggy}} weather.",
              },
              { ru: "Мне тебя научить?", en: "Shall I {{teach}} you?" },
              {
                ru: "В тропических странах температуры высокие. (досл. перевод)",
                en: "Temperatures are {{high}} in tropical countries.",
              },
              { ru: "Что ты принес?", en: "What have you {{brought}}?" },
              {
                ru: "Наш офис находится в низком здании.",
                en: "Our office is in a {{low}} building.",
              },
              {
                ru: "Давайте сейчас съедим яблоко.",
                en: "Let’s {{eat}} an apple now.",
              },
              {
                ru: "Дети играют на улице.",
                en: "The children are playing {{outside}}.",
              },
              {
                ru: "Где ты хранишь свои инструменты?",
                en: "Where do you {{keep}} your tools?",
              },
              {
                ru: "Я простудился в ветреный день.",
                en: "I caught a cold on a {{windy}} day.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Повторите материал пунктов «Грамматического справочника», указанных на полях, и выполните
          упражнение. Вставьте пропущенные в английских предложениях слова:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мы купили немного овощей в овощной лавке.",
              en: "We bought {{some}} vegetables at the greengrocer’s.",
            },
            { ru: "Времени не осталось.", en: "There isn’t {{any}} time left." },
            {
              ru: "Давай кого-нибудь спросим, где это.",
              en: "Let’s ask {{somebody}} where it is.",
            },
            { ru: "Ты там видел кого-нибудь?", en: "Did you see {{anybody}} there?" },
            {
              ru: "Мои туфли нигде нельзя найти.",
              en: "My shoes are {{nowhere}} to be found.",
            },
            {
              ru: "Я готов идти, куда бы ты меня ни отправил.",
              en: "I am prepared to go {{anywhere}} you send me.",
            },
            {
              ru: "Должно быть, это где-то здесь.",
              en: "It must be {{somewhere}} here.",
            },
            {
              ru: "Мы видели, как он что-то сыпал (клал) в твой кофе.",
              en: "We saw him putting {{something}} in your coffee.",
            },
            { ru: "Дома никого нет.", en: "There is {{nobody}} at home." },
            {
              ru: "Ей нечего надеть на свадьбу.",
              en: "She hasn’t got {{anything}} to wear at the wedding.",
            },
            {
              ru: "Сегодня вечером дождя не будет.",
              en: "There will not be {{any}} rain tonight.",
            },
            {
              ru: "Пожалуйста, дай мне несколько ручек.",
              en: "Please give me {{a few}} pens.",
            },
            {
              ru: "Некоторые люди думают, что они всегда правы.",
              en: "{{Some}} people think they are always right.",
            },
            { ru: "Есть уже какие-нибудь новости?", en: "Is there {{any}} news yet?" },
            { ru: "Что-то необходимо сделать.", en: "{{Something}} has to be done." },
            { ru: "Что-нибудь было украдено?", en: "Has {{anything}} been stolen?" },
            { ru: "Разве никто этого не видел?", en: "Hasn’t {{anybody}} seen it?" },
            {
              ru: "Это случилось где-то во Франции.",
              en: "It happened {{somewhere}} in France.",
            },
            {
              ru: "Он попросил у меня несколько сигарет.",
              en: "He asked me for {{some}} cigarettes.",
            },
            {
              ru: "Никто не мог дать (этой) информации.",
              en: "{{Nobody}} could give the information.",
            },
            {
              ru: "Это легко; любой может это сделать.",
              en: "It’s easy; {{anybody}} can do it.",
            },
            {
              ru: "Кто-то хочет вас видеть.",
              en: "There is {{somebody}} who wants to see you.",
            },
            {
              ru: "Ты можешь взять любую книгу, которая тебе нравится.",
              en: "You can take {{any}} book you like.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите новые существительные вслух, обращая внимание на перевод:</p>
        <VocabList
          items={[
            { en: "programme", ru: "программа" },
            { en: "station", ru: "станция" },
            { en: "announcer", ru: "тот, кто делает объявление; диктор" },
            { en: "screen", ru: "экран" },
            { en: "loudspeaker", ru: "динамик; громкоговоритель" },
            { en: "set", ru: "приемник, аппарат, прибор" },
            { en: "amplifier", ru: "усилитель" },
            { en: "broadcast", ru: "передача, трансляция" },
            { en: "interference", ru: "помеха, помехи" },
            { en: "reception", ru: "прием" },
            { en: "picture", ru: "картина, изображение" },
            { en: "remote control", ru: "дистанционное управление" },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь еще раз, но в другом порядке:</p>
        <VocabList
          items={[
            { en: "reception", ru: "прием (передач)" },
            { en: "set", ru: "приемник, аппарат, прибор" },
            { en: "announcer", ru: "тот, кто делает объявление; диктор" },
            { en: "remote control", ru: "дистанционное управление" },
            { en: "screen", ru: "экран" },
            { en: "station", ru: "станция" },
            { en: "picture", ru: "картина, изображение" },
            { en: "broadcast", ru: "передача, трансляция" },
            { en: "loudspeaker", ru: "динамик; громкоговоритель" },
            { en: "programme", ru: "программа" },
            { en: "amplifier", ru: "усилитель" },
            { en: "interference", ru: "помеха, помехи" },
          ]}
        />
      </Group>
      <Group>
        <p>
          В следующих предложениях употреблены новые слова. Прочтите их вслух, обращая внимание на
          перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Don’t you think this is a large **screen**?",
              ru: "Не кажется ли тебе, что это большой экран?",
            },
            {
              en: "He has just bought a new television **set**.",
              ru: "Он только что купил новый телевизор.",
            },
            {
              en: "There is a lot of **interference** tonight.",
              ru: "Сегодня вечером много помех.",
            },
            {
              en: "Can you use the **remote control**?",
              ru: "Ты умеешь пользоваться пультом дистанционного управления?",
            },
            {
              en: "I am listening to a Belgian radio **station**.",
              ru: "Я слушаю бельгийскую радиостанцию.",
            },
            {
              en: "What is your favourite **programme**?",
              ru: "Какая твоя любимая программа?",
            },
            {
              en: "The **announcer** said there would be more news later.",
              ru: "Диктор сказал, что позже будут еще новости.",
            },
            {
              en: "The **picture** is quite good.",
              ru: "Изображение довольно хорошее.",
            },
            {
              en: "What is the **reception** like in your region?",
              ru: "Какой прием (передач) в вашем районе?",
            },
            {
              en: "He has got a powerful **amplifier**.",
              ru: "У него мощный усилитель.",
            },
            {
              en: "Did you see the **broadcast** of the match?",
              ru: "Ты видел трансляцию матча?",
            },
            {
              en: "The television set has separate **loudspeakers**.",
              ru: "У телевизора отдельные динамики.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь используйте новые слова в следующих предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Помехи становятся все хуже и хуже.",
              en: "The {{interference}} is getting worse and worse.",
            },
            {
              ru: "Прием (передач) значительно улучшается с прошлого года.",
              en: "The {{reception}} has improved a lot since last year.",
            },
            {
              ru: "Усилитель делает звук громче.",
              en: "An {{amplifier}} makes the sound louder.",
            },
            {
              ru: "Этот радиоприемник дешевый.",
              en: "This radio {{set}} is a cheap one.",
            },
            {
              ru: "Была двухчасовая музыкальная программа.",
              en: "There was a two-hour music {{programme}}.",
            },
            {
              ru: "Ты хотел бы быть диктором?",
              en: "Would you like to be an {{announcer}}?",
            },
            {
              ru: "Сколько динамиков у тебя в гостиной?",
              en: "How many {{loudspeakers}} have you got in your living-room?",
            },
            {
              ru: "Она положила пульт дистанционного управления на стол.",
              en: "She has put the {{remote}} control unit on the table.",
            },
            {
              ru: "(Эту) Трансляцию смотрели миллионы людей.",
              en: "The {{broadcast}} was watched by millions of people.",
            },
            {
              ru: "Что-то не так: экран остается темным.",
              en: "There is something wrong; the {{screen}} remains dark.",
            },
            {
              ru: "Мы получаем очень плохое изображение.",
              en: "We are receiving a very poor {{picture}}.",
            },
            {
              ru: "Та станция передает новости каждый час.",
              en: "That {{station}} gives news every hour.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите группу новых слов вслух, обращая внимание на перевод:</p>
        <VocabList
          items={[
            { en: "clear", ru: "ясный, четкий, понятный" },
            { en: "to amplify", ru: "усиливать" },
            { en: "bright", ru: "яркий" },
            { en: "to dub", ru: "дублировать" },
            { en: "portable", ru: "переносной" },
            { en: "to announce", ru: "объявлять" },
            { en: "live", ru: "«живой», прямой эфир" },
            { en: "to tune in to", ru: "настроиться на..." },
            { en: "sensitive", ru: "чувствительный" },
            { en: "to televise", ru: "передавать по телевидению" },
            { en: "distorted", ru: "искаженный" },
            { en: "to switch over to", ru: "переключать на..." },
          ]}
        />
      </Group>
      <Group>
        <p>
          В следующих предложениях употреблены новые слова. Внимательно прочтите эти предложения и
          их перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Let’s **switch over to** another station.",
              ru: "Давайте переключим на другой канал (досл.: другую станцию).",
            },
            {
              en: "The picture **is distorted** by interference.",
              ru: "(Это) Изображение искажено помехами.",
            },
            {
              en: "Is the picture always this **clear**?",
              ru: "Изображение всегда такое четкое?",
            },
            {
              en: "The sound **is amplified** too much by these loudspeakers.",
              ru: "Звук слишком усиливается этими динамиками.",
            },
            {
              en: "Will their arrival be **televised**?",
              ru: "Их прибытие будут показывать по телевидению?",
            },
            {
              en: "A sensitive set can **receive** many stations.",
              ru: "Чувствительный прибор может принимать много станций.",
            },
            {
              en: "I think the picture is too **bright** now.",
              ru: "Мне кажется, теперь изображение слишком яркое.",
            },
            {
              en: "Many foreign films **are dubbed** for television.",
              ru: "Многие зарубежные фильмы дублируются для телевидения.",
            },
            {
              en: "We have **tuned in to** an Austrian station.",
              ru: "Мы настроились на австрийскую станцию.",
            },
            {
              en: "There will be **a live broadcast** of the match.",
              ru: "Будет прямая трансляция (этого) матча.",
            },
            {
              en: "She **announces** all the evening programmes.",
              ru: "Она объявляет все вечерние передачи.",
            },
            {
              en: "I will take my **portable** radio set with me.",
              ru: "Я возьму с собой мой переносной радиоприемник.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Употребите одно из новых слов в следующих предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Этот радиоприемник не очень чувствительный.",
              en: "This radio set is not very {{sensitive}}.",
            },
            {
              ru: "Это передавалось по телевидению с начала до конца.",
              en: "It was {{televised}} from beginning to end.",
            },
            {
              ru: "Помехи тоже усилятся?",
              en: "Will the interference be {{amplified}} too?",
            },
            {
              ru: "Разве нельзя сделать изображение четче?",
              en: "Can’t the picture be made any {{clearer}}?",
            },
            {
              ru: "Его лицо было перекошено (искажено) от страха.",
              en: "His face was {{distorted}} with fear.",
            },
            {
              ru: "Не переключайте все время на другую станцию.",
              en: "Don’t {{switch}} over to another station all the time.",
            },
            {
              ru: "Это одна из самых ярких звезд, которых мы знаем.",
              en: "It is one of the {{brightest}} stars we know.",
            },
            {
              ru: "Я рад, что этот фильм не был продублирован.",
              en: "I’m glad this film has not been {{dubbed}}.",
            },
            {
              ru: "Разве этот переносной аппарат не тяжеловат?",
              en: "Isn’t this {{portable}} set a bit too heavy?",
            },
            {
              ru: "Решение было объявлено на следующий день.",
              en: "The decision was {{announced}} the next day.",
            },
            { ru: "Это программа в прямом эфире?", en: "Is this a {{live}} programme?" },
            {
              ru: "Они часто настраиваются на эту станцию.",
              en: "They often {{tune}} in to this station.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Неопределенное местоимение <strong>all</strong> употребляется:
          </em>
        </p>
        <p>
          <em>
            1) как определение существительного со значением <strong>весь, вся, всё</strong>. При
            этом артикль, притяжательные и указательные местоимения ставятся после{" "}
            <strong>all</strong>:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**All people** need food.",
              ru: "Всем людям нужна еда.",
            },
            {
              en: "**All the students** have passed the examination.",
              ru: "Все студенты выдержали экзамен.",
            },
            {
              en: "He spends **all his free time** in the reading-room.",
              ru: "Он проводит все свое свободное время в читальном зале.",
            },
          ]}
        />
        <p>
          <em>
            2) в роли существительного со значением <strong>все, всё</strong>. Во втором примере
            приведён книжный вариант. В обычной речи чаще говорят <strong>I know everything</strong>
            :
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**All** were present at the wedding.",
              ru: "Все присутствовали на свадьбе.",
            },
            { en: "I know **all**.", ru: "Я знаю всё." },
          ]}
        />
        <p>
          <em>
            Если <strong>all</strong> обозначает предметы, за ним обычно следует приложение или
            придаточное предложение:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "That was **all** __that was left there__. (придаточное предложение)",
              ru: "Это было всё, что там осталось.",
            },
          ]}
        />
        <p>
          <em>
            В том случае, когда <strong>all</strong> является именной частью составного сказуемого,
            последующее приложение или придаточное предложение необязательны.
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Is this really **all**?",
              ru: "Это действительно всё?",
            },
            { en: "Yes, this is **all**.", ru: "Да, это всё." },
          ]}
        />
        <p>
          Словосочетание <strong>all the</strong> + существительное обозначает людей или предметы,
          которые составляют отдельную группу:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**All the members** of the trade union wanted to strike.",
              ru: "Все члены профсоюза хотели бастовать.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            <strong>All</strong> часто употребляется:
          </em>
        </p>
        <p>
          <em>1) перед конструкцией «the + прилагательное в сравнительной степени»:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "That made the situation **all the more dangerous**.",
              ru: "Это сделало ситуацию еще опаснее (тем более опасной).",
            },
          ]}
        />
        <p>
          <em>2) перед прилагательным или наречием степени:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "She is **all excited**.",
              ru: "Она очень взволнована.",
            },
            { en: "He was **all alone**.", ru: "Он был совсем один." },
          ]}
        />
        <p>
          <em>3) в обороте:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[{ en: "**All right**.", ru: "Все в порядке, хорошо." }]}
        />
      </Group>
      <Group>
        <p>
          <em>
            В английском языке есть два слова, соответствующих русскому <strong>каждый</strong>. Это
            местоимения <strong>every</strong> и <strong>each</strong>.
          </em>
        </p>
        <p>
          <em>
            Неопределенное местоимение <strong>each</strong> выделяет каждого из двух или более лиц
            или предметов. Оно употребляется:
          </em>
        </p>
        <p>
          <em>
            1) в роли существительного в конструкции <strong>each of</strong> каждый из:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Each of** them had something different to say.",
              ru: "У каждого из них было что-то свое, что он хотел сказать.",
            },
            {
              en: "**Each of** their cars has its own parking space.",
              ru: "У каждой из их машин свое место для парковки.",
            },
          ]}
        />
        <p>
          <em>2) в роли определения существительного:</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Each child** was given an apple.",
              ru: "Каждому ребенку дали по яблоку.",
            },
            {
              en: "**Each door** of the house was closely watched.",
              ru: "За каждой дверью дома внимательно наблюдали.",
            },
          ]}
        />
        <p>
          <em>
            Неопределенное местоимение <strong>every каждый, всякий</strong>, в отличие от{" "}
            <strong>each</strong>, обычно употребляется перед существительным и обозначает каждого
            члена группы из трёх или более лиц или предметов. <strong>Every</strong> употребляется
            перед существительным и исключает после себя употребление артикля:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "They visit us **every week**.",
              ru: "Они посещают нас каждую неделю.",
            },
            {
              en: "**Every pilot** has to have excellent eyesight.",
              ru: "У каждого пилота должно быть отличное зрение.",
            },
          ]}
        />
        <p>
          <em>
            <strong>Every</strong> может употребляться в сочетании с абстрактными существительными:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We helped him in **every way**.",
              ru: "Мы помогали ему всеми способами.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите данные предложения на английский язык:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Все студенты пришли на собрание.",
              en: "{{All the students came to the meeting.}}",
            },
            {
              ru: "Все учителя получат надбавку.",
              en: "{{All teachers will get a pay rise.}}",
            },
            { ru: "Это не все.", en: "{{That is not all.}}" },
            {
              ru: "Каждое лето они едут в горы.",
              en: "{{Every summer they go to the mountains.}}",
            },
            {
              ru: "Каждый из нас получил письмо.",
              en: "{{Each of us has received a letter.}}",
            },
            {
              ru: "Я бы хотел, чтобы вы все пришли.",
              en: "{{I’d like you all to come.}}",
            },
            {
              ru: "Если ты нам поможешь, тем скорее (эта) работа будет окончена.",
              en: "{{If you help us, the work will be finished all the sooner.}}",
            },
            {
              ru: "Каждому мальчику она дала книгу.",
              en: "{{She gave a book to each boy.}}",
            },
            {
              ru: "Каждому ребенку нравится получать подарки.",
              en: "{{Every child likes to get presents.}}",
            },
            {
              ru: "Мы поняли все, что он сказал.",
              en: "{{We understood all he said.}}",
            },
          ]}
        />
      </Group>
    </>
  );
}
