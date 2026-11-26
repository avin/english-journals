import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function AdvancedLesson05Part2() {
  return (
    <>
      <Group>
        <p>
          <strong>A.</strong> Дополните английские предложения недостающими словами:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Солнце и планеты, вращающиеся вокруг него, образуют Солнечную Систему.",
              en: "The sun and the planets going around it constitute the {{Solar System}}.",
            },
            {
              ru: "Тишину нарушил громкий крик.",
              en: "The {{silence}} was broken by a loud cry.",
            },
            {
              ru: "На экране радара можно видеть корабли противника.",
              en: "One can see enemy vessels on the {{radar screen}}.",
            },
            { ru: "Звезды - это небесные тела.", en: "Stars are {{heavenly bodies}}." },
            {
              ru: "Поверхность озера спокойна.",
              en: "The {{surface}} of the lake is still.",
            },
            {
              ru: "Это самая яркая звезда на небе. Ты ее видишь?",
              en: "That's the brightest {{star}} in the sky. Can you see it?",
            },
            {
              ru: "Ты проведешь нас этими узкими улочками?",
              en: "Will you {{guide}} us through the narrow streets?",
            },
            {
              ru: "Вы исследовали все возможности?",
              en: "Have you {{explored}} all the possibilities?",
            },
            {
              ru: "Вскоре мы узнаем правду (досл.: откроем правду).",
              en: "We'll soon {{discover}} the truth.",
            },
            {
              ru: "Уран - радиоактивный материал.",
              en: "Uranium is a {{radioactive}} material.",
            },
            {
              ru: "Деревья отражались в озере.",
              en: "The trees were {{reflected}} in the lake.",
            },
            {
              ru: "Людям нужен кислород для того, чтобы жить.",
              en: "Humans need {{oxygen}} to live.",
            },
            {
              ru: "Когда сделано это открытие?",
              en: "When was this {{discovery}} made?",
            },
            {
              ru: "Обладает ли эта страна управляемыми ракетами?",
              en: "Has this country got guided {{missiles}}?",
            },
            {
              ru: "На орбите космонавты находятся в состоянии невесомости.",
              en: "Astronauts in orbit are {{weightless}}.",
            },
            {
              ru: "Кто изобрел лампочку?",
              en: "Who {{invented}} the bulb?",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          <strong>B.</strong> Дополните английские предложения недостающими словами, обращая
          внимание на формы единственного и множественного числа существительных и глаголов:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мы должны купить новые самолеты.",
              en: "We have to buy new {{aircraft}}.",
            },
            {
              ru: "Используй все возможные средства, чтобы убедить своих родителей.",
              en: "Use whatever {{means}} you can to persuade your parents.",
            },
            {
              ru: "Последняя серия экспериментов была успешной?",
              en: "Was the latest {{series}} of experiments successful?",
            },
            {
              ru: "Полиция, наконец, поймала опасного преступника.",
              en: "The {{police have}} finally caught the dangerous criminal.",
            },
            {
              ru: "Убедись, что товар застрахован.",
              en: "Make sure that the {{merchandise}} is insured.",
            },
            {
              ru: "У нее тридцать голов крупного рогатого скота.",
              en: "She has thirty head of {{cattle}}.",
            },
            {
              ru: "Правительство планирует новое повышение налогов.",
              en: "The {{government is/are}} planning new tax increases.",
            },
            {
              ru: "Все в моей семье высокого роста.",
              en: "My {{family are}} all tall.",
            },
            { ru: "Наша команда выигрывает.", en: "Our {{team is/are}} winning." },
            {
              ru: "Российская общественность не интересуется этой проблемой.",
              en: "The Russian {{public is/are}} not interested in this problem.",
            },
            { ru: "Где эти бараки?", en: "Where are these {{barracks}}?" },
            {
              ru: "Люди говорят, что он вор.",
              en: "{{People say}} that he is a thief.",
            },
            {
              ru: "Духовенство поддерживает эту идею.",
              en: "The {{clergy support}} this idea.",
            },
            {
              ru: "Экипаж прошел успешно все тесты.",
              en: "The {{crew have}} successfully passed all the tests.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          А теперь выучим новые слова, которые используются во второй части текста. Читайте их
          внимательно вслух:
        </p>
        <VocabList
          items={[
            { en: "to be committed to", ru: "быть вовлеченным в" },
            { en: "range (of)", ru: "диапазон, пределы, ряд" },
            { en: "taste", ru: "вкус" },
            { en: "programme maker", ru: "создатель программ (телевизионных)" },
            { en: "to transmit", ru: "транслировать, передавать" },
            { en: "consequence", ru: "результат, следствие" },
            { en: "as a consequence", ru: "в результате" },
            { en: "unthinkable", ru: "невообразимое, невероятное" },
            { en: "thus", ru: "таким образом, значит" },
            { en: "society", ru: "общество" },
            { en: "gradual", ru: "постепенный, последовательный" },
            { en: "to adjust oneself to", ru: "приспособиться к, привыкнуть к" },
            { en: "gruesome", ru: "ужасный, отвратительный" },
            { en: "image", ru: "имидж, изображение, картина" },
            { en: "predisposed to", ru: "предрасположенный, склонный к (тому, чтобы)" },
            { en: "to assume", ru: "предполагать, допускать" },
          ]}
        />

        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He's **committed** to helping people in need.",
              ru: "Он привержен оказанию помощи нуждающимся.",
            },
            {
              en: "He presented a wide **range** of options.",
              ru: "Он представил широкий диапазон вариантов.",
            },
            {
              en: "His **taste** is somewhat strange.",
              ru: "Его вкус несколько странен.",
            },
            {
              en: "He's a talented **programme maker**.",
              ru: "Он талантливый создатель программ.",
            },
            {
              en: "The programme will be **transmitted** tonight.",
              ru: "Эта программа будет транслироваться сегодня вечером.",
            },
            {
              en: "Do you realize the **consequences** of your foolish behaviour?",
              ru: "Отдаешь ли ты себе отчет в последствиях своего глупого поведения?",
            },
            {
              en: "**As a consequence** of the changes I've been dismissed.",
              ru: "В результате перемен я был уволен с работы.",
            },
            {
              en: "Their victory is **unthinkable**.",
              ru: "Их победа немыслима.",
            },
            {
              en: "He is not a specialist. **Thus**, he cannot get this job.",
              ru: "Он не специалист. Значит, он не может получить эту работу.",
            },
            {
              en: "Such behaviour is not accepted in our **society**.",
              ru: "Такое поведение не принято в нашем обществе.",
            },
            {
              en: "There has been a **gradual** increase in the cost of living.",
              ru: "Наблюдалось постепенное увеличение стоимости жизни.",
            },
            {
              en: "We have to **adjust ourselves** to new conditions.",
              ru: "Мы должны приспосабливаться к новым условиям.",
            },
            {
              en: "How can I improve my **image**?",
              ru: "Как я могу улучшить свой имидж?",
            },
            {
              en: 'What I saw there may be described as "**gruesome**".',
              ru: 'То, что я там увидел, можно описать как "ужасное".',
            },
            {
              en: "After I've heard all the things about her, I'm not **predisposed** to like her.",
              ru: "После всего, что я услышал о ней, я не склонен полюбить ее.",
            },
            {
              en: "Let's **assume** you are right.",
              ru: "Предположим, что ты прав.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>Society gradually adjusts itself to gruesome images shown on television</em>
        </p>

        <p>Вот вторая часть текста о насилии на телеэкране. Прочтите его внимательно:</p>
        <div>
          <p>
            <strong>Violence on television (part two)</strong>
          </p>
          <p>
            We are told television is committed to providing a range of programmes to suit different
            tastes. But television producers and programme makers are unwilling to recognize that by
            the kind of programmes they transmit they help to form the tastes for which they cater.
          </p>
          <p>
            What happens as a consequence is the fact that our taste is slowly changed until it
            becomes possible to transmit scenes which, not long before, would have been unthinkable.
            Thus, society gradually adjusts itself to gruesome images shown on television. As a
            result, people predisposed to violence are encouraged to assume that violence is just a
            normal part of everyday life.
          </p>
        </div>
        <p>Попробуйте самостоятельно перевести предыдущий текст на русский язык:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We are told television is committed to providing a range of programmes to suit different tastes.",
              ru: "Нам говорят, что телевидение привержено предоставлению ряда программ, соответствующих разным вкусам.",
            },
            {
              en: "But television producers and programme makers are unwilling to recognize...",
              ru: "Но телевизионные продюсеры и создатели программ неохотно признают...,",
            },
            {
              en: "that by the kind of programmes they transmit they help to form the tastes for which they cater.",
              ru: "...что видом программ, которые они транслируют, они помогают формировать вкусы, которые они удовлетворяют.",
            },
            {
              en: "What happens as a consequence is the fact that our taste is slowly changed...",
              ru: "То, что происходит в результате, — это тот факт, что наш вкус медленно изменяется, ...",
            },
            {
              en: "...until it becomes possible to transmit scenes which, not long before, would have been unthinkable.",
              ru: "...пока не станет возможным транслировать сцены, которые, незадолго до того, были бы немыслимы.",
            },
            {
              en: "Thus, society gradually adjusts itself to gruesome images shown on television.",
              ru: "Таким образом, общество постепенно приспосабливается к ужасным образам, показываемым по телевидению.",
            },
            {
              en: "As a result, people predisposed to violence are encouraged to assume that violence is just a normal part of everyday life.",
              ru: "В результате людей, предрасположенных к насилию, поощряют предполагать, что насилие — это просто нормальная часть повседневной жизни.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          Еще раз используем предложения этого текста в упражнении. На этот раз дополните их
          недостающими словами:
        </p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            {
              ru: "Телевидение привержено предоставлению ряда программ, ...",
              en: "Television is {{committed to}} providing a {{range}} of programmes...",
            },
            {
              ru: "...соответствующих разным вкусам.",
              en: "...to suit different {{tastes}}.",
            },
            {
              ru: "Создатели программ неохотно признают,...",
              en: "{{Programme makers}} are unwilling to recognize...",
            },
            {
              ru: "...что видом программ, которые они транслируют, они помогают формировать вкусы...",
              en: "...that by the kind of programmes they {{transmit}} they help to form the tastes...",
            },
            {
              ru: "То, что происходит в результате, — это тот факт ...",
              en: "What happens {{as a consequence}} is the fact...",
            },
            {
              ru: "Таким образом, общество постепенно приспосабливается к...",
              en: "{{Thus, society gradually adjusts itself to}}...",
            },
            {
              ru: "... ужасным образам, показываемым по телевидению.",
              en: "...{{gruesome images}} shown on television.",
            },
            {
              ru: "В результате людей, предрасположенных к насилию, поощряют предполагать, что насилие — это просто нормальная часть повседневной жизни.",
              en: "As a result people {{predisposed to}} violence are encouraged to {{assume}} that violence is just a normal part of everyday life.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите словосочетания на английский язык:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "нам говорят", en: "{{we are told}}" },
            { ru: "различные вкусы", en: "{{different tastes}}" },
            { ru: "они неохотно признают", en: "{{they are unwilling to recognize}}" },
            { ru: "(это) становится возможным", en: "{{it becomes possible}}" },
            { ru: "об этом и подумать невозможно", en: "{{it is unthinkable}}" },
            { ru: "в результате", en: "{{as a result, as a consequence}}" },
            {
              ru: "люди, склонные к (предрасположенные)",
              en: "{{people predisposed to}}",
            },
            { ru: "их побуждают...", en: "{{they are encouraged to}}" },
          ]}
        />
      </Group>

      <Group>
        <p>
          Познакомьтесь с выражениями, в которых используется глагол <strong>to make</strong>:
        </p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            { en: "make an accusation", ru: "обвинять" },
            { en: "make an attempt", ru: "пробовать, стараться, делать попытку" },
            { en: "make a comment", ru: "прокомментировать" },
            { en: "make a decision", ru: "принимать решение" },
            { en: "make a difference", ru: "составлять разницу, иметь значение" },
            { en: "make an effort", ru: "прилагать усилия" },
            { en: "make a fire", ru: "разжигать (печь, костер), разжечь огонь" },
            { en: "make a fool of someone", ru: "сделать из кого-то дурака" },
            { en: "make a fuss", ru: "создавать шум, суматоху" },
            { en: "make an impression", ru: "произвести впечатление на" },
            { en: "make a meal", ru: "приготовить еду" },
            { en: "make a mistake", ru: "совершить ошибку" },
            { en: "make money", ru: "делать/зарабатывать деньги" },
            { en: "make a noise", ru: "создавать шум" },
            { en: "make an offer", ru: "делать предложение, предлагать" },
            { en: "make progress", ru: "прогрессировать, достигать успехов" },
            { en: "make a promise", ru: "обещать, давать обещание" },
            { en: "make a remark", ru: "делать замечание" },
            { en: "make a request", ru: "просить" },
            { en: "make a statement", ru: "делать заявление" },
          ]}
        />
      </Group>
      <Group>
        <p>
          А теперь проверьте, запомнили ли Вы эти словосочетания. Переведите предложения на
          английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Знаешь ли ты, как разжечь огонь?",
              en: "{{Do you know how to make a fire?}}",
            },
            {
              ru: "Он сделал замечание, которое я не смог понять.",
              en: "{{He made a remark I couldn't understand.}}",
            },
            {
              ru: "Почему ты устраиваешь столько шума из-за этого?",
              en: "{{Why are you making so much fuss about this thing?}}",
            },
            {
              ru: "Ты не приложила никаких усилий, чтобы улучшить свое владение английским.",
              en: "{{You have made no effort to improve your command of English.}}",
            },
            {
              ru: "Зачем ты дал это обещание?",
              en: "{{Why did you make this promise?}}",
            },
            { ru: "Ты сделал из меня дурака.", en: "{{You made a fool of me.}}" },
            {
              ru: "Он зарабатывает много денег на бирже.",
              en: "{{He makes a lot of money at the Stock Exchange.}}",
            },
            {
              ru: "Ты не добился больших успехов со времени нашей последней встречи.",
              en: "{{You haven't made much progress since our last meeting.}}",
            },
            {
              ru: "Вчера я вынужден был сделать пространное заявление в полицейском участке.",
              en: "{{Yesterday I had to make a long statement at the police station.}}",
            },
            {
              ru: "Не могли бы Вы, по крайней мере, попытаться улыбнуться?",
              en: "{{Could you at least make an attempt to smile?}}",
            },
            {
              ru: "Не шуми. Дети спят.",
              en: "{{Don't make a noise. The children are asleep.}}",
            },
            {
              ru: "Мы делаем Вам предложение, от которого не следует отказываться.",
              en: "{{We're making you an offer you shouldn't reject.}}",
            },
            {
              ru: "Я должен сделать запрос на новые поставки.",
              en: "{{I must make a request for new supplies.}}",
            },
            {
              ru: "Когда Вы приняли это решение?",
              en: "{{When did you make this decision?}}",
            },
            {
              ru: "Не стоит предъявлять обвинение, если у Вас нет улик.",
              en: "{{You shouldn't make an accusation if you have no evidence.}}",
            },
            {
              ru: "Я не понимаю, почему ты сделал такую простую ошибку.",
              en: "{{I don't understand why you've made such a simple mistake.}}",
            },
            {
              ru: "Это имеет какое-нибудь значение?",
              en: "{{Does it make any difference?}}",
            },
            {
              ru: "Ты произвел на него большое впечатление. Это можно было заметить.",
              en: "{{You made a great impression on him. It was noticeable.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В английском языке существует много слов, которые имеют очень похожее написание и
          произношение, но различное значение. Вот некоторые из них:
        </p>
        <p>prize — price</p>
        <p>to advise — advice</p>
        <p>to lose — loose</p>
        <p>
          <strong>prize</strong> — награда, приз
        </p>
        <p>
          <strong>price</strong> — цена
        </p>
        <p>
          Обратите внимание, что <strong>prize</strong> при произношении заканчивается на{" "}
          <strong>z</strong>, в то время как <strong>price</strong> — на <strong>s</strong>. В этом
          случае разница в написании и произношении помогает понять, что мы имеем дело с разными
          словами.
        </p>

        <p>
          <strong>to advise</strong> — советовать
        </p>
        <p>
          <strong>advice</strong> — совет
        </p>
        <p>
          В этом случае разница в написании и произношении помогает отличить глагол от
          существительного.
        </p>
        <p>
          <strong>to lose</strong> — потерять, лишиться
        </p>
        <p>
          <strong>loose</strong> — свободный, просторный
        </p>
        <p>И на этот раз небольшая разница в произношении приводит к изменению значения слов.</p>
      </Group>
      <Group>
        <p>
          Используем новые слова в предложениях. При их переводе на английский язык обратите
          внимание на произношение ключевых слов:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Нам нужен твой совет.", en: "{{We need your advice.}}" },
            {
              ru: "Какую награду ты получишь?",
              en: "{{What prize will you receive?}}",
            },
            { ru: "Я никогда не теряю терпения.", en: "{{I never lose patience.}}" },
            {
              ru: "Тебе известна цена этого автомобиля?",
              en: "{{Do you know the price of this car?}}",
            },
            {
              ru: "Я советую тебе не курить так много.",
              en: "{{I advise you not to smoke so much.}}",
            },
            {
              ru: "Я купил эти сладости на развес, а не в коробке.",
              en: "{{I bought these sweets loose, not in a box.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Для повторения слов этой части урока переведите предложения на английский язык:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Товар был доставлен надлежащим образом.",
              en: "{{The merchandise was duly delivered.}}",
            },
            {
              ru: "Я признаю, что ты прав, но я по-прежнему думаю, что мы можем что-то с этим сделать.",
              en: "{{I concede you're right, but I still think we can do something about it.}}",
            },
            {
              ru: "Удобно ли тебе зайти за мной в десять?",
              en: "{{Will it suit you to call for me at ten o'clock?}}",
            },
            {
              ru: "Наше предприятие предлагает широкий диапазон услуг.",
              en: "{{Our company offers a wide range of services.}}",
            },
            {
              ru: "В этом докладе полно ужасных фактов.",
              en: "{{The report is full of gruesome facts.}}",
            },
            {
              ru: "Вам не следовало прибегать к насилию.",
              en: "{{You shouldn't have resorted to violence.}}",
            },
            {
              ru: "Почему ты не хочешь признать это поражение?",
              en: "{{Why don't you want to acknowledge this defeat?}}",
            },
            {
              ru: "Твои шутки обидны для нас обоих.",
              en: "{{Your jokes are offensive to both of us.}}",
            },
            { ru: "Это вымышленный персонаж.", en: "{{This is a fictional character.}}" },
            {
              ru: "Мы попробуем получить как можно больше информации о его соучастнике.",
              en: "{{We'll try to get as much information about his accomplice as possible.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          А теперь поупражняемся в произношении английского гласного, среднего между русскими э и а.
          Прочтите вслух слова, которые содержат этот звук:
        </p>
        <p>
          <strong>back</strong>; <strong>bag</strong>; <strong>crack</strong>;{" "}
          <strong>Paris</strong>; <strong>packet</strong>; <strong>wrap</strong>;{" "}
          <strong>perhaps</strong>; <strong>pack</strong>; <strong>lack</strong>;{" "}
          <strong>sad</strong>
        </p>
        <p>
          Заметьте, что перед звонкими согласными этот звук произносится несколько дольше, чем перед
          глухими.
        </p>
        <p>
          Потренируем теперь произношение этого звука в предложениях. Читайте старательно вслух:
        </p>
        <ul>
          <li>I&apos;ll pack the bag.</li>
          <li>Don&apos;t put my bag on the rack.</li>
          <li>The bag&apos;s on the rack.</li>
          <li>I have no appetite for an apple.</li>
          <li>The man married a fat woman.</li>
          <li>The cat sat on the mat.</li>
          <li>There&apos;s a band in the shop.</li>
        </ul>
      </Group>
    </>
  );
}
