import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson17Part2() {
  return (
    <>
      <h2>УРОК 17. ЧАСТЬ ВТОРАЯ</h2>
      <Group>
        <p>
          Перед Вами новые слова на тему "Магазин. Покупки". Читайте их вслух, отрабатывая
          произношение и стараясь запомнить перевод:
        </p>
        <VocabList
          items={[
            { en: "trolley", ru: "тележка для покупок" },
            { en: "customer", ru: "клиент, покупатель" },
            { en: "shop assistant", ru: "продавец" },
            { en: "receipt", ru: "квитанция" },
            { en: "shopping list", ru: "список покупок" },
            { en: "cash desk", ru: "касса" },
            { en: "shop window", ru: "витрина" },
            { en: "exit", ru: "выход" },
            { en: "bargain", ru: "выгодная, дешёвая покупка, сделка" },
            { en: "discount", ru: "скидка" },
            { en: "sales", ru: "распродажа" },
            { en: "shopping bag", ru: "сумка для покупок" },
          ]}
        />
      </Group>
      <Group>
        <p>Поупражняемся в другой последовательности:</p>
        <VocabList
          items={[
            { en: "shopping list", ru: "список покупок" },
            { en: "shop window", ru: "витрина" },
            { en: "sales", ru: "распродажа" },
            { en: "exit", ru: "выход" },
            { en: "bargain", ru: "выгодная, дешёвая покупка, сделка" },
            { en: "shopping bag", ru: "сумка для покупок" },
            { en: "discount", ru: "скидка" },
            { en: "receipt", ru: "квитанция" },
            { en: "customer", ru: "клиент, покупатель" },
            { en: "shop assistant", ru: "продавец" },
            { en: "cash desk", ru: "касса" },
            { en: "trolley", ru: "тележка для покупок" },
          ]}
        />
      </Group>
      <Group>
        <p>
          А теперь рассмотрим употребление новых слов в предложениях. Читайте их вслух, стараясь
          запомнить русский перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "We pay at the cash desk.", ru: "Мы платим в кассу." },
            {
              en: "How much discount do I get?",
              ru: "Какую скидку я получаю? (досл.: Сколько скидки я получаю?)",
            },
            { en: "I’ve lost my shopping list.", ru: "Я потерял свой список покупок." },
            { en: "There are many customers.", ru: "(Есть) много покупателей." },
            { en: "When do the sales begin?", ru: "Когда начинается распродажа?" },
            { en: "My shopping bag is full.", ru: "Моя сумка для покупок полная." },
            { en: "We look at the shop windows.", ru: "Мы смотрим на витрины." },
            { en: "Have you taken a trolley yet?", ru: "Ты уже взял тележку?" },
            { en: "She’s looking for bargains.", ru: "Она ищет дешёвые товары." },
            { en: "How many shop assistants are there?", ru: "Сколько там продавцов?" },
            { en: "We cannot find the exit.", ru: "Мы не можем найти выход." },
            { en: "Have you got a receipt?", ru: "Ты получил квитанцию?" },
          ]}
        />
      </Group>
      <Group>
        <p>Самостоятельно поработайте со словами. Заполните пропуски в английских предложениях.</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Касс достаточно?", en: "Are there enough {{cash desks}}?" },
            { ru: "Я люблю распродажи.", en: "I like {{sales}}." },
            { ru: "Моя тележка уже полная.", en: "My {{trolley}} is already full." },
            {
              ru: "У меня только одна сумка для покупок.",
              en: "I have only one {{shopping bag}}.",
            },
            { ru: "Там четыре выхода.", en: "There are four {{exits}} there." },
            { ru: "Это милая продавщица.", en: "This is a nice {{shop assistant}}." },
            {
              ru: "Многие клиенты уже выходят.",
              en: "Many {{customers}} are already leaving.",
            },
            { ru: "Он потерял свою квитанцию.", en: "He has lost his {{receipt}}." },
            {
              ru: "Ты сделал список покупок?",
              en: "Have you made a {{shopping list}}?",
            },
            {
              ru: "На витрине красивое радио.",
              en: "There is a nice radio in the {{shop window}}.",
            },
            { ru: "Мы даём большие скидки.", en: "We give large {{discounts}}." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь Вы должны легко выполнить следующее упражнение. Переведите с русского на
          английский:
        </p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "дешёвая покупка, сделка", en: "{{bargain}}" },
            { ru: "сумка для покупок", en: "{{shopping bag}}" },
            { ru: "витрина", en: "{{shop window}}" },
            { ru: "продавец", en: "{{shop assistant}}" },
            { ru: "выход", en: "{{exit}}" },
            { ru: "список покупок", en: "{{shopping list}}" },
            { ru: "скидка", en: "{{discount}}" },
            { ru: "тележка для покупок", en: "{{trolley}}" },
            { ru: "распродажа", en: "{{sales}}" },
            { ru: "клиент, покупатель", en: "{{customer}}" },
            { ru: "квитанция", en: "{{receipt}}" },
            { ru: "касса", en: "{{cash desk}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Мы уже знаем, что прилагательное в английском языке не изменяется по лицам и числам. Оно
          не изменяется также в зависимости от функции и места в предложении, например:
        </p>
        <p>
          my <strong>new</strong> suit — My suit is <strong>new</strong>.<br />
          these <strong>new</strong> suits — These suits are <strong>new</strong>.<br />
          two <strong>new</strong> skirts — Those two skirts are <strong>new</strong>.
        </p>
      </Group>
      <Group>
        <p>Форма прилагательного может изменяться только при образовании степеней сравнения:</p>
        <p>
          new — newer — the newest
          <br />
          новый — новее — новейший
        </p>
        <p>Прилагательное в английском языке является неизменяемой частью речи.</p>
      </Group>
      <Group>
        <p>Выучим новые слова. Читайте вслух и запоминайте их русское значение:</p>
        <VocabList
          items={[
            { en: "same", ru: "тот самый, такой же" },
            { en: "important", ru: "важный" },
            { en: "satisfied", ru: "довольный" },
            { en: "hardly", ru: "едва, лишь" },
            { en: "true", ru: "настоящий" },
            { en: "even", ru: "даже" },
            { en: "how much", ru: "сколько, как много" },
            { en: "How much is...?", ru: "Сколько стоит...?" },
            { en: "cash", ru: "наличные" },
            { en: "unskilled", ru: "неквалифицированный" },
            { en: "hardly any", ru: "почти нет" },
            { en: "hardly ever", ru: "едва ли когда-нибудь, редко" },
            { en: "useful", ru: "полезный, пригодный" },
          ]}
        />
      </Group>
      <Group>
        <p>И ещё раз поупражняемся в произношении:</p>
        <VocabList
          items={[
            { en: "true", ru: "настоящий" },
            { en: "unskilled", ru: "неквалифицированный" },
            { en: "hardly ever", ru: "едва ли когда-нибудь, редко" },
            { en: "same", ru: "тот самый, такой же" },
            { en: "cash", ru: "наличные" },
            { en: "useful", ru: "полезный, пригодный" },
            { en: "important", ru: "важный" },
            { en: "hardly any", ru: "почти нет" },
            { en: "satisfied", ru: "довольный" },
            { en: "even", ru: "даже" },
            { en: "hardly", ru: "едва, лишь" },
            { en: "how much", ru: "сколько" },
            { en: "How much is...?", ru: "Сколько стоит...?" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь употребим новые слова в предложениях. Читайте вслух английские предложения и
          следите за их переводом на русский язык:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "This is the same car.", ru: "Это тот же автомобиль." },
            { en: "How much is this clock?", ru: "Сколько стоят эти часы?" },
            { en: "How much do you want to pay?", ru: "Сколько ты хочешь заплатить?" },
            { en: "Is that customer satisfied?", ru: "Тот покупатель доволен?" },
            {
              en: "I was hardly ever in this shop.",
              ru: "Я почти никогда не бывал в этом магазине.",
            },
            { en: "Is that story true?", ru: "Та история правдива?" },
            {
              en: "He always buys useful things.",
              ru: "Он всегда покупает полезные вещи.",
            },
            { en: "That is not important.", ru: "Это неважно." },
            { en: "There is hardly any salt.", ru: "Здесь почти нет соли." },
            { en: "This is even cheaper.", ru: "Это даже дешевле." },
            { en: "You have to pay cash.", ru: "Ты должен заплатить наличными." },
            {
              en: "Are shop assistants unskilled?",
              ru: "Продавцы неквалифицированные?",
            },
            { en: "I have hardly enough money.", ru: "У меня едва хватает денег." },
          ]}
        />
      </Group>
      <Group>
        <p>
          В следующем упражнении заполните пропуски в английских предложениях. Прочтите предложения
          вслух:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Ты довольна своей работой?",
              en: "Are you {{satisfied}} with your job?",
            },
            {
              ru: "Каждый говорит, что это правда.",
              en: "Everybody says it is {{true}}.",
            },
            { ru: "Мы получаем ту же зарплату.", en: "We earn the {{same}} wages." },
            {
              ru: "Сколько стоит этот велосипед?",
              en: "{{How much is}} this bicycle?",
            },
            { ru: "Он был даже уволен с работы.", en: "He was {{even}} fired." },
            {
              ru: "Они неквалифицированные рабочие.",
              en: "They are {{unskilled}} labourers.",
            },
            { ru: "Мы всегда платим наличными.", en: "We always pay {{cash}}." },
            { ru: "Это важно обсудить.", en: "It is {{important to negotiate}}." },
            { ru: "Она едва говорила.", en: "She {{hardly spoke}}." },
            {
              ru: "Я почти никогда не хожу на матчи.",
              en: "I {{hardly ever}} go to matches.",
            },
            { ru: "Календарь полезная вещь?", en: "Is a calendar a {{useful}} thing?" },
            {
              ru: "Вряд ли у них есть какие-либо книги.",
              en: "They have {{hardly any}} books.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Запомнили ли Вы новые слова? Проверим:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "почти нет", en: "{{hardly any}}" },
            { ru: "полезный, пригодный", en: "{{useful}}" },
            { ru: "важный", en: "{{important}}" },
            { ru: "едва, лишь", en: "{{hardly}}" },
            { ru: "неквалифицированный", en: "{{unskilled}}" },
            { ru: "едва ли, когда-нибудь, редко", en: "{{hardly ever}}" },
            { ru: "тот самый, такой же", en: "{{same}}" },
            { ru: "довольный", en: "{{satisfied}}" },
            { ru: "Сколько стоит...?", en: "{{How much is...?}}" },
            { ru: "сколько", en: "{{how much}}" },
            { ru: "настоящий", en: "{{true}}" },
            { ru: "даже", en: "{{even}}" },
            { ru: "наличные", en: "{{cash}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Наречие определяет действие, выраженное глаголом, и обозначает обстоятельства, при
            которых совершается действие; отвечает на вопросы: где? когда? куда? откуда? почему?
            зачем? и как?; в предложении наречие чаще всего относится к глаголу и является
            обстоятельством.
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[{ en: "He walks quickly.", ru: "Он быстро ходит. (ходит как? быстро)" }]}
        />
        <p>
          <em>
            Наречие может также относиться к прилагательному, причастию или другому наречию,
            указывая на их признаки:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "She is a very good teacher.",
              ru: "Она очень хороший преподаватель. (хороший в какой степени? очень)",
            },
            {
              en: "He speaks English quite well.",
              ru: "Он говорит по-английски довольно хорошо. (хорошо как? довольно)",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Как правило, наречие образуется путем добавления суффикса -ly к прилагательному,
            причастию или существительному, например:
          </em>
        </p>
        <p>
          beautiful (прил.) — beautifully — прекрасный — прекрасно
          <br />
          loving (причаст.) — lovingly — любящий — с любовью
          <br />
          week (сущ.) — weekly — неделя — еженедельно
        </p>
      </Group>
      <Group>
        <p>А вот примеры предложений с употреблением наречий:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "He drives badly.", ru: "Он плохо водит машину." },
            { en: "She did it nicely.", ru: "Она мило это сделала." },
            { en: "I can do it easily.", ru: "Я могу это легко сделать." },
            { en: "It happens daily.", ru: "Это случается ежедневно." },
            { en: "He fully understands me.", ru: "Он полностью меня понимает." },
            {
              en: "I will do it gladly.",
              ru: "Я сделаю это с радостью (досл.: радостно).",
            },
            { en: "She sang beautifully.", ru: "Она прекрасно пела." },
            { en: "The sky was strangely dark.", ru: "Небо было удивительно тёмным." },
            { en: "This woman is widely known.", ru: "Эта женщина широко известна." },
            { en: "They are truly great.", ru: "Они действительно большие." },
          ]}
        />
      </Group>
      <Group>
        <p>Перейдем теперь к трём основным формам следующих правильных глаголов:</p>
        <table>
          <tbody>
            <tr>
              <td>to serve — служить, обслуживать</td>
              <td>served</td>
              <td>served</td>
            </tr>
            <tr>
              <td>to wrap (up) — паковать</td>
              <td>wrapped</td>
              <td>wrapped</td>
            </tr>
            <tr>
              <td>to deliver — доставлять</td>
              <td>delivered</td>
              <td>delivered</td>
            </tr>
            <tr>
              <td>to stock — иметь в наличии (напр.: на складе)</td>
              <td>stocked</td>
              <td>stocked</td>
            </tr>
            <tr>
              <td>to start — начинать, стартовать</td>
              <td>started</td>
              <td>started</td>
            </tr>
            <tr>
              <td>to support — поддерживать</td>
              <td>supported</td>
              <td>supported</td>
            </tr>
          </tbody>
        </table>
      </Group>
      <Group>
        <p>
          Используем эти глаголы в предложениях. Читайте их вслух, одновременно обращая внимание на
          русский перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "Did he serve you badly?", ru: "Он плохо тебя обслужил?" },
            { en: "I have wrapped it up.", ru: "Я это упаковал." },
            { en: "It will be delivered.", ru: "Это будет доставлено." },
            {
              en: "We have never stocked it.",
              ru: "У нас никогда не было этого на складе.",
            },
            { en: "The sales started yesterday.", ru: "Распродажа началась вчера." },
            { en: "They supported him gladly.", ru: "Они охотно его поддержали." },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Неопределенное местоимение <strong>somebody</strong> - кто-то, как правило,
            употребляется в утвердительных предложениях, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[{ en: "Somebody will buy it.", ru: "Кто-нибудь купит это." }]}
        />
        <p>
          <em>
            В вопросительных и отрицательных предложениях в том же значении обычно употребляется
            местоимение <strong>anybody</strong>, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "Will anybody buy it?", ru: "Это кто-нибудь купит?" },
            {
              en: "There isn’t anybody who will buy it.",
              ru: "Нет никого, кто это купит.",
            },
          ]}
        />
        <p>
          <em>
            Как видите, сочетание <strong>not anybody</strong> означает никто. В английском языке
            его часто заменяют словом <strong>nobody</strong>, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "There is nobody who will buy it.",
              ru: "Нет никого, кто это купит.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          С подобной ситуацией мы встречаемся также в случае с уже известным нам местоимением{" "}
          <strong>something</strong>.
        </p>
        <p>
          <em>
            Неопределенное местоимение <strong>something</strong> - что-то, кое-что, нечто,
            что-нибудь обычно употребляется в утвердительных предложениях, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "There is something I want to tell you.",
              ru: "Есть что-то, что я хочу тебе рассказать.",
            },
          ]}
        />
        <p>
          <em>
            В вопросительных и отрицательных предложениях обычно употребляется местоимение{" "}
            <strong>anything</strong>, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Is there anything I can do for you?",
              ru: "Есть что-то, что я могу для тебя сделать?",
            },
            {
              en: "There isn’t anything you can do.",
              ru: "Нет ничего, что ты можешь сделать.",
            },
          ]}
        />
        <p>
          <em>
            Как видите, сочетание <strong>not anything</strong> означает ничего. Оно часто
            заменяется словом <strong>nothing</strong>, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "There is nothing you can do.",
              ru: "Нет ничего, что ты можешь сделать.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>В конце этой части урока вернемся к наречиям.</p>
        <p>
          <em>При образовании наречий происходят следующие изменения на письме:</em>
        </p>
        <p>а) к прилагательным, оканчивающимся на -ll, добавляется только -y, например:</p>
        <p>full — полный — fully — вполне, полностью</p>
        <p>б) окончание -le, перед которым стоит согласная, заменяется на -ly, например:</p>
        <p>simple — простой — simply — просто</p>
        <p>в) немое -e иногда опускается, например:</p>
        <p>true — правдивый — truly — правдиво</p>
        <p>
          г) некоторые односложные слова, заканчивающиеся на -y, меняют это окончание на -i
          перед добавлением -ly, например:
        </p>
        <p>day — день — daily — ежедневно</p>
        <p>
          д) такое же изменение происходит и в случае с многосложными прилагательными,
          заканчивающимися на -y, например:
        </p>
        <p>easy — легкий — easily — легко</p>
      </Group>
      <Group>
        <p>
          Последнее упражнение 17 урока обобщает новый грамматический материал. Перед тем, как
          выполнить его, повторите пройденные грамматические правила. Переведите с русского на
          английский:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Окрестности были прекрасны.",
              en: "{{The surroundings were beautiful.}}",
            },
            { ru: "Содержимое было съедено.", en: "{{The contents were eaten.}}" },
            {
              ru: "Были там какие-нибудь коллеги?",
              en: "{{Were there any colleagues?}}",
            },
            {
              ru: "Пятеро рабочих были уволены.",
              en: "{{Five labourers were fired.}}",
            },
            { ru: "Ты что-то видел?", en: "{{Have you seen anything?}}" },
            {
              ru: "Дешёвые покупки упаковывают.",
              en: "{{The cheap bargains are wrapped.}}",
            },
            {
              ru: "Деньги были заработаны легко.",
              en: "{{The money was earned easily.}}",
            },
            { ru: "Едва ли есть забастовки.", en: "{{There are hardly any strikes.}}" },
            {
              ru: "Эти вещи доставляются каждый день.",
              en: "{{These things are delivered daily.}}",
            },
            { ru: "Это может быть сделано просто.", en: "{{It can be done simply.}}" },
            {
              ru: "Ты ничего не купил.",
              en: "{{You haven’t bought anything. (You have bought nothing).}}",
            },
            {
              ru: "Тележка для покупок очень полезна.",
              en: "{{A trolley is very useful.}}",
            },
            { ru: "Работа была выполнена плохо.", en: "{{The work was done badly.}}" },
            { ru: "Работа была востребована?", en: "{{Was the job applied for?}}" },
            { ru: "Клиенты обслуживаются.", en: "{{The customers are served.}}" },
            {
              ru: "Я редко плачу наличными. (досл.: едва ли когда-нибудь)",
              en: "{{I hardly ever pay cash.}}",
            },
            {
              ru: "Это было прекрасно упаковано.",
              en: "{{It has been beautifully wrapped up.}}",
            },
            {
              ru: "Мы были поддержаны профсоюзами.",
              en: "{{We were supported by the trade unions.}}",
            },
            { ru: "Они сделали это с радостью.", en: "{{They did it gladly.}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Закончим урок уже известными Вам упражнениями на произношение. Читайте вслух построчно:
        </p>
        <p>
          wrap — cash — cat — hat
          <br />
          trolley — stock — job — clock — shop
          <br />
          true — blue — do — too — shoe
          <br />
          sales — day — pay — wages — say.
        </p>
      </Group>
    </>
  );
}
