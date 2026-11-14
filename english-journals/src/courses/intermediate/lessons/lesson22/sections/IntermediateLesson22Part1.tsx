import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function IntermediateLesson22Part1() {
  return (
    <>
      <h2>УРОК 22. ЧАСТЬ ПЕРВАЯ</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>
            Повторите слова, относящиеся к теме финансовой деятельности. Дополните предложения одним
            из следующих выражений: 1. account　2. cheque　3. instalments　4. loan　5. rate of
            interest　6. coins　7. bank　8. form　9. information　10. balance　11. withdrawal　12.
            deposit
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Этот банк закрывается в четыре часа.",
                en: "This {{bank}} closes at four o’clock.",
              },
              {
                ru: "Ты должен будешь подписать этот формуляр.",
                en: "You will have to sign this {{form}}.",
              },
              {
                ru: "Мы имеем счет в том же самом банке.",
                en: "We have an {{account}} at the same bank.",
              },
              {
                ru: "Монеты тяжелее банкнот.",
                en: "{{Coins}} are heavier than paper money.",
              },
              {
                ru: "Какое сальдо было на твоем счету первого января?",
                en: "What was the {{balance}} of your account on the first of January?",
              },
              {
                ru: "Я должен был сделать очередное изъятие со счета, чтобы заплатить за мой новый плащ.",
                en: "I had to make another {{withdrawal}} to pay for my new coat.",
              },
              {
                ru: "Вот ещё один чек, по которому ты можешь получить (наличными).",
                en: "Here is another {{cheque}} for you to cash.",
              },
              {
                ru: "Больше информации будет дано позже.",
                en: "More {{information}} will be given later.",
              },
              {
                ru: "Ты должен сделать первое вложение (денег) в течение трех дней.",
                en: "You will have to make the first {{deposit}} within three days.",
              },
              {
                ru: "Ему будет позволено платить помесячно.",
                en: "He will be allowed to pay in monthly {{instalments}}.",
              },
              {
                ru: "Процентная ставка сейчас слишком высока.",
                en: "The {{rate of interest}} is too high now.",
              },
              {
                ru: "Без регулярного дохода Вы не можете получить кредит.",
                en: "Without a regular income you can’t get a {{loan}}.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Заполните пробелы в английских предложениях:</p>
          <TransExercise
            direction="ru-en"
            items={[
              { ru: "Готовы ли они платить?", en: "Are they {{prepared}} to pay?" },
              {
                ru: "Она позвонит, когда прибудет на место.",
                en: "She will {{call}} when she has arrived.",
              },
              {
                ru: "Когда ты реализовал этот чек?",
                en: "When did you {{cash}} the cheque?",
              },
              {
                ru: "Достаточно ли безопасно озеро, чтобы там плавали дети?",
                en: "Is the lake {{safe}} enough for the children to go swimming there?",
              },
              { ru: "Какое сейчас сальдо?", en: "What is the {{present}} balance?" },
              {
                ru: "Я хочу, чтобы Вы выплатили (сняли со счета) больше.",
                en: "I want you to {{withdraw}} more.",
              },
              {
                ru: "Она не помнит, каким было предыдущее сальдо.",
                en: "She doesn’t remember what the {{previous}} balance was.",
              },
              {
                ru: "Нам нужно будет занять больше.",
                en: "We shall have to {{borrow}} more.",
              },
              {
                ru: "Уверен ли ты, что этого хватит?",
                en: "{{Are you sure}} it’s enough?",
              },
              {
                ru: "Это достаточно рискованное дело для меня.",
                en: "That is too {{risky}} a thing for me to do.",
              },
              {
                ru: "Сколько Вы ему заняли?",
                en: "How much have you {{lent}} to him?",
              },
              {
                ru: "Вы уже заполнили формуляр?",
                en: "Have you {{filled}} in the form yet?",
              },
              { ru: "Скоро мы уплатим больше.", en: "We shall soon {{deposit}} more." },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Повторим употребление отглагольных существительных (герундия). Переведите на английский
          язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Вождение автомобиля не так уж сложно, как Вам кажется.",
              en: "{{Driving is not so difficult as you may think.}}",
            },
            {
              ru: "После бритья он торопливо вышел.",
              en: "{{After shaving he left in a hurry.}}",
            },
            {
              ru: "Он продолжал копать картошку.",
              en: "{{He went on digging potatoes.}}",
            },
            {
              ru: "Преподавать - это то, чем она хочет заниматься больше всего.",
              en: "{{Teaching is what she wants to do most of all.}}",
            },
            {
              ru: "Курение должно быть запрещено в общественных местах.",
              en: "{{Smoking should be forbidden in public places.}}",
            },
            { ru: "Любишь ли ты плавание?", en: "{{Do you like swimming?}}" },
            { ru: "Никто не любит ждать.", en: "{{Nobody likes waiting.}}" },
            { ru: "Увидеть - значит поверить.", en: "{{Seeing is believing.}}" },
            {
              ru: "Ты здорово нам поможешь, если будешь писать разборчиво.",
              en: "{{You can help us a lot by writing clearly.}}",
            },
            {
              ru: "Мне не нравится вождение автомобиля в темноте.",
              en: "{{I don’t like driving in the dark.}}",
            },
            {
              ru: "Она любит плавание в реке.",
              en: "{{She likes swimming in the river.}}",
            },
            {
              ru: "Хороший завтрак очень важен.",
              en: "{{Having a good breakfast is important.}}",
            },
            {
              ru: "Съесть яблоко время от времени - полезно для зубов.",
              en: "{{Eating an apple now and then is good for your teeth.}}",
            },
            {
              ru: "Вы учитесь многому, благодаря чтению.",
              en: "{{You learn a lot by reading.}}",
            },
            {
              ru: "Написав несколько писем, он покинул офис.",
              en: "{{After writing some letters he left the office.}}",
            },
            {
              ru: "Перед тем, как войти, я послушал у двери несколько мгновений.",
              en: "{{Before entering I listened at the door for a few moments.}}",
            },
            {
              ru: "Она торопливо шла по улицам, не глядя ни на кого.",
              en: "{{Without looking at anybody she hurried through the streets.}}",
            },
            {
              ru: "Кто может отучить его пить так много?",
              en: "{{Who can prevent him from drinking so much?}}",
            },
            {
              ru: "Будучи учителем, он, кроме того, переводит книги.",
              en: "{{Besides being a teacher he translates books.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите вслух новые существительные, обращая внимание на перевод:</p>
        <VocabList
          items={[
            { en: "orphan", ru: "сирота" },
            { en: "generosity", ru: "щедрость, великодушие" },
            { en: "undertaker", ru: "похоронный агент" },
            { en: "wreath", ru: "венок, венец" },
            { en: "gravity", ru: "серьёзность, достоинство" },
            { en: "condolences", ru: "соболезнование, выражение сочувствия" },
            { en: "hearse", ru: "катафалк" },
            { en: "starvation", ru: "голод, голодная смерть" },
            { en: "sorrow", ru: "печаль" },
            { en: "emotion", ru: "эмоции, чувства" },
            { en: "decay", ru: "гниение, разложение, порча" },
            { en: "atmosphere", ru: "атмосфера" },
          ]}
        />
      </Group>
      <Group>
        <p>Повторите их в другом порядке:</p>
        <VocabList
          items={[
            { en: "gravity", ru: "серьёзность, достоинство" },
            { en: "atmosphere", ru: "атмосфера" },
            { en: "undertaker", ru: "похоронный агент" },
            { en: "wreath", ru: "венок, венец" },
            { en: "emotion", ru: "эмоции, чувства" },
            { en: "orphan", ru: "сирота" },
            { en: "hearse", ru: "катафалк" },
            { en: "generosity", ru: "щедрость, великодушие" },
            { en: "sorrow", ru: "печаль" },
            { en: "starvation", ru: "голод, голодная смерть" },
            { en: "condolences", ru: "соболезнование, выражение сочувствия" },
            { en: "decay", ru: "гниение, разложение, порча" },
          ]}
        />
      </Group>
      <Group>
        <p>Употребим новые слова в предложениях. Читайте вслух в соответствии с транскрипцией:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Let me offer you my **condolences**.",
              ru: "Позвольте мне выразить мои соболезнования.",
            },
            {
              en: "We shall have to send for an **undertaker**.",
              ru: "Нам следует вызвать похоронного агента.",
            },
            {
              en: "The negotiations took place in a friendly **atmosphere**.",
              ru: "Переговоры проходили в дружеской атмосфере.",
            },
            {
              en: "The deceased was well-known for his **generosity**.",
              ru: "Покойный был хорошо известен своим великодушием.",
            },
            {
              en: "Millions of people are threatened by **starvation**.",
              ru: "Миллионы людей находятся под угрозой голодной смерти.",
            },
            {
              en: "When my uncle died my cousins became **orphans**.",
              ru: "Когда умер мой дядя, мои двоюродные братья остались сиротами.",
            },
            {
              en: "Hundreds of people followed the **hearse** through the streets.",
              ru: "Сотни людей шли по улицам за катафалком.",
            },
            {
              en: "After death **decay** soon sets in.",
              ru: "Вскоре после смерти начинается разложение.",
            },
            {
              en: "She won’t have to bear her **sorrow** alone.",
              ru: "Она не должна будет переносить свою печаль в одиночестве.",
            },
            {
              en: "The coffin was covered with **wreaths**.",
              ru: "Гроб был покрыт венками.",
            },
            {
              en: "His face did not show any **emotion**.",
              ru: "Его лицо не выражало никакого чувства.",
            },
            {
              en: "Only then did he realize **the gravity** of the situation.",
              ru: "Только тогда он осознал всю серьёзность ситуации.",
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
              ru: "Вы должны начинать бороться с порчей зубов в раннем возрасте.",
              en: "You have to start fighting tooth {{decay}} at an early age.",
            },
            {
              ru: "Атмосфера Земли сильно загрязнена.",
              en: "The Earth’s {{atmosphere}} is badly polluted.",
            },
            {
              ru: "Обильный урожай может предупредить голод.",
              en: "Abundant crops may prevent {{starvation}}",
            },
            {
              ru: "(Этот) Венок состоял из большого количества разнообразных цветов.",
              en: "The {{wreath}} had many different kinds of flowers in it.",
            },
            {
              ru: "Похоронный агент проследит за этим.",
              en: "The {{undertaker}} will see to it.",
            },
            {
              ru: "Многие из нас боятся показывать другим свои чувства.",
              en: "Many of us are afraid to show our {{emotions}} to others.",
            },
            {
              ru: "Я поблагодарил ее за великодушие.",
              en: "I thanked her for her {{generosity}}.",
            },
            {
              ru: "Нужно будет позаботиться об этих сиротах.",
              en: "These {{orphans}} will have to be taken care of.",
            },
            {
              ru: "Многие соболезнования пришли из-за границы.",
              en: "Many of the {{condolences}} came from abroad.",
            },
            {
              ru: "Мы должны научиться жить с печалью.",
              en: "We have to learn to live with {{sorrow}}.",
            },
            {
              ru: "Она по-настоящему не понимает серьезности ситуации.",
              en: "She doesn’t really understand the {{gravity}} of the situation.",
            },
            {
              ru: "Катафалк должен приехать к церкви в десять тридцать.",
              en: "The {{hearse}} is to arrive at the church at half past ten.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите вслух новые слова, опираясь на транскрипцию и обращая внимание на перевод:</p>
        <VocabList
          items={[
            { en: "solemn", ru: "торжественный" },
            { en: "to affect", ru: "коснуться, волновать, трогать" },
            { en: "to pity", ru: "жалеть, умиляться" },
            { en: "emotional", ru: "эмоциональный, чувственный, волнующий" },
            { en: "to control", ru: "контролировать, управлять" },
            { en: "rational", ru: "рациональный" },
            { en: "to decay", ru: "гнить, разлагаться" },
            { en: "admirable", ru: "превосходный, достойный удивления" },
            { en: "to overwhelm", ru: "подавить, засыпать (чем-либо)" },
            { en: "overwhelming", ru: "подавляющий, непреодолимый, переполняющий" },
            { en: "generous", ru: "щедрый, великодушный" },
            { en: "to starve", ru: "умирать от голода, голодать" },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите вслух предложения с новыми словами, обращая внимание на перевод:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The news of his death **affected** her deeply.",
              ru: "Известие о его смерти тронуло её очень глубоко.",
            },
            {
              en: "There was a **solemn** atmosphere in the church.",
              ru: "В церкви была торжественная атмосфера.",
            },
            {
              en: "**Overwhelming** sorrow was felt by all of us.",
              ru: "Все мы чувствовали непреодолимую печаль.",
            },
            {
              en: "The way he bears his loss is **admirable**.",
              ru: "То, как он переносит свою утрату, достойно удивления.",
            },
            {
              en: "Try **to control** your emotions.",
              ru: "Попытайся управлять своими чувствами.",
            },
            {
              en: "That is very **generous** of you.",
              ru: "Это очень великодушно с твоей стороны.",
            },
            {
              en: "We have to talk about this in a **rational** way.",
              ru: "Мы должны поговорить об этом рационально (без эмоций).",
            },
            {
              en: "We can’t let those children **starve**, can we?",
              ru: "Мы не можем позволить, чтобы те дети голодали, ведь так?",
            },
            {
              en: "The bodies had already started **to decay**.",
              ru: "Тела уже начали разлагаться.",
            },
            {
              en: "These people are **to be pitied**.",
              ru: "Этих людей нужно жалеть.",
            },
            {
              en: "His speech was very **emotional**.",
              ru: "Его речь была очень эмоциональной.",
            },
            {
              en: "We are **overwhelmed** with work at the moment.",
              ru: "Сейчас мы перегружены работой.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Заполните пропуски в английских предложениях. Не забывайте читать вслух:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мы еще не можем управлять погодой.",
              en: "We cannot {{control}} the weather yet.",
            },
            {
              ru: "Она очень эмоциональная женщина.",
              en: "She is a very {{emotional}} woman.",
            },
            {
              ru: "Нас засыпали вопросами.",
              en: "They {{overwhelmed}} us with questions.",
            },
            {
              ru: "Когда атомы распадаются, они излучают радиацию.",
              en: "When atoms {{decay}} they emit radiation.",
            },
            {
              ru: "Состоялась траурная похоронная служба.",
              en: "A {{solemn}} funeral service was held.",
            },
            {
              ru: "Он жалел тех, кто имел ещё меньше, чем он.",
              en: "He {{pitied}} those who had even less than he had.",
            },
            {
              ru: "У нас большие запасы этого товара.",
              en: "We have a {{generous}} supply of that article.",
            },
            {
              ru: "Забастовка повлияла на многих людей.",
              en: "Many people are {{affected}} by the strike.",
            },
            {
              ru: "Попробуем быть рациональными в этом вопросе.",
              en: "Let’s try to be {{rational}} about this.",
            },
            {
              ru: "Он великолепно провел нас в обход грозы.",
              en: "He {{admirably}} navigated us around the thunderstorm.",
            },
            {
              ru: "Многие заключенные были доведены ими до голодной смерти.",
              en: "Many prisoners had been {{starved}} to death by them.",
            },
            {
              ru: "Их танки были уничтожены в одной сокрушительной атаке.",
              en: "Their tanks were destroyed in one {{overwhelming}} attack.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <i>
            Некоторые глаголы не передают действий, а используются для обозначения умственных
            состояний, ощущений или отношений. Такие глаголы употребляются только в простом
            настоящем времени. Эти глаголы можно объединить в несколько групп.
          </i>
        </p>
        <p>
          <i>1. Глаголы, передающие субъективные отношения:</i>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He **fears** the criticism of his friends.",
              ru: "Он боится критики со стороны своих друзей.",
            },
            {
              en: "I **prefer** to stay at home.",
              ru: "Я предпочитаю оставаться дома.",
            },
            {
              en: "She **despises** those people.",
              ru: "Она презирает тех людей.",
            },
            {
              en: "We **like** your new girl-friend.",
              ru: "Нам нравится твоя новая подруга.",
            },
            {
              en: "You **love** that kind of film, don’t you?",
              ru: "Тебе нравятся такие фильмы, не так ли?",
            },
            {
              en: "He **hates** pop music.",
              ru: "Он ненавидит популярную музыку.",
            },
            {
              en: "He **supposed** I could help him.",
              ru: "Он предполагал, что я мог бы помочь ему.",
            },
            {
              en: "She **thinks** it will be all right.",
              ru: "Она считает, что всё будет в порядке.",
            },
          ]}
        />
        <p>
          <i>2. Глаголы, обозначающие непроизвольное чувственное восприятие:</i>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I see a rose.", ru: "Я вижу розу (хочу я этого или нет)." },
            { en: "I hear music.", ru: "Я слышу музыку (хочу я этого или нет)." },
          ]}
        />
        <p>
          <i>
            Глаголы, передающие произвольное чувственное восприятие, обозначают действия, поэтому
            они употребляются в продолжительном времени:
          </i>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I am looking at the rose.",
              ru: "Я смотрю на розу (потому что хочу).",
            },
            {
              en: "I am listening to the music.",
              ru: "Я слушаю музыку (потому что хочу).",
            },
          ]}
        />
        <p>
          <i>
            3. Глаголы, имеющие значение «обладать» (<b>have, belong, contain, own, possess</b>):
          </i>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I have a nice house.", ru: "У меня хороший дом." },
            { en: "This house belongs to us.", ru: "Этот дом принадлежит нам." },
            { en: "This box contains books.", ru: "Этот ящик содержит книги." },
          ]}
        />
        <p>
          <i>
            4. Некоторые из приведенных выше глаголов могут употребляться в продолжительном времени
            в тех своих значениях, которые передают действие:
          </i>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He **sees** a rose.",
              ru: "Он видит розу (состояние).",
            },
            {
              en: "He is **seeing** his friend off.",
              ru: "Он провожает своего приятеля (действие).",
            },
            {
              en: "He **thinks** it’s a rose.",
              ru: "Он считает, что это роза, (умственное состояние).",
            },
            {
              en: "He is thinking about his friend.",
              ru: "Он думает о своем друге (действие).",
            },
            {
              en: "He has a nice house.",
              ru: "Он обладает хорошим домом (состояние).",
            },
            {
              en: "He is **having** some coffee now.",
              ru: "Он пьет кофе сейчас (действие).",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите предложения на английский язык, используя новые правила:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Они предпочитают подождать еще несколько часов.",
              en: "{{They prefer to wait for a few more hours.}}",
            },
            {
              ru: "Ей нравятся многие стили музыки.",
              en: "{{She likes many kinds of music.}}",
            },
            {
              ru: "Мой брат не любит длинных речей.",
              en: "{{My brother hates long speeches.}}",
            },
            {
              ru: "Мы презираем людей, которые делают такие вещи.",
              en: "{{We despise people that do such things.}}",
            },
            { ru: "Я люблю его стихи.", en: "{{I love his poems.}}" },
            {
              ru: "Мы боимся их подводных лодок.",
              en: "{{We fear their submarines.}}",
            },
            {
              ru: "Я услышал вдали поезд.",
              en: "{{I heard a train in the distance.}}",
            },
            {
              ru: "Ты предполагаешь, что они закончат это вовремя?",
              en: "{{Do you suppose they will finish it in time?}}",
            },
            {
              ru: "Я чувствую, что мы не знаем достаточно, чтобы судить об этом.",
              en: "{{I feel we don’t know enough to judge.}}",
            },
            {
              ru: "Почему ты думаешь, что у нас нет времени?",
              en: "{{Why do you think there is no time for us to lose?}}",
            },
            {
              ru: "Я верил каждому произнесенному ею слову.",
              en: "{{I believed every word she said.}}",
            },
            {
              ru: "Видишь ли ты какую-нибудь разницу?",
              en: "{{Do you see any difference?}}",
            },
            {
              ru: "Он чувствовал холод всё сильнее.",
              en: "{{He was feeling the cold more and more.}}",
            },
            {
              ru: "Я встречаюсь с его учителями регулярно, но это не очень помогает.",
              en: "{{I am seeing his teachers regularly but that doesn’t help much.}}",
            },
            {
              ru: "Я думаю о продаже этого дома (почти уже решился на это).",
              en: "{{I’ve been thinking of selling this house.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <i>
            Уже известная Вам глагольная форма - герундий - часто встречается в сложных
            существительных:
          </i>
        </p>
        <VocabList
          items={[
            { en: "a sleeping-pill", ru: "снотворная таблетка" },
            { en: "a reading-lamp", ru: "лампа для чтения" },
            { en: "writing-paper", ru: "писчая бумага" },
            { en: "the living-room", ru: "гостиная, общая комната" },
            { en: "the waiting-room", ru: "комната (зал) ожидания" },
            { en: "living-conditions", ru: "условия жизни" },
            { en: "a warning-light", ru: "предупредительные огни" },
            { en: "a shopping centre", ru: "торговый центр" },
            { en: "a removal van", ru: "мебельный фургон" },
            { en: "a booking-office", ru: "бюро заказов" },
            { en: "a drinking-song", ru: "застольная песня" },
            { en: "a parking-space", ru: "место для стоянки" },
          ]}
        />
        <p>
          <i>При их произношении главное ударение падает на герундий.</i>
        </p>
      </Group>
      <Group>
        <p>
          <i>
            Не путайте сложные слова с выражениями, в которых причастие настоящего времени выступает
            в качестве определения следующего после него существительного.
          </i>
        </p>
        <p>Например:</p>
        <VocabList
          items={[
            { en: "a running man", ru: "бегущий мужчина" },
            { en: "a playing child", ru: "играющий ребёнок" },
            { en: "a reading girl", ru: "читающая девочка" },
            { en: "a falling star", ru: "падающая звезда" },
            { en: "melting snow", ru: "тающий снег" },
            { en: "a grazing cow", ru: "пасущаяся корова" },
          ]}
        />
        <p>
          <i>
            В этом случае между словами отсутствует дефис, так как они составляют словосочетание, в
            котором каждое слово имеет своё ударение.
          </i>
        </p>
        <p>
          <i>Употребление дефиса может помочь понять значение словосочетания, например:</i>
        </p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            {
              en: "a singing-bird",
              ru: "певчая птица (*умеет петь вообще*)",
            },
            {
              en: "a singing bird",
              ru: "поющая птица (*как раз сейчас поёт*)",
            },
          ]}
        />
        <p>
          <i>
            Часто дефис в сложных существительных не ставится. Это характерно для случаев, когда их
            значение устойчиво. Например, нельзя перевести словосочетание{" "}
            <b>writing paper　писчая бумага</b> как «бумага, которая пишет».
          </i>
        </p>
      </Group>
      <Group>
        <p>Переведите предложения на английский язык:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я всегда хожу за покупками в один и тот же торговый центр.",
              en: "{{I always go shopping at the same shopping centre.}}",
            },
            {
              ru: "Иногда трудно найти место для стоянки.",
              en: "{{Sometimes it is difficult to find a parking-space.}}",
            },
            {
              ru: "Водитель сказал, что он не видел играющего ребенка.",
              en: "{{The driver said he had not seen the playing child.}}",
            },
            {
              ru: "Вся наша мебель поместилась (досл.: исчезла) в мебельном фургоне.",
              en: "{{All our furniture disappeared into the removal van.}}",
            },
            {
              ru: "Ему не удалось попасть в движущуюся мишень.",
              en: "{{He didn’t succeed in hitting the moving target.}}",
            },
            {
              ru: "Ты найдешь газету в гостиной.",
              en: "{{You will find the newspaper in the living-room.}}",
            },
            {
              ru: "Эти предупредительные огни совсем не работают.",
              en: "{{The warning-light does not work at all.}}",
            },
            {
              ru: "На обочине дороги лежит горящий автомобиль.",
              en: "{{A burning car is lying by the side of the road.}}",
            },
            {
              ru: "Это одна из самых старых застольных песен, мне известных.",
              en: "{{This is one of the oldest drinking-songs I know.}}",
            },
            {
              ru: "Улицы были заполнены танцующими людьми.",
              en: "{{The streets were full of dancing people.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Переведите предложения на английский язык, используя грамматические правила этого урока:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Ей нравится этот новый костюм, который ты купила.",
              en: "{{She likes the new suit you have bought.}}",
            },
            {
              ru: "Я верю этому парню, так как он никогда мне не лгал.",
              en: "{{I believe the boy because he has never lied to me.}}",
            },
            {
              ru: "Получал ли ты в последнее время какие-нибудь новости от них?",
              en: "{{Have you been hearing from them recently?}}",
            },
            {
              ru: "Завтра я пойду к нашему семейному доктору.",
              en: "{{I am seeing my family doctor tomorrow.}}",
            },
            {
              ru: "Он предпочитает (этот) голубой.",
              en: "{{He prefers the blue one.}}",
            },
            {
              ru: "Да, я вижу автомобиль, но не знаю, чей он.",
              en: "{{Yes, I see a car but I don’t know whose it is.}}",
            },
            {
              ru: "Он предполагает, что они вскоре вернут это.",
              en: "{{He supposes that they will soon return it.}}",
            },
            {
              ru: "Я люблю этого ребенка, но у меня нет времени, чтобы им заняться.",
              en: "{{I love this child, but I have too little time to take care of it.}}",
            },
            { ru: "Слышишь ли ты тот шум?", en: "{{Do you hear that noise?}}" },
            {
              ru: "То, что ты слышал, было мяуканием кота.",
              en: "{{What you heard was a mewing cat.}}",
            },
            {
              ru: "Они думают о переезде в другой город.",
              en: "{{They are thinking of moving to another town.}}",
            },
            {
              ru: "Нравится ли тебе моя новая сумка для покупок?",
              en: "{{Do you like my new shopping bag?}}",
            },
            {
              ru: "Я думаю, что тебе нужны очки для чтения.",
              en: "{{I think you need reading spectacles.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите вслух следующие группы слов, работая над произношением гласных звуков:</p>
        <p>
          r<u>a</u>tional　-　v<u>a</u>lue　-　gr<u>a</u>vity　-　n<u>a</u>tural;
          <br />h<u>ear</u>se　-　n<u>ur</u>se　-　b<u>ir</u>d　-　f<u>ir</u>st　-　f<u>ur</u>ther;
          <br />
          st<u>e</u>p　-　overwh<u>e</u>lm　-　g<u>e</u>nerous　-　l<u>e</u>t　-　k<u>e</u>pt;
        </p>
      </Group>
    </>
  );
}
