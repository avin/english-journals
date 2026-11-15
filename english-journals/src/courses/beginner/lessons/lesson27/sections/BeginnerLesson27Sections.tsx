import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson27Part1() {
  return (
    <>
      <h2>УРОК 27. ЧАСТЬ ПЕРВАЯ</h2>
      <Group>
        <p>
          Этот урок мы посвящаем юридической теме. Познакомьтесь с новой группой существительных:
        </p>
        <VocabList
          items={[
            { en: "law", ru: "право, закон" },
            { en: "crime", ru: "преступление" },
            { en: "criminal", ru: "преступник" },
            { en: "fine", ru: "штраф" },
            { en: "pickpocket", ru: "карманный вор, карманник" },
            { en: "burglar", ru: "взломщик" },
            { en: "burglary", ru: "взлом" },
            { en: "thief", ru: "вор" },
            { en: "theft", ru: "воровство, кража" },
            { en: "robbery", ru: "разбой, грабёж" },
            { en: "shoplifter", ru: "магазинный вор" },
            { en: "prisoner", ru: "заключенный, узник, арестант" },
          ]}
        />
      </Group>
      <Group>
        <p>Повторите слова в другой последовательности, продолжая работать над произношением:</p>
        <VocabList
          items={[
            { en: "shoplifter", ru: "магазинный вор" },
            { en: "thief", ru: "вор" },
            { en: "law", ru: "право, закон" },
            { en: "fine", ru: "штраф" },
            { en: "pickpocket", ru: "карманный вор, карманник" },
            { en: "robbery", ru: "разбой, грабёж" },
            { en: "prisoner", ru: "заключенный, узник, арестант" },
            { en: "crime", ru: "преступление" },
            { en: "theft", ru: "воровство, кража" },
            { en: "burglary", ru: "взлом" },
            { en: "criminal", ru: "преступник" },
            { en: "burglar", ru: "взломщик" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь рассмотрим их употребление в предложениях. Прочитайте вслух английские примеры и
          проследите за их русским переводом:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The **law** forbids some things.",
              ru: "Закон запрещает некоторые вещи.",
            },
            {
              en: "Killing a person is a **crime**.",
              ru: "Убийство человека - преступление.",
            },
            {
              en: "A **criminal** does things that are forbidden.",
              ru: "Преступник совершает поступки, которые запрещены.",
            },
            {
              en: "You sometimes pay a **fine** for doing a forbidden thing.",
              ru: "Иногда ты платишь штраф за совершение запрещённой вещи.",
            },
            {
              en: "**Pickpockets** want to steal your purse.",
              ru: "Карманные воры хотят украсть твой кошелёк.",
            },
            {
              en: "A **burglar** enters your house to steal things.",
              ru: "Взломщик входит в твой дом, чтобы украсть вещи.",
            },
            {
              en: "There are many **burglaries** every day.",
              ru: "Каждый день (происходит) много взломов.",
            },
            { en: "A **thief** steals.", ru: "Вор крадёт." },
            {
              en: "There are more and more **robberies**.",
              ru: "(Случается) Всё больше и больше грабежей.",
            },
            {
              en: "**Theft** is stealing other people’s things.",
              ru: "Воровство - это кража вещей других людей.",
            },
            {
              en: "**Shoplifters** take things in shops without paying for them.",
              ru: "Магазинные воры берут вещи в магазине без платы за них.",
            },
            {
              en: "A **prisoner** has been caught by the police.",
              ru: "Заключенный был пойман полицией.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь самостоятельно поработайте с новыми словами: заполните пропуски в английских
          предложениях:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Многие преступники не в тюрьме.",
              en: "Many {{criminals}} are not in prison.",
            },
            { ru: "Воры обычно хитры.", en: "{{Thieves}} are usually smart." },
            {
              ru: "Кража автомобиля серьёзное преступление?",
              en: "Is car {{theft}} a serious {{crime}}?",
            },
            {
              ru: "Карманные воры должны действовать быстро.",
              en: "{{Pickpockets}} have to be very fast.",
            },
            {
              ru: "Взломщик сломал ногу в нашем доме.",
              en: "The {{burglar}} broke a leg in our house.",
            },
            {
              ru: "Вчера был совершен грабёж возле почты.",
              en: "There was a {{robbery}} near the post office yesterday.",
            },
            { ru: "Когда был тот взлом?", en: "When was that {{burglary}}?" },
            {
              ru: "Заключенные провели долгое время в тюрьме.",
              en: "The {{prisoners}} spent a long time in prison.",
            },
            {
              ru: "Это противоправно (незаконно)?",
              en: "Is this against the {{law}}?",
            },
            { ru: "Нам пришлось заплатить штраф.", en: "We had to pay a {{fine}}." },
            {
              ru: "Магазинного вора схватили, когда он выходил из магазина.",
              en: "The {{shoplifter}} was caught when he was leaving the shop.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Конечно, Вам уже удастся перевести новые слова с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "штраф", en: "{{fine}}" },
            { ru: "кража", en: "{{theft}}" },
            { ru: "заключенный, узник", en: "{{prisoner}}" },
            { ru: "магазинный вор", en: "{{shoplifter}}" },
            { ru: "преступник", en: "{{criminal}}" },
            { ru: "взлом", en: "{{burglary}}" },
            { ru: "разбой", en: "{{robbery}}" },
            { ru: "взломщик", en: "{{burglar}}" },
            { ru: "право, закон", en: "{{law}}" },
            { ru: "вор", en: "{{thief}}" },
            { ru: "карманный вор", en: "{{pickpocket}}" },
            { ru: "преступление", en: "{{crime}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь займёмся новой грамматической формой глаголов - их употреблением в{" "}
          <strong>прошедшем завершённом времени (Past Perfect Tense).</strong>
        </p>
        <p>
          <em>В прошедшем завершённом времени используется конструкция:</em>
        </p>
        <p>
          вспомогательный глагол <strong>to have</strong> (в прош. вр. <strong>had</strong>) + форма
          причастия прошедшего времени смыслового глагола
        </p>
        <p>
          Например:
          <br />
          <strong>
            I had written
            <br />
            he / she / it had written
            <br />
            we / you / they had written
          </strong>
        </p>
      </Group>
      <Group>
        <p>
          <em>
            Употребление прошедшего завершённого времени с определённой точки зрения приближено к
            употреблению настоящего завершённого времени (см.: повторение на стр. 3).
          </em>
        </p>
        <p>
          <em>
            Прошедшее завершённое время служит, помимо прочего, для обозначения действия, которое
            произошло в прошлом до последующего действия (момента) в прошлом, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I **had known** him for six years when he died.",
              ru: "Я *знал* его в течение уже шести лет, когда он умер.",
            },
            {
              en: "He **had worked** for an hour when it got too dark.",
              ru: "Он уже час *работал*, когда стемнело.",
            },
            {
              en: "When I entered they **had waited** for me for hours.",
              ru: "Когда я вошел, они *ждали* меня уже несколько часов.",
            },
            {
              en: "When she left it **had rained** for days.",
              ru: "Когда она уезжала, дождь *шел* уже несколько дней.",
            },
            {
              en: "Last month he **had lived** here for ten years.",
              ru: "В прошлом месяце исполнилось 10 лет с тех пор, как он *живет* здесь.",
            },
            {
              en: "I told him that we **had always used** those tools.",
              ru: "Я сказал ему, что мы всегда *использовали* те инструменты.",
            },
          ]}
        />
        <p>
          Подобно тому, как и в настоящем завершённом времени, в <strong>Past Perfect</strong> мы
          часто используем при переводе слово <em>уже</em>, например:
          <br />I <strong>had known</strong> him for six years when he died. — Я <em>знал</em> его в
          течение <em>уже</em> шести лет, когда он умер.
        </p>
      </Group>
      <Group>
        <p>
          Заполните пропуски в английских предложениях соответствующей формой глагола в{" "}
          <strong>Present Perfect</strong> или в <strong>Past Perfect:</strong>
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Родители Анны живут в Нью-Йорке (уже) с 1952 года.",
              en: "Anna’s parents {{have lived}} in New York since 1952.",
            },
            {
              ru: "На прошлой неделе исполнилось пять лет, как мы знали её (досл.: мы знали её (уже) 5 лет).",
              en: "Last week we {{had known}} her for five years.",
            },
            {
              ru: "Вчера исполнилась (досл.: была) неделя, как мы посадили картофель.",
              en: "Yesterday it {{had been}} a week since we planted potatoes.",
            },
            {
              ru: "Когда она вошла, мы разговаривали уже час.",
              en: "When she entered we {{had talked}} for an hour.",
            },
            {
              ru: "Она курит уже очень долгое время.",
              en: "She {{has smoked}} for a very long time.",
            },
            {
              ru: "В прошлом месяце исполнилось 25 лет, как Джон работал в этом офисе.",
              en: "Last month John {{had worked}} at this office for 25 years.",
            },
            {
              ru: "Я устал, потому что (уже) четыре часа веду машину.",
              en: "I'm tired because I {{have driven}} for four hours.",
            },
            {
              ru: "Когда её позвали, она (уже) прождала всё утро.",
              en: "When she was called she {{had waited}} all morning.",
            },
            {
              ru: "Его спросили, как долго он (уже) использует эту комнату.",
              en: "He was asked how long he {{had used}} that room.",
            },
            {
              ru: "Мы всегда их поддерживали.",
              en: "We {{have always}} {{supported}} them.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Переходим к группе новых слов. Читайте вслух и старайтесь запомнить их русское значение:
        </p>
        <VocabList
          items={[
            { en: "beware of", ru: "беречь(ся), остерегать(ся); Внимание! Осторожно!" },
            { en: "innocent", ru: "невиновный" },
            { en: "guilty", ru: "виновный" },
            { en: "obviously", ru: "очевидно, явно" },
            { en: "outrageous", ru: "1) неистовый; 2) оскорбительный, возмутительный" },
            { en: "brutal", ru: "жестокий" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Понаблюдайте за их употреблением в предложениях. При чтении четко произносите слова и
          следите за их переводом:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "**Beware of** pickpockets!", ru: "Берегись карманных воров!" },
            {
              en: "Are you sure he is **innocent**?",
              ru: "Ты уверен, что он невиновен?",
            },
            {
              en: "I think this prisoner is **guilty**.",
              ru: "Я думаю, что этот заключенный виновен.",
            },
            {
              en: "They have **obviously** not seen the crime.",
              ru: "Они явно не видели преступления.",
            },
            { en: "This is an **outrageous** theft.", ru: "Это скандальная кража." },
            {
              en: "The woman was **brutally** killed.",
              ru: "(Эта) Женщина была жестоко убита.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          И снова самостоятельно заполните пропуски в английских предложениях соответствующими
          новыми словами:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Ты слышала когда-нибудь о таком скандальном преступлении?",
              en: "Have you ever heard of such an {{outrageous}} crime?",
            },
            {
              ru: "Возможно ли, что она виновна?",
              en: "Is it possible that she is {{guilty}}?",
            },
            { ru: "Осторожно, злая собака!", en: "{{Beware}} of the dog!" },
            {
              ru: "Мужчина, казалось, был невиновен.",
              en: "The man seemed to be {{innocent}}.",
            },
            {
              ru: "Они явно слышали новости.",
              en: "They have {{obviously}} heard the news.",
            },
            {
              ru: "О жестоких преступлениях регулярно сообщается в новостях.",
              en: "{{Brutal}} crimes are regularly in the news.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Чтобы лучше запомнить новые слова, выполните их перевод с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "невиновный", en: "{{innocent}}" },
            { ru: "очевидно", en: "{{obviously}}" },
            { ru: "беречь(ся); Внимание!", en: "{{beware of}}" },
            { ru: "ужасный", en: "{{brutal}}" },
            { ru: "виновный", en: "{{guilty}}" },
            { ru: "скандальный, возмутительный", en: "{{outrageous}}" },
          ]}
        />
      </Group>
      <Group>
        <p>Вернёмся к грамматике.</p>
        <p>
          <em>
            Прошедшее завершённое время употребляется также для выражения действия, которое
            произошло раньше другого действия в прошлом, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "When I entered the room I saw that my pen **had fallen** from the table.",
              ru: "Когда я вошел в комнату, я увидел, что моя ручка *упала* со стола.",
            },
            {
              en: "When she looked out of the window she saw that it **had snowed**.",
              ru: "Когда она выглянула из окна, то увидела, что *выпал* снег.",
            },
            {
              en: "He told me that he **had not seen** the film.",
              ru: "Он сказал мне, что *не видел* (этого) фильма.",
            },
            {
              en: "Later I did not remember how much **I had sold**.",
              ru: "Позже я не помнил, сколько *продал*.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Сделайте выбор между настоящим и прошедшим завершённым временем в английских предложениях:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Когда они проснулись, дождь перестал идти.",
              en: "When they woke up the rain {{had stopped}}.",
            },
            { ru: "Он потерял все свои деньги.", en: "He {{has lost}} all his money." },
            {
              ru: "Мы увидели, что они съели все яблоки.",
              en: "We saw that they {{had eaten}} all the apples.",
            },
            {
              ru: "Было очевидно, что она ещё не написала письмо.",
              en: "It was obvious that she {{had}} not yet {{written}} the letter.",
            },
            {
              ru: "Когда они перестали работать, солнце ещё не зашло.",
              en: "When they stopped working the sun {{had}} not {{set}} yet.",
            },
            {
              ru: "В шесть часов они уже истратили свои деньги.",
              en: "At six o’clock they {{had spent}} their money.",
            },
            { ru: "Ты выключил радио?", en: "{{Have}} you {{turned}} off the radio?" },
            {
              ru: "Когда мы вернулись, они (уже) выкопали картофель.",
              en: "When we returned they {{had dug}} the potatoes.",
            },
            {
              ru: "Что Вы посеяли на том поле?",
              en: "What {{have}} you {{sown}} in that field?",
            },
            {
              ru: "Когда они пришли, мы уже разлили кофе.",
              en: "When they arrived we {{had}} already {{poured}} out the coffee.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Перед Вами новые глаголы (все они правильные), касающиеся юридической темы. Представим их
          в трёх основных формах:
        </p>
        <VocabList
          items={[
            { en: "to commit — committed — committed", ru: "совершать (преступление)" },
            { en: "to arrest — arrested — arrested", ru: "арестовать" },
            { en: "to rob — robbed — robbed", ru: "грабить, обворовывать" },
            { en: "to prosecute — prosecuted — prosecuted", ru: "преследовать судебным порядком" },
            { en: "to confess — confessed — confessed", ru: "признаваться" },
            { en: "to sentence (to) — sentenced — sentenced", ru: "приговаривать, осуждать" },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь на примерах проследите за их употреблением:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "Who **has committed** the robbery?", ru: "Кто совершил грабёж?" },
            {
              en: "The police **arrested** six persons.",
              ru: "Полиция арестовала шесть человек.",
            },
            { en: "The bank **has been robbed**.", ru: "Банк был ограблен." },
            {
              en: "They **prosecuted** the thieves.",
              ru: "Они преследовали воров в судебном порядке.",
            },
            { en: "**Has** he **confessed** yet?", ru: "Он уже признался?" },
            {
              en: "They **sentenced** him to three years in prison.",
              ru: "Его приговорили к трём годам заключения.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Заполните пропуски в английских предложениях соответствующей формой глагола:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Его сосед совершил кражу.",
              en: "His neighbour {{committed}} the theft.",
            },
            { ru: "Кто был арестован?", en: "Who has been {{arrested}}?" },
            {
              ru: "Пять человек вчера обворовали продовольственный (бакалейный) магазин.",
              en: "Five men {{robbed}} the grocer’s yesterday.",
            },
            {
              ru: "Почему их не преследовали в судебном порядке?",
              en: "Why have they not been {{prosecuted}}?",
            },
            {
              ru: "Он признался во всех своих преступлениях.",
              en: "He {{confessed}} all his crimes.",
            },
            { ru: "Кто их осудил?", en: "Who has {{sentenced}} them?" },
          ]}
        />
      </Group>
      <Group>
        <p>Восстановите в памяти все три формы новых глаголов:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "арестовать", en: "{{to arrest}} — {{arrested}} — {{arrested}}" },
            {
              ru: "преследовать в судебном порядке",
              en: "{{to prosecute}} — {{prosecuted}} — {{prosecuted}}",
            },
            {
              ru: "приговаривать, осуждать",
              en: "{{to sentence}} — {{sentenced}} — {{sentenced}}",
            },
            { ru: "совершать", en: "{{to commit}} — {{committed}} — {{committed}}" },
            { ru: "грабить, обворовывать", en: "{{to rob}} — {{robbed}} — {{robbed}}" },
            {
              ru: "признаваться",
              en: "{{to confess}} — {{confessed}} — {{confessed}}",
            },
          ]}
        />
      </Group>
    </>
  );
}
