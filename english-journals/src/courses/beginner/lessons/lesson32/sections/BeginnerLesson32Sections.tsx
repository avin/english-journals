import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson32Part1() {
  return (
    <>
      <h2>УРОК 32. ЧАСТЬ ПЕРВАЯ</h2>
      <Group>
        <p>
          Известен тот факт, что мир - это абстрактная идея (см. урок 31), поэтому остановимся опять
          на теме вооружения. Выучим новые существительные:
        </p>
        <VocabList
          items={[
            { en: "rifle", ru: "винтовка" },
            { en: "tank", ru: "танк" },
            { en: "aircraft", ru: "самолет(ы)" },
            { en: "aircraft carrier", ru: "авианосец" },
            { en: "anti-aircraft gun", ru: "зенитное орудие" },
            { en: "ammunition", ru: "боеприпасы, снаряды" },
            { en: "target", ru: "цель, мишень" },
            { en: "casualties", ru: "потери в живой силе" },
            { en: "measures", ru: "меры (предосторожности)" },
            { en: "bomber", ru: "бомбардировщик" },
            { en: "fighter", ru: "истребитель" },
            { en: "attack", ru: "атака" },
          ]}
        />
      </Group>
      <Group>
        <p>Повторите их в другой последовательности:</p>
        <VocabList
          items={[
            { en: "aircraft carrier", ru: "авианосец" },
            { en: "attack", ru: "атака" },
            { en: "tank", ru: "танк" },
            { en: "measures", ru: "меры (предосторожности)" },
            { en: "rifle", ru: "винтовка" },
            { en: "bomber", ru: "бомбардировщик" },
            { en: "aircraft", ru: "самолет(ы)" },
            { en: "casualties", ru: "потери в живой силе" },
            { en: "ammunition", ru: "боеприпасы, снаряды" },
            { en: "fighter", ru: "истребитель" },
            { en: "anti-aircraft gun", ru: "зенитное орудие" },
            { en: "target", ru: "цель, мишень" },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь рассмотрим употребление новых слов в предложениях:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The soldiers are armed with **rifles**.",
              ru: "Солдаты вооружены винтовками.",
            },
            {
              en: "How many **tanks** has the enemy got?",
              ru: "Сколько танков у противника?",
            },
            {
              en: "**Aircraft carriers** are enormous ships.",
              ru: "Авианосцы - это огромные суда.",
            },
            {
              en: "Our **aircraft** have not yet returned.",
              ru: "Наши самолеты еще не вернулись.",
            },
            {
              en: "We need more **anti-aircraft guns**.",
              ru: "Нам нужно больше зенитных орудий.",
            },
            {
              en: "They are having trouble with their **ammunition**.",
              ru: "У них есть проблемы с боеприпасами.",
            },
            {
              en: "A ship makes an easy **target**.",
              ru: "Корабль является легкой мишенью.",
            },
            {
              en: "How many **casualties** were there in that battle?",
              ru: "Каковы были потери в живой силе в том бою?",
            },
            {
              en: "We have to take serious **measures**.",
              ru: "Мы должны принять серьезные меры.",
            },
            {
              en: "Our **bombers** have hit all the targets.",
              ru: "Наши бомбардировщики поразили все цели.",
            },
            {
              en: "We lost two **fighters** yesterday.",
              ru: "Вчера мы потеряли два истребителя.",
            },
            {
              en: "The **attack** came early in the morning.",
              ru: "Атака началась ранним утром.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Поработайте с новыми словами самостоятельно. Заполните пропуски в английских предложениях:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Наши зенитные орудия были бесполезны.",
              en: "Our {{anti-aircraft guns}} were useless.",
            },
            {
              ru: "Бомбардировщики летают очень высоко.",
              en: "The {{bombers}} fly very high.",
            },
            { ru: "Это иностранные винтовки.", en: "These are foreign {{rifles}}." },
            {
              ru: "Потерь в живой силе почти не было.",
              en: "There were hardly any {{casualties}}.",
            },
            {
              ru: "Было выбрано много промышленных целей.",
              en: "Many industrial {{targets}} were chosen.",
            },
            {
              ru: "Два истребителя были объявлены подбитыми.",
              en: "Two {{fighters}} were reported damaged.",
            },
            {
              ru: "Атака будет проведена в туманную погоду.",
              en: "The {{attack}} will be made in foggy weather.",
            },
            {
              ru: "Их последний авианосец был потоплен на рассвете.",
              en: "Their last {{aircraft carrier}} was sunk at dawn.",
            },
            {
              ru: "На авианосце есть место для многих самолетов.",
              en: "There is space for many {{aircraft}} on an aircraft carrier.",
            },
            { ru: "Танки надежны.", en: "The {{tanks}} are reliable." },
            {
              ru: "Эти меры недостаточны.",
              en: "These {{measures}} are not sufficient.",
            },
            {
              ru: "У нас нет боеприпасов для этого оружия.",
              en: "We have no {{ammunition}} for these weapons.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Для запоминания новых слов попробуйте еще раз перевести с русского языка на английский:
        </p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "самолет(ы)", en: "{{aircraft}}" },
            { ru: "боеприпасы, снаряды", en: "{{ammunition}}" },
            { ru: "потери в живой силе", en: "{{casualties}}" },
            { ru: "бомбардировщик", en: "{{bomber}}" },
            { ru: "атака", en: "{{attack}}" },
            { ru: "цель, мишень", en: "{{target}}" },
            { ru: "танк", en: "{{tank}}" },
            { ru: "авианосец", en: "{{aircraft carrier}}" },
            { ru: "меры предосторожности", en: "{{measures}}" },
            { ru: "истребитель", en: "{{fighter}}" },
            { ru: "винтовка", en: "{{rifle}}" },
            { ru: "зенитное орудие", en: "{{anti-aircraft gun}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Местоимение <strong>one</strong>, заменяющее ранее упомянутое существительное, не
            употребляется после конструкции с притяжательным <strong>-’s:</strong>
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "My car being out of order, I use my father’s.",
              ru: "Так как мой автомобиль неисправен, я пользуюсь отцовским.",
            },
            {
              en: "This bicycle is not so expensive as John’s.",
              ru: "Этот велосипед не такой дорогой, как у Джона.",
            },
            {
              en: "It was not her mistake, but her sister’s.",
              ru: "Это была не ее ошибка, а ее сестры.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Примеры этого типа Вы найдете в дальнейших упражнениях этого урока. Переходим теперь к
          новым словам:
        </p>
        <VocabList
          items={[
            { en: "military", ru: "военный" },
            { en: "defensive", ru: "оборонительный" },
            { en: "missing", ru: "недостающий, пропавший (без вести)" },
            { en: "hostile", ru: "вражеский" },
            { en: "jet", ru: "реактивный самолет" },
            { en: "vulnerable (to)", ru: "уязвимый, слабый" },
          ]}
        />

        <p>
          Рассмотрим их употребление в предложениях. Внимательно читайте их вслух и запоминайте их
          русский перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Only **military** targets are important.",
              ru: "Важны только военные цели.",
            },
            {
              en: "We took **defensive** measures.",
              ru: "Мы приняли оборонительные меры.",
            },
            {
              en: "Twenty soldiers are reported **missing**.",
              ru: "Двадцать солдат объявлены пропавшими без вести.",
            },
            {
              en: "No **hostile** fighters were seen that day.",
              ru: "В тот день не было видно вражеских истребителей.",
            },
            {
              en: "Heavy **jet** bombers will be necessary for those targets.",
              ru: "Для бомбардировки тех целей будут необходимы тяжелые реактивные бомбардировщики.",
            },
            {
              en: "Tanks are **vulnerable to** some kinds of aircraft.",
              ru: "Танки уязвимы для некоторых видов самолетов.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь вставьте пропущенные новые слова в английские предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Их реактивные истребители очень быстры.",
              en: "Their {{jet}} fighters are very fast.",
            },
            { ru: "Не хватает пяти самолетов.", en: "Five planes are {{missing}}." },
            {
              ru: "Много военных зданий повреждено.",
              en: "Many {{military}} buildings are damaged.",
            },
            {
              ru: "Корабли уязвимы для атаки подводных лодок.",
              en: "Ships are {{vulnerable}} to attack by submarines.",
            },
            {
              ru: "Вражеские бомбардировщики тяжело вооружены.",
              en: "The {{hostile}} bombers are heavily armed.",
            },
            {
              ru: "Нам будет необходимо больше оборонительного оружия.",
              en: "We will need more {{defensive}} weapons.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вернёмся к теме исключений в употреблении слова <strong>one</strong>, заменяющего
          существительное.
        </p>
        <p>
          <em>
            Вместо повторения существительного можно употребить <strong>some, any, these</strong>
            или <strong>those</strong> самостоятельно. После <strong>these</strong> и{" "}
            <strong>those</strong> также возможно <strong>ones</strong>, например these ones:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "If you want cigarettes, I can give you **some**.",
              ru: "Если ты хочешь сигарет, я могу дать тебе *несколько*.",
            },
            {
              en: "He was looking for cheap curtains, but he didn’t see **any**.",
              ru: "Он искал дешевые занавески, но не видел *никаких*.",
            },
            {
              en: "I know those batteries are good, but I want **these**.",
              ru: "Я знаю, что те батареи хорошие, но я хочу *эти*.",
            },
            {
              en: "If I had enough money for shirts, I would buy **those**.",
              ru: "Если бы у меня было достаточно денег на сорочки, я бы купил *те*.",
            },
          ]}
        />
        <p>Другие примеры Вы встретите в следующих упражнениях этого урока.</p>
      </Group>
      <Group>
        <p>
          Теперь представляем последнюю в этом уроке группу новых глаголов и их три основные формы:
        </p>
        <p>
          <em>а) правильные:</em>
        </p>
        <VocabList
          items={[
            { en: "to destroy — destroyed — destroyed", ru: "уничтожать, разрушать" },
            { en: "to bomb — bombed — bombed", ru: "бомбить" },
            { en: "to attack — attacked — attacked", ru: "атаковать" },
            { en: "to defend — defended — defended", ru: "оборонять, защищать" },
            { en: "to carry — carried — carried", ru: "(пере)носить, (пере)возить (на борту)" },
          ]}
        />
        <p>
          <em>б) неправильные:</em>
        </p>
        <VocabList
          items={[
            { en: "to bring down — brought down — brought down", ru: "сбить, сбивать" },
            { en: "to take off — took off — taken off", ru: "взлетать, стартовать" },
          ]}
        />

        <p>Употребим новые слова в предложениях:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Many factories were **destroyed** in the attack.",
              ru: "Много фабрик было уничтожено во время атаки.",
            },
            {
              en: "The enemy **bombed** our capital.",
              ru: "Противник бомбил нашу столицу.",
            },
            {
              en: "They **brought down** three of our aircraft.",
              ru: "Они сбили три наших самолета.",
            },
            {
              en: "The fighters have **attacked** the tanks.",
              ru: "Истребители атаковали танки.",
            },
            {
              en: "The planes **took off** from the aircraft carrier.",
              ru: "Самолеты взлетели с авианосца.",
            },
            {
              en: "We **defended** the capital as long as possible.",
              ru: "Мы защищали столицу так долго, как могли.",
            },
            {
              en: "Three ships **carrying** ammunition were sunk.",
              ru: "Три корабля, перевозившие боеприпасы, были потоплены.",
            },
            {
              en: "Jet fighters **destroyed** the target.",
              ru: "Реактивные истребители уничтожили цель.",
            },
            { en: "The harbour has been **bombed**.", ru: "Гавань была разбомблена." },
            {
              en: "The anti-aircraft guns **brought down** a heavy bomber.",
              ru: "Зенитные орудия сбили тяжелый бомбардировщик.",
            },
            {
              en: "They have **taken off** to attack a submarine.",
              ru: "Они взлетели, чтобы атаковать подлодку.",
            },
            {
              en: "The enemy **attacked** before dawn.",
              ru: "Противник атаковал перед рассветом.",
            },
            {
              en: "The town was **defended** by a small number of men.",
              ru: "Город был защищен малым количеством людей.",
            },
            {
              en: "Our naval aircraft can **carry** nuclear weapons.",
              ru: "Самолеты наших военно-морских сил могут нести ядерное оружие (на борту).",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Выберите соответствующую форму глагола для каждого из английских предложений:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Можем ли мы (в состоянии ли) оборонять наши гавани?",
              en: "Can we {{defend}} our harbours?",
            },
            {
              ru: "Самолеты взлетели против ветра.",
              en: "The planes {{took}} off into the wind.",
            },
            {
              ru: "Они разбомбили наши истребители, прежде чем они могли взлететь.",
              en: "They {{bombed}} our fighters before they could take off.",
            },
            {
              ru: "Половина танков была уничтожена в течение первых же минут.",
              en: "Half of the tanks were {{destroyed}} in the first few minutes.",
            },
            {
              ru: "Зенитные орудия подбили много самолетов.",
              en: "The anti-aircraft guns {{have brought down}} many aircraft.",
            },
            {
              ru: "Бомбардировщики атаковали в тот день дважды.",
              en: "The bombers {{attacked}} twice that day.",
            },
            {
              ru: "Они могут нести (на борту) самые тяжелые бомбы.",
              en: "They can {{carry}} the heaviest bombs.",
            },
            {
              ru: "Разве они не оборонялись?",
              en: "Haven’t they {{defended}} themselves?",
            },
            {
              ru: "Мы взлетели при благоприятной погоде.",
              en: "We {{took}} off in favourable weather.",
            },
            {
              ru: "Они всегда стараются не бомбить гражданские объекты.",
              en: "They always try not to {{bomb}} civilian targets.",
            },
            {
              ru: "Они уничтожили все суда?",
              en: "Did they {{destroy}} all the ships?",
            },
            {
              ru: "Мы сбили реактивный истребитель.",
              en: "We {{brought down}} a jet fighter.",
            },
            {
              ru: "Они атаковали авиазавод.",
              en: "They {{have attacked}} an aircraft factory.",
            },
            {
              ru: "Самолеты могут нести (на борту) новейшее оружие?",
              en: "Can the planes {{carry}} the latest weapons?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь для запоминания всех трёх форм глаголов воспроизведите их по памяти:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            {
              ru: "нести (на борту), перевозить, переносить",
              en: "{{to carry}} — {{carried}} — {{carried}}",
            },
            {
              ru: "оборонять, защищать",
              en: "{{to defend}} — {{defended}} — {{defended}}",
            },
            { ru: "атаковать", en: "{{to attack}} — {{attacked}} — {{attacked}}" },
            {
              ru: "взлетать, стартовать",
              en: "{{to take off}} — {{took off}} — {{taken off}}",
            },
            {
              ru: "сбить",
              en: "{{to bring down}} — {{brought down}} — {{brought down}}",
            },
            { ru: "бомбить", en: "{{to bomb}} — {{bombed}} — {{bombed}}" },
            {
              ru: "уничтожать, разрушать",
              en: "{{to destroy}} — {{destroyed}} — {{destroyed}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В последний раз возвращаемся к слову <strong>one.</strong>
        </p>
        <p>
          <em>
            Слово <strong>one</strong>, заменяющее ранее упомянутое существительное, может
            опускаться после превосходной степени прилагательных, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Of all the fighters we have, this is the **fastest**.",
              ru: "Из всех имеющихся у нас истребителей, этот самый скоростной.",
            },
            {
              en: "Of all the flowers I have seen today, these are the **most beautiful**.",
              ru: "Из всех увиденных мною сегодня цветов, эти самые красивые.",
            },
            {
              en: "He was asked many questions. He answered the **easiest**.",
              ru: "Ему задали много вопросов. Он ответил на простейшие.",
            },
            {
              en: "I have been at many meetings, but this is the **most important**.",
              ru: "Я была на многих собраниях, но это самое важное.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В данном уроке вернёмся ещё раз к одной из затронутых нами тем - случаям употребления
          местоимения <strong>any.</strong>
        </p>
        <p>
          <em>
            Неопределенное местоимение <strong>any</strong> может употребляться в утвердительных
            предложениях. Оно означает <strong>каждый, любой</strong> и служит как для обозначения
            предметов, так и для обозначения лиц:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Any** child knows the answer to that question.",
              ru: "*Каждый* ребёнок знает ответ на тот вопрос.",
            },
            {
              en: "He will take **any** room you can offer to him.",
              ru: "Он возьмет *любую* комнату, какую ты сможешь предложить.",
            },
            {
              en: "Of these tools you can choose **any** two.",
              ru: "Можешь выбрать *любые* два из этих инструментов.",
            },
            {
              en: "You may come **any** day you like.",
              ru: "Можешь прийти в *любой* день.",
            },
          ]}
        />
        <p>
          <em>В соответствии с этим же правилом употребляются производные этого местоимения:</em>
        </p>
        <VocabList
          items={[
            { en: "anybody", ru: "каждый" },
            { en: "anyone", ru: "любой" },
            { en: "anything", ru: "всё, что-нибудь" },
            { en: "anywhere", ru: "везде, где-нибудь" },
          ]}
        />
        <p>Рассмотрим примеры:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Anybody** can tell you that.",
              ru: "*Каждый* может сказать тебе это.",
            },
            {
              en: "You can give it to **anyone** you meet there.",
              ru: "Ты можешь это отдать *любому*, кого там встретишь.",
            },
            {
              en: "Those people will do **anything** for money.",
              ru: "Те люди сделают *всё* ради денег.",
            },
            {
              en: "You can put that chair **anywhere**.",
              ru: "Вы можете поставить тот стул *где угодно*.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Употребите местоимение <strong>any</strong> и его производные в предложениях:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Любая комната меня устраивает.",
              en: "{{Any room is good enough for me.}}",
            },
            {
              ru: "Это может быть использовано в любой стране.",
              en: "{{It can be used in any country.}}",
            },
            {
              ru: "Каждая книга, которую покупают, будет красиво упакована.",
              en: "{{Any book that is bought will be nicely wrapped up.}}",
            },
            {
              ru: "Каждый может увидеть, что те цветы не свежие.",
              en: "{{Anybody can see that those flowers are not fresh.}}",
            },
            {
              ru: "Каждый, кто там был, знает какое там большое движение.",
              en: "{{Anyone who has been there knows how much traffic there is.}}",
            },
            {
              ru: "Это можно сделать чем-нибудь острым.",
              en: "{{It can be done with anything that is sharp.}}",
            },
            {
              ru: "Преступник может скрываться где угодно.",
              en: "{{The criminal can be hiding anywhere.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Перед последним итоговым упражнением представляем Вам список названий некоторых
          европейских стран вместе с прилагательными, образованными от их названий; обратите
          внимание на то, что прилагательные такого рода в английском языке сохраняют большие
          заглавные буквы:
        </p>
        <VocabList
          items={[
            { en: "Greece — Greek", ru: "Греция — греческий" },
            { en: "Italy — Italian", ru: "Италия — итальянский" },
            { en: "Poland — Polish", ru: "Польша — польский" },
            { en: "the Netherlands — Dutch", ru: "Нидерланды — нидерландский" },
            { en: "England — English", ru: "Англия — английский" },
            { en: "France — French", ru: "Франция — французский" },
            { en: "Germany — German", ru: "Германия — немецкий" },
            { en: "Ireland — Irish", ru: "Ирландия — ирландский" },
            { en: "Denmark — Danish", ru: "Дания — датский" },
            { en: "Portugal — Portuguese", ru: "Португалия — португальский" },
            { en: "Austria — Austrian", ru: "Австрия — австрийский" },
            { en: "Sweden — Swedish", ru: "Швеция — шведский" },
            { en: "Spain — Spanish", ru: "Испания — испанский" },
            { en: "Belgium — Belgian", ru: "Бельгия — бельгийский" },
            { en: "Norway — Norwegian", ru: "Норвегия — норвежский" },
            { en: "Switzerland — Swiss", ru: "Швейцария — швейцарский" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Переходим к итоговому упражнению на перевод, в котором обобщены все новые грамматические
          сведения:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Поскольку истребитель летел очень высоко, я не мог его видеть.",
              en: "{{The fighter flying very high, I couldn’t see it.}}",
            },
            {
              ru: "Это не мой багаж, а моего отца.",
              en: "{{It’s not my luggage; it’s my father’s.}}",
            },
            {
              ru: "Винтовки, которыми Вы пользуетесь, лучше, чем эти.",
              en: "{{The rifles you are using are better than these.}}",
            },
            {
              ru: "Из всех танков, которые я водил, этот самый быстрый.",
              en: "{{Of all the tanks I have driven, this is the fastest.}}",
            },
            {
              ru: "Любой бомбардировщик можно сбить.",
              en: "{{Any bomber can be brought down.}}",
            },
            {
              ru: "Каждый может попасть в такую цель.",
              en: "{{Anybody can hit such a target.}}",
            },
            {
              ru: "Атака может начаться где угодно.",
              en: "{{The attack can start anywhere.}}",
            },
            {
              ru: "Из всех целей, которые мы должны оборонять, эта самая уязвимая.",
              en: "{{Of all the targets we have to defend, this is the most vulnerable.}}",
            },
            {
              ru: "Если нашим союзникам необходимы бомбардировщики, мы можем дать им несколько.",
              en: "{{If our allies need bombers, we can give them some.}}",
            },
            { ru: "Эти шины самые лучшие.", en: "{{These tyres are the best.}}" },
            {
              ru: "Поможет любое оборонительное средство.",
              en: "{{Any defensive measure will help.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Закончим эту часть урока фонетическим упражнением. Читайте построчно:</p>
        <p>
          jet — defend — measure — trench — send
          <br />
          casualties — attack — carry — tactical — matter
          <br />
          rifle — fighter — light — time — find
          <br />
          military — missing — civilian — bring — sink
        </p>
      </Group>
    </>
  );
}
