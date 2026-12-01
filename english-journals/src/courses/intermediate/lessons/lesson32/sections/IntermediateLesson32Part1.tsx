import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function IntermediateLesson32Part1() {
  return (
    <>
      <h2>УРОК 32. ЧАСТЬ ПЕРВАЯ</h2>
      <p>Вернемся к повторению слов военной и армейской тематики.</p>
      <ExerciseSection title="A.">
        <Group>
          <p>
            Дополните английские предложения следующими словами: 1. rifle　2. tanks　3. aircraft
            carriers　4. aircraft　5. anti-aircraft guns　6. ammunition　7. targets　8.
            casualties　9. measures　10. bombers　11. fighters　12. attack
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Когда, наконец, бомбардировщики исчезли, город был в огне.",
                en: "When the {{bombers}} finally disappeared the city was on fire.",
              },
              {
                ru: "Современные авианосцы могут вмещать до ста самолетов.",
                en: "Modern {{aircraft carriers}} can accommodate as many as 100 planes.",
              },
              {
                ru: "Каждый солдат должен содержать свою винтовку в чистоте.",
                en: "Every soldier has to keep his {{rifle}} clean.",
              },
              {
                ru: "Эти боеприпасы используются против бронированных самолетов.",
                en: "This {{ammunition}} is used against armoured planes.",
              },
              {
                ru: "Какие цели были выбраны?",
                en: "What {{targets}} have been chosen?",
              },
              {
                ru: "Большое количество истребителей охраняло бомбардировщики.",
                en: "A large number of {{fighters}} protected the bombers.",
              },
              {
                ru: "В городе, который подвергся бомбардировке, были тысячи погибших и раненых.",
                en: "There were thousands of {{casualties}} in the bombed city.",
              },
              {
                ru: "Атака началась как раз перед 8.00 утра.",
                en: "The {{attack}} started just before 8 a.m.",
              },
              {
                ru: "Какие меры были предприняты, чтобы сохранить секретность?",
                en: "What {{measures}} have been taken to ensure secrecy?",
              },
              {
                ru: "Их танки быстро двигались к побережью.",
                en: "Their {{tanks}} were moving fast towards the coast.",
              },
              {
                ru: "Самолет разбился на лугу.",
                en: "The {{aircraft}} crashed into a meadow.",
              },
              {
                ru: "Много зенитных орудий находится вокруг фабрик.",
                en: "There are many {{anti-aircraft}} guns around the factories.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Дополните английские предложения недостающими словами:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Труднее сбить бронированный самолет.",
                en: "It’s more difficult to shoot down an {{armoured}} plane.",
              },
              {
                ru: "Этот город сложно оборонять.",
                en: "This city is hard to {{defend}}.",
              },
              {
                ru: "Это оборонительное оружие.",
                en: "This is a {{defensive}} weapon.",
              },
              {
                ru: "Они будут атаковать на рассвете.",
                en: "They will {{attack}} at dawn.",
              },
              {
                ru: "Три наших самолета пропали без вести.",
                en: "Three of our planes are {{missing}}.",
              },
              {
                ru: "В течение пяти минут все самолеты взлетели.",
                en: "Within five minutes all the planes had {{taken off}}.",
              },
              {
                ru: "Приближаются вражеские корабли.",
                en: "Hostile ships are approaching.",
              },
              {
                ru: "Он имеет два реактивных двигателя.",
                en: "It has two {{jet}} engines.",
              },
              {
                ru: "На обратном пути они были сбиты.",
                en: "On the way back they were {{brought down}}.",
              },
              {
                ru: "Те фабрики снова будут подвергнуты бомбардировке.",
                en: "Those factories will be {{bombed}} again.",
              },
              {
                ru: "Этот самолет слишком уязвим для такого задания.",
                en: "This plane is too {{vulnerable}} for such a task.",
              },
              {
                ru: "Цель была полностью разрушена.",
                en: "The target was completely {{destroyed}}.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Переведите предложения на английский язык, используя правила, изученные в нашем курсе:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я с сожалением сообщаю тебе, что сейчас слишком поздно.",
              en: "{{I regret to tell you it’s too late now.}}",
            },
            {
              ru: "Он не помнит, чтобы видел что-то необычное.",
              en: "{{He doesn’t remember seeing anything unusual.}}",
            },
            {
              ru: "Не забудь послать то письмо.",
              en: "{{Don’t forget to post that letter.}}",
            },
            {
              ru: "Она сожалеет, что не написала ему.",
              en: "{{She regrets not having written to him.}}",
            },
            {
              ru: "Ты не забудешь закрыть все окна?",
              en: "{{Will you remember to close all the windows?}}",
            },
            {
              ru: "Я никогда не забуду, как видел этих умирающих людей.",
              en: "{{I will never forget seeing those dying people.}}",
            },
            {
              ru: "Она забыла, что магазины уже закрылись.",
              en: "{{She forgot that the shops had already closed.}}",
            },
            { ru: "Стоит ли этого ждать?", en: "{{Is it worth waiting for?}}" },
            {
              ru: "Этих животных невозможно спасти.",
              en: "{{These animals are beyond saving.}}",
            },
            {
              ru: "Эту болезнь уже нельзя вылечить.",
              en: "{{The illness can no longer be cured.}}",
            },
            {
              ru: "Ты забыл поменять деньги?",
              en: "{{Have you forgotten to change the money?}}",
            },
            {
              ru: "Встреча состоится на следующей неделе.",
              en: "{{The meeting takes place next week.}}",
            },
            {
              ru: "Их выступление начинается в 9 вечера.",
              en: "{{Their performance starts at 9 p.m.}}",
            },
            {
              ru: "Я позвоню тебе, как только у меня будут билеты.",
              en: "{{I will phone you as soon as I have the tickets.}}",
            },
            {
              ru: "Мы будем ждать до темноты.",
              en: "{{We will wait till it is dark.}}",
            },
            {
              ru: "Мы только вчера их случайно встретили!",
              en: "{{We ran into them only yesterday!}}",
            },
            {
              ru: "Тебе не стоило утруждать себя подметанием пола.",
              en: "{{You needn’t have bothered to sweep the floor.}}",
            },
            { ru: "Поезд уходит в 12.40.", en: "{{The train leaves at 12.40.}}" },
          ]}
        />
      </Group>
      <Group>
        <p>Изучите новые слова. Читайте их вслух и обращайте внимание на перевод:</p>
        <VocabList
          items={[
            { en: "despair", ru: "отчаяние" },
            { en: "assignment", ru: "назначение, предписание, задание" },
            { en: "captivity", ru: "неволя, плен" },
            { en: "celebrity", ru: "слава, известность, знаменитость (о человеке)" },
            { en: "summary", ru: "резюме, итоги" },
            { en: "deception", ru: "обман, жульничество" },
            { en: "offence", ru: "обида; в словосочетании to give offence - обидеть" },
            { en: "ignorance", ru: "неведение, невежество" },
            { en: "focus", ru: "центр, фокус" },
            { en: "gap", ru: "прорыв, пролом" },
            { en: "injustice", ru: "несправедливость" },
            { en: "involvement", ru: "участие, вовлечение" },
          ]}
        />
      </Group>
      <Group>
        <p>Повторите новые слова в ином порядке:</p>
        <VocabList
          items={[
            { en: "gap", ru: "прорыв, пролом" },
            { en: "summary", ru: "резюме, итоги" },
            { en: "captivity", ru: "неволя, плен" },
            { en: "injustice", ru: "несправедливость" },
            { en: "despair", ru: "отчаяние" },
            { en: "focus", ru: "центр, фокус" },
            { en: "ignorance", ru: "неведение, невежество" },
            { en: "involvement", ru: "участие, вовлечение" },
            { en: "celebrity", ru: "слава, известность, знаменитость (о человеке)" },
            { en: "offence", ru: "обида; в словосочетании to give offence - обидеть" },
            { en: "deception", ru: "обман, жульничество" },
            { en: "assignment", ru: "назначение, предписание, задание" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Представим новые слова в предложениях. Читайте их громко вслух, обращая внимание на
          правильность произношения и перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He always gets angry when he hears about **injustice**.",
              ru: "Он всегда злится, когда слышит о несправедливости.",
            },
            {
              en: "She found herself in the **focus** of attention.",
              ru: "Она оказалась в центре внимания.",
            },
            {
              en: "I was given a difficult **assignment**.",
              ru: "Я получил трудное задание.",
            },
            {
              en: "They spent six years in **captivity**.",
              ru: "Они провели шесть лет в неволе.",
            },
            {
              en: "The **ignorance** of those people is unbelievable.",
              ru: "Невежество тех людей невероятно.",
            },
            {
              en: "There is still a wide **gap** between his income and yours.",
              ru: "По-прежнему есть большая разница между его доходами и твоими.",
            },
            {
              en: "She has become a **celebrity** in the world of the theatre.",
              ru: "Она стала знаменитостью в мире театра.",
            },
            {
              en: "I will give you a **summary** of the topics discussed.",
              ru: "Я дам тебе резюме обсужденных вопросов.",
            },
            {
              en: "In his **despair** he wanted to die.",
              ru: "В (своем) отчаянии он хотел умереть.",
            },
            {
              en: "Didn’t you know about his brother’s **involvement** in the crime?",
              ru: "Разве ты не знал об участии его брата в преступлении?",
            },
            {
              en: "Be careful not **to give offence** to them.",
              ru: "Будь осторожен, чтобы их не обидеть.",
            },
            {
              en: "I call this **deception** of the worst kind.",
              ru: "Я называю это самым худшим (плохим) обманом.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Дополните английские предложения новыми словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Разве ты не видишь несправедливости в ее увольнении?",
              en: "Don’t you see the {{injustice}} of dismissing her?",
            },
            {
              ru: "Трудно сказать, что она сделает в (своем) отчаянии.",
              en: "There’s no telling what she will do in her {{despair}}.",
            },
            {
              ru: "Через пролом была переброшена веревка.",
              en: "A rope was thrown across the {{gap}}.",
            },
            {
              ru: "Весь свет собирается в фокусе зеркала.",
              en: "All the light is collected at the {{focus}} of the mirror.",
            },
            {
              ru: "Те годы неволи состарили его (*досл.:* сделали его старым человеком).",
              en: "Those years of {{captivity}} have made him an old man.",
            },
            {
              ru: "На свадьбе присутствовало много знаменитостей.",
              en: "Many {{celebrities}} were present at the wedding.",
            },
            {
              ru: "Это задание должно быть выполнено до Рождества.",
              en: "This {{assignment}} has to be completed before Christmas.",
            },
            {
              ru: "Невежество - злейший враг человечества.",
              en: "{{Ignorance}} is the worst enemy of humanity.",
            },
            {
              ru: "На прочтение этого резюме требуется немного времени.",
              en: "It takes little time to read this {{summary}}.",
            },
            {
              ru: "Их участие в борьбе держалось в секрете.",
              en: "Their {{involvement}} in the fighting was kept a secret.",
            },
            {
              ru: "Я уверен, что эти замечания не должны были никого обидеть.",
              en: "I’m sure that no {{offence}} was meant by these remarks.",
            },
            {
              ru: "Он всегда пытался достичь своей цели путем обмана и лжи.",
              en: "He has always tried to reach his goal by means of {{deception}} and lies.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Изучите очередную группу новых слов. Читайте их громко вслух, обращая внимание на перевод:
        </p>
        <VocabList
          items={[
            { en: "deceptive", ru: "обманчивый, вводящий в заблуждение" },
            { en: "desperate", ru: "отчаянный, безнадежный, ужасный" },
            { en: "despite", ru: "вопреки, несмотря на" },
            { en: "appropriate", ru: "подходящий, соответствующий" },
            { en: "premature", ru: "преждевременный, поспешный" },
            { en: "to offend", ru: "обижать, оскорблять" },
            { en: "to ignore", ru: "игнорировать" },
            { en: "to involve", ru: "вовлекать, предполагать, требовать" },
            { en: "to insist on", ru: "настаивать на..." },
            { en: "to focus", ru: "собирать, сосредоточивать" },
            { en: "to deceive", ru: "обманывать, вводить в заблуждение" },
          ]}
        />
      </Group>
      <Group>
        <p>Используем новые слова в предложениях. Читайте громко вслух:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "They **insisted on** my staying a few days longer.",
              ru: "Они настаивали, чтобы я остался на несколько дней дольше.",
            },
            {
              en: "Being a teacher **involves** dealing with children every day.",
              ru: "Работа учителя предполагает ежедневное общение с детьми.",
            },
            {
              en: "He couldn’t think of anything **appropriate** to say.",
              ru: "Ему не приходило на ум ничего подходящего (чтобы сказать).",
            },
            {
              en: "She **focused** her binoculars on the house opposite.",
              ru: "Она направила свой бинокль на дом напротив.",
            },
            {
              en: "**Despite** the bad weather they had a wonderful time.",
              ru: "Несмотря на плохую погоду, они отлично провели время.",
            },
            {
              en: "He didn’t know that those people **had deceived** him.",
              ru: "Он не знал, что те люди его обманули.",
            },
            {
              en: "He made a **desperate** attempt to reach her child.",
              ru: "Он сделал отчаянную попытку добраться к ее ребенку.",
            },
            {
              en: "He **ignored** my presence there.",
              ru: "Он игнорировал мое присутствие там.",
            },
            {
              en: "This photograph of the plane is rather **deceptive**.",
              ru: "Эта фотография самолета довольно обманчива.",
            },
            {
              en: "I hope I haven’t **offended** you.",
              ru: "Я надеюсь, что я тебя не обидел.",
            },
            {
              en: "It’s a bit **premature** to draw a conclusion this early.",
              ru: "Это несколько поспешно - делать выводы так рано.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Дополните английские предложения недостающими словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Эта работа требует больших усилий.",
              en: "The job {{involves}} a lot of effort.",
            },
            {
              ru: "Несмотря на трудности, их задание было выполнено успешно.",
              en: "{{Despite}} the difficulties their assignment was a success.",
            },
            {
              ru: "Иногда Вас обманывают Ваши собственные глаза.",
              en: "You are sometimes {{deceived}} by your own eyes.",
            },
            {
              ru: "Поспешная мера нежелательна.",
              en: "A {{premature}} measure is not advisable.",
            },
            {
              ru: "Я напомню ей об этом в подходящий момент.",
              en: "I will remind her of it at an {{appropriate}} moment.",
            },
            {
              ru: "Выражение его лица говорило мне, что он обиделся.",
              en: "The look on his face told me he felt {{offended}}.",
            },
            {
              ru: "Ситуация с каждым днем становится все более безнадежной.",
              en: "The situation is growing more {{desperate}} every day.",
            },
            {
              ru: "Мы настаиваем, чтобы вы присоединились к нам за обедом.",
              en: "We {{insist}} on your joining us for dinner.",
            },
            {
              ru: "Расстояния иногда обманчивы.",
              en: "Distances are sometimes {{deceptive}}.",
            },
            {
              ru: "Я проигнорировал его глупые замечания.",
              en: "I {{ignored}} his foolish remarks.",
            },
            {
              ru: "Мне было немного трудно сфокусировать взгляд на окружающих предметах.",
              en: "I had some difficulty {{focusing}} my eyes on the things around me.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Изучите глаголы с предлогом <strong>of</strong>:
        </p>
        <VocabList
          items={[
            { en: "to approve of", ru: "одобрять" },
            { en: "to dispose of", ru: "распорядиться, отделаться (от чего-либо)" },
            { en: "to be in want of", ru: "нуждаться в ком-либо, чем-либо (книжное; обычно need)" },
            { en: "to be innocent of", ru: "быть невиновным" },
            { en: "to die of", ru: "умереть от..." },
            { en: "to despair of", ru: "потерять надежду" },
            { en: "to accuse of", ru: "обвинять в чем-либо" },
            { en: "to avail oneself of", ru: "пользоваться, воспользоваться (официальное)" },
            { en: "to boast of", ru: "хвастаться, хвалиться" },
            { en: "to complain of", ru: "жаловаться на..." },
            { en: "to be convinced of", ru: "быть уверенным в..., убежденным в..." },
            {
              en: "to be capable of",
              ru: "быть способным к..., быть в состоянии что-либо сделать",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Дополните английские предложения недостающими словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Они искали место, чтобы отделаться от тела их жертвы.",
              en: "They were looking for a place to {{dispose of}} their victim’s body.",
            },
            {
              ru: "Ты думаешь, что она способна убить кого-нибудь?",
              en: "Do you think her {{capable of}} killing anybody?",
            },
            {
              ru: "Он всегда хвастается своими деньгами.",
              en: "He is always {{boasting of}} his money.",
            },
            {
              ru: "От чего умер этот пациент?",
              en: "What has this patient {{died of}}?",
            },
            {
              ru: "Он невиновен в этом преступлении.",
              en: "He is {{innocent of}} this crime.",
            },
            {
              ru: "Ты одобряешь то, что мы решили сделать?",
              en: "Do you {{approve of}} what we have decided to do?",
            },
            {
              ru: "Я теряю надежду на ее выздоровление.",
              en: "I {{despair of}} her recovery.",
            },
            {
              ru: "Тебе следует воспользоваться этой прекрасной возможностью.",
              en: "You should {{avail yourself of}} this splendid opportunity.",
            },
            {
              ru: "Они жалуются на недостаток информации.",
              en: "They {{complain of}} lack of information.",
            },
            { ru: "Ее обвинили в краже.", en: "She was {{accused of}} stealing." },
            { ru: "Ты уверен в его вине?", en: "Are you {{convinced of}} his guilt?" },
            {
              ru: "Она нуждается в хорошем муже.",
              en: "She is {{in want of}} a good husband.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь изучим глаголы с предлогом <strong>at</strong>:
        </p>
        <VocabList
          items={[
            { en: "to be surprised at", ru: "быть удивленным чем-либо" },
            { en: "to jump at", ru: "использовать (возможность, шанс, случай)" },
            { en: "to hint at", ru: "намекать на..." },
            { en: "to fire at", ru: "стрелять в..." },
            { en: "to be amazed at", ru: "быть удивленным чем-либо" },
            { en: "to be displeased at", ru: "быть недовольным" },
            { en: "to be disgusted at", ru: "быть возмущенным чем-то, испытывать отвращение к..." },
            { en: "to smile at", ru: "улыбаться кому-то" },
            { en: "to be offended at", ru: "быть обиженным на..." },
            { en: "at your leisure", ru: "в удобное для тебя время" },
            { en: "to glance at", ru: "взглянуть на..." },
          ]}
        />
      </Group>
      <Group>
        <p>Дополните английские предложения недостающими словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Не спеши: ты можешь сделать это в удобное для тебя время.",
              en: "Don’t hurry, you can do this {{at your leisure}}.",
            },
            {
              ru: "Я удивлен его необычайной искренностью.",
              en: "I am {{amazed at}} his unusual candour.",
            },
            {
              ru: "Она быстро взглянула на часы.",
              en: "She quickly {{glanced at}} her watch.",
            },
            {
              ru: "Мы были удивлены их ранним прибытием.",
              en: "We were {{surprised at}} their early arrival.",
            },
            {
              ru: "Мы были недовольны грязной комнатой, в которой нам пришлось остановиться.",
              en: "We were {{displeased at}} the dirty room we had to stay in.",
            },
            {
              ru: "Она ничего не говорила, а только улыбалась мне.",
              en: "She said nothing, but only {{smiled at}} me.",
            },
            {
              ru: "Я видел, что он обиделся на то, что ему сказали.",
              en: "I saw he was {{offended at}} the things that had been said to him.",
            },
            {
              ru: "Старики были возмущены невежливым поведением детей.",
              en: "The old people were {{disgusted at}} the children’s rude behaviour.",
            },
            {
              ru: "Истребитель обстрелял бомбардировщик, не попав в него.",
              en: "The fighter {{fired at}} the bomber without hitting it.",
            },
            {
              ru: "Они намекнули на вещи, которые им были обещаны.",
              en: "They {{hinted at}} the things that had been promised to them.",
            },
            {
              ru: "Я воспользовался случаем, чтобы с ней познакомиться.",
              en: "I {{jumped at}} the opportunity to meet her.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Изучите глаголы с разными предлогами:</p>
        <VocabList
          items={[
            { en: "to be concerned about", ru: "беспокоиться/ заботиться о..." },
            { en: "to be hard to come by", ru: "быть труднодоступным/ труднодостижимым" },
            { en: "to look upon", ru: "смотреть как на..., считать за..." },
            { en: "to look after", ru: "заботиться о..., присматривать за..." },
            { en: "to call on", ru: "навещать, посещать" },
            { en: "to trouble about", ru: "беспокоиться о..., трудиться" },
            { en: "to be rich in", ru: "быть богатым на..." },
            { en: "to profit by", ru: "воспользоваться чем-либо, заработать на чем-либо" },
            { en: "to be particular about", ru: "быть педантичным (по отношению к чему-то)" },
            { en: "to mean by", ru: "иметь в виду" },
            { en: "to live on", ru: "жить на..., жить за (пенсию, зарплату)" },
          ]}
        />
      </Group>
      <Group>
        <p>Дополните английские предложения недостающими словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Как вы можете ожидать, что я смогу (вы)жить на такую зарплату?",
              en: "How can you expect me to {{live on}} such wages?",
            },
            {
              ru: "Не беспокойся о документах, которые они оставили.",
              en: "Don’t {{trouble about}} the papers they have left behind.",
            },
            {
              ru: "Он считается самым лучшим игроком этой команды.",
              en: "He is {{looked upon}} as the best player of the team.",
            },
            {
              ru: "Что ты имеешь в виду под этим вопросом?",
              en: "What do you {{mean by}} this question?",
            },
            {
              ru: "Во время войны сахар был труднодоступным.",
              en: "During the war sugar was {{hard to come by}}.",
            },
            {
              ru: "Однажды во второй половине дня ее посетили три друга детства.",
              en: "One afternoon she was {{called on}} by three of her childhood friends.",
            },
            {
              ru: "Кто будет присматривать за детьми?",
              en: "Who is going to {{look after}} the children?",
            },
            {
              ru: "Эта пища очень богата витаминами.",
              en: "This food is very {{rich in}} vitamins.",
            },
            {
              ru: "Пожалуйста, не стесняйся воспользоваться моим опытом.",
              en: "Please feel free to {{profit by}} my experience.",
            },
            {
              ru: "Мой брат очень педантичен в одежде, которую носит.",
              en: "My brother is very {{particular about}} the clothes he wears.",
            },
            {
              ru: "Мы очень беспокоимся о ее безопасном прибытии сюда.",
              en: "We are very {{concerned about}} her safe arrival here.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>И еще одна группа глаголов с предлогами:</p>
        <VocabList
          items={[
            { en: "to take after", ru: "быть похожим на..." },
            { en: "to rely on", ru: "считаться с..., рассчитывать на..." },
            { en: "to penetrate into", ru: "проникать в..., входить в глубину" },
            { en: "to offend against", ru: "нарушать (правило, закон)" },
            { en: "to look into", ru: "заглядывать, исследовать" },
            { en: "to feed on", ru: "питаться" },
            { en: "to dwell on", ru: "остановиться на..., задержаться на (каком-то вопросе)" },
            { en: "to confide in", ru: "доверять кому-то, полагаться на..." },
            { en: "to divide into", ru: "делить на..." },
            { en: "to dote on", ru: "очень любить кого-то" },
          ]}
        />
      </Group>
      <Group>
        <p>Дополните английские предложения недостающими выражениями:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я думаю, что ты не должен очень долго останавливаться на его ошибке.",
              en: "I think you should not {{dwell on}} his mistake too long.",
            },
            {
              ru: "Вы нарушили одно из самых важных правил.",
              en: "You have {{offended against}} one of the most important rules.",
            },
            {
              ru: "Маленькая девочка очень любит своих дедушку и бабушку.",
              en: "The little girl {{dotes on}} her grandparents.",
            },
            {
              ru: "Ты можешь рассчитывать на него: он сможет сохранить тайну.",
              en: "You can {{rely on}} him to keep a secret.",
            },
            {
              ru: "Ты не думаешь, что она похожа на свою маму?",
              en: "Don’t you think she {{takes after}} her mother?",
            },
            {
              ru: "Она не была уверена, что может доверять своей сестре.",
              en: "She wasn’t sure whether she could {{confide in}} her sister.",
            },
            {
              ru: "Эти животные выглядят очень здоровыми. Чем они питаются?",
              en: "These animals look very healthy. What do they {{feed on}}?",
            },
            {
              ru: "Можешь ли ты разделить этот торт на четыре равные части?",
              en: "Can you {{divide}} this cake {{into}} four equal parts?",
            },
            {
              ru: "Это неприятное дело нужно исследовать как можно скорее.",
              en: "This unpleasant matter has to be {{looked into}} as soon as possible.",
            },
            {
              ru: "Запах проник в каждый уголок дома.",
              en: "The smell {{penetrated into}} every corner of the house.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Переведите предложения на английский язык, используя полученные в первой части урока
          знания:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мы нуждаемся в хорошем секретаре.",
              en: "{{We need a good secretary.}}",
            },
            {
              ru: "Я надеюсь, что ты одобряешь изменения, которые я сделал.",
              en: "{{I hope you approve of the changes I have made.}}",
            },
            {
              ru: "Она улыбнулась нам с другой стороны улицы.",
              en: "{{She smiled at us from across the street.}}",
            },
            {
              ru: "Они удивлены успехом твоей фирмы.",
              en: "{{They are amazed at the success of your firm.}}",
            },
            {
              ru: "Он только взглянул на бумаги, которые я положил перед ним.",
              en: "{{He only glanced at the papers I put in front of him.}}",
            },
            {
              ru: "Я навещу тебя между 7 и 8 вечера.",
              en: "{{I will call on you between 7 and 8 p.m.}}",
            },
            {
              ru: "Такого человека следует считать нейтральным.",
              en: "{{Such a person has to be looked upon as neutral.}}",
            },
            {
              ru: "Ты не можешь всегда рассчитывать на свою память.",
              en: "{{You cannot always rely on your memory.}}",
            },
            {
              ru: "Я рад, что есть кто-то, кому я могу доверять.",
              en: "{{I’m glad that there is somebody for me to confide in.}}",
            },
            {
              ru: "Акулы будут питаться всем, что могут найти.",
              en: "{{Sharks will feed on anything they can find.}}",
            },
            {
              ru: "Той зарплаты ей едва хватает, чтобы на нее жить.",
              en: "{{Those wages are hardly sufficient for her to live on.}}",
            },
            {
              ru: "Мы намекнули на устаревшее оборудование, которым мы пользовались.",
              en: "{{We hinted at the obsolete equipment we were using.}}",
            },
            {
              ru: "Ты выиграл от того, что вышел так рано?",
              en: "{{Did you profit by going so early?}}",
            },
            {
              ru: "Никогда не хвастайся, что ты непобедим.",
              en: "{{Never boast of being invincible.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите вслух следующие группы слов, которые содержат одинаковые звуки:</p>
        <div>
          <p>
            despair — there — care — where — air
            <br />
            appropriate — focus — close — road — propose
            <br />
            despite — assignment — idler — fine — ice
            <br />
            injustice — summary — reluctance — struck — but
          </p>
        </div>
      </Group>
    </>
  );
}
