import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function AdvancedLesson05Part1() {
  return (
    <>
      <p>Как обычно, урок начнем с повторения:</p>
      <Group>
        <p>
          <strong>A.</strong> Дополните английские предложения недостающими словами:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Знаете ли Вы, когда космический корабль достигнет Луны?",
              en: "Do you know when the {{spaceship}} will reach the Moon?",
            },
            {
              ru: "Сколько времени займет у Вас изготовление такого воздушного змея?",
              en: "How long will it take you to make such a {{kite}}?",
            },
            {
              ru: "Этот корабль на воздушной подушке использует твердое топливо?",
              en: "Does this {{hovercraft}} use {{solid fuel}}?",
            },
            {
              ru: "Он сделал состояние, торгуя искусственными цветами.",
              en: "He made a fortune selling {{artificial flowers}}.",
            },
            {
              ru: "Это железо раскалено докрасна. Не прикасайтесь к нему!",
              en: "That iron is {{red-hot}}. Don't touch it!",
            },
            {
              ru: "Когда этот спутник будет выведен на орбиту?",
              en: "When will this satellite be {{put into orbit}}?",
            },
            { ru: "В моем чае муха.", en: "There's a {{fly}} in my tea." },
            {
              ru: "Я вешу больше, чем раньше.",
              en: "I {{weigh}} more than I used to.",
            },
            {
              ru: "Зачем ты убил эту прекрасную бабочку?",
              en: "Why did you kill that beautiful {{butterfly}}?",
            },
            {
              ru: "Эти заводы загрязняют атмосферу.",
              en: "These plants pollute the {{atmosphere}}.",
            },
            {
              ru: "Когда ракета будет запущена?",
              en: "When will the {{rocket}} be launched?",
            },
            {
              ru: "Сколько пассажиров может вместить этот самолет?",
              en: "How many passengers can this plane {{accommodate}}?",
            },
            { ru: "Это мощная страна.", en: "This is a {{powerful}} country." },
            {
              ru: "Мне нравится пить натуральные соки.",
              en: "I like drinking {{natural juices}}.",
            },
            {
              ru: "Много искусственных спутников движется вокруг этой планеты.",
              en: "Many artificial satellites move around this {{planet}}.",
            },
            {
              ru: "Полет на воздушном шаре над Скалистыми горами был незабываемым опытом.",
              en: "The {{balloon}} flight over the Rocky Mountains was an unforgettable experience.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          <strong>B.</strong> Дополните английские предложения недостающими словами, обращая особое
          внимание на множественное число существительных и их род:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "В этом месяце много работниц будет уволено с работы.",
              en: "This month many {{female workers}} will be dismissed.",
            },
            { ru: "Нам нужны трое служащих.", en: "We need three {{employees}}." },
            {
              ru: "Она когда-то была известной актрисой.",
              en: "She used to be a famous {{actress}}.",
            },
            {
              ru: "Твоя невеста тоже была приглашена.",
              en: "Your {{fiancée}} has been invited too.",
            },
            {
              ru: "Сколько раз в день Вы доите коров?",
              en: "How many times a day do you milk your {{cows}}?",
            },
            {
              ru: "Я вдовец уже много лет.",
              en: "I've been a {{widower}} for many years.",
            },
            {
              ru: "Моя племянница вышла замуж за миллионера.",
              en: "My {{niece}} married a millionaire.",
            },
            {
              ru: "Они продают своего самого лучшего быка.",
              en: "They're selling their best {{bull}}.",
            },
            {
              ru: "Когда ты купила эту прекрасную кобылу?",
              en: "When did you buy this beautiful {{mare}}?",
            },
            { ru: "Нам нужна журналистка.", en: "We need a {{female journalist}}." },
            {
              ru: "Это самый быстрый жеребец в наших конюшнях.",
              en: "This is the fastest {{stallion}} in our stables.",
            },
            {
              ru: "В этой школе больше учительниц, чем учителей.",
              en: "There are more {{female teachers}} than {{male teachers}} in this school.",
            },
            {
              ru: "Давайте купим ей кенара на день рождения.",
              en: "Let's buy her a {{male canary}} for her birthday.",
            },
            {
              ru: "В этой больнице работает много медбратьев?",
              en: "Does this hospital employ many {{male nurses}}?",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          В обоих уроках этой тетради Вы встретитесь с рассказами о телевидении и его влиянии на
          зрителей. Познакомьтесь с новыми словами, которые используются в этом уроке:
        </p>
        <VocabList
          items={[
            { en: "violence", ru: "насилие" },
            { en: "psychologically", ru: "психически" },
            { en: "to concede", ru: "признавать, уступать" },
            { en: "offensive", ru: "оскорбительный; обидный, отвратительный" },
            { en: "therefore", ru: "поэтому, следовательно" },
            { en: "duly", ru: "должным образом, правильно, в подходящее время, соответствующе" },
            { en: "to acknowledge", ru: "признавать, допускать, подтвердить" },
            {
              en: "(to) concern",
              ru: "забота, беспокойство, огорчение, проблема; касаться, иметь отношение",
            },
            { en: "to claim", ru: "утверждать, требовать" },
            { en: "fictional", ru: "вымышленный" },
            { en: "provable", ru: "доказуемый" },
            { en: "effect", ru: "эффект, влияние" },
            { en: "simulation", ru: "симуляция, моделирование" },
            { en: "ferocious", ru: "дикий, жестокий" },
            { en: "accomplice", ru: "соучастник (преступления)" },
          ]}
        />
      </Group>

      <Group>
        <p>
          Прочтите первую часть текста о насилии на телевидении. Попробуйте самостоятельно понять
          его до того, как Вы познакомитесь с его русским переводом:
        </p>
        <div>
          <p>
            <strong>Violence on television (part one)</strong>
          </p>
          <p>
            It is generally accepted that violence on television can harm children psychologically.
            It is also conceded that violence is offensive to most adults to some degree and
            therefore must be duly controlled. But until recently there has been little willingness
            to acknowledge the most powerful reason for concern: the fact that violence on the
            screen may encourage real violence.
          </p>
          <p>
            Some television producers claim that in certain particular cases where crimes of
            violence were said to have been a reaction to fictional violence, no such direct
            relationship existed or was provable. However, concern about social effects of
            television violence rests on the fact that realistic simulations of ferocious violence
            made possible by the use of film turn the viewer into a witness of, and an accomplice
            to, acts which in real life are never likely to be seen.
          </p>
        </div>
        <p>Переведите на русский язык каждое предложение текста:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "It is generally accepted that violence on television can harm children psychologically.",
              ru: "Общепринято считать, что насилие на телевидении может психологически вредить детям.",
            },
            {
              en: "It is also conceded that violence is offensive to most adults to some degree and therefore must be duly controlled.",
              ru: "Также признается, что насилие в той или иной степени оскорбительно для большинства взрослых и поэтому должно надлежащим образом контролироваться.",
            },
            {
              en: "But until recently there has been little willingness to acknowledge the most powerful reason for concern: the fact that violence on the screen may encourage real violence.",
              ru: "Но до недавнего времени было мало желания признать самую вескую причину для беспокойства: тот факт, что насилие на экране может поощрять реальное насилие.",
            },
            {
              en: "Some television producers claim that in certain particular cases where crimes of violence were said to have been a reaction to fictional violence, no such direct relationship existed or was provable.",
              ru: "Некоторые телевизионные продюсеры утверждают, что в некоторых конкретных случаях, когда, как говорили, преступления с применением насилия были реакцией на вымышленное насилие, такой прямой связи не существовало или она не поддавалась доказательству.",
            },
            {
              en: "However, concern about social effects of television violence rests on the fact that realistic simulations of ferocious violence made possible by the use of film turn the viewer into a witness of, and an accomplice to, acts which in real life are never likely to be seen.",
              ru: "Однако беспокойство о социальных последствиях телевизионного насилия основывается на том факте, что реалистичное моделирование жестокого насилия, ставшее возможным благодаря использованию фильма, превращает зрителя в свидетеля и соучастника действий, которые в реальной жизни вряд ли когда-нибудь можно увидеть.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Проверьте теперь, как Вы усвоили новые слова. Снова воспользуемся предложениями из нашего
          текста, которые для облегчения мы разбили на краткие фрагменты. Дополните предложения
          недостающими словами:
        </p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            {
              ru: "Общепринято считать, что насилие на телевидении...",
              en: "It is generally accepted that {{violence}} on television...",
            },
            {
              ru: "...может психологически вредить детям.",
              en: "...can harm children {{psychologically}}.",
            },
            { ru: "Также признается,...", en: "It is also {{conceded}}..." },
            {
              ru: "...что насилие оскорбительно для большинства взрослых...",
              en: "...that violence is {{offensive}} to most adults...",
            },
            {
              ru: "...и поэтому должно надлежащим образом контролироваться.",
              en: "...and {{therefore}} must be {{duly}} controlled.",
            },
            {
              ru: "Но до недавнего времени было мало желания признать...",
              en: "But until recently there has been little willingness to {{acknowledge}}...",
            },
            {
              ru: "...самую вескую причину для беспокойства.",
              en: "...the most powerful reason for {{concern}}.",
            },
            {
              ru: "Некоторые телевизионные продюсеры утверждают, ...",
              en: "Some television producers {{claim}}...",
            },
            {
              ru: "...что в некоторых конкретных случаях, когда, как говорили, преступления с применением насилия были реакцией на вымышленное насилие...",
              en: "...that in certain particular cases where crimes of violence were said to have been a reaction to {{fictional violence}}...",
            },
            {
              ru: "...такой прямой связи не существовало или она не поддавалась доказательству.",
              en: "...no such direct relationship existed or was {{provable}}.",
            },
            {
              ru: "Однако беспокойство о социальных последствиях телевизионного насилия...",
              en: "However, concern about social {{effects of television violence}}...",
            },
            {
              ru: "...основывается на том факте, что реалистичное моделирование жестокого насилия...",
              en: "...rests on the fact that realistic {{simulations}} of ferocious {{violence}}...",
            },
            {
              ru: "...превращает зрителя в соучастника... .",
              en: "...turn the viewer into an {{accomplice}}... .",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите слова и словосочетания на английский язык:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "общепринято", en: "{{generally accepted}}" },
            { ru: "телевизионное насилие", en: "{{violence on television}}" },
            { ru: "причина для беспокойства", en: "{{reason for concern}}" },
            {
              ru: "контролироваться соответствующим образом",
              en: "{{duly controlled}}",
            },
            { ru: "насилие на экране", en: "{{violence on the screen}}" },
            { ru: "телевизионные продюсеры", en: "{{television producers}}" },
            { ru: "выдуманное насилие", en: "{{fictional violence}}" },
            { ru: "непосредственная связь", en: "{{direct relationship}}" },
            { ru: "это доказуемо, это можно доказать", en: "{{it is provable}}" },
            {
              ru: "превратить зрителя в свидетеля",
              en: "{{to turn the viewer into a witness}}",
            },
            { ru: "быть соучастником (преступления)", en: "{{to be an accomplice}}" },
            {
              ru: "в некоторой степени, до определенной степени",
              en: "{{to some degree}}",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          Глаголы <strong>to do</strong> и <strong>to make</strong> означают <em>делать</em>,{" "}
          <em>выполнять</em>, хотя в некоторых выражениях мы их не переводим дословно. В этой части
          урока мы займемся словосочетаниями с <strong>to do</strong>; во второй части — с глаголом{" "}
          <strong>to make</strong>.
        </p>
        <p>
          Вот основные словосочетания с глаголом <strong>to do</strong>:
        </p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            { en: "do one's best", ru: "делать все, что в чьих-то силах" },
            { en: "do business", ru: "заниматься бизнесом" },
            { en: "do the cleaning", ru: "убирать" },
            { en: "do a course", ru: "принимать участие в курсе" },
            { en: "do damage", ru: "вызвать повреждения, нанести ущерб" },
            { en: "do a degree (in)", ru: "получить диплом (по)" },
            { en: "do the dishes / the washing-up", ru: "мыть посуду" },
            { en: "do one's duty", ru: "выполнять обязанности" },
            { en: "do exercises", ru: "выполнять упражнения, упражняться" },
            { en: "do a favour", ru: "оказать услугу" },
            { en: "do good", ru: "помогать" },
            { en: "do (someone) harm", ru: "навредить кому-то" },
            { en: "do one's homework", ru: "выполнять домашнее задание" },
            { en: "do the housework", ru: "делать работу по дому" },
            { en: "do well/badly", ru: "успевать / не успевать (например, в школе)" },
            { en: "do the ironing", ru: "утюжить, гладить" },
            { en: "do a job", ru: "выполнить работу" },
            { en: "do repairs", ru: "ремонтировать, делать ремонт" },
            { en: "do research", ru: "выполнять исследования" },
            { en: "do the shopping", ru: "делать покупки" },
            { en: "do trade with", ru: "торговать с" },
            { en: "do a translation", ru: "выполнять перевод" },
          ]}
        />
      </Group>

      <Group>
        <p>
          Проверьте, усвоили ли Вы предыдущие выражения. Переведите предложения на английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я нанимаю женщину, чтобы она делала работу по дому.",
              en: "{{I employ a woman to do the housework.}}",
            },
            { ru: "Я сделаю уборку.", en: "{{I'll do the cleaning.}}" },
            {
              ru: "Когда ты собираешься делать ремонт?",
              en: "{{When are you going to do repairs?}}",
            },
            {
              ru: "Перестань! Ты нанес достаточно вреда!",
              en: "{{Stop it! You've done enough damage!}}",
            },
            { ru: "Ты хорошо выполнил работу.", en: "{{You did a good job.}}" },
            {
              ru: "Это лекарство тебе поможет. Проглоти его!",
              en: "{{This medicine will do you good. Swallow it!}}",
            },
            {
              ru: "Иметь деловые отношения с Вами — одно удовольствие.",
              en: "{{It's a pleasure to do business with you.}}",
            },
            {
              ru: "Я только выполняю свои обязанности.",
              en: "{{I'm only doing my duty.}}",
            },
            { ru: "Это тебе не повредит.", en: "{{That won't do you any harm.}}" },
            {
              ru: "Ты мог бы оказать мне услугу, пожалуйста?",
              en: "{{Could you do me a favour, please?}}",
            },
            {
              ru: "У меня нет времени, чтобы выполнить этот перевод.",
              en: "{{I have no time to do this translation.}}",
            },
            {
              ru: "На этот раз гладить будешь ты.",
              en: "{{This time you will do the ironing.}}",
            },
            {
              ru: "Почему в этом месяце вы не проводили никаких исследований?",
              en: "{{Why haven't you done any research this month?}}",
            },
            {
              ru: "Их дети плохо учатся в школе.",
              en: "{{Their children are now doing badly at school.}}",
            },
            { ru: "Я ненавижу мыть посуду.", en: "{{I hate doing the dishes.}}" },
            {
              ru: "Когда ты получил диплом по физике?",
              en: "{{When did you do a degree in physics?}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Напомним теперь значения некоторых слов, которые довольно часто употребляют ошибочно.</p>
        <p>borrow — lend</p>
        <p>beside — besides</p>
        <p>raise — rise</p>
        <p>
          <strong>to borrow (from)</strong> — занимать, брать взаймы (у кого-либо)
        </p>
        <p>
          <strong>to lend</strong> — одалживать, давать взаймы (кому-либо)
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I'll never **borrow** any money **from** him!",
              ru: "Я никогда *не займу* у него денег!",
            },
            {
              en: "I'll never **lend** him any money!",
              ru: "Я никогда *не одолжу* ему денег!",
            },
          ]}
        />

        <p>
          <strong>beside</strong> — рядом, около, вблизи
        </p>
        <p>
          <strong>besides</strong> — кроме того
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Who is sitting **beside** him?",
              ru: "Кто сидит *рядом* с ним?",
            },
            {
              en: "I was late for work yesterday; **besides**, on my way back home I had a car accident.",
              ru: "Вчера я опоздал на работу, а, *кроме того*, на обратном пути я попал в аварию.",
            },
          ]}
        />
        <p>
          <strong>to raise</strong> — поднимать (используя дополнительную силу, с внешней помощью)
        </p>
        <p>
          <strong>to rise</strong> — подниматься (самостоятельно, без помощи), расти, встать
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Please, **raise** your right hand.",
              ru: "Пожалуйста, *поднимите* правую руку.",
            },
            {
              en: "Prices **rose** last week.",
              ru: "Цены *выросли* на прошлой неделе.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите предложения на английский язык, используя слова, которые мы выше обсудили:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Ты одолжишь мне несколько своих книг, пожалуйста?",
              en: "{{Will you lend me a few books of yours, please?}}",
            },
            {
              ru: "Ты можешь взять эти книги в библиотеке.",
              en: "{{You can borrow those books from the library.}}",
            },
            {
              ru: "Кто будет сидеть рядом с водителем?",
              en: "{{Who's going to sit beside the driver?}}",
            },
            {
              ru: "Кроме того, что он учитель английского, он еще и переводчик.",
              en: "{{Besides being a teacher of English, he is also a translator.}}",
            },
            {
              ru: "Ты поможешь мне поднять мой чемодан, пожалуйста?",
              en: "{{Will you help me raise my suitcase, please?}}",
            },
            {
              ru: "После дождя уровень воды в реке (досл.: река) поднимется.",
              en: "{{After the rain the river will rise.}}",
            },
            {
              ru: "У кого ты одолжил словарь?",
              en: "{{Who did you borrow the dictionary from?}}",
            },
            { ru: "Иди и садись рядом со мной.", en: "{{Come and sit beside me.}}" },
          ]}
        />
      </Group>
    </>
  );
}
