import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function IntermediateLesson18Part1() {
  return (
    <>
      <h2>УРОК 18. ЧАСТЬ ПЕРВАЯ</h2>
      <p>
        Как обычно, в начале урока повторим уже известные нам слова. Это лексика на тему “Домашнее
        хозяйство”.
      </p>
      <ExerciseSection title="A.">
        <Group>
          <p>
            Заполните пропуски, используя данные ниже слова: 1. mop　2. towel　3. bucket　4.
            bridge　5. sink　6. tiles　7. gas-cooker　8. tap　9. cupboard　10. rubbish-bin　11.
            saucepan　12. oven
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Поставь это в духовку на 10 минут.",
                en: "Put it in the {{oven}} for 10 minutes.",
              },
              {
                ru: "В кухне на стенах мне хотелось бы (иметь) кафель.",
                en: "I would like to have {{tiles}} on the wall of my kitchen.",
              },
              {
                ru: "Пол следует вытереть (шваброй).",
                en: "The floor has to be cleaned with a {{mop}}.",
              },
              {
                ru: "Ты найдёшь свой обед на газовой плите.",
                en: "You will find your dinner on the {{gas-cooker}}.",
              },
              {
                ru: "Я не могу пользоваться этим грязным полотенцем.",
                en: "I can’t use this dirty {{towel}}.",
              },
              {
                ru: "Поставь эти тарелки опять в буфет.",
                en: "Put the plates back in the {{cupboard}}.",
              },
              { ru: "Кто сломал этот кран?", en: "Who has broken this {{tap}}?" },
              {
                ru: "Одного ведра воды будет достаточно.",
                en: "One {{bucket}} of water will be enough.",
              },
              {
                ru: "Она оставила мясо в кастрюле.",
                en: "She has left the meat in the {{saucepan}}.",
              },
              {
                ru: "Это следует хранить в холодильнике.",
                en: "It should be kept in the {{fridge}}.",
              },
              {
                ru: "Все грязные чашки и блюдца положили в раковину.",
                en: "All the dirty cups and saucers have been put in the {{sink}}.",
              },
              {
                ru: "Выброси те плохие яблоки в мусорное ведро.",
                en: "Throw those bad apples in the {{rubbish-bin}}.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>И ещё одно упражнение, в котором нужно вставить пропущенные слова:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Ваш дом был заизолирован?",
                en: "Has your house been {{insulated}}?",
              },
              {
                ru: "Пожалуйста, выброси (досл.: опустоши) это в мусорное ведро.",
                en: "Please {{empty}} it into the rubbish-bin.",
              },
              {
                ru: "Они обычно выходят перед шестью (часами).",
                en: "They {{usually}} leave before six.",
              },
              {
                ru: "Ты почистишь за меня эту картошку?",
                en: "Will you {{peel}} these potatoes for me?",
              },
              {
                ru: "Невозможно вымыть жирные тарелки холодной водой.",
                en: "You can’t clean {{greasy}} plates in cold water.",
              },
              {
                ru: "Эту мебель уже вытерли от пыли?",
                en: "Has the furniture been {{dusted}} yet?",
              },
              { ru: "Эти дома не сдаются.", en: "These houses are not {{to let}}." },
              { ru: "Пол нужно протереть.", en: "The floor needs to be {{mopped}}." },
              {
                ru: "Это продаётся уже больше года.",
                en: "It has been {{for sale}} more than a year.",
              },
              {
                ru: "Пахло (досл.: был запах) свежевыглаженными сорочками.",
                en: "There was a smell of freshly-{{ironed}} shirts.",
              },
              {
                ru: "Газовая плита вышла из строя.",
                en: "The gas-cooker is {{out of order}}",
              },
              { ru: "Ты выключил радио?", en: "Have you {{turned}} off the radio?" },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Вернёмся к неправильным глаголам. Вставьте в следующие предложения соответствующую
          временную форму глагола:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Он почувствовал (досл.: начал чувствовать) себя уставшим.",
              en: "He has {{begun}} to feel tired.",
            },
            {
              ru: "Они построили (этот) офис в 1950 году.",
              en: "They {{built}} the office in 1950.",
            },
            {
              ru: "Мы не поймали ни одной рыбы.",
              en: "We haven’t {{caught}} any fish.",
            },
            { ru: "Это упало со стола.", en: "It {{fell}} from the table." },
            {
              ru: "Сегодня мы продали много радиоприёмников.",
              en: "We have {{sold}} many radios today.",
            },
            { ru: "Она ещё не нашла комнату.", en: "She hasn’t {{found}} a room yet." },
            {
              ru: "Он не мог стоять, потому что у него (досл.: его) спина болела.",
              en: "He could not stand because his back {{hurt}}",
            },
            { ru: "Вы хорошо спали?", en: "Have you {{slept}} well?" },
            {
              ru: "Это становилось всё труднее.",
              en: "It {{became}} more and more difficult.",
            },
            {
              ru: "Я не знала, что я это потеряла.",
              en: "I didn’t know I had {{lost}} it.",
            },
            { ru: "Какой высокий ты вырос!", en: "How tall you have {{grown}}!" },
            {
              ru: "Я познакомился с ними в Австрии.",
              en: "I {{met}} them in Austria.",
            },
            {
              ru: "Солнце едва взошло, когда мы встали.",
              en: "The sun had hardly {{risen}} when we got up.",
            },
            {
              ru: "Перед уходом они закрыли все окна.",
              en: "They {{shut}} all the windows before leaving.",
            },
            {
              ru: "Вы истратили все ваши деньги?",
              en: "Have you {{spent}} all your money?",
            },
            {
              ru: "Обычно он носил чёрный свитер.",
              en: "He usually {{wore}} a black jersey.",
            },
            {
              ru: "Газету сдуло ветром.",
              en: "The newspaper was {{blown}} away by the wind.",
            },
            { ru: "Смотри! Вода замёрзла.", en: "Look! The water has {{frozen}}." },
            { ru: "Они получили все деньги.", en: "They {{got}} all the money." },
            { ru: "Они ещё не проснулись.", en: "They have not {{woken}} up yet." },
            {
              ru: "Ей снилось, что за ней следят.",
              en: "She {{dreamt}} of being followed.",
            },
            {
              ru: "На прошлой неделе фабрика полностью сгорела.",
              en: "The factory was completely {{burnt}} down last week.",
            },
            {
              ru: "С востока дул сильный ветер.",
              en: "The wind {{blew}} hard from the East.",
            },
            {
              ru: "Он бежал, чтобы успеть на последний автобус.",
              en: "He {{ran}} to catch the last bus.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          А теперь настала пора познакомиться с новыми словами. Прочитайте приведенные ниже слова в
          соответствии с транскрипцией и познакомьтесь с их переводом:
        </p>
        <VocabList
          items={[
            { en: "literature", ru: "литература" },
            { en: "prose", ru: "проза" },
            { en: "poetry", ru: "поэзия" },
            { en: "language", ru: "язык" },
            { en: "poem", ru: "поэма, стихотворение" },
            { en: "fairy-tale", ru: "сказка" },
            { en: "line", ru: "линия, строка" },
            { en: "translation", ru: "перевод" },
            { en: "chapter", ru: "раздел, глава" },
            { en: "author", ru: "автор" },
            { en: "fame", ru: "слава" },
            { en: "poet", ru: "поэт" },
          ]}
        />
      </Group>
      <Group>
        <p>Повторим их в другом порядке:</p>
        <VocabList
          items={[
            { en: "line", ru: "линия, строка" },
            { en: "poet", ru: "поэт" },
            { en: "language", ru: "язык" },
            { en: "translation", ru: "перевод" },
            { en: "literature", ru: "литература" },
            { en: "fame", ru: "слава" },
            { en: "prose", ru: "проза" },
            { en: "author", ru: "автор" },
            { en: "poetry", ru: "поэзия" },
            { en: "fiary-tale", ru: "сказка" },
            { en: "chapter", ru: "раздел, глава" },
            { en: "poem", ru: "поэма, стихотворение" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь используем новые слова в предложениях. Прочитайте их вслух и обратите внимание на
          перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Andersen wrote many **fairy-tales**.",
              ru: "Андерсен написал много сказок.",
            },
            {
              en: "I have read the Polish **translation**.",
              ru: "Я прочитала (этот) польский перевод.",
            },
            { en: "Do you like **poetry**?", ru: "Вы любите поэзию?" },
            {
              en: "He takes an interest in Russian **literature**.",
              ru: "Он интересуется русской литературой.",
            },
            {
              en: "I have got as far as **chapter** five.",
              ru: "Я дошла до пятой главы.",
            },
            {
              en: "Who is the best-known English **poet**?",
              ru: "Кто является самым известным английским поэтом?",
            },
            {
              en: "He cannot understand that **line**.",
              ru: "Он не может понять эту строчку.",
            },
            {
              en: "My niece knows many **languages**.",
              ru: "Моя племянница знает много языков.",
            },
            {
              en: "She prefers reading **prose**.",
              ru: "Она предпочитает читать прозу.",
            },
            {
              en: "Who is the **author** of “Oliver Twist”?",
              ru: "Кто автор “Оливера Твиста”?",
            },
            {
              en: "That **poem** is too difficult for me.",
              ru: "Эта поэма слишком трудна для меня.",
            },
            {
              en: "His **fame** spread all over the world.",
              ru: "Он прославился на весь мир. (досл.: Его слава распространилась по всему миру.)",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вы, конечно, уже сумеете самостоятельно заполнить пропуски подходящими по смыслу словами.
          И не забывайте о чтении вслух.
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "(Разве) сказки только для детей?",
              en: "Are {{fairy-tales}} only for children?",
            },
            {
              ru: "Я интересуюсь иностранными языками.",
              en: "I take an interest in foreign {{languages}}.",
            },
            {
              ru: "Романы, как правило, состоят из нескольких глав.",
              en: "Novels usually consist of number of {{chapters}}.",
            },
            {
              ru: "Он писал романы, но он также был поэтом.",
              en: "He wrote novels, but he was also a {{poet}}.",
            },
            {
              ru: "Шекспир написал много коротких стихотворений.",
              en: "Shakespeare wrote many short {{poems}}.",
            },
            {
              ru: "Он помнит каждую строчку этого стихотворения.",
              en: "He remembers every {{line}} of this poem.",
            },
            {
              ru: "Газетные статьи пишутся прозой.",
              en: "Newspaper articles are written in {{prose}}.",
            },
            {
              ru: "Английский перевод появится в следующем месяце.",
              en: "The English {{translation}} will appear next month.",
            },
            {
              ru: "Он пишет только ради славы? (досл.: Слава единственная вещь, ради которой он пишет?)",
              en: "Is {{fame}} the only thing he writes for?",
            },
            {
              ru: "Я не могу вспомнить, кто автор той книги.",
              en: "I can’t remember who is the {{author}} of that book.",
            },
            {
              ru: "Что особенного в её поэзии?",
              en: "What is so remarkable about her {{poetry}}?",
            },
            {
              ru: "Тогда он преподавал литературу в нашей школе.",
              en: "He taught {{literature}} at our school then.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Познакомимся с последней группой новых слов этого урока - прилагательными и глаголами.
          Прочитайте их правильно и запомните значения.
        </p>
        <VocabList
          items={[
            { en: "literary", ru: "литературный" },
            { en: "to strive for", ru: "стараться, прилагать усилия" },
            { en: "poetic", ru: "поэтический" },
            { en: "to quote", ru: "цитировать" },
            { en: "insane", ru: "безумный" },
            { en: "to print", ru: "печатать" },
            { en: "persuasive", ru: "убедительный" },
            { en: "to translate", ru: "переводить" },
            { en: "candid", ru: "искренний, прямой" },
            { en: "to publish", ru: "публиковать" },
            { en: "passionate", ru: "страстный, порывистый" },
            { en: "to recite", ru: "декламировать, читать наизусть" },
          ]}
        />
        <p>
          Глагол <strong>to strive</strong> неправильный и имеет следующие формы:
        </p>
        <p>strive　　strove　　striven</p>
      </Group>
      <Group>
        <p>Используем новые слова в коротких предложениях. Внимательно читайте их вслух:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He reviewed the book in a very **persuasive** way.",
              ru: "Он прорецензировал (эту) книгу очень убедительно.",
            },
            {
              en: "My uncle is a **passionate** reader.",
              ru: "Мой дядя - страстный читатель.",
            },
            {
              en: "Fame is all she **is striving for**.",
              ru: "Слава - вот всё, к чему она стремится.",
            },
            {
              en: "Those lines are very **poetic**.",
              ru: "Эти строки очень поэтичны.",
            },
            {
              en: "The book **has been printed** in Sweden.",
              ru: "(Эта) Книга была напечатана в Швеции.",
            },
            {
              en: "The children are going **to recite** a poem.",
              ru: "Дети будут читать поэму наизусть.",
            },
            {
              en: "The novel is about an **insane** woman.",
              ru: "(Этот) Роман об (одной) безумной женщине.",
            },
            {
              en: "When was it **published**?",
              ru: "Когда он (роман) был опубликован?",
            },
            {
              en: "She is always very **candid** when she talks about her work.",
              ru: "Она всегда очень искренна, когда говорит о своей работе.",
            },
            {
              en: "He often **quotes** from the works of other authors.",
              ru: "Он часто цитирует (из произведений) других авторов.",
            },
            {
              en: "It **will be translated** into French.",
              ru: "Это будет переведено на французский (язык).",
            },
            {
              en: "Do you call that a **literary** work?",
              ru: "Ты называешь это литературным произведением?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь работайте самостоятельно. Заполните пропуски подходящими по смыслу словами и
          прочитайте предложения вслух.
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Он очень поэтично сказал ей (досл.: поэтическими словами), что любит её.",
              en: "He told her he loved her in very {{poetic}} words.",
            },
            {
              ru: "Она была так убедительна, что я почти поверил ей.",
              en: "She was so {{persuasive}} that I nearly believed her.",
            },
            {
              ru: "Тот стих из Библии (досл.: библейский стих) часто цитировали.",
              en: "That biblical line has often been {{quoted}}.",
            },
            {
              ru: "У него хороший голос для декламации.",
              en: "He has a good voice for {{reciting}} poems.",
            },
            {
              ru: "Ты не переведешь это для меня на польский?",
              en: "Will you please {{translate}} that into Polish for me?",
            },
            {
              ru: "Мы должны заботиться (досл.: стараться) о качестве продуктов, которые мы продаём.",
              en: "We should all {{strive}} for quality in the products we sell.",
            },
            {
              ru: "Я подписалась на литературный журнал.",
              en: "I have subscribed to a {{literary}} magazine.",
            },
            {
              ru: "Его лицо выдавало его неискренность. (досл.: Его лицо показывало, что он неискренен.)",
              en: "His face showed that he was not {{candid}}.",
            },
            {
              ru: "Многие романы повествуют о страстной любви.",
              en: "Many novels are about {{passionate}} love.",
            },
            {
              ru: "Некоторые его работы никогда не были опубликованы.",
              en: "Some of his works have never been {{published}}.",
            },
            {
              ru: "Некоторые люди думают, что всё, что напечатано, должно быть правдой.",
              en: "Some people think that whatever is {{printed}} must be true.",
            },
            {
              ru: "Порой мне казалось, что я схожу с ума.",
              en: "At times I thought I was going {{insane}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Запомните оборот, который встретился в последнем предложении упражнения:</p>
        <VocabList items={[{ en: "to go insane", ru: "сойти с ума, обезуметь" }]} />
      </Group>
      <p>Вернёмся к грамматике.</p>
      <Group>
        <p>
          <em>
            В английском языке страдательные конструкции употребляются гораздо чаще, чем в русском.
            Дело в том, что в английском языке намного больше так называемых переходных глаголов,
            которые требуют после себя дополнения; заметим, что{" "}
            <strong>страдательный залог образуют, как правило, только переходные глаголы.</strong>
          </em>
        </p>
        <p>
          Конструкции с непереходными глаголами преобразовать в страдательные конструкции почти
          невозможно. К указанным глаголам относятся среди прочих глаголы{" "}
          <strong>run, fall, enter, work.</strong>
        </p>
        <p>Вот примеры предложений:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "She **ran** __to the car__.",
              ru: "Она *побежала* __к машине__.",
            },
            {
              en: "It **fell** __from the table__.",
              ru: "Это *упало* __со стола__.",
            },
            {
              en: "We **entered** __after them__.",
              ru: "Мы *вошли* __за ними__.",
            },
            {
              en: "They **worked** __without any tools__.",
              ru: "Они *работали* __без каких-либо инструментов__.",
            },
          ]}
        />
        <p>
          <em>
            Подчеркнутые слова являются не дополнениями, а обстоятельствами, выраженными
            существительными с предлогами.
          </em>
        </p>
      </Group>
      <Group>
        <p>
          <em>
            Предложения с конструкцией “
            <strong>переходный глагол + прямое дополнение + предлог</strong>” можно преобразовать в
            одно или два предложения страдательного залога. Рассмотрим это на примере двух групп
            глаголов:
          </em>
        </p>
        <p>
          <strong>A.</strong>
        </p>
        <VocabList
          items={[
            { en: "to set fire to", ru: "поджечь" },
            { en: "to lay claim to", ru: "стремиться, предъявлять права" },
            { en: "to lose sight of", ru: "потерять (из виду), упустить (из виду)" },
            { en: "to find fault with", ru: "критиковать" },
          ]}
        />
        <p>
          <strong>B.</strong>
        </p>
        <VocabList
          items={[
            { en: "to pay attention to", ru: "обратить внимание на ..." },
            { en: "to take notice of", ru: "заметить, подметить, обратить внимание" },
            { en: "to take care of", ru: "заботиться" },
            { en: "to make fun of", ru: "посмеяться над ..." },
          ]}
        />
        <p>
          <em>
            Подчеркнутые{" "}
            <strong>
              <u>выражения группы A</u>
            </strong>{" "}
            (см. с. 31) являются устойчивыми и не могут быть изменены, поэтому, в отличие от
            рассмотренных выше примеров, в случае их использования возможно образование только одной
            страдательной конструкции, где подлежащим становится предложное дополнение, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "They set fire to the house.", ru: "Они подожгли дом." },
            { en: "The house was set fire to.", ru: "Дом был подожжён." },
            { en: "He laid claim to the money.", ru: "Он предъявлял права на деньги." },
            {
              en: "The money was laid claim to.",
              ru: "На деньги были предъявлены права.",
            },
            { en: "She loses sight of the facts.", ru: "Она упускает из виду факты." },
            {
              en: "The facts are lost sight of.",
              ru: "Факты упускаются из виду (не берутся во внимание).",
            },
            { en: "He found fault with me.", ru: "Он критиковал меня." },
            { en: "I was found fault with.", ru: "Меня критиковали." },
          ]}
        />
        <p>
          <em>
            В <strong>примерах группы B</strong> подчеркнутые выражения могут быть дополнены
            прилагательными или наречиями. В этом случае можно образовать{" "}
            <u>два предложения страдательного залога</u>, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "They **paid** __little__ **attention** to his words.",
              ru: "Они не обратили особого (досл.: обратили мало) внимания на его слова.",
            },
            {
              en: "1. His words were paid little attention to. 2. Little attention was paid to his words.",
              ru: "На его слова не обратили особого (досл.: обратили мало) внимания.",
            },
            {
              en: "They **took** __sufficient__ **notice** of it.",
              ru: "Они достаточно хорошо подметили это.",
            },
            {
              en: "1. It was taken sufficient notice of it. 2. Sufficient notice was taken of it.",
              ru: "Это было достаточно хорошо подмечено.",
            },
            {
              en: "We **took** __good__ **care of** the patient.",
              ru: "Мы хорошо позаботились об (этом) пациенте.",
            },
            {
              en: "1. The patient was taken good care of. 2. Good care was taken of the patient.",
              ru: "Хорошую заботу проявили об (этом) пациенте.",
            },
            {
              en: "They **made** __great__ **fun** of him.",
              ru: "Они много смеялись над ним.",
            },
            {
              en: "1. He was made great fun of. 2. Great fun was made of him.",
              ru: "Над ним много смеялись.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь используйте полученные знания для выполнения упражнения. Преобразуйте
          действительные конструкции в страдательные; где возможно, запишите два предложения в
          страдательном залоге.
        </p>
        <TransExercise
          direction="en-en2"
          items={[
            {
              en: "We soon lost sight of the ship. Вскоре мы потеряли корабль из виду.",
              en2: "{{The ship was soon lost sight of.}}",
            },
            {
              en: "They will take good care of the children. Они будут хорошо заботиться о детях.",
              en2: "{{The children will be taken good care of.}} {{Good care will be taken of the children.}}",
            },
            {
              en: "She has laid claim to the furniture. Она предъявила права на (эту) мебель.",
              en2: "{{The furniture has been laid claim to.}}",
            },
            {
              en: "They take no notice of his letters. Они не обращают (никакого) внимания на его письма.",
              en2: "{{His letters are taken no notice of.}} {{No notice is taken of his letters.}}",
            },
            {
              en: "The soldiers set fire to the farm. (Эти) Солдаты подожгли ферму.",
              en2: "{{The farm was set fire to (by the soldiers).}}",
            },
            {
              en: "They paid no attention to the news. Они (вообще) не обратили внимания на (эти) новости.",
              en2: "{{The news was paid no attention to.}} {{No attention was paid to the news.}}",
            },
            {
              en: "We have found fault with their translation. Мы раскритиковали их перевод.",
              en2: "{{Their translation has been found fault with.}}",
            },
            {
              en: "They made fun of his singing. Они посмеялись над его пением.",
              en2: "{{His singing was made fun of.}} {{Fun was made of his singing.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Итак, только переходные глаголы имеют формы страдательного залога. Однако есть
            исключения из этого правила. В целом, образование страдательных форм возможно от
            переходных глаголов со значением действия или результата. “Статичные” переходные
            глаголы, обозначающие скорее состояние, чем действие, не образуют страдательных форм. К
            таким глаголам среди прочих относятся{" "}
            <strong>have, resemble, contain, consist of, fit.</strong>
          </em>
        </p>
        <p>
          Вот примеры предложений. Мы подчеркнули в них прямые дополнения, которые в этих случаях не
          могут выступать в функции подлежащего:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "She **resembles** __her aunt__.",
              ru: "Она *похожа* __на свою тётку__.",
            },
            {
              en: "That bag **contains** __apples__.",
              ru: "В том мешке яблоки. (досл.: Тот мешок *содержит* __яблоки__).",
            },
            {
              en: "The brown shoes **fit** __me__.",
              ru: "Эти коричневые туфли __мне__ *подходят*.",
            },
            {
              en: "The novel **consists of** __four chapters__.",
              ru: "Этот роман *состоит из* __четырёх глав__.",
            },
            {
              en: "They **have** __two cars__.",
              ru: "У них две машины. (досл.: Они *имеют* __две машины__).",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Вот ещё одна группа разговорных выражений. Прочитайте их вслух и запомните их значения.
        </p>
        <VocabList
          items={[
            { en: "I’ll see to it.", ru: "Я присмотрю за этим. (Я позабочусь об этом.)" },
            { en: "I don’t care.", ru: "Меня это не волнует. (Мне всё равно.)" },
            { en: "What’s the use of doing it?", ru: "Какой смысл это делать?" },
            { en: "What’s the matter with you?", ru: "Что с вами (с тобой) происходит?" },
            { en: "It can’t be helped.", ru: "Этому ничем не поможешь." },
            {
              en: "It’s out of the question.",
              ru: "Исключено. (Это не в счёт. Это не считается.)",
            },
            { en: "That will do.", ru: "Этого достаточно." },
            { en: "It’s a shame.", ru: "Стыдно." },
            { en: "On the contrary.", ru: "Напротив. Наоборот." },
            { en: "You are mistaken.", ru: "Ты ошибаешься." },
            { en: "I’m much obliged to you.", ru: "Премного Вам обязан." },
          ]}
        />
      </Group>
      <Group>
        <p>
          И последнее грамматическое упражнение в этой части урока. Работа над ним покажет, как Вы
          усвоили новый материал и готовы ли Вы перейти ко второй части урока. Сделайте перевод на
          английский:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "(Этот) Автомобиль пропал из виду.",
              en: "{{The car was lost sight of.}}",
            },
            {
              ru: "Прекрасная забота была проявлена о наших кошках.",
              en: "{{Excellent care was taken of our cats.}}",
            },
            {
              ru: "На стене что-то написано.",
              en: "{{Something has been written on the wall.}}",
            },
            {
              ru: "Этот ребёнок очень похож на своих родителей.",
              en: "{{That child resembles its parents very much.}}",
            },
            {
              ru: "Тому, что перевод так плох, уже ничем не поможешь.",
              en: "{{It can’t be helped that the translation is so bad.}}",
            },
            {
              ru: "Поэма была раскритикована.",
              en: "{{The poem has been found fault with.}}",
            },
            {
              ru: "Почти никакого внимания не было обращено на (этого) учителя.",
              en: "{{Hardly any attention was paid to the teacher.}}",
            },
            {
              ru: "(Этот) Книжный шкаф поставили у (возле) стены.",
              en: "{{A bookcase was put against the wall.}}",
            },
            {
              ru: "Какой смысл печатать это?",
              en: "{{What’s the use of printing this?}}",
            },
            { ru: "Этого достаточно на сегодня.", en: "{{This will do for today.}}" },
            { ru: "Это подожгли дети.", en: "{{It was set fire to by children.}}" },
            {
              ru: "На мои слова не обратили внимания.",
              en: "{{My words were taken no notice of.}}",
            },
            {
              ru: "Картину сняли со стены.",
              en: "{{The picture was taken from the wall.}}",
            },
            {
              ru: "Сколько в нём глав?",
              en: "{{How many chapters does it consist of?}}",
            },
            {
              ru: "Над его одеждой посмеялись.",
              en: "{{His clothes were made fun of.}}",
            },
            {
              ru: "Эта юбка ей не подходит по размеру.",
              en: "{{This skirt doesn’t fit her.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Эту часть урока завершим, как обычно, фонетическим упражнением. Прочитайте вслух группы
          слов, в которых повторяется одна и та же гласная:
        </p>
        <p>
          candid — chapter — talent — language — that
          <br />
          insane — fame — translate — claim — praise
          <br />
          cloakroom — quote — prose — row — those
          <br />
          line — recite — strive
        </p>
      </Group>
    </>
  );
}
