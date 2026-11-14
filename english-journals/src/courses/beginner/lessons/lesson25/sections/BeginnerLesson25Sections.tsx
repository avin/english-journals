import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson25Part1() {
  return (
    <>
      <h2>УРОК 25. ЧАСТЬ ПЕРВАЯ</h2>
      <Group>
        <p>
          В этом уроке мы снова уделим внимание теме сельского хозяйства. Вот новая группа
          существительных, с которыми мы хотим Вас познакомить:
        </p>
        <VocabList
          items={[
            { en: "barley", ru: "ячмень" },
            { en: "seed", ru: "семена, семя" },
            { en: "agriculture", ru: "сельское хозяйство" },
            { en: "pasture", ru: "пастбище, выгон" },
            { en: "farmhand", ru: "подручный фермера" },
            { en: "plough", ru: "плуг" },
            { en: "furrow", ru: "борозда" },
            { en: "tractor", ru: "трактор" },
            { en: "corn", ru: "зерновые, хлеб" },
            { en: "grain", ru: "зерно, хлебные злаки" },
            { en: "barn", ru: "амбар" },
            { en: "cow", ru: "корова" },
          ]}
        />
      </Group>
      <Group>
        <p>Повторим эти слова ещё раз, запоминая их русское значение:</p>
        <VocabList
          items={[
            { en: "furrow", ru: "борозда" },
            { en: "cow", ru: "корова" },
            { en: "seed", ru: "семена, семя" },
            { en: "grain", ru: "зерно, хлебные злаки" },
            { en: "barn", ru: "амбар" },
            { en: "barley", ru: "ячмень" },
            { en: "corn", ru: "зерновые, хлеб" },
            { en: "plough", ru: "плуг" },
            { en: "farmhand", ru: "подручный фермера" },
            { en: "agriculture", ru: "сельское хозяйство" },
            { en: "pasture", ru: "пастбище, выгон" },
            { en: "tractor", ru: "трактор" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь рассмотрим их употребление в предложениях. Как всегда, произносим чётко и
          выразительно:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "This farmer grows **barley**.",
              ru: "Этот фермер выращивает ячмень.",
            },
            { en: "Where shall we buy **seed**?", ru: "Где мы купим семена?" },
            {
              en: "**Agriculture** is important in this country.",
              ru: "Сельское хозяйство в этой стране важно.",
            },
            {
              en: "What are the **pastures** used for?",
              ru: "Для чего используются пастбища?",
            },
            { en: "The **farmhands** are ploughing.", ru: "Подручные фермера пашут." },
            {
              en: "This **plough** has to be repaired.",
              ru: "Этот плуг должен быть отремонтирован.",
            },
            {
              en: "A plough makes **furrows** in the soil.",
              ru: "Плуг делает борозды в почве.",
            },
            {
              en: "The farmers have paid for this **tractor** together.",
              ru: "Фермеры вместе заплатили за этот трактор.",
            },
            {
              en: "What kinds of **corn** do you know?",
              ru: "Какие виды зерновых ты знаешь?",
            },
            {
              en: "Many **grains** are eaten by the birds.",
              ru: "Много зёрен поедается птицами.",
            },
            { en: "We have a very large **barn**.", ru: "У нас очень большой амбар." },
            {
              en: "How many **cows** has that farmer got?",
              ru: "Сколько коров у того фермера?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь самостоятельно дополните английские предложения необходимыми новыми словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мы хотим купить современный плуг.",
              en: "We want to buy a modern {{plough}}.",
            },
            {
              ru: "Это зерновые с плохого поля.",
              en: "This is {{corn}} from a bad field.",
            },
            {
              ru: "Борозды должны быть достаточно широкими.",
              en: "The {{furrows}} have to be wide enough.",
            },
            {
              ru: "Ячмень в этом году дорогой?",
              en: "Is {{barley}} expensive this year?",
            },
            {
              ru: "(Эти) Зёрна перемолоты в муку.",
              en: "The {{grains}} are ground into meal.",
            },
            {
              ru: "Этот подручный фермера работает здесь давно?",
              en: "Has this {{farmhand}} worked here for a long time?",
            },
            {
              ru: "В сельском хозяйстве высокие заработки? (досл.: Люди зарабатывают высокие заработки в сельском хозяйстве?)",
              en: "Do people earn high wages in {{agriculture}}?",
            },
            { ru: "Коровы на пастбище.", en: "The {{cows}} are in the {{pasture}}." },
            {
              ru: "Этот трактор часто бывает неисправен.",
              en: "This {{tractor}} is often out of order.",
            },
            {
              ru: "Семена бросают в борозды.",
              en: "The {{seed}} is thrown into the {{furrows}}.",
            },
            {
              ru: "В сентябре наш амбар полон.",
              en: "In September our {{barn}} is full.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Еще раз попробуйте перевести новые слова с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "плуг", en: "{{plough}}" },
            { ru: "борозда", en: "{{furrow}}" },
            { ru: "трактор", en: "{{tractor}}" },
            { ru: "зерновые", en: "{{corn}}" },
            { ru: "пастбище", en: "{{pasture}}" },
            { ru: "амбар", en: "{{barn}}" },
            { ru: "корова", en: "{{cow}}" },
            { ru: "ячмень", en: "{{barley}}" },
            { ru: "с/х рабочий", en: "{{farmhand}}" },
            { ru: "зерно", en: "{{grain}}" },
            { ru: "семена", en: "{{seed}}" },
            { ru: "сельское хозяйство", en: "{{agriculture}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Относительные местоимения <strong>who</strong> и <strong>what</strong> в качестве
            союзных слов могут употребляться без определяемого слова в главном предложении.
            Определяемое слово подразумевается в самом относительном местоимении, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**Who** comes first will be helped first.",
              ru: "**(Тот) Кто** придет первым, получит помощь в первую очередь.",
            },
            {
              en: "**Who** drinks too much cannot drive a car.",
              ru: "**(Тот) Кто** пьёт слишком много, не может вести машину.",
            },
            {
              en: "**What** I have read is very bad news.",
              ru: "**(То) Что** я прочитал, является очень плохим известием.",
            },
            {
              en: "**What** you sell is not worth looking at.",
              ru: "**(То) Что** Вы продаёте, не стоит того, чтобы на него смотрели (досл.: осмотра).",
            },
          ]}
        />
        <p>
          <strong>Who</strong> <em>означает:</em> <strong>he who, she who</strong> <em>или</em>{" "}
          <strong>the person who.</strong>
          <br />
          <strong>What</strong> <em>означает:</em> <strong>that which</strong> <em>или</em>{" "}
          <strong>the thing(s) which.</strong>
        </p>
      </Group>
      <Group>
        <p>
          Рассмотрим следующую группу новых слов. Прочтите вслух и запомните значения английских
          слов:
        </p>
        <VocabList
          items={[
            { en: "agricultural", ru: "сельскохозяйственный" },
            { en: "fertile", ru: "плодородный" },
            { en: "regularly", ru: "регулярно" },
            { en: "healthy", ru: "здоровый" },
            { en: "except", ru: "за исключением, кроме" },
            { en: "possible", ru: "возможный" },
          ]}
        />
      </Group>
      <Group>
        <p>Употребим их в предложениях. Обратите внимание на перевод:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We live in an **agricultural** region.",
              ru: "Мы живём в сельскохозяйственном регионе.",
            },
            {
              en: "You need a **fertile** soil for a good crop.",
              ru: "Для хорошего урожая Вам нужна плодородная земля.",
            },
            {
              en: "The farmers use fertilizer **regularly**.",
              ru: "Фермеры регулярно используют удобрения.",
            },
            {
              en: "Does living in the country make you **healthy**?",
              ru: "Жизнь на селе делает вас здоровее (досл.: делает Вас здоровым)?",
            },
            {
              en: "He grows all kinds of crops **except** barley.",
              ru: "Он выращивает все виды культур, кроме ячменя.",
            },
            {
              en: "Is it **possible** to plough in January?",
              ru: "Можно ли пахать в январе?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь самостоятельно заполните пропуски в английских предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Эти коровы нездоровы.", en: "These cows are not {{healthy}}." },
            {
              ru: "Мы регулярно ходим на футбольные матчи.",
              en: "We go to football matches {{regularly}}.",
            },
            {
              ru: "Можно ли продать эти билеты?",
              en: "Is it {{possible}} to sell these tickets?",
            },
            {
              ru: "Мы все можем прийти, кроме Джона.",
              en: "We can all come, {{except}} John.",
            },
            {
              ru: "Наша деревня находится в плодородной долине.",
              en: "Our village lies in a {{fertile}} valley.",
            },
            {
              ru: "Я всегда читаю сельскохозяйственные новости в газете.",
              en: "I always read the {{agricultural}} news in the newspaper.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Вы уже запомнили новые слова? Проверьте себя:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "за исключением, кроме", en: "{{except}}" },
            { ru: "плодородный", en: "{{fertile}}" },
            { ru: "возможный", en: "{{possible}}" },
            { ru: "сельскохозяйственный", en: "{{agricultural}}" },
            { ru: "здоровый", en: "{{healthy}}" },
            { ru: "регулярно", en: "{{regularly}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вернёмся к уже знакомой Вам грамматической конструкции настоящего длительного (
          <strong>Present Continuous</strong>) времени.
        </p>
        <p>
          <em>
            Конструкция{" "}
            <strong>"to be в простом настоящем времени + основной глагол с окончанием -ing"</strong>{" "}
            употребляется также для выражения действия, которое должно произойти в ближайшем
            будущем. Оно выражает намерение, планирование, замысел этого действия или события в
            скором времени, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "She **is coming back** soon.",
              ru: "Она скоро *вернется* (возвращается).",
            },
            {
              en: "I **am meeting** my friends tonight.",
              ru: "Сегодня вечером я *встречу* (встречаю) друзей.",
            },
            {
              en: "He **is leaving** school at the end of this year.",
              ru: "Он *закончит* (заканчивает) школу в конце этого года.",
            },
            {
              en: "**Are** you **doing** anything this afternoon?",
              ru: "Что ты *делаешь* (будешь делать) сегодня днем ?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Потренируйтесь в употреблении <strong>Present Continuous</strong> для выражения значения
          будущего времени. Переведите на английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Завтра я *отправлю* (это) письмо.",
              en: "{{I am sending the letter tomorrow.}}",
            },
            {
              ru: "Через час я *поеду* поездом в Киев.",
              en: "{{I am taking a train to Kiev in an hour.}}",
            },
            {
              ru: "Я *встречусь* с ней в восемь.",
              en: "{{I'm meeting her at eight.}}",
            },
            {
              ru: "Сегодня вечером я *буду преподавать.*",
              en: "{{I am teaching tonight.}}",
            },
            {
              ru: "Он *проведет* вечер один.",
              en: "{{He is spending the evening alone.}}",
            },
            {
              ru: "Рабочие *встретятся* на следующей неделе.",
              en: "{{The labourers are meeting next week.}}",
            },
            {
              ru: "Он сказал своей жене, что *приведёт* вечером друга.",
              en: "{{He has told his wife that he is bringing a friend tonight.}}",
            },
            {
              ru: "Мы *поедем* в Англию в следующем месяце.",
              en: "{{We are leaving for England next month.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Поработаем с новыми глаголами. Познакомьтесь с их тремя основными формами и значением. Все
          они правильные:
        </p>
        <VocabList
          items={[
            { en: "to sow — sowed — sown", ru: "сеять" },
            { en: "to store — stored — stored", ru: "хранить на складе, складировать" },
            { en: "to harvest — harvested — harvested", ru: "собирать, убирать (урожай)" },
            { en: "to graze — grazed — grazed", ru: "пасти(сь)" },
            { en: "to milk — milked — milked", ru: "доить" },
            { en: "to fail — failed — failed", ru: "не удаваться, не сбываться" },
          ]}
        />
      </Group>
      <Group>
        <p>Употребим их в предложениях. Читайте вслух и следите за их переводом:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "Have you **sown** the wheat yet?", ru: "Ты уже посеял пшеницу?" },
            {
              en: "They **stored** the crop in their barns.",
              ru: "Они складировали урожай в амбарах.",
            },
            {
              en: "We have **harvested** all our corn.",
              ru: "Мы собрали весь наш урожай.",
            },
            {
              en: "The cows **grazed** in the pastures every summer.",
              ru: "Коровы паслись на пастбище каждое лето.",
            },
            {
              en: "You haven't **milked** the cows yet.",
              ru: "Ты ещё не подоила коров.",
            },
            {
              en: "Unfortunately the crop **failed** that year.",
              ru: "В том году урожай, к сожалению, не удался.",
            },
            {
              en: "They **sowed** from morning till night.",
              ru: "Они сеяли с утра до вечера.",
            },
            {
              en: "Where have you **stored** the abundant crop?",
              ru: "Где вы складировали (этот) богатый урожай?",
            },
            {
              en: "They **harvested** the rye before the wheat.",
              ru: "Они убрали рожь перед пшеницей.",
            },
            {
              en: "The cows have **grazed** here for months.",
              ru: "Коровы паслись здесь месяцами.",
            },
            {
              en: "He **milked** the cows at six in the morning.",
              ru: "Он подоил коров в шесть утра.",
            },
            { en: "The crop has **failed** again.", ru: "Урожай снова не удался." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Потренируйтесь в употреблении форм новых глаголов. Заполните пропуски в английских
          предложениях. Не забывайте о работе над произношением:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Вы в этом году *собрали* много ржи?",
              en: "Have you {{harvested}} much rye this year?",
            },
            {
              ru: "Они *доили* коров (очень) регулярно.",
              en: "They {{milked}} the cows very regularly.",
            },
            {
              ru: "Ему *не удалось* вернуться вовремя.",
              en: "He has {{failed}} to return in time.",
            },
            {
              ru: "Мы вчера *сеяли* ячмень.",
              en: "We {{sowed}} the barley yesterday.",
            },
            {
              ru: "Вы *складировали* это в амбаре?",
              en: "Have you {{stored}} it in a barn?",
            },
            {
              ru: "Коровы всегда спокойно *паслись* у реки.",
              en: "The cows always {{grazed}} quietly near the river.",
            },
            {
              ru: "Они почти ничего *не собрали* в том году.",
              en: "They hardly {{harvested}} anything that year.",
            },
            {
              ru: "Он *доил* меньше коров, чем я (доил).",
              en: "He {{milked}} fewer cows than I did.",
            },
            {
              ru: "В то жаркое лето урожай *не удался.*",
              en: "The crop {{failed}} that hot summer.",
            },
            {
              ru: "Вы *посеяли* такие же зерновые, как и в прошлом году?",
              en: "Have you {{sown}} the same kind of corn as last year?",
            },
            {
              ru: "Он *хранил* книги в своей собственной комнате.",
              en: "He {{stored}} the books in his own room.",
            },
            {
              ru: "Коровы всегда *паслись* здесь?",
              en: "Have the cows always {{grazed}} here?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Ещё раз повторите три формы новых глаголов:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "пасти(сь)", en: "{{to graze}} — {{grazed}} — {{grazed}}" },
            {
              ru: "не удаваться, не сбываться",
              en: "{{to fail}} — {{failed}} — {{failed}}",
            },
            {
              ru: "собирать (урожай)",
              en: "{{to harvest}} — {{harvested}} — {{harvested}}",
            },
            { ru: "сеять", en: "{{to sow}} — {{sowed}} — {{sown}}" },
            { ru: "доить", en: "{{to milk}} — {{milked}} — {{milked}}" },
            {
              ru: "складировать, складывать",
              en: "{{to store}} — {{stored}} — {{stored}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>В конце этого урока мы снова вернёмся к конструкции настоящего длительного времени.</p>
        <p>
          <em>
            <strong>Present Continuous Tense</strong> используется также для выражения
            эмоционального отношения (например, раздражения) к действию или событию.
          </em>
        </p>
        <p>Проследите это на примерах:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He **is** always **forbidding** me meetings!",
              ru: "Он всегда запрещает мне всякие собрания!",
            },
            {
              en: "She **is** always **smoking** those cigarettes.",
              ru: "Вечно она курит те сигареты.",
            },
            {
              en: "They **are** always **talking** about horses!",
              ru: "Вечно они говорят о лошадях!",
            },
            {
              en: "He **is** always **waiting** for friends who never come!",
              ru: "Он всегда ждёт друзей, которые никогда не приходят!",
            },
            { en: "Why **are** we **stopping**?", ru: "Ну почему мы останавливаемся?" },
          ]}
        />
      </Group>
    </>
  );
}
