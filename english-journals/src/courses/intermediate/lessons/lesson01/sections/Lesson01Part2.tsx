import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function IntermediateLesson01Part2() {
  return (
    <>
      <h2>УРОК 1. ЧАСТЬ ВТОРАЯ</h2>
      <Group>
        <p>Вставьте в предложения слова из предложенного списка:</p>
        <p>
          1. building　2. boy　3. car　4. entrance
          <br />
          5. woman　6. bus　7. flat　8. pavement
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "На железнодорожной станции имеется более, чем один вход.",
              en: "The railway station has more than one {{entrance}}.",
            },
            {
              ru: "Человек лежал на тротуаре.",
              en: "A man was lying on the {{pavement}}",
            },
            {
              ru: "Та женщина вышла замуж за богатого человека.",
              en: "That {{woman}} has married a rich man.",
            },
            {
              ru: "Это самое высокое здание в городе.",
              en: "This is the highest {{building}} in town.",
            },
            {
              ru: "Когда я был мальчиком, дорожное движение было неинтенсивным.",
              en: "When I was a {{boy}} there wasn’t much traffic.",
            },
            {
              ru: "В квартире было мало мебели.",
              en: "There was little furniture in the {{flat}}",
            },
            {
              ru: "Ваша машина более надежна, чем моя.",
              en: "Your {{car}} is more reliable than mine.",
            },
            {
              ru: "Я езжу на автобусе в офис каждый день.",
              en: "I take the {{bus}} to the office every day.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Вставьте слова, пропущенные в английских предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Тогда было время идти.", en: "It was time to go {{then}}" },
            { ru: "На столе были часы.", en: "There was a watch {{on}} the table." },
            { ru: "Посмотри на ту птицу!", en: "{{Look at}} that bird!" },
            { ru: "Мы поедем машиной?", en: "Shall we go {{by car}}?" },
            { ru: "Билетов больше не осталось.", en: "There are {{no}} tickets left." },
            { ru: "Мы хотим отправиться домой.", en: "We want to {{go}} home." },
            { ru: "Ты можешь водить машину?", en: "Can you {{drive}} a car?" },
            { ru: "Не надо так злиться!", en: "Don’t be {{so}} angry!" },
            { ru: "Нам уже пора уходить?", en: "Do we {{have to}} leave already?" },
            { ru: "Пожалуйста, идите медленно.", en: "{{Walk}} slowly, please." },
            { ru: "Он рано уходит домой.", en: "He {{goes}} home early." },
            { ru: "Это было сделано моим отцом.", en: "It was done {{by}} my father." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Повторите грамматический материал, указанный на полях, и переведите предложения на
          английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Жених был американцем.", en: "{{The bridegroom was an American.}}" },
            {
              ru: "Джейн хочет быть парикмахером.",
              en: "{{Jane wants to be a barber.}}",
            },
            { ru: "Его сестра - машинистка.", en: "{{His sister is a typist.}}" },
            {
              ru: "Однажды он станет президентом этой страны.",
              en: "{{He will be president of this country one day.}}",
            },
            { ru: "Ты хочешь быть доктором?", en: "{{Do you want to be a doctor?}}" },
            { ru: "Она католичка?", en: "{{Is she a Roman Catholic?}}" },
            { ru: "Ей нравится быть медсестрой.", en: "{{She likes being a nurse.}}" },
            { ru: "Ее отец - полицейский.", en: "{{Her father is a policeman.}}" },
            { ru: "Больше он не пекарь.", en: "{{He is not a baker any more.}}" },
            { ru: "Он был тогда мясником.", en: "{{He was a butcher then.}}" },
            {
              ru: "Этот человек водитель автобуса?",
              en: "{{Is this man a bus driver?}}",
            },
            {
              ru: "Он мало зарабатывает, занимаясь фермерством.",
              en: "{{He earns little as a farmer.}}",
            },
            {
              ru: "Моя дочь работает в полиции (досл.: женщина-полицейский).",
              en: "{{My daughter is a policewoman.}}",
            },
            {
              ru: "Он уже много лет работает механиком.",
              en: "{{He has been a mechanic for years.}}",
            },
            {
              ru: "Он секретарь нашего профсоюза.",
              en: "{{He is a secretary of our trade union.}}",
            },
            {
              ru: "Мой коллега - англичанин.",
              en: "{{My colleague is an Englishman.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вставьте определенный артикль <strong>the</strong> там, где это необходимо.
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Это дом, в котором я жил долгие годы.",
              en: "This is {{the house}} where I lived for years.",
            },
            {
              ru: "Она села на самый хороший стул.",
              en: "She sat down on {{the best}} chair.",
            },
            {
              ru: "Чтобы добраться туда, нам нужно ехать на север.",
              en: "To get there, we have to drive {{North}}.",
            },
            {
              ru: "В жаркую погоду я всегда одеваюсь в белое.",
              en: "In hot weather I always dress in {{white}}.",
            },
            {
              ru: "Вы знаете (этого) мужчину в коричневом костюме?",
              en: "Do you know the man in {{the brown suit}}?",
            },
            {
              ru: "Из всех тех людей он бежал быстрее всех.",
              en: "Of all those people he ran {{fastest}}.",
            },
            { ru: "Мы поедем машиной.", en: "We will go by {{car}}." },
            { ru: "Они вернутся до обеда.", en: "They will return before {{dinner}}." },
            {
              ru: "Столовая достаточно большая?",
              en: "Is {{the dining-room}} large enough?",
            },
            {
              ru: "Мы встретили их осенью 1952 года.",
              en: "We met them in {{the autumn of 1952}}.",
            },
            {
              ru: "Раненый ребенок был доставлен в больницу.",
              en: "The injured child was taken to {{hospital}}.",
            },
            { ru: "Отсюда далеко до тюрьмы?", en: "Is {{the prison}} far from here?" },
          ]}
        />
      </Group>
      <Group>
        <p>Поработайте над произношением и переводом новой группы существительных:</p>
        <VocabList
          items={[
            { en: "travelling salesperson", ru: "коммивояжёр" },
            { en: "carriage", ru: "вагон" },
            { en: "compartment", ru: "купе" },
            { en: "platform", ru: "платформа" },
            { en: "railway accident", ru: "железнодорожная катастрофа" },
            { en: "conductor", ru: "кондуктор" },
            { en: "goods train", ru: "товарный поезд" },
            { en: "fast train", ru: "экспресс (скорый поезд)" },
            { en: "engine", ru: "двигатель, локомотив" },
            { en: "engine driver", ru: "машинист локомотива" },
            { en: "passenger", ru: "пассажир" },
            { en: "tram", ru: "трамвай" },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь повторим их в другом порядке:</p>
        <VocabList
          items={[
            { en: "goods train", ru: "товарный поезд" },
            { en: "carriage", ru: "вагон" },
            { en: "passenger", ru: "пассажир" },
            { en: "railway accident", ru: "железнодорожная катастрофа" },
            { en: "platform", ru: "платформа" },
            { en: "tram", ru: "трамвай" },
            { en: "conductor", ru: "кондуктор" },
            { en: "travelling salesperson", ru: "коммивояжёр" },
            { en: "compartment", ru: "купе" },
            { en: "engine driver", ru: "машинист локомотива" },
            { en: "engine", ru: "двигатель, локомотив" },
            { en: "fast train", ru: "экспресс (скорый поезд)" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Понаблюдайте за новыми словами в контексте предложений. Прочтите предложения вслух и
          обратите внимание на перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "A **fast train** makes few stops.",
              ru: "Скорый поезд делает мало остановок.",
            },
            {
              en: "A **travelling salesperson** tries to sell things.",
              ru: "Коммивояжёр пытается продавать вещи.",
            },
            {
              en: "The **engine driver** was killed.",
              ru: "Машинист локомотива был убит.",
            },
            {
              en: "There are many people on the **platform**.",
              ru: "На платформе много людей.",
            },
            {
              en: "This train has eight **carriages**.",
              ru: "В этом поезде восемь вагонов.",
            },
            {
              en: "All the **compartments** are crowded.",
              ru: "Все купе заполнены.",
            },
            {
              en: "No **railway accidents** have happened this year.",
              ru: "В этом году не было (досл.: не случилось) железнодорожных катастроф.",
            },
            {
              en: "Most **passengers** have to change here.",
              ru: "Большинству пассажиров приходится делать пересадку здесь.",
            },
            {
              en: "This tram has no **conductor**.",
              ru: "В этом трамвае нет кондуктора.",
            },
            {
              en: "A **goods train** carries no passengers.",
              ru: "Товарный поезд не перевозит пассажиров.",
            },
            {
              en: "The **engine** is very heavy.",
              ru: "Локомотив очень тяжелый.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>А теперь вставьте одно из новых слов в английские предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Кондуктор компостирует ваш автобусный билет.",
              en: "The {{conductor}} clips your bus ticket.",
            },
            {
              ru: "Молодой человек не хочет быть машинистом.",
              en: "The young man doesn’t want to be an {{engine driver}}.",
            },
            {
              ru: "Я спешу: я поеду скорым поездом.",
              en: "I’m in a hurry: I’ll take a {{fast train}}.",
            },
            {
              ru: "Пять пассажиров пострадали.",
              en: "Five {{passengers}} were injured.",
            },
            {
              ru: "Давайте подождем на платформе.",
              en: "Let’s wait on the {{platform}}.",
            },
            {
              ru: "Локомотив, который везет этот поезд, очень современный.",
              en: "The {{engine}} that pulls this train is very modern.",
            },
            {
              ru: "Товарные поезда перевозят все виды товаров.",
              en: "{{Goods trains}} carry all kinds of things.",
            },
            {
              ru: "В моем купе больше никого не было.",
              en: "There was nobody else in my {{compartment}}.",
            },
            {
              ru: "Коммивояжер видит много интересных мест.",
              en: "A {{travelling salesperson}} sees lots of interesting places.",
            },
            {
              ru: "Он находится в следующем за нами вагоне.",
              en: "He is in the {{carriage}} behind ours.",
            },
            {
              ru: "Она часто ездит поездом в родной город.",
              en: "She often goes by {{train}} to her home town.",
            },
            {
              ru: "Вчера вечером произошло серьезное железнодорожное происшествие.",
              en: "A serious {{railway accident}} happened last night.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Произнесите вслух новые слова и запомните перевод:</p>
        <VocabList
          items={[
            { en: "tropical", ru: "тропический" },
            { en: "to be due", ru: "быть по расписанию" },
            { en: "distant", ru: "отдаленный" },
            { en: "to insure", ru: "страховать" },
            { en: "Asian", ru: "азиатский" },
            { en: "Oriental carpet", ru: "восточный ковёр" },
            { en: "to see off", ru: "провожать" },
            { en: "native", ru: "родной" },
            { en: "to carry", ru: "перевозить" },
            { en: "overdue", ru: "опоздавший" },
            { en: "to meet", ru: "встречать" },
            { en: "careless", ru: "небрежный, неосторожный" },
            { en: "to say goodbye to", ru: "прощаться" },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь повторим их в другом порядке:</p>
        <VocabList
          items={[
            { en: "native", ru: "родной" },
            { en: "to meet", ru: "встречать" },
            { en: "tropical", ru: "тропический" },
            { en: "Asian", ru: "азиатский" },
            { en: "to say goodbye to", ru: "прощаться" },
            { en: "careless", ru: "небрежный, неосторожный" },
            { en: "to be due", ru: "быть по расписанию" },
            { en: "to insure", ru: "страховать" },
            { en: "to see off", ru: "провожать" },
            { en: "distant", ru: "отдаленный" },
            { en: "to carry", ru: "перевозить" },
            { en: "Oriental carpet", ru: "восточный ковёр" },
            { en: "overdue", ru: "опоздавший" },
          ]}
        />
      </Group>
      <Group>
        <p>В этих предложениях использованы новые слова. Прочтите вслух и запомните перевод:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "What is your **native** country?",
              ru: "Какая твоя родная страна?",
            },
            {
              en: "They are **saying goodbye to** their children.",
              ru: "Они прощаются со своими детьми.",
            },
            {
              en: "We will **meet** you at the railway station.",
              ru: "Мы встретим вас на вокзале.",
            },
            {
              en: "This bus can **carry** fifty passengers.",
              ru: "Этот автобус может перевозить пятьдесят пассажиров.",
            },
            {
              en: "The train is **overdue**.",
              ru: "(Этот) поезд опаздывает.",
            },
            {
              en: "Have you ever been to an **Asian** country?",
              ru: "Ты когда-нибудь был в азиатской стране?",
            },
            {
              en: "They spent a week in a **tropical** country.",
              ru: "Они провели неделю в тропической стране.",
            },
            {
              en: "We will **see** you **off** at the bus stop.",
              ru: "Мы проводим вас на автобусной остановке.",
            },
            {
              en: "Don’t be so **careless** with your luggage.",
              ru: "Не будьте так небрежны со своим багажом.",
            },
            {
              en: "Today you can **insure** almost anything.",
              ru: "Сегодня можно застраховать почти всё.",
            },
            {
              en: "When is the train **due**?",
              ru: "Когда должен прибыть поезд?",
            },
            {
              en: "These people lived in a **distant** region.",
              ru: "Эти люди жили в отдаленном районе.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Заполните пропуски в английских предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Автобус прибудет через полчаса.",
              en: "The bus is {{due}} in half an hour.",
            },
            {
              ru: "Дети очень небрежны со своими книгами.",
              en: "The children are very {{careless}} with their books.",
            },
            {
              ru: "Вам нравятся эти тропические температуры?",
              en: "Do you like these {{tropical}} temperatures?",
            },
            {
              ru: "Он возвратится в родную деревню.",
              en: "He will return to his {{native}} village.",
            },
            {
              ru: "Товарный поезд перевозит картофель.",
              en: "The goods train {{carries}} potatoes.",
            },
            {
              ru: "Когда они уезжали, мы провожали их в аэропорту.",
              en: "When they left we {{saw}} them {{off}} at the airport.",
            },
            {
              ru: "Лучше застраховать Ваш багаж.",
              en: "It is better to {{insure}} your luggage.",
            },
            {
              ru: "Боюсь, (этот) поезд опять опаздывает.",
              en: "I’m afraid the train is {{overdue}} again.",
            },
            {
              ru: "Когда он прибыл, никто его не встретил.",
              en: "When he arrived there was nobody to {{meet}} him.",
            },
            {
              ru: "Даже не было времени попрощаться с ними.",
              en: "There wasn’t even time to {{say goodbye}} to them.",
            },
            {
              ru: "Она моя дальняя родственница.",
              en: "She is a {{distant}} relative of mine.",
            },
            { ru: "У него восточный ковер.", en: "He has an {{Oriental}} carpet." },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Неопределенный артикль употребляется во многих выражениях. Прочтите некоторые из них и
            запомните.
          </em>
        </p>
        <VocabList
          items={[
            { en: "two at a time", ru: "двое за один раз" },
            { en: "to have a fever", ru: "иметь жар (температуру)" },
            { en: "to have a headache", ru: "иметь головную боль" },
            { en: "to be in a hurry", ru: "спешить" },
            { en: "to have an appetite", ru: "иметь аппетит" },
            { en: "three times a week", ru: "три раза в неделю" },
            { en: "to have a right to...", ru: "иметь право..." },
            { en: "in a loud voice", ru: "вслух, громко" },
            { en: "to take an interest in...", ru: "интересоваться..." },
            { en: "as a rule", ru: "как правило" },
            { en: "to go on a journey", ru: "пойти в поход, отправиться в поездку" },
            { en: "an average of", ru: "в среднем" },
            { en: "to plan to", ru: "намереваться" },
            { en: "to earn a living", ru: "зарабатывать на жизнь" },
            { en: "to be at a loss what to say", ru: "быть в замешательстве, что сказать" },
            { en: "to have an opportunity to...", ru: "иметь возможность..." },
          ]}
        />
      </Group>
      <Group>
        <p>Вставьте пропущенные слова в английские предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "У него есть право говорить так.",
              en: "He {{has a right}} to say that.",
            },
            {
              ru: "Самолет в Нью-Йорк летает раз в неделю.",
              en: "A plane to New York flies {{once a week}}",
            },
            {
              ru: "Пожалуйста, давайте мне те книги по три за раз.",
              en: "Please give me those books {{three at a time}}.",
            },
            {
              ru: "Я не знаю, что и думать об этом.",
              en: "I am {{at a loss}} what to think of that.",
            },
            {
              ru: "Это случается в среднем три раза.",
              en: "It happens {{an average of}} three times.",
            },
            {
              ru: "У него еще не было возможности.",
              en: "He hasn’t had {{an opportunity}} yet.",
            },
            { ru: "Она громко сказала мне.", en: "She spoke to me {{in a loud voice}}." },
            { ru: "У ребенка жар.", en: "The child has {{a fever}}." },
            {
              ru: "Разве ты не интересуешься фильмами?",
              en: "Don’t you {{take an interest}} in films?",
            },
            { ru: "Как правило, его нет дома.", en: "{{As a rule}} he isn’t at home." },
          ]}
        />
      </Group>
      <Group>
        <div>
          <p>
            Определенный артикль <strong>the</strong> не употребляется перед абстрактными
            существительными, существительными, обозначающими материал и существительными во
            множественном числе, употребленными в общем смысле.
          </p>
        </div>
        <p>
          Проследите за этим на примерах. Выразительно прочитайте предложения, обращая внимание на
          перевод.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Life** is short.",
              ru: "*Жизнь* коротка.",
            },
            {
              en: "**Honesty** is the best policy.",
              ru: "*Честность* - лучшая политика.",
            },
            {
              en: "**History** is instructive.",
              ru: "*История* поучительна.",
            },
            {
              en: "**Economy** is a virtue.",
              ru: "*Экономность* - добродетель.",
            },
            {
              en: "**Jobs** are hard to find.",
              ru: "*Работу* трудно найти.",
            },
            {
              en: "**Envy** is a vice.",
              ru: "*Зависть* - порок.",
            },
            {
              en: "**Gold** is a precious metal.",
              ru: "*Золото* - драгоценный металл.",
            },
            {
              en: "**Wood** comes from trees.",
              ru: "*Древесина* производится из деревьев.",
            },
            {
              en: "**Glass** breaks easily.",
              ru: "*Стекло* легко бьется.",
            },
            {
              en: "**China** is very expensive.",
              ru: "*Фарфор* очень дорогой.",
            },
            {
              en: "**Cats** are difficult to understand.",
              ru: "*Кошек* трудно понять.",
            },
            {
              en: "**Cars** may not be parked here.",
              ru: "Здесь нельзя парковать *машины*.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В следующих предложениях вставьте, где необходимо, артикль <strong>the:</strong>
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Эта книга о жизни Коперника.",
              en: "This book is about {{the life of Copernicus}}",
            },
            {
              ru: "Узнаем ли мы, что такое мир на Земле?",
              en: "Will we ever know {{peace}} on Earth?",
            },
            {
              ru: "Что нужно нам сейчас, так это выдержка.",
              en: "What we need now is {{patience}}.",
            },
            {
              ru: "Половина самолетов, которые вы здесь видите, реактивные.",
              en: "Half of {{the}} planes you see here are jets.",
            },
            {
              ru: "Мы можем что-нибудь сделать против преступности?",
              en: "Is there anything we can do about {{crime}}?",
            },
            {
              ru: "Кража со взломом наказывается достаточно строго?",
              en: "Is {{burglary}} punished severely enough?",
            },
            {
              ru: "Каждый может совершать ошибки.",
              en: "Anybody can make {{mistakes}}.",
            },
            {
              ru: "Я думаю, стекло дешевле дерева.",
              en: "I think {{glass}} is cheaper than {{wood}}.",
            },
            {
              ru: "Вы уверены, что дерево для этого стула шведское?",
              en: "Are you sure {{the wood of this chair}} comes from Sweden?",
            },
            {
              ru: "Ты знаешь, что рыбам нужна вода.",
              en: "You know that {{fish}} need {{water}}.",
            },
            {
              ru: "Ты разговаривал с пассажирами из твоего купе?",
              en: "Did you speak to {{the passengers in your compartment}}?",
            },
            { ru: "Ей не нравятся собаки.", en: "She doesn’t like {{dogs}}." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Данное упражнение охватывает весь грамматический материал урока, поэтому будьте очень
          внимательны. Переведите с русского на английский:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Могу ли я использовать эту парту как сиденье?",
              en: "{{Can I use this desk as a seat?}}",
            },
            {
              ru: "Давайте поедем в Португалию для разнообразия.",
              en: "{{Let us go to Portugal for a change.}}",
            },
            {
              ru: "Проводники должны быть добрыми.",
              en: "{{Guards have to be kind.}}",
            },
            {
              ru: "Как спешат те пассажиры!",
              en: "{{What a hurry those passengers are in!}}",
            },
            {
              ru: "Я никогда не выхожу на улицу без зонта.",
              en: "{{I never go out without an umbrella.}}",
            },
            { ru: "Они уезжают во Францию.", en: "{{They are leaving for France.}}" },
            {
              ru: "Нам приходится использовать это в качестве зала ожидания.",
              en: "{{We have to use this as a waiting room.}}",
            },
            {
              ru: "Ну и скучная же это была поездка!",
              en: "{{What a boring trip it was!}}",
            },
            {
              ru: "Ты можешь поехать туда без гида.",
              en: "{{You can go there without a guide.}}",
            },
            { ru: "История многому нас учит.", en: "{{History teaches us a lot.}}" },
            {
              ru: "Ты еще мало знаешь о жизни.",
              en: "{{You don’t know much about life yet.}}",
            },
            { ru: "Шерсть производится в Англии?", en: "{{Is wool produced in England?}}" },
            {
              ru: "Шерсть моего джемпера бельгийская.",
              en: "{{The wool in my jersey is from Belgium.}}",
            },
            { ru: "Безработица растет.", en: "{{Unemployment is rising.}}" },
            {
              ru: "Кондуктор имеет право проверить твой билет.",
              en: "{{The conductor has a right to check your ticket.}}",
            },
            {
              ru: "С головной болью я не могу проводить тебя.",
              en: "{{I can’t see you off with a headache.}}",
            },
            {
              ru: "Она намеревается съездить в Грецию.",
              en: "{{She plans to take a trip to Greece.}}",
            },
            {
              ru: "У нас никогда не было возможности посетить Австрию.",
              en: "{{We have never had an opportunity to visit Austria.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Произнесите группы слов вслух, работая над произношением выделенных гласных:</p>
        <p>
          bl<u>ue</u> — ch<u>oo</u>se — r<u>oo</u>m — f<u>oo</u>d<br />
          ret<u>ur</u>n — b<u>ur</u>n — l<u>ear</u>n — h<u>er</u>
          <br />g<u>uar</u>d — h<u>ar</u>d — c<u>a</u>lm — f<u>a</u>st — l<u>a</u>st
          <br />n<u>a</u>tive — <u>ei</u>ght — w<u>a</u>ges — r<u>ai</u>l — ch<u>a</u>nge
        </p>
      </Group>
    </>
  );
}
