import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function IntermediateLesson02Part1() {
  return (
    <>
      <h2>УРОК 2. ЧАСТЬ ПЕРВАЯ</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Вставьте данные слова в английские предложения:</p>
          <p>
            1. evening　2. bicycle　3. restaurant　4. factory
            <br />
            5. office　6. window　7. room　8. school
            <br />
            9. hotel　10. traffic　11. morning
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "В каком ресторане мы будем обедать?",
                en: "At what {{restaurant}} shall we have dinner?",
              },
              {
                ru: "Дети только что вернулись из школы.",
                en: "The children have just returned from {{school}}.",
              },
              {
                ru: "Вам придётся остаться в гостинице.",
                en: "You will have to stay at a {{hotel}}.",
              },
              {
                ru: "Вечером мы можем пойти в кино.",
                en: "In the {{evening}} we can go to the cinema.",
              },
              {
                ru: "Вы всегда ездите на велосипеде?",
                en: "Do you always go by {{bicycle}}?",
              },
              { ru: "Мне нравится сидеть у окна.", en: "I like sitting by the {{window}}." },
              {
                ru: "В какую комнату Вы поставили мой багаж?",
                en: "In what {{room}} have you put my luggage?",
              },
              {
                ru: "Ей не нравится шум уличного движения.",
                en: "She doesn’t like the noise of the {{traffic}}.",
              },
              {
                ru: "Я встаю рано каждое утро.",
                en: "I get up early every {{morning}}.",
              },
              {
                ru: "Самолеты делают на заводе.",
                en: "Aircraft are made at the {{factory}}.",
              },
              {
                ru: "Этот офис приятен и прохладен летом.",
                en: "This {{office}} is nice and cool in {{summer}}.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Вставьте пропущенные слова:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Где я могу *достать* билеты?",
                en: "Where can I {{get}} tickets?",
              },
              {
                ru: "Мы живем *возле* озера.",
                en: "We live {{near}} a lake.",
              },
              {
                ru: "*Нехорошо* так поступать.",
                en: "It is {{not}} good to do that.",
              },
              {
                ru: "*Хороший* механик починит эту машину.",
                en: "A {{good}} mechanic will repair this car.",
              },
              {
                ru: "Этот мальчик хочет *красный* велосипед.",
                en: "This boy wants a {{red}} bicycle.",
              },
              {
                ru: "Ты *знаешь*, что это будет непросто.",
                en: "You {{know}} it will not be easy.",
              },
              {
                ru: "Ты бы *хотел* ко мне присоединиться?",
                en: "Would you {{like}} to join me?",
              },
              {
                ru: "Они *нечасто* нас посещают.",
                en: "They don’t {{often}} visit us.",
              },
              {
                ru: "Ты *тоже* видишь остальных?",
                en: "Can you {{also}} see the others?",
              },
              {
                ru: "Они едут *в Киев*.",
                en: "They are going {{to}} Kyiv.",
              },
              { ru: "В стакане есть вода.", en: "There is water {{in}} the glass." },
              {
                ru: "Я совершил серьезную ошибку.",
                en: "I’ve made a {{bad}} mistake.",
              },
              {
                ru: "Вам придется меня подождать.",
                en: "You will have to {{wait}} for me.",
              },
              {
                ru: "Он поговорит с вами позже.",
                en: "He will {{speak}} to you later.",
              },
              { ru: "Дважды - значит два раза.", en: "Twice means {{two}} times." },
              {
                ru: "Я вернусь через пять минут.",
                en: "I will return in {{five}} minutes.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Вставьте, где необходимо, определенный артикль <strong>the:</strong>
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Пожалуйста, переведите это на английский.",
              en: "Please translate this into {{English}}.",
            },
            {
              ru: "Мы старались изо всех сил победить.",
              en: "We tried {{hardest}} to win.",
            },
            {
              ru: "Вам понравился завтрак, который у нас там был?",
              en: "Did you like {{the breakfast}} we had there?",
            },
            {
              ru: "Когда мы приехали, они всё ещё были за столом.",
              en: "When we arrived they were still at {{the table}}.",
            },
            {
              ru: "Я не знал, что они были в городе.",
              en: "I didn’t know they were in {{town}}.",
            },
            {
              ru: "Что было в стакане, который Вы дали ему?",
              en: "What was in {{the glass}} you gave to him?",
            },
            {
              ru: "Не думаете ли Вы, что она вела автомобиль лучше всех?",
              en: "Don’t you think she drove {{best}}?",
            },
            {
              ru: "Многие люди считают, что весна - самое красивое время года.",
              en: "Many people think {{spring}} is the most beautiful season.",
            },
            {
              ru: "Мы регулярно ходим в церковь.",
              en: "We go to {{church}} regularly.",
            },
            {
              ru: "Пожалуйста, почисти печь для меня.",
              en: "Please, clean {{the oven}} for me.",
            },
            {
              ru: "Она никогда не ездит на велосипеде.",
              en: "She never goes by {{bicycle}}.",
            },
            {
              ru: "Эти дети идут в школу.",
              en: "These children are going to {{school}}.",
            },
            { ru: "Мы обычно обедаем поздно.", en: "We usually have {{dinner}} late." },
            {
              ru: "Тот магазин находится на Бонд стрит.",
              en: "That shop is in {{Bond Street}}.",
            },
            {
              ru: "Мы ходим на рынок каждую неделю.",
              en: "We go to {{the market}} every week.",
            },
            {
              ru: "Если мы пойдем пешком, то доберёмся дешевле всего.",
              en: "If we walk we will get there {{cheapest}}.",
            },
            {
              ru: "Говорят, что церковь была построена в 1740 году.",
              en: "They say {{the church}} was built in 1740.",
            },
            {
              ru: "Много детей играло на улице.",
              en: "Many children were playing in {{the street}}.",
            },
            {
              ru: "Неужели Вы не видите, что мы на работе?",
              en: "Can’t you see we are at {{work}}?",
            },
            { ru: "Почему они ушли первыми?", en: "Why did they leave {{first}}?" },
            {
              ru: "Прошлой ночью школа сгорела.",
              en: "Last night {{the school}} was burnt down.",
            },
            {
              ru: "Война окончилась летом 1945 года.",
              en: "The war ended in {{the summer}} of 1945.",
            },
            {
              ru: "Я полагаю, Вы готовы хуже всех.",
              en: "You are prepared {{least}}, I think.",
            },
            {
              ru: "Нам не нужна была информация, которую мы там получили.",
              en: "We didn’t need {{the information}} we got there.",
            },
            {
              ru: "Из всех улиц эта самая короткая.",
              en: "Of all the streets this is {{the shortest}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Продолжаем изучать новые слова. Произнесите их вслух и постарайтесь запомнить перевод:
        </p>
        <VocabList
          items={[
            { en: "pilot", ru: "летчик (пилот)" },
            { en: "captain", ru: "капитан" },
            { en: "crew", ru: "экипаж" },
            { en: "departure lounge", ru: "зал ожидания" },
            { en: "runway", ru: "взлетно-посадочная полоса" },
            { en: "seat belts", ru: "пристежные ремни (ремни безопасности)" },
            { en: "flight attendant", ru: "бортпроводник, бортпроводница" },
            { en: "cockpit", ru: "кабина самолета" },
            { en: "wings", ru: "крылья" },
            { en: "airliner", ru: "пассажирский самолет" },
            { en: "landing", ru: "приземление, посадка" },
            { en: "hangar", ru: "ангар" },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь в ином порядке:</p>
        <VocabList
          items={[
            { en: "runway", ru: "взлетно-посадочная полоса" },
            { en: "cockpit", ru: "кабина самолета" },
            { en: "landing", ru: "приземление, посадка" },
            { en: "captain", ru: "капитан" },
            { en: "seat belts", ru: "пристежные ремни" },
            { en: "wings", ru: "крылья" },
            { en: "hangar", ru: "ангар" },
            { en: "crew", ru: "экипаж" },
            { en: "flight attendant", ru: "бортпроводник, бортпроводница" },
            { en: "airliner", ru: "авиалайнер" },
            { en: "pilot", ru: "летчик (пилот)" },
            { en: "departure lounge", ru: "зал ожидания" },
          ]}
        />
      </Group>
      <Group>
        <p>
          В этом упражнении использованы новые слова. Прочитайте предложения вслух и проверьте
          перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The plane is on the **runway**.",
              ru: "Самолет на взлетно-посадочной полосе.",
            },
            {
              en: "There are two seats in the **cockpit**.",
              ru: "В кабине самолета два сиденья.",
            },
            {
              en: "Were you afraid during the **landing**?",
              ru: "Вам было страшно во время приземления?",
            },
            {
              en: "He is not a **captain** yet.",
              ru: "Он ещё не капитан.",
            },
            {
              en: "Why are **seat belts** necessary?",
              ru: "Зачем нужны пристежные ремни?",
            },
            {
              en: "The **wings** are very large.",
              ru: "Крылья очень большие.",
            },
            {
              en: "Planes are repaired in **hangars**.",
              ru: "Самолеты ремонтируют в ангарах.",
            },
            {
              en: "The **crew** consists of eight people.",
              ru: "Экипаж состоит из восьми человек.",
            },
            {
              en: "The **flight attendants** are very kind.",
              ru: "Бортпроводники очень добрые.",
            },
            {
              en: "Have you ever flown in an **airliner**?",
              ru: "Вы когда-нибудь летали на авиалайнере?",
            },
            {
              en: "The **pilot** flies the plane.",
              ru: "Пилот управляет самолетом.",
            },
            {
              en: "They said goodbye to us in the **departure lounge**.",
              ru: "Они попрощались с нами в зале ожидания.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Заполните пропуски в предложениях только что изученными словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Многие авиалайнеры могут перевозить более ста пассажиров.",
              en: "Many {{airliners}} can carry more than a hundred passengers.",
            },
            {
              ru: "Взлётно-посадочные полосы очень длинные.",
              en: "The {{runways}} are very long.",
            },
            {
              ru: "Капитан летает на самолётах долгое время.",
              en: "The {{captain}} has flown planes for a long time.",
            },
            {
              ru: "В этом ангаре есть место для трёх самолётов.",
              en: "In this {{hangar}} there is room for three planes.",
            },
            {
              ru: "Пилоту необходима информация о погоде.",
              en: "A {{pilot}} needs information about the weather.",
            },
            {
              ru: "Нам нельзя (досл.: Мы не можем) заглядывать в кабину.",
              en: "We cannot have a look in the {{cockpit}}.",
            },
            {
              ru: "Во время приземления она чувствовала волнение.",
              en: "During the {{landing}} she felt excited.",
            },
            {
              ru: "Двигатели находятся под крыльями.",
              en: "The engines are under the {{wings}}.",
            },
            {
              ru: "Бортпроводник приносит нам наши напитки.",
              en: "The {{flight attendant}} brings us our drinks.",
            },
            {
              ru: "Зал ожидания часто переполнен.",
              en: "The {{departure lounge}} is often crowded.",
            },
            {
              ru: "Этот пристежной ремень плохо работает.",
              en: "This {{seat belt}} doesn’t work very well.",
            },
            {
              ru: "Мы получим другой экипаж в Харькове.",
              en: "We will get another {{crew}} at Kharkiv.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Произнесите новые слова вслух и обратите внимание на перевод:</p>
        <VocabList
          items={[
            { en: "swept", ru: "стреловидные (о крыльях самолета)" },
            { en: "to land", ru: "приземлиться" },
            { en: "long-range", ru: "дальнего следования" },
            { en: "to hijack", ru: "захватывать (напр., самолет)" },
            { en: "four-engined", ru: "четырехмоторный" },
            { en: "to board", ru: "сесть на борт (корабля, самолёта)" },
            { en: "forced", ru: "вынужденный, принудительный" },
            { en: "to crash", ru: "потерпеть крушение" },
            { en: "intermediate", ru: "промежуточный" },
            { en: "to fasten", ru: "пристегнуть (ремни)" },
            { en: "helpful", ru: "полезный, предупредительный" },
            { en: "to look after", ru: "заботиться о ком-либо" },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь те же слова, но в ином порядке:</p>
        <VocabList
          items={[
            { en: "to crash", ru: "потерпеть крушение" },
            { en: "to look after", ru: "заботиться о ком-нибудь" },
            { en: "long-range", ru: "дальнего следования" },
            { en: "forced", ru: "вынужденный" },
            { en: "intermediate", ru: "промежуточный" },
            { en: "helpful", ru: "полезный" },
            { en: "to land", ru: "приземлиться" },
            { en: "swept", ru: "стреловидные (о крыльях самолета)" },
            { en: "to board", ru: "сесть на борт (корабля, самолёта)" },
            { en: "to hijack", ru: "захватывать (напр., самолет)" },
            { en: "to fasten", ru: "пристегнуть (ремни)" },
            { en: "four-engined", ru: "четырехмоторный" },
          ]}
        />
      </Group>
      <Group>
        <p>
          В следующих предложениях использованы новые слова. Прочитайте эти предложения вслух и
          запомните перевод.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The flight attendants **look after** the passengers.",
              ru: "Бортпроводники заботятся о пассажирах.",
            },
            {
              en: "The plane will make two **intermediate** landings.",
              ru: "Самолет совершит две промежуточные посадки.",
            },
            {
              en: "Many planes have **swept** wings.",
              ru: "У многих самолетов стреловидные крылья.",
            },
            {
              en: "You have to **fasten** your seat belts now.",
              ru: "Сейчас тебе нужно пристегнуть (твои) ремни.",
            },
            {
              en: "**Long-range** planes can cross the oceans.",
              ru: "Самолеты, совершающие дальние рейсы, могут пересекать океаны.",
            },
            {
              en: "Flight attendants are always very **helpful**.",
              ru: "Бортпроводники всегда очень предупредительны.",
            },
            {
              en: "The passengers **are boarding** the plane.",
              ru: "Пассажиры садятся на (борт) самолет(а).",
            },
            {
              en: "Are **four-engined** planes safer?",
              ru: "Четырехмоторные самолеты более безопасны?",
            },
            {
              en: "Their plane **crashed** in a wood.",
              ru: "Их самолет потерпел крушение в лесу.",
            },
            {
              en: "The plane was **hijacked** over the ocean.",
              ru: "Самолет захватили над океаном.",
            },
            {
              en: "We have permission **to land** on runway 7.",
              ru: "Нам разрешена посадка на взлетно-посадочную полосу 7.",
            },
            {
              en: "The **forced** landing caused some damage.",
              ru: "Вынужденная посадка причинила некоторые повреждения.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь заполните пропуски в английских предложениях, используя новые слова.</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Все погибли, когда самолёт потерпел крушение.",
              en: "Everybody was killed when the plane {{crashed}}.",
            },
            {
              ru: "Вы все пристегнули ремни?",
              en: "Have you all {{fastened}} your seat belts?",
            },
            {
              ru: "Четырёхмоторные самолёты обычно очень большие.",
              en: "{{Four-engined}} planes are usually very large.",
            },
            {
              ru: "Кто-нибудь пострадал при той вынужденной посадке?",
              en: "Was anybody injured in that {{forced}} landing?",
            },
            {
              ru: "Мы вылетели сразу после посадки на борт.",
              en: "We departed immediately after {{boarding}}.",
            },
            {
              ru: "Мне нужен кто-нибудь, чтобы заботиться о детях.",
              en: "I need somebody to {{look after}} the children.",
            },
            {
              ru: "Двое из пассажиров пытались захватить самолёт.",
              en: "Two of the passengers tried to {{hijack}} the plane.",
            },
            {
              ru: "Самолёт дальнего следования может перевозить много топлива.",
              en: "A {{long-range}} plane can carry much fuel.",
            },
            {
              ru: "Не будет необходимости делать промежуточные посадки.",
              en: "No {{intermediate}} landings will be necessary.",
            },
            {
              ru: "Мы приземлимся через десять минут.",
              en: "We are going to {{land}} in ten minutes.",
            },
            {
              ru: "Спасибо. Вы были очень полезны.",
              en: "Thank you. You have been very {{helpful}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>Определённый артикль используется во многих выражениях. Вот некоторые из них:</em>
        </p>
        <VocabList
          items={[
            { en: "They sell them by the dozen.", ru: "Их продают по двенадцать штук (дюжинами)." },
            { en: "It is not the rule.", ru: "Это не правило." },
            { en: "to join the army", ru: "поступить (пойти) в армию" },
            { en: "to play the piano", ru: "играть на фортепиано" },
            { en: "with the exception of", ru: "за исключением" },
            { en: "to the surprise of...", ru: "на (...) удивление..." },
            { en: "on the occasion of...", ru: "по случаю..." },
            { en: "to the satisfaction of...", ru: "к удовлетворению..." },
            { en: "to run the risk of...", ru: "рисковать" },
            { en: "with the help of...", ru: "с помощью..." },
            { en: "the sooner the better", ru: "чем скорее, тем лучше" },
            { en: "in the presence of...", ru: "в присутствии..." },
            { en: "at the expense of...", ru: "за счёт..., ценой..." },
            { en: "at the request of...", ru: "по просьбе..." },
            { en: "to give the alarm", ru: "поднять тревогу" },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите на русский язык. Проверьте себя, открывая скрытые ответы:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He joined the army at the age of eighteen.",
              ru: "{{Он пошёл в армию в возрасте восемнадцати лет.}}",
            },
            {
              en: "The alarm was given when smoke was seen.",
              ru: "{{Когда заметили дым, подняли тревогу.}}",
            },
            {
              en: "The sooner we land the better.",
              ru: "{{Чем скорее мы приземлимся, тем лучше.}}",
            },
            {
              en: "You can’t say that in the presence of a child.",
              ru: "{{Нельзя (досл.: Вы не можете) этого говорить в присутствии ребенка.}}",
            },
            {
              en: "To the surprise of all of us nobody was injured.",
              ru: "{{К нашему общему удивлению, никто не пострадал.}}",
            },
            {
              en: "I gave her that present on the occasion of her birthday.",
              ru: "{{Я подарил ей тот подарок по случаю ее дня рождения.}}",
            },
            {
              en: "We can make this change at the expense of some speed.",
              ru: "{{Мы можем внести это изменение за счёт некоторой скорости.}}",
            },
            {
              en: "Those pens can be bought by the dozen.",
              ru: "{{Те ручки можно купить дюжинами.}}",
            },
            {
              en: "They let everybody go with the exception of the crew.",
              ru: "{{Они всех отпускают, за исключением экипажа.}}",
            },
            {
              en: "We can’t run the risk of a fire.",
              ru: "{{Мы не можем подвергаться риску пожара.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            А теперь ещё несколько выражений, в которых не употребляется определённый артикль{" "}
            <strong>the:</strong>
          </em>
        </p>
        <VocabList
          items={[
            { en: "from beginning to end", ru: "от начала до конца" },
            { en: "to be at stake", ru: "быть поставленным на карту" },
            { en: "to shake hands with", ru: "обменяться рукопожатием" },
            { en: "to lose sight of", ru: "потерять из виду" },
            { en: "to lose patience", ru: "потерять терпение" },
            { en: "to declare war on", ru: "объявить войну" },
            { en: "to put to flight", ru: "обращать в бегство (книжн.)" },
            { en: "to be on duty", ru: "быть на посту, дежурить" },
          ]}
        />
      </Group>
      <Group>
        <p>Заполните пропуски в английских предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я совершенно потерял её из виду.",
              en: "I have completely lost {{sight}} of her.",
            },
            {
              ru: "После двух часов ожидания он потерял терпение.",
              en: "After two hours of waiting he lost {{patience}}.",
            },
            {
              ru: "Помни, что на карту поставлена твоя работа.",
              en: "Remember that your job is at {{stake}}.",
            },
            {
              ru: "К счастью, я смог обратить их в бегство.",
              en: "Fortunately I could put them to {{flight}}.",
            },
            {
              ru: "Вы знаете, кто сейчас дежурит?",
              en: "Do you know who is on {{duty}} now?",
            },
            {
              ru: "Англия объявила войну Германии.",
              en: "England {{declared}} war on Germany.",
            },
            {
              ru: "Мне хотелось бы обменяться с ним рукопожатием.",
              en: "I would like to {{shake}} hands with him.",
            },
            {
              ru: "Мы смотрели матч от начала до конца.",
              en: "We watched the match from {{beginning to end}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Посмотрим, как образуются производные прилагательные от названий стран:</p>
        <VocabList
          items={[
            { en: "Irish", ru: "ирландский" },
            { en: "Austrian", ru: "австрийский" },
            { en: "Spanish", ru: "испанский" },
            { en: "German", ru: "немецкий" },
            { en: "Swedish", ru: "шведский" },
            { en: "Finnish", ru: "финский" },
            { en: "Greek", ru: "греческий" },
            { en: "Italian", ru: "итальянский" },
            { en: "Portuguese", ru: "португальский" },
            { en: "Belgian", ru: "бельгийский" },
            { en: "Danish", ru: "датский" },
            { en: "French", ru: "французский" },
            { en: "Norwegian", ru: "норвежский" },
            { en: "Swiss", ru: "швейцарский" },
            { en: "Dutch", ru: "голландский" },
            { en: "English", ru: "английский" },
            { en: "Polish", ru: "польский" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Обратите внимание на место артиклей <strong>a</strong> и <strong>the</strong> в
            следующих случаях:
          </em>
        </p>
        <p>
          <em>
            <strong>half и неопределенный артикль:</strong>
            <br />
            1. Слово <strong>half</strong> предшествует неопределённому артиклю, если обозначает
            половину какого-либо количества или числа:
          </em>
        </p>
        <VocabList
          items={[
            { en: "half a bucket of water", ru: "полведра воды" },
            { en: "half a dozen pens", ru: "полдюжины ручек" },
            { en: "half a bottle of wine", ru: "полбутылки вина" },
          ]}
        />
        <p>
          <em>
            2. Когда <strong>half</strong> обозначает качество, то есть выполняет роль
            прилагательного, оно ставится после неопределённого артикля:
          </em>
        </p>
        <VocabList
          items={[
            { en: "a half bottle (= a small bottle)", ru: "маленькая бутылка, «четвертушка»" },
            { en: "a half smile (= not a real smile)", ru: "полуулыбка" },
          ]}
        />
        <p>
          <em>
            <strong>half и определенный артикль:</strong>
            <br />
            3. Слово <strong>half</strong> предшествует определённому артиклю, если означает
            половину количества или числа.
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Half the** passengers were alarmed.",
              ru: "Половина пассажиров переполошилась.",
            },
            {
              en: "I could get **half the** money.",
              ru: "Я смог получить половину денег.",
            },
            {
              en: "**Half the** building was destroyed.",
              ru: "Полздания было разрушено.",
            },
            {
              en: "**Half the** bottle had been drunk.",
              ru: "Было выпито полбутылки.",
            },
          ]}
        />
        <p>
          <em>
            4. Если слово <strong>half</strong> обозначает качество, оно ставится после
            определённого артикля:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**The half** bottle we drank was delicious.",
              ru: "Полбутылки, которые мы выпили, были очень вкусны.",
            },
          ]}
        />
        <p>
          <em>
            <strong>double и определенный артикль:</strong>
            <br />
            5. Слово <strong>double</strong> предшествует определённому артиклю, если имеет значение{" "}
            <strong>вдвое больше:</strong>
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I was offered **double the** amount.",
              ru: "Мне предложили вдвое большую сумму.",
            },
            {
              en: "You have to use **double the** amount of salt.",
              ru: "Вам нужно использовать в два раза больше соли.",
            },
          ]}
        />
        <p>
          <em>
            6. Однако в том случае, если оно означает качество, <strong>double</strong> ставится
            после определённого артикля:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I have sold **the double** bed I had for fifteen years.",
              ru: "Я продал двуспальную кровать, которая была у меня пятнадцать лет.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь посмотрим, как называют жителей тех стран, названия которых мы уже знаем:</p>
        <VocabList
          items={[
            { en: "an Irishman / an Irishwoman", ru: "ирландец, ирландка" },
            { en: "an Austrian", ru: "австриец, австрийка" },
            { en: "a Spaniard", ru: "испанец, испанка" },
            { en: "a German", ru: "немец, немка" },
            { en: "a Swede", ru: "швед, шведка" },
            { en: "a Finn", ru: "финн, финка" },
            { en: "a Greek", ru: "грек, гречанка" },
            { en: "an Italian", ru: "итальянец, итальянка" },
            { en: "a Portuguese", ru: "португалец, португалка" },
            { en: "a Dane", ru: "датчанин, датчанка" },
            { en: "a Belgian", ru: "бельгиец, бельгийка" },
            { en: "a Frenchman / a Frenchwoman", ru: "француз, француженка" },
            { en: "a Norwegian", ru: "норвежец, норвежка" },
            { en: "a Swiss", ru: "швейцарец, швейцарка" },
            { en: "a Dutchman / a Dutchwoman", ru: "голландец, голландка" },
            { en: "an Englishman / an Englishwoman", ru: "англичанин, англичанка" },
            { en: "a Pole", ru: "поляк, полька" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Множественное число слов <strong>Irishman, Frenchman, Dutchman</strong> и{" "}
            <strong>Englishman</strong> образуется обычным путём:
          </em>
        </p>
        <VocabList
          items={[
            { en: "Five Irishmen", ru: "пять ирландцев" },
            { en: "Three Frenchwomen", ru: "три француженки" },
            { en: "Eight Dutchmen", ru: "восемь голландцев" },
            { en: "Two Englishwomen", ru: "две англичанки" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>Обратите внимание на следующие специфические формы множественного числа:</em>
        </p>
        <VocabList
          items={[
            { en: "Ten Swiss", ru: "десять швейцарцев" },
            { en: "Six Portuguese", ru: "шесть португальцев" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Это упражнение основано на материале первой части данного урока. Переведите с русского на
          английский:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Он мог сделать это с помощью двух швейцарцев.",
              en: "{{He could do it with the help of two Swiss.}}",
            },
            {
              ru: "Доктор сказал, что он не был на дежурстве.",
              en: "{{The doctor said that he was not on duty.}}",
            },
            {
              ru: "К нашему общему удовлетворению, нам вернули наши деньги.",
              en: "{{To the satisfaction of all of us we got our money back.}}",
            },
            {
              ru: "Те португальцы потеряли терпение.",
              en: "{{Those Portuguese have lost patience.}}",
            },
            {
              ru: "Завтра мы уезжаем в датскую столицу.",
              en: "{{We are leaving for the Danish capital tomorrow.}}",
            },
            {
              ru: "Могу я обменяться рукопожатием с вашими бельгийскими друзьями?",
              en: "{{Can I shake hands with your Belgian friends?}}",
            },
            {
              ru: "Мы не можем рисковать потерпеть крушение.",
              en: "{{We cannot run the risk of crashing.}}",
            },
            {
              ru: "Она купила этот французский автомобиль за полцены.",
              en: "{{She has bought this French car for half the price.}}",
            },
            {
              ru: "Ты знаешь, что на карту поставлено вдвое больше?",
              en: "{{Do you know that double the amount is at stake?}}",
            },
            {
              ru: "Он сказал это в присутствии (этих) испанцев.",
              en: "{{He said that in the presence of the Spaniards.}}",
            },
            {
              ru: "Мера была принята за счет шведов.",
              en: "{{The measure was taken at the expense of the Swedes.}}",
            },
            {
              ru: "Я говорил с половиной экипажа голландского самолета.",
              en: "{{I spoke to half the crew of the Dutch plane.}}",
            },
            {
              ru: "Эти греки могут легко заплатить двойную цену.",
              en: "{{These Greeks can easily pay double the price.}}",
            },
            {
              ru: "Это было сделано по просьбе капитана.",
              en: "{{It was done at the request of the captain.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Произнесите вслух следующие группы слов, работая над произношением выделенных гласных:
        </p>
        <p>
          cr<u>ew</u> — y<u>ou</u> — bl<u>ue</u> — t<u>oo</u> — s<u>oo</u>n<br />b<u>oa</u>rd — l
          <u>aw</u> — s<u>aw</u> — d<u>aw</u>n — t<u>a</u>ll
          <br />h<u>o</u>me — g<u>o</u> — kn<u>ow</u> — s<u>o</u> — al<u>o</u>ne
          <br />
          cr<u>a</u>sh — b<u>a</u>ck — st<u>a</u>mp — bl<u>a</u>ck — att<u>a</u>ck
        </p>
      </Group>
    </>
  );
}
