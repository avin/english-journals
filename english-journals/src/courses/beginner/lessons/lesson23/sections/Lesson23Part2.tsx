import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson23Part2() {
  return (
    <>
      <h2>УРОК 23. ЧАСТЬ ВТОРАЯ</h2>
      <Group>
        <p>
          Теперь мы перейдем к теме большого города. Начнем с группы новых существительных.
          Прочитайте новые слова вслух и постарайтесь запомнить их русское значение.
        </p>
        <VocabList
          items={[
            { en: "city", ru: "(большой) город" },
            { en: "capital", ru: "столица" },
            { en: "inhabitant", ru: "житель" },
            { en: "one-way street", ru: "улица с односторонним движением" },
            { en: "outskirts", ru: "окраина, периферия, окрестности" },
            { en: "centre", ru: "центр" },
            { en: "slums", ru: "трущобы" },
            { en: "side street", ru: "переулок" },
            { en: "suburbs", ru: "предместья, окраины" },
            { en: "department store", ru: "универмаг" },
            { en: "town hall", ru: "ратуша" },
            { en: "zoo", ru: "зоопарк" },
            {
              en: "thoroughfare",
              ru: "1) проход, проезд; 2) широкая улица, дорога, трасса; главная магистраль",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Повторите их ещё раз:</p>
        <VocabList
          items={[
            { en: "centre", ru: "центр" },
            { en: "town hall", ru: "ратуша" },
            { en: "outskirts", ru: "окраина, периферия, окрестности" },
            { en: "capital", ru: "столица" },
            { en: "zoo", ru: "зоопарк" },
            { en: "city", ru: "(большой) город" },
            { en: "one-way street", ru: "улица с односторонним движением" },
            {
              en: "thoroughfare",
              ru: "1) проход, проезд; 2) широкая улица, дорога, трасса; главная магистраль",
            },
            { en: "inhabitant", ru: "житель" },
            { en: "suburbs", ru: "предместья, окраины" },
            { en: "side street", ru: "переулок" },
            { en: "department store", ru: "универмаг" },
            { en: "slums", ru: "трущобы" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь составим предложения с этими словами. Выразительно вслух читайте предложения и
          следите за русским переводом:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "What is the **capital** of your country?",
              ru: "Какая столица твоей страны?",
            },
            {
              en: "Many people live on the **outskirts** of big cities.",
              ru: "Многие люди живут на окраинах больших городов.",
            },
            {
              en: "The **town hall** is a beautiful building.",
              ru: "(Эта) Ратуша - красивое здание.",
            },
            {
              en: "In the **centre** there is much traffic.",
              ru: "В центре большое уличное движение.",
            },
            {
              en: "The main **thoroughfares** are very wide.",
              ru: "Главные магистрали очень широкие.",
            },
            {
              en: "Is there a **zoo** in your town?",
              ru: "В вашем городе есть зоопарк?",
            },
            {
              en: "There are many customers in the **department stores**.",
              ru: "В универмагах много покупателей.",
            },
            {
              en: "The **suburbs** of that town are smaller.",
              ru: "Предместья того города меньше.",
            },
            { en: "The **side streets** are narrow.", ru: "Переулки узкие." },
            { en: "The **slums** are ugly.", ru: "Трущобы ужасны." },
            {
              en: "We know this is a **one-way street**.",
              ru: "Мы знаем, что это улица с односторонним движением.",
            },
            {
              en: "How many **inhabitants** has Paris?",
              ru: "Сколько жителей в Париже?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Проверим, запомнили ли Вы новые слова. Заполните пропуски в английских предложениях. Не
          забывайте о чтении вслух для приобретения навыков произношения:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Здесь много *улиц с односторонним движением?*",
              en: "Are there many {{one-way streets here}}?",
            },
            {
              ru: "Мы живём в *переулке главной улицы.*",
              en: "We live in a {{side street}} off a {{thoroughfare}}.",
            },
            { ru: "Лондон - большой *город.*", en: "London is a big {{city}}." },
            {
              ru: "Ты часто ходишь в *универмаг?*",
              en: "Do you often go to a {{department store}}?",
            },
            { ru: "(Эта) *Ратуша* старая?", en: "Is the {{town hall}} old?" },
            {
              ru: "*Столица* США - Вашингтон.",
              en: "The {{capital}} of the USA is Washington.",
            },
            {
              ru: "*Жители* любят уезжать из (большого) города летом.",
              en: "The {{inhabitants}} like to leave the {{city}} in summer.",
            },
            {
              ru: "*Трущобы* становятся хуже?",
              en: "Are the {{slums}} getting worse?",
            },
            {
              ru: "В *предместьях* мало офисов.",
              en: "The {{suburbs}} have few offices.",
            },
            {
              ru: "Дети любят ходить в *зоопарк.*",
              en: "The children like to go to the {{zoo}}.",
            },
            {
              ru: "Железнодорожная станция *в центре.*",
              en: "The railway station is in the {{centre}}.",
            },
            {
              ru: "В *окрестностях* есть много деревьев.",
              en: "There are many trees on the {{outskirts}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Вы уже запомнили новые слова? Проверим:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "ратуша", en: "{{town hall}}" },
            { ru: "предместья", en: "{{suburbs}}" },
            { ru: "окраина, периферия, окрестности", en: "{{outskirts}}" },
            { ru: "(большой) город", en: "{{city}}" },
            { ru: "зоопарк", en: "{{zoo}}" },
            { ru: "переулок", en: "{{side street}}" },
            { ru: "столица", en: "{{capital}}" },
            {
              ru: "1) проход, проезд; 2) широкая улица, дорога, трасса; главная магистраль",
              en: "{{thoroughfare}}",
            },
            { ru: "житель", en: "{{inhabitant}}" },
            { ru: "центр", en: "{{centre}}" },
            { ru: "универмаг", en: "{{department store}}" },
            { ru: "трущобы", en: "{{slums}}" },
            { ru: "улица с односторонним движением", en: "{{one-way street}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь вернёмся к употреблению настоящего завершенного времени (
          <strong>Present Perfect Tense</strong>).
        </p>
        <p>
          <em>
            1. <strong>Present Perfect</strong> употребляется для выражения действия, происшедшего в
            период времени, который еще не завершился в момент речи. (1)
          </em>
        </p>
        <p>
          <em>
            2. Если действие завершится к определенному моменту в будущем и об этом сообщается в
            придаточном предложении времени или условия (вводится союзами{" "}
            <strong>if, when, till, as soon as</strong> и др.), то в таком придаточном предложении
            может употребляться настоящее завершенное время (<strong>Present Perfect</strong>). (2)
          </em>
        </p>
        <p>Примеры:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "(1) I **have written** many letters __today__. (Разговор происходит сегодня.)",
              ru: "Я написала много писем *сегодня.*",
            },
            {
              en: "Many accidents **have happened** __this week__. (Неделя, о которой идёт речь, ещё не закончилась.)",
              ru: "Много аварий произошло *на этой неделе.*",
            },
            {
              en: "They **have worked** hard __this month__. (Месяц, о котором идёт речь, ещё продолжается.)",
              ru: "Они упорно работали *в этом месяце.*",
            },
            {
              en: "(2) I will listen to you **when** __I have finished this letter__.",
              ru: "Я послушаю тебя, *когда закончу это письмо. (придаточное времени)*",
            },
            {
              en: "You will have to wait **till** __I have spoken to him__.",
              ru: "Ты должен будешь подождать, *пока я с ним поговорю. (придаточное времени)*",
            },
            {
              en: "She will write to you **as soon as** __she has returned from Kiev__.",
              ru: "Она тебе напишет, *как только вернётся из Киева. (придаточное времени)*",
            },
          ]}
        />
        <p>
          <em>Примечание:</em>
        </p>
        <p>
          <em>
            а) подчинительный союз в приведенных примерах выделен жирным шрифтом;
            <br />
            б) обстоятельственное придаточное предложение подчёркнуто одной чертой;
            <br />
            с) <strong>as soon as</strong> обозначает <strong>как только;</strong>
          </em>
        </p>
      </Group>
      <Group>
        <p>
          Поупражняйтесь в употреблении настоящего завершённого времени в описанных случаях, выбрав
          соответствующую форму глагола и заполнив пропуски в английских предложениях:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Она *не навещала* нас на этой неделе.",
              en: "She {{has not visited}} us this week.",
            },
            {
              ru: "Сегодня ты *сделал* немного.",
              en: "You {{have done}} a little today.",
            },
            {
              ru: "Удивительные вещи *происходили* в этом году.",
              en: "Strange things {{have happened}} this year.",
            },
            {
              ru: "Она *встретила* сегодня много людей.",
              en: "She {{has met}} many people today.",
            },
            {
              ru: "Подожди до тех пор, пока получишь от меня известие (досл.: *услышишь* обо мне).",
              en: "Wait till you {{have heard}} from me.",
            },
            {
              ru: "Я их спрошу, как только они *вернутся.*",
              en: "I will ask them as soon as they {{have returned}}.",
            },
            {
              ru: "Он уйдет, когда ты ему *заплатишь.*",
              en: "He will leave when you {{have paid}} him.",
            },
            {
              ru: "Я буду знать, как только *получу* её письмо.",
              en: "I will know as soon as I {{have got}} her letter.",
            },
            {
              ru: "Он придёт, когда *найдёт* свою ручку.",
              en: "He will come when he {{has found}} his pen.",
            },
            {
              ru: "Я подожду до тех пор, пока *прекратится* дождь.",
              en: "I will wait till it {{has stopped}} raining.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>И снова новые слова. Читайте их вслух, стараясь запомнить перевод:</p>
        <VocabList
          items={[
            { en: "on foot", ru: "пешком" },
            { en: "crowded", ru: "переполненный, битком набитый" },
            { en: "deserted", ru: "оставленный, покинутый, пустынный" },
            {
              en: "impressive",
              ru: "выразительный, трогательный, впечатляющий, производящий впечатление",
            },
            { en: "horrible", ru: "ужасный, страшный" },
            { en: "industrial", ru: "промышленный" },
          ]}
        />

        <p>Рассмотрите примеры их употребления. Работайте над произношением. Читайте вслух:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I go to the office **on foot**.", ru: "Я хожу в офис пешком." },
            {
              en: "The streets are **crowded** all day.",
              ru: "Улицы переполнены целый день.",
            },
            { en: "At night they are **deserted**.", ru: "Ночью они пустынны." },
            {
              en: "There are **impressive** buildings in the capital.",
              ru: "В (этой) столице есть впечатляющие здания.",
            },
            { en: "The slums are **horrible**.", ru: "(Эти) Трущобы ужасны." },
            {
              en: "We live in an **industrial** town.",
              ru: "Мы живём в промышленном городе.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Заполните пропуски в английских предложениях, выбрав соответствующее новое слово:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Улицы города редко *пустынны.*",
              en: "The streets of a town are not often {{deserted}}.",
            },
            {
              ru: "Я всегда хожу *пешком*, когда погода хорошая.",
              en: "I always go {{on foot}} when the weather is good.",
            },
            {
              ru: "Он вчера видел *ужасный* (несчастный) случай.",
              en: "He saw a {{horrible}} accident yesterday.",
            },
            {
              ru: "Улицы здесь *не производят впечатления.*",
              en: "The streets are not {{impressive}} here.",
            },
            {
              ru: "Эта площадь всегда *многолюдна.*",
              en: "This square is always {{crowded}}.",
            },
            {
              ru: "*Промышленные* города некрасивы.",
              en: "{{Industrial}} towns are not beautiful.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Проверьте с помощью красного фильтра, знаете ли Вы новые слова:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "переполненный, многолюдный", en: "{{crowded}}" },
            { ru: "ужасный, страшный", en: "{{horrible}}" },
            { ru: "промышленный", en: "{{industrial}}" },
            { ru: "оставленный, покинутый, пустынный", en: "{{deserted}}" },
            {
              ru: "выразительный, трогательный, впечатляющий, производящий впечатление",
              en: "{{impressive}}",
            },
            { ru: "пешком", en: "{{on foot}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Относительное местоимение <strong>what</strong> какой может употребляться в начале
            восклицательного предложения, выражающего чувства (восторг, удивление и т. д.):
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "**What** a good film!", ru: "*Какой* хороший фильм!" },
            { en: "**What** beautiful buildings!", ru: "*Какие* прекрасные здания!" },
            { en: "**What** a nice man!", ru: "*Какой* милый человек!" },
            { en: "**What** heat!", ru: "*Какая* жара!" },
          ]}
        />
        <p>
          <em>
            Во всех этих случаях местоимение <strong>what</strong> относится к существительному и
            является его определением.
          </em>
        </p>
        <p>
          В конструкциях такого типа неопределённый артикль <strong>a (an)</strong> употребляется
          перед исчисляемым существительным в единственном числе.
        </p>
      </Group>
      <Group>
        <p>
          Закрепите это правило, выполнив упражнение. Вставьте <strong>what</strong> или{" "}
          <strong>what a/an</strong> в английские предложения. Это нетрудно. Помните о произношении.
          Предложения этого типа Вы освоите быстро:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "*Какой* дорогой стул!", en: "{{What an}} expensive chair!" },
            { ru: "*Какие* красивые брюки!", en: "{{What}} nice trousers!" },
            { ru: "*Какой* трудный вопрос!", en: "{{What a}} difficult question!" },
            { ru: "*Какая* сильная холодина!", en: "{{What}} terrible cold!" },
            { ru: "*Что* за погода!", en: "{{What}} weather!" },
            { ru: "*Что* за ужасные краски!", en: "{{What}} ugly colours!" },
            { ru: "*Какая* быстрая машина!", en: "{{What a}} fast car!" },
            { ru: "*Какая* спокойная улица!", en: "{{What a}} quiet street!" },
            { ru: "*Какие* вкусные яблоки!", en: "{{What}} delicious apples!" },
            { ru: "*Какие* красивые очки!", en: "{{What}} nice glasses!" },
            {
              ru: "*Какая* бесполезная информация!",
              en: "{{What}} useless information!",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Получилось? Теперь переходим к группе новых глаголов. Познакомьтесь с их тремя основными
          формами:
        </p>
        <p>
          <em>а) правильные</em>
        </p>
        <VocabList
          items={[
            { en: "to cross — crossed — crossed", ru: "пересекать, переходить" },
            { en: "to depart — departed — departed", ru: "отходить, отъезжать" },
            { en: "to reach — reached — reached", ru: "1) потянуться; 2) достигать" },
          ]}
        />
        <p>
          <em>б) неправильные</em>
        </p>
        <VocabList
          items={[
            { en: "to break — broke — broken", ru: "ломать, разбивать" },
            { en: "to draw — drew — drawn", ru: "1) рисовать, чертить; 2) привлекать" },
            { en: "to forbid — forbade — forbidden", ru: "запрещать" },
            { en: "to feed — fed — fed", ru: "кормить" },
          ]}
        />

        <p>Проследим за их употреблением в предложениях:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "They **crossed** the thoroughfare.",
              ru: "Они пересекли магистраль.",
            },
            { en: "She **has departed** already.", ru: "Она уже отъехала (уехала)." },
            {
              en: "Has she **reached** her destination yet?",
              ru: "Она уже достигла цели своего путешествия?",
            },
            {
              en: "I **broke** my left leg last week.",
              ru: "На прошлой неделе я сломал левую ногу.",
            },
            { en: "The child **has drawn** a ship.", ru: "Ребёнок нарисовал корабль." },
            { en: "He **forbade** me to leave.", ru: "Он запретил мне уходить." },
            {
              en: "What **have** you **fed** the animals?",
              ru: "Чем ты накормил животных?",
            },
            {
              en: "He **reached** for the salt-cellar.",
              ru: "Он потянулся за солонкой.",
            },
            {
              en: "We **have** often **crossed** the sea.",
              ru: "Мы часто переплывали море.",
            },
            { en: "He **departed** in a hurry.", ru: "Он уехал в спешке." },
            { en: "**Have** you **broken** anything?", ru: "Ты что-нибудь разбила?" },
            {
              en: "He **drew** something on the newspaper.",
              ru: "Он что-то нарисовал на газете.",
            },
            {
              en: "You **have been forbidden** to smoke here.",
              ru: "Вам запретили курить здесь.",
            },
            {
              en: "They **fed** the dog some meat.",
              ru: "Они накормили собаку каким-то мясом.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Дополните английские предложения соответствующей формой новых глаголов:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Она *сломала* руку, когда упала.",
              en: "She {{broke}} her arm when she fell.",
            },
            {
              ru: "Я *пересёк* океан на самолёте.",
              en: "I have {{crossed}} the ocean by plane.",
            },
            {
              ru: "После завтрака я *накормил* животных.",
              en: "I {{fed}} the animals after breakfast.",
            },
            { ru: "Что ты тут *нарисовал?*", en: "What have you {{drawn}} here?" },
            {
              ru: "Они *уехали* в 15 минут седьмого.",
              en: "They {{departed}} at a quarter past six.",
            },
            { ru: "Они *добрались до* Лондона?", en: "Did they {{reach}} London?" },
            {
              ru: "Мои родители это *запретили.*",
              en: "My parents have {{forbidden}} it.",
            },
            { ru: "Ты *разбил* пять тарелок.", en: "You have {{broken}} five plates." },
            { ru: "Она *пересекла* улицу.", en: "She {{crossed}} the street." },
            { ru: "Ты их уже *накормил?*", en: "Have you {{fed}} them yet?" },
            {
              ru: "В тот день мы *привлекли* больше клиентов.",
              en: "We {{drew}} more customers that day.",
            },
            {
              ru: "Он так никогда и не *достиг* этого.",
              en: "He has never {{reached}} it.",
            },
            { ru: "Они уже *уехали?*", en: "Have they {{departed}} already?" },
            {
              ru: "Она *запретила* своей дочери носить её новые вещи.",
              en: "She {{forbade}} her daughter to wear her new clothes.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Вы уже запомнили формы новых глаголов? Проверьте себя. Используйте красный фильтр:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            {
              ru: "рисовать, чертить, привлекать",
              en: "{{to draw}} — {{drew}} — {{drawn}}",
            },
            { ru: "запрещать", en: "{{to forbid}} — {{forbade}} — {{forbidden}}" },
            {
              ru: "потянуться, достигать, добираться (до)",
              en: "{{to reach}} — {{reached}} — {{reached}}",
            },
            {
              ru: "пересекать, переходить",
              en: "{{to cross}} — {{crossed}} — {{crossed}}",
            },
            { ru: "ломать, разбивать", en: "{{to break}} — {{broke}} — {{broken}}" },
            {
              ru: "отходить, отъезжать",
              en: "{{to depart}} — {{departed}} — {{departed}}",
            },
            { ru: "кормить", en: "{{feed}} — {{fed}} — {{fed}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Переходим к заключительному упражнению 23 урока. Оно обобщает весь изученный материал.
          Переведите с русского на английский:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мы продолжали работать всю ночь.",
              en: "{{We went on working all night.}}",
            },
            { ru: "Ты бросил курить?", en: "{{Have you given up smoking?}}" },
            {
              ru: "Велосипед ребёнка был украден.",
              en: "{{The child's bicycle has been stolen.}}",
            },
            {
              ru: "Сколько стоило строительство ратуши?",
              en: "{{What has it cost to build the town hall?}}",
            },
            { ru: "У меня три кота.", en: "{{I have got three cats.}}" },
            {
              ru: "Ты что-то имеешь против кормления животных?",
              en: "{{Do you mind feeding the animals?}}",
            },
            {
              ru: "Подожди, пока она закончит есть.",
              en: "{{Wait till she has finished eating.}}",
            },
            {
              ru: "В этом году было построено много гостиниц.",
              en: "{{Many hotels have been built this year.}}",
            },
            {
              ru: "Она предпочитает идти пешком.",
              en: "{{She prefers going on foot.}}",
            },
            { ru: "Какие многолюдные улицы!", en: "{{What crowded streets!}}" },
            { ru: "Ни к чему сейчас уезжать.", en: "{{It's no good leaving now.}}" },
            {
              ru: "Трудно сказать, какие районы мы посетим.",
              en: "{{There is no saying what regions we will visit.}}",
            },
            {
              ru: "Мы тебе поможем, как только получим (у нас будут) деньги.",
              en: "{{We will help you as soon as we have got the money.}}",
            },
            {
              ru: "В зоопарках запрещено кормить животных.",
              en: "{{In zoos it is forbidden to feed the animals.}}",
            },
            {
              ru: "Я не могла сдержать улыбку, когда (я) увидела пустые стаканы.",
              en: "{{I couldn't help smiling when I saw the empty glasses.}}",
            },
            {
              ru: "Он ненавидит жить в промышленном городе.",
              en: "{{He hates living in an industrial town.}}",
            },
            {
              ru: "Мы напишем письмо, как только будем дома.",
              en: "{{We will write a letter as soon as we have reached home.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Закончим урок уже знакомым Вам упражнением на произношение. Читайте построчно.</p>
        <p>
          hate - break - main - way - lake
          <br />
          draw - source - hall - call - or
          <br />
          shallow - flat - hat - cat - capital
          <br />
          vast - harbour - depart - arm - task
        </p>
      </Group>
    </>
  );
}
