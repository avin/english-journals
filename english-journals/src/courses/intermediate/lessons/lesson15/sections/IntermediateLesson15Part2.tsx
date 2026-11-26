import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function IntermediateLesson15Part2() {
  return (
    <>
      <h2>УРОК 15. ЧАСТЬ ВТОРАЯ</h2>
      <p>Начало второй части урока посвятим повторению слов:</p>
      <ExerciseSection title="A.">
        <Group>
          <p>
            Вставьте в английские предложения одно из следующих слов: 1. meeting　2. loss　3.
            sunrise　4. butcher　5. grocer　6. greengrocer’s　7. beard　8. van　9. airport　10.
            homework　11. arrival　12. departure
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Самолет должен был прибыть в аэропорт в семь часов.",
                en: "The plane was due at the {{airport}} at seven.",
              },
              {
                ru: "Она пережила серьезную утрату.",
                en: "She has suffered a serious {{loss}}.",
              },
              {
                ru: "Его борода выросла очень длинной.",
                en: "His {{beard}} has grown very long.",
              },
              {
                ru: "Бакалейщик продает различные продукты (досл.: виды пищи).",
                en: "A {{grocer}} sells all kinds of food.",
              },
              {
                ru: "Фургон был заполнен только наполовину.",
                en: "The {{van}} was only half full.",
              },
              { ru: "Мясник продает мясо.", en: "A {{butcher}} sells meat." },
              {
                ru: "Отъезд отложили на полчаса.",
                en: "The {{departure}} was postponed by half an hour.",
              },
              {
                ru: "Встреча длилась до 11 часов.",
                en: "The {{meeting}} lasted till eleven o’clock.",
              },
              {
                ru: "Купи немного апельсинов в овощном (магазине).",
                en: "Get some oranges at the {{greengrocer’s}}.",
              },
              {
                ru: "Они поднялись до рассвета.",
                en: "They got up before {{sunrise}}.",
              },
              {
                ru: "Дети закончили домашнюю работу.",
                en: "The children have finished their {{homework}}.",
              },
              {
                ru: "Мы должны были ожидать прибытия этого поезда.",
                en: "We had to wait for the {{arrival}} of the train.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Заполните пропуски в английских предложениях уже известными Вам словами:</p>
          <TransExercise
            direction="ru-en"
            items={[
              { ru: "Ты уже достаточно выпил.", en: "You have drunk {{enough}}." },
              { ru: "Вы их всех встретили?", en: "Did you {{meet}} all of them?" },
              {
                ru: "В такой ранний час все еще темно.",
                en: "At that early hour it is still {{dark}}.",
              },
              { ru: "Солнце еще не взошло.", en: "The sun hasn’t {{risen}} yet." },
              {
                ru: "Он живет на очень широкой улице.",
                en: "He lives in a very {{wide}} street.",
              },
              { ru: "Сколько Вы потратили?", en: "How much have you {{spent}}?" },
              {
                ru: "Эта сумка слишком тяжелая для ребенка.",
                en: "This bag is too {{heavy}} for a child.",
              },
              {
                ru: "Она потеряла всю свою собственность.",
                en: "She lost all her {{property}}.",
              },
              { ru: "Какой он странный человек!", en: "What a {{strange}} man he is!" },
              { ru: "Вы закрыли все двери?", en: "Have you {{shut}} all the doors?" },
              {
                ru: "Пустая сумка гораздо легче.",
                en: "The empty bag is much {{lighter}}.",
              },
              {
                ru: "Котенок не очень вырос с тех пор, как я видел его в последний раз.",
                en: "The kitten has not {{grown}} much since I saw it last time.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Теперь повторим употребление простого прошедшего времени (
          <strong>Past Simple</strong>) и формы некоторых глаголов в этом времени.
          Заполните пропуски в английских предложениях соответствующей формой глаголов в простом
          прошедшем времени:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Они доставили это слишком поздно.",
              en: "They {{delivered}} it too late.",
            },
            {
              ru: "Она спросила меня, как пройти на почту.",
              en: "She {{asked}} me the way to the post-office.",
            },
            { ru: "Мы починили это в спешке.", en: "We {{repaired}} it in a hurry." },
            {
              ru: "Моя сестра закончила читать книгу.",
              en: "My sister {{finished}} reading the book.",
            },
            {
              ru: "Гепард выслеживал свою добычу.",
              en: "The cheetah {{stalked}} its prey.",
            },
            { ru: "Я поблагодарил его за помощь.", en: "I {{thanked}} him for help." },
            { ru: "Он ничего не изменил.", en: "He {{changed}} nothing." },
            {
              ru: "Они позволили мне увидеть это.",
              en: "They {{permitted}} me to see it.",
            },
            { ru: "Он поспешил домой.", en: "He {{hurried}} home." },
            {
              ru: "После полудня все время моросило.",
              en: "It {{drizzled}} all the afternoon.",
            },
            {
              ru: "Он внес деньги (в банк) в тот же день.",
              en: "He {{deposited}} the money on the same day.",
            },
            { ru: "Мы остались на две недели.", en: "We {{stayed}} for two weeks." },
            { ru: "Они выглядели совсем старыми.", en: "They {{looked}} quite old." },
            {
              ru: "Он путешествовал только ночью.",
              en: "He {{travelled}} only by night.",
            },
            {
              ru: "Это случилось на прошлой неделе.",
              en: "This {{happened}} last week.",
            },
            {
              ru: "Хотел бы я, чтобы он показал это Вам.",
              en: "I wish he {{showed}} it to you.",
            },
            { ru: "Пора ему это проверить.", en: "It is time he {{checked}} it." },
            {
              ru: "Предположим, Вы бы выключили это сейчас?",
              en: "Suppose you {{turned}} it off now?",
            },
            {
              ru: "Представь, (что) они затормозили слишком поздно.",
              en: "Imagine they {{braked}} too late.",
            },
            {
              ru: "Я бы не знал, что делать, если бы они прекратили платить.",
              en: "I wouldn’t know what to do if they {{stopped}} paying.",
            },
            { ru: "Допустим, он узнал тебя.", en: "Suppose he {{recognised}} you." },
            {
              ru: "Если б только они его арестовали.",
              en: "If only they {{arrested}} him.",
            },
            {
              ru: "Я пришла посмотреть, нужна ли вам помощь.",
              en: "I {{came}} to see if you {{needed}} help.",
            },
            { ru: "Ты бы мог послать ему это?", en: "{{Could}} you send it to him?" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Познакомимся теперь со следующими новыми существительными. Читайте выразительно вслух,
          работая над произношением:
        </p>
        <VocabList
          items={[
            { en: "faith", ru: "вера" },
            { en: "virtue", ru: "добродетель" },
            { en: "the Lord’s Prayer", ru: "молитва господня" },
            { en: "Christ", ru: "Христос" },
            { en: "damnation", ru: "проклятие" },
            { en: "charity", ru: "милосердие, благотворительность" },
            { en: "Christianity", ru: "христианство" },
            { en: "confession", ru: "исповедь" },
            { en: "prayer", ru: "молитва" },
            { en: "heaven", ru: "небеса" },
            { en: "hell", ru: "ад" },
            { en: "cross", ru: "крест" },
          ]}
        />
      </Group>
      <Group>
        <p>Повторите слова в другой последовательности, стараясь запомнить их значение:</p>
        <VocabList
          items={[
            { en: "confession", ru: "исповедь" },
            { en: "faith", ru: "вера" },
            { en: "cross", ru: "крест" },
            { en: "the Lord’s Prayer", ru: "молитва господня" },
            { en: "Christianity", ru: "христианство" },
            { en: "hell", ru: "ад" },
            { en: "damnation", ru: "проклятие" },
            { en: "virtue", ru: "добродетель" },
            { en: "Christ", ru: "Христос" },
            { en: "charity", ru: "милосердие, благотворительность" },
            { en: "heaven", ru: "небеса" },
            { en: "prayer", ru: "молитва" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Употребим теперь новые слова в предложениях. Читайте их вслух и следите за русским
          переводом:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Do you have any **faith** in what he says?",
              ru: "Ты хоть немного веришь в то, что он говорит?",
            },
            {
              en: "**Christ** suffered for our sins.",
              ru: "Христос страдал за наши грехи.",
            },
            {
              en: "We don’t know what **heaven** is like.",
              ru: "Мы не знаем, на что похож рай.",
            },
            {
              en: "Show a bit more **charity**.",
              ru: "Проявите чуть больше милосердия.",
            },
            {
              en: "We know the **Lord’s Prayer** by heart.",
              ru: "Мы знаем Молитву Господню наизусть.",
            },
            {
              en: "Do you often go to **confession**?",
              ru: "Вы часто ходите на исповедь?",
            },
            {
              en: "That is the shortest **prayer** I know.",
              ru: "Это самая короткая молитва, которую я знаю.",
            },
            {
              en: "She doesn’t believe in **hell**.",
              ru: "Она не верит в ад.",
            },
            {
              en: "He died on the **cross** for us.",
              ru: "Он умер на кресте за нас.",
            },
            {
              en: "What is the greatest **virtue**?",
              ru: "Что является величайшей добродетелью?",
            },
            {
              en: "Don’t risk **damnation**!",
              ru: "Не рискуйте быть проклятым.",
            },
            {
              en: "This book is about the history of **Christianity**.",
              ru: "Эта книга об истории христианства.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Заполните пропуски в английских предложениях новыми словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Терпение - это добродетель.", en: "Patience is a {{virtue}}." },
            {
              ru: "Вы когда-нибудь даете деньги на благотворительность?",
              en: "Do you ever give money to {{charity}}?",
            },
            {
              ru: "Должно быть ад — плохое место.",
              en: "{{Hell}} must be a bad place.",
            },
            {
              ru: "Христос нес крест на гору.",
              en: "Christ carried the {{cross}} up the mountain.",
            },
            { ru: "Христос - Сын Божий.", en: "{{Christ}} is God’s Son." },
            { ru: "Моя вера поддерживает меня.", en: "My {{faith}} supports me." },
            {
              ru: "Исповедь приносит Вам облегчение?",
              en: "Does {{confession}} make you feel better?",
            },
            {
              ru: "Он научил нас молитве Господней.",
              en: "He taught us {{the Lord’s Prayer}}.",
            },
            {
              ru: "Мы все надеемся отправиться на небеса.",
              en: "We all hope we’ll go to {{heaven}}.",
            },
            {
              ru: "Они проводят значительную часть дня в молитве.",
              en: "They spend much of their day in {{prayer}}.",
            },
            {
              ru: "Может ли проклятие длиться вечно?",
              en: "Can {{damnation}} last forever?",
            },
            {
              ru: "У христианства было тяжелое начало.",
              en: "{{Christianity}} had a difficult start.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Вот последняя порция новых слов этого урока. Внимательно прочитайте их вслух:</p>
        <VocabList
          items={[
            { en: "Christian", ru: "христианин, христианский" },
            { en: "eternal", ru: "вечный, бессмертный" },
            { en: "virtuous", ru: "добродетельный" },
            { en: "faithful", ru: "верный, преданный" },
            { en: "to convert", ru: "обращать (в веру)" },
            { en: "to reward", ru: "вознаграждать" },
            { en: "to crucify", ru: "распять" },
            { en: "to be eager", ru: "страстно хотеть" },
            { en: "to confess", ru: "исповедоваться" },
            { en: "to damn", ru: "проклять" },
            { en: "to be ignorant", ru: "не знать, быть невежественным" },
            { en: "to redeem", ru: "избавить, искупить" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Употребим теперь новые слова в предложениях. Прочитайте их внимательно вслух и
          познакомьтесь с русским переводом:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "Christ was **crucified**.", ru: "Христа распяли." },
            {
              en: "They tried to **convert** these people.",
              ru: "Они пытались обратить этих людей в веру.",
            },
            {
              en: "We **were eager** to see the match.",
              ru: "Мы очень хотели посмотреть матч.",
            },
            {
              en: "He is a very **ignorant** man.",
              ru: "Он очень невежественный человек.",
            },
            {
              en: "The criminal **confessed** his crimes.",
              ru: "Преступник сознался в своих преступлениях.",
            },
            {
              en: "He is not **faithful** to his wife.",
              ru: "Он не верен своей жене.",
            },
            {
              en: "She is a **virtuous** woman.",
              ru: "Она добродетельная женщина.",
            },
            {
              en: "If God is good, can there be **eternal** damnation?",
              ru: "Если Бог добрый, может ли быть вечное проклятие?",
            },
            {
              en: "You will be **rewarded** for living a virtuous life.",
              ru: "Вы будете вознаграждены за то, что живете добродетельной жизнью.",
            },
            {
              en: "Do you know the three Christian **virtues**?",
              ru: "Вы знаете три христианских добродетели?",
            },
            {
              en: "Christ **redeemed** us from sin.",
              ru: "Христос искупил наши грехи.",
            },
            {
              en: "They are **damned** forever.",
              ru: "Их прокляли навсегда.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Самостоятельно заполните пропуски в английских предложениях новыми словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "“Искупить” - значит “избавить”.",
              en: "“To {{redeem}}” means “to release”.",
            },
            {
              ru: "Дети очень хотят пойти в кино.",
              en: "The children are {{eager}} to go to the cinema.",
            },
            {
              ru: "Я вознаградил его за помощь мне.",
              en: "I {{rewarded}} him for helping me.",
            },
            {
              ru: "Он всегда сохранял верность своим работодателям.",
              en: "He has always been {{faithful}} to his employers.",
            },
            {
              ru: "Попробуй жить добродетельной жизнью.",
              en: "Try to live a {{virtuous}} life.",
            },
            {
              ru: "Какая из христианских добродетелей самая важная?",
              en: "Which of the {{Christian}} virtues is the most important?",
            },
            {
              ru: "Хорошо исповедоваться во всех своих грехах.",
              en: "It is good to {{confess}} all your sins.",
            },
            {
              ru: "Многих людей обратили (в веру) в тот день.",
              en: "Many people were {{converted}} that day.",
            },
            {
              ru: "Христос знал, что он будет распят.",
              en: "Christ knew he was going to be {{crucified}}",
            },
            {
              ru: "Может ли добрый Бог проклять людей?",
              en: "Can a good God {{damn}} people?",
            },
            {
              ru: "Мы часто говорим о вечной жизни.",
              en: "We often speak about {{eternal}} life.",
            },
            {
              ru: "Эти люди слишком невежественны, чтобы понять.",
              en: "These people are too {{ignorant}} to understand.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Вы уже знаете, что глагол <strong>to be</strong> употребляется в качестве
            вспомогательного глагола в настоящем длительном времени и в страдательном (пассивном)
            залоге:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "They **are** __working__.",
              ru: "Они *работают. (наст. длит. вр.)*",
            },
            {
              en: "He **was** __not invited__.",
              ru: "Его *не пригласили. (страд. залог)*",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Если после глагола <strong>to be</strong> стоит инфинитив с частицей <strong>to</strong>,
          то фразу следует переводить как <em>быть должным что-то сделать</em>. Этот глагол
          употребляется для
        </p>
        <p>1) выражения долженствования:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "You **are to leave** the room.",
              ru: "Вы *должны покинуть* комнату.",
            },
            {
              en: "He **is to wait** till we have time for him.",
              ru: "Он *должен подождать*, пока у нас найдется для него время (мы найдем для него время).",
            },
          ]}
        />
        <p>2) ранее запланированного действия:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We **are to meet** in front of the hotel.",
              ru: "Мы *должны встретиться* напротив гостиницы.",
            },
            {
              en: "He **is to appear** on television tonight.",
              ru: "Он *должен появиться* сегодня по телевидению.",
            },
          ]}
        />
        <p>3) возможности:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "How **am I to do** this without tools?",
              ru: "Как же мне это *сделать* без инструментов?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Вы уже, конечно, знакомы с употреблением глагола <strong>to have</strong>. Этот глагол
            является вспомогательным глаголом в настоящем завершенном времени, а{" "}
            <strong>to have to</strong> означает <strong>необходимость сделать что-либо</strong>:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I **haven’t seen** it.",
              ru: "Я этого *не видел*.",
            },
            {
              en: "She said she **had bought** it.",
              ru: "Она сказала, что *купила* это.",
            },
            {
              en: "We **have to** be there at six.",
              ru: "Мы *должны быть* там в шесть.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Глагол <strong>to have</strong>, после которого следует конструкция{" "}
            <strong>“дополнение + инфинитив без частицы to”</strong>, означает указание или приказ:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I will **have my son go** to the greengrocer’s.",
              ru: "Я попрошу сына (скажу своему сыну), чтобы он сходил в овощной магазин.",
            },
            {
              en: "They will **have a mechanic repair** it.",
              ru: "Они дадут механику починить это.",
            },
            {
              en: "He has **had him pay** for it.",
              ru: "Он сказал ему заплатить за это.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Глагол <strong>to have</strong> употребляется часто для того, чтобы показать, что
            действие выполнено не нами самими, а тем, кому мы это поручили. После этого глагола
            ставится дополнение, а затем причастие прошедшего времени:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I’ll **have my car repaired** tomorrow.",
              ru: "Мою машину завтра починят.",
            },
            {
              en: "We **have it cleaned** regularly.",
              ru: "Мы регулярно отдаем это в чистку.",
            },
            {
              en: "He **had that door painted** last week.",
              ru: "Ему покрасили ту дверь на прошлой неделе.",
            },
            {
              en: "I’ll **have my hair cut** tomorrow.",
              ru: "Я пойду стричься завтра.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В последнем упражнении этого урока обобщен весь грамматический материал обеих частей
          урока. Переведите предложения на английский язык. Если возникнут трудности, повторите
          соответствующий раздел урока.
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Она не всегда присоединяется к нам.",
              en: "{{She doesn’t always join us.}}",
            },
            {
              ru: "Мы не стремимся делать это снова.",
              en: "{{We are not eager to do it again.}}",
            },
            { ru: "Мне не нужно ждать этого.", en: "{{I needn’t wait for it.}}" },
            { ru: "Не злитесь так!", en: "{{Don’t be so angry!}}" },
            {
              ru: "Вам нет необходимости доставлять это сегодня.",
              en: "{{You don’t have to deliver it today.}}",
            },
            {
              ru: "Они придут на встречу? -Думаю, (что) нет.",
              en: "{{Will they attend the meeting? -I suppose not.}}",
            },
            { ru: "Он много путешествует?", en: "{{Does he travel much?}}" },
            { ru: "Кто хотел Вас видеть?", en: "{{Who wanted to see you?}}" },
            {
              ru: "Кто не хотел больше оставаться?",
              en: "{{Who didn’t want to stay longer?}}",
            },
            {
              ru: "Едва он взлетел, как на него напали.",
              en: "{{Hardly had he taken off when he was attacked.}}",
            },
            {
              ru: "Она остановилась у своей мамы.",
              en: "{{She is staying with her mother.}}",
            },
            { ru: "Их вскоре арестовали.", en: "{{They were soon arrested.}}" },
            {
              ru: "Вы должны пойти к нему в кабинет.",
              en: "{{You are to go to his office.}}",
            },
            { ru: "Они должны уехать вместе.", en: "{{They are to depart together.}}" },
            { ru: "Откуда я должен знать?", en: "{{How am I to know?}}" },
            { ru: "Я разбил эту тарелку.", en: "{{I have broken this plate.}}" },
            {
              ru: "На этой неделе она должна работать допоздна.",
              en: "{{She has to work late this week.}}",
            },
            { ru: "Мне почистили пальто.", en: "{{I had my coat cleaned.}}" },
            {
              ru: "Вам починили часы?",
              en: "{{Did you have your watch repaired?}}",
            },
            {
              ru: "Мы сказали ему, чтоб он принес это сюда.",
              en: "{{We had him bring it here.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Закончим урок упражнением на произношение:</p>
        <p>
          holy - cold - so - open - ago
          <br />
          virtue - eternal - girl - church - burn
          <br />
          reward - Lord - daughter - all - door
          <br />
          preach - redeem - eager - seem - feel
        </p>
      </Group>
    </>
  );
}
