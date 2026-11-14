import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function IntermediateLesson31Part1() {
  return (
    <>
      <h2>УРОК 31. ЧАСТЬ ПЕРВАЯ</h2>
      <p>Первые упражнения урока направлены на повторение уже изученных слов.</p>
      <ExerciseSection title="A.">
        <Group>
          <p>
            Дополните английские предложения одним из следующих слов или словосочетаний: 1.
            matter　2. facts　3. object　4. idea　5. peace　6. war　7. mistakes　8. complaints　9.
            incidents　10. space　11. space travel　12. luggage
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Не ошибается тот, кто ничего не делает. (*досл.:* Только тот, кто работает, делает ошибки.) (*поговорка*)",
                en: "He, who works, makes {{mistakes}}.",
              },
              {
                ru: "Много жалоб на шум, который создают эти люди.",
                en: "There are many {{complaints}} about the noise that these people make.",
              },
              {
                ru: "Мы обговорим этот вопрос позже.",
                en: "We shall discuss this {{matter}} later.",
              },
              {
                ru: "Космические путешествия наконец-то стали возможны.",
                en: "{{Space travel}} has at last become possible.",
              },
              {
                ru: "Эта твоя идея сэкономит нам много денег.",
                en: "This {{idea}} of yours will save us a lot of money.",
              },
              {
                ru: "Достаточно ли здесь места для такого большого книжного шкафа?",
                en: "Is there enough {{space}} for such a large bookcase?",
              },
              {
                ru: "После двух лет мира снова началась война (*досл.:* борьба).",
                en: "After two years of {{peace}} the fighting started again.",
              },
              {
                ru: "Я хочу, чтобы ты не говорил мне ничего, кроме фактов.",
                en: "I want you to tell me nothing but the {{facts}}.",
              },
              {
                ru: "Он всегда путешествует с возможно меньшим багажом.",
                en: "He always travels with as little {{luggage}} as possible.",
              },
              {
                ru: "Десять миллионов людей погибло на той войне.",
                en: "Ten million people were killed in that {{war}}.",
              },
              {
                ru: "Такие происшествия случаются каждый день.",
                en: "Such {{incidents}} happen every day.",
              },
              {
                ru: "Предмет был похож на автомобильную шину.",
                en: "The {{object}} looked like a car tyre.",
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
                ru: "Попробуй быть объективным в своих суждениях.",
                en: "Try to be {{objective}} in your judgement.",
              },
              {
                ru: "Она решила остаться немного дольше.",
                en: "She {{decided}} to stay a bit longer.",
              },
              {
                ru: "Какая же это спокойная деревня!",
                en: "What a {{peaceful}} village this is!",
              },
              {
                ru: "Это совершенно не имеет значения.",
                en: "It doesn’t {{matter}} at all.",
              },
              {
                ru: "Ты любишь абстрактное искусство?",
                en: "Do you like {{abstract}} art?",
              },
              { ru: "Никто не возражал.", en: "Nobody {{disagreed}}." },
              {
                ru: "Результат той битвы имел решающее значение.",
                en: "The outcome of that battle was {{decisive}}.",
              },
              {
                ru: "Я не заметил, что они уже вышли.",
                en: "I hadn’t {{noticed}} that they had left.",
              },
              {
                ru: "Ты не можешь откладывать это, если это срочно.",
                en: "You can’t postpone it if it is {{urgent}}.",
              },
              {
                ru: "Почему ты всегда жалуешься?",
                en: "Why are you always {{complaining}}?",
              },
              {
                ru: "Твои предположения не настолько конкретны, как я надеялся.",
                en: "Your suggestions are not so {{concrete}} as I have hoped.",
              },
              {
                ru: "Они согласились еще не бастовать.",
                en: "They have {{agreed}} not to strike yet.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          В следующем упражнении повторим грамматику, изученную в нашем курсе. Переведите на
          английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мой друг предложил вызвать полицию.",
              en: "{{My friend suggested calling the police.}}",
            },
            {
              ru: "Он пытался добраться к тонущему человеку.",
              en: "{{He attempted to reach the drowning man.}}",
            },
            {
              ru: "Она откладывала оплату до последнего дня.",
              en: "{{She put off paying till the last day.}}",
            },
            {
              ru: "Ты забыла отослать им письмо.",
              en: "{{You have omitted to send a letter to them.}}",
            },
            { ru: "Они шли целый день.", en: "{{They kept on walking all day.}}" },
            {
              ru: "Он обижен тем, что должен разговаривать со всеми этими репортерами.",
              en: "{{He resents having to talk to all those people.}}",
            },
            {
              ru: "Ты собираешься больше работать в будущем?",
              en: "{{Do you intend to work harder in future?}}",
            },
            { ru: "Я собираюсь бросить курить.", en: "{{I’m going to quit smoking.}}" },
            {
              ru: "Они начали убирать в доме.",
              en: "{{They have begun to clean the house.}}",
            },
            {
              ru: "Она расхохоталась, когда меня увидела.",
              en: "{{She burst out laughing when she saw me.}}",
            },
            {
              ru: "Мы продолжали искать самолет, пока не сделалось слишком темно.",
              en: "{{We continued looking for the plane until it had become too dark.}}",
            },
            {
              ru: "Мы должны избегать делать одни и те же ошибки снова и снова.",
              en: "{{We have to avoid making the same mistakes again and again.}}",
            },
            {
              ru: "Она отрицает, что видела их раньше.",
              en: "{{She denies having met them before.}}",
            },
            {
              ru: "Я предлагаю сказать ей правду.",
              en: "{{I propose to tell her the truth.}}",
            },
            {
              ru: "Он всегда откладывает работу, которую ненавидит.",
              en: "{{He always postpones the jobs he hates.}}",
            },
            {
              ru: "Не пренебрегай тем, чтобы регулярно навещать эту старую женщину.",
              en: "{{Do not neglect to visit the old woman regularly.}}",
            },
            {
              ru: "Они уже начали уборку урожая?",
              en: "{{Have they started harvesting yet?}}",
            },
            {
              ru: "Он еще не закончил чтение тех писем.",
              en: "{{He has not finished reading those letters yet.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Выучите следующие существительные, обращая внимание на произношение и перевод:</p>
        <VocabList
          items={[
            { en: "remark", ru: "внимание, замечание" },
            { en: "nickname", ru: "псевдоним, прозвище" },
            { en: "couple", ru: "пара; супружество" },
            { en: "pride", ru: "гордость" },
            { en: "acquaintance", ru: "знакомство; знакомый" },
            { en: "engagement", ru: "обручение, помолвка" },
            { en: "ancestors", ru: "предки" },
            { en: "lack", ru: "недостаток, отсутствие (чего-либо)" },
            { en: "family circle", ru: "семейный круг" },
            { en: "party", ru: "партия; прием, вечеринка" },
            { en: "companion", ru: "товарищ, компаньон, коллега" },
            { en: "company", ru: "товарищество, предприятие" },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь повторите в ином порядке:</p>
        <VocabList
          items={[
            { en: "family circle", ru: "семейный круг" },
            { en: "engagement", ru: "обручение, помолвка" },
            { en: "remark", ru: "внимание, замечание" },
            { en: "party", ru: "партия; прием, вечеринка" },
            { en: "couple", ru: "пара; супружество" },
            { en: "lack", ru: "недостаток, отсутствие (чего-либо)" },
            { en: "acquaintance", ru: "знакомство; знакомый" },
            { en: "nickname", ru: "псевдоним, прозвище" },
            { en: "pride", ru: "гордость" },
            { en: "company", ru: "товарищество, предприятие" },
            { en: "companion", ru: "товарищ, компаньон, коллега" },
            { en: "ancestors", ru: "предки" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Используем новые слова в предложениях. Читайте их громко вслух, контролируя произношение и
          обращая внимание на перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Most of the teachers here had a **nickname**.",
              ru: "У большинства здешних учителей было прозвище.",
            },
            {
              en: "The plants couldn’t grow for **lack** of water.",
              ru: "Растения не могли расти из-за недостатка воды.",
            },
            {
              en: "What **company** do you work for?",
              ru: "На какую компанию ты работаешь?",
            },
            {
              en: "He shows great **pride** in his work.",
              ru: "Он очень гордится (*досл.:* проявляет большую гордость) своей работой.",
            },
            {
              en: "Would you like to go to that **party**?",
              ru: "Ты хотел бы пойти на ту вечеринку?",
            },
            {
              en: "His only **companion** was his dog.",
              ru: "Его единственным другом была его собака.",
            },
            {
              en: "News of their **engagement** appeared in all the papers.",
              ru: "Известие об их помолвке появилось во всех газетах.",
            },
            {
              en: "Who were the **ancestors** of the English people?",
              ru: "Кто были предки англичан?",
            },
            {
              en: "I have never seen a happier **couple**.",
              ru: "Я никогда не видел более счастливой пары.",
            },
            {
              en: "She made **a remark** about his bad teeth.",
              ru: "Она сделала замечание по поводу его плохих зубов.",
            },
            {
              en: "Is he an **acquaintance** of yours?",
              ru: "Он твой знакомый?",
            },
            {
              en: "Such matters were discussed in **the family circle**.",
              ru: "Такие дела обсуждались в семейном кругу.",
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
              ru: "Он твой друг или только знакомый?",
              en: "Is he a friend of yours or just an {{acquaintance}}?",
            },
            {
              ru: "Мне не понравилось его замечание по поводу моей мебели.",
              en: "I didn’t like his {{remark}} about my furniture.",
            },
            { ru: "Как жили наши предки?", en: "How did our {{ancestors}} live?" },
            {
              ru: "Ты не возражаешь, чтобы тебе дали прозвище?",
              en: "Do you mind being given a {{nickname}}?",
            },
            {
              ru: "Их помолвка была очень короткой.",
              en: "Their {{engagement}} was a very short one.",
            },
            {
              ru: "Мой товарищ молчал всю дорогу.",
              en: "My {{companion}} was silent throughout the journey.",
            },
            {
              ru: "Ты являешься членом какой-нибудь политической партии?",
              en: "Are you a member of a political {{party}}?",
            },
            {
              ru: "Его гордость удерживает его от того, чтобы делать такие вещи.",
              en: "His {{pride}} prevents him from doing such a thing.",
            },
            {
              ru: "Компания годами несла убытки (*досл.:* теряла деньги).",
              en: "The {{company}} had been losing money for years.",
            },
            {
              ru: "Вне семейного круга она не чувствовала себя в безопасности.",
              en: "Outside the {{family}} circle she didn’t feel safe.",
            },
            {
              ru: "Его глаза были красными из-за недосыпания (*досл.:* недостатка сна).",
              en: "His eyes were red for {{lack}} of sleep.",
            },
            {
              ru: "Можешь ли ты себе представить их супружеской парой?",
              en: "Can you imagine them as a married {{couple}}?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Изучите следующую группу новых слов. Читайте их вслух, упражняясь в произношении:</p>
        <VocabList
          items={[
            { en: "rude", ru: "грубый, невоспитанный" },
            { en: "to lack", ru: "недоставать" },
            { en: "honest", ru: "честный" },
            { en: "to spoil", ru: "испортить" },
            { en: "cheerful", ru: "веселый, безмятежный" },
            { en: "to run out of", ru: "закончиться, исчерпаться" },
            { en: "proud", ru: "гордый" },
            { en: "to enable", ru: "позволять, разрешать, делать возможным" },
            { en: "close", ru: "близкий, близко" },
            { en: "gullible", ru: "наивный" },
            { en: "to scold", ru: "бранить, ворчать" },
          ]}
        />
      </Group>
      <Group>
        <p>Используем новые слова в предложениях. Читайте их громко вслух:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The child **was scolded** for making the floor dirty.",
              ru: "Ребенка выругали за то, что он испачкал пол.",
            },
            {
              en: "They are **close** friends.",
              ru: "Они близкие друзья.",
            },
            {
              en: "Rain **spoiled** our trip.",
              ru: "Дождь испортил наше путешествие.",
            },
            {
              en: "**Honest** people can be trusted.",
              ru: "Честным людям можно доверять.",
            },
            {
              en: "**Gullible** people believe anything you tell them.",
              ru: "Наивные люди верят всему, что им говорят.",
            },
            {
              en: "These spectacles **enable** me to read the papers again.",
              ru: "Эти очки позволяют мне снова читать газеты.",
            },
            {
              en: "Don’t be so **rude** to your mother.",
              ru: "Не будь таким невежливым по отношению к своей маме.",
            },
            {
              en: "I **lack** the tools to do this job.",
              ru: "У меня недостает инструментов, чтобы выполнить эту работу.",
            },
            {
              en: "She is **cheerful** by nature.",
              ru: "Она веселая по натуре.",
            },
            {
              en: "We have **run out of** sugar.",
              ru: "У нас закончился сахар.",
            },
            {
              en: "Are you **proud** of what you have done?",
              ru: "Ты гордишься тем, что сделал?",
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
              ru: "Мы с сестрой никогда не были очень близки.",
              en: "My sister and I have never been very {{close}}.",
            },
            {
              ru: "Позаботься, чтобы топливо не закончилось в пустыне.",
              en: "Take care not to {{run out of}} fuel in the desert.",
            },
            {
              ru: "Он с легкостью принял трудное задание.",
              en: "He {{cheerfully}} accepted the heavy task.",
            },
            {
              ru: "Самолет, который они строили, по-прежнему не имел крыльев.",
              en: "The plane they were building still {{lacked}} wings.",
            },
            {
              ru: "Нелегко было остаться честным среди тех воров и других уголовников.",
              en: "It was not easy to remain {{honest}} among those thieves and other criminals.",
            },
            {
              ru: "Мой день был испорчен головной болью.",
              en: "The day was {{spoiled}} for me by a headache.",
            },
            {
              ru: "Никто не говорил с этим грубым человеком.",
              en: "Nobody spoke to the {{rude}} man.",
            },
            {
              ru: "Дополнительные деньги позволили ей купить свежие фрукты.",
              en: "The additional money {{enabled}} her to buy some fresh fruit.",
            },
            {
              ru: "Не будь таким наивным: ни одно слово из этого не является правдой.",
              en: "Don’t be so {{gullible}}: not a word of it is true.",
            },
            {
              ru: "Ее ругали за каждую небольшую ошибку, которую она делала.",
              en: "She was {{scolded}} for every little mistake she made.",
            },
            {
              ru: "Те гордые люди легко обижаются.",
              en: "Those {{proud}} people are easily insulted.",
            },
          ]}
        />
      </Group>
      <p>
        В последней тетради нашего курса мы не вводим новых грамматических правил. Обобщим наши
        знания о глаголах в сочетании с предлогами, часть которых Вам уже известна. Обратите
        внимание на то, что в их переводе не всегда используются предлоги.
      </p>
      <Group>
        <p>
          Вот несколько глаголов с предлогом <strong>with</strong>:
        </p>
        <VocabList
          items={[
            { en: "to supply with", ru: "поставлять что-то, снабжать чем-то" },
            { en: "to shiver with", ru: "дрожать от (например, от холода)" },
            { en: "to teem with", ru: "быть богатым чем-то" },
            { en: "to meddle with", ru: "вмешиваться во что-либо" },
            { en: "to be angry with", ru: "быть злым на..." },
            { en: "to keep up with", ru: "держаться наравне, не отставать" },
            { en: "to put up with", ru: "выдерживать, переносить что-либо" },
            { en: "to dispense with", ru: "обходиться без (чего-либо)" },
            { en: "to deal with", ru: "ведать, иметь дело с..." },
            { en: "to catch up with", ru: "догнать кого-либо" },
            { en: "to cope with", ru: "справиться с..., справляться с..." },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите предложения на английский язык, употребляя подходящие словосочетания:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Подожди, я не могу держаться наравне с тобой.",
              en: "{{Wait, I can’t keep up with you.}}",
            },
            { ru: "Дом кишит мышами.", en: "{{The house teems with mice.}}" },
            {
              ru: "Мы ждали, пока другие нас догонят.",
              en: "{{We waited till the others had caught up with us.}}",
            },
            {
              ru: "Они все дрожали от холода.",
              en: "{{They were all shivering with cold.}}",
            },
            {
              ru: "Сколько мы еще должны выдерживать это?",
              en: "{{How much more do we have to put up with?}}",
            },
            {
              ru: "Ты не должен вмешиваться в чужие дела.",
              en: "{{You shouldn’t meddle with another person’s affairs.}}",
            },
            {
              ru: "Во время такой погоды невозможно обойтись без теплой одежды.",
              en: "{{In this weather you can’t dispense with warm clothes.}}",
            },
            {
              ru: "О чем эта книга? (*досл.:* С чем имеет дело эта книга?)",
              en: "{{What does this book deal with?}}",
            },
            {
              ru: "У тебя есть какие-нибудь соображения?",
              en: "{{Have you any idea?}}",
            },
            {
              ru: "Мы должны регулярно снабжать их этими товарами.",
              en: "{{We have to supply them with these goods regularly.}}",
            },
            {
              ru: "Я надеюсь, что ты не злишься на меня.",
              en: "{{I hope you’re not angry with me.}}",
            },
            {
              ru: "Ей пришлось преодолеть и другие трудности.",
              en: "{{She had to cope with several other difficulties.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь представим глаголы с предлогом <strong>for</strong>:
        </p>
        <VocabList
          items={[
            {
              en: "to be in for",
              ru: "иметь что-то перед собой, стоять перед чем-то, ожидать чего-либо",
            },
            { en: "to long for", ru: "тосковать о чем-то, желать чего-либо" },
            { en: "to provide for", ru: "удовлетворять (чьи-либо потребности), улаживать" },
            { en: "to allow for", ru: "принимать во внимание" },
            { en: "to hope for", ru: "надеяться на..." },
            { en: "to make up for", ru: "наверстывать, компенсировать" },
            { en: "to set out for", ru: "отправиться, выехать (в, к)" },
            { en: "to send for", ru: "послать за..., вызвать" },
            { en: "to make for", ru: "направляться, содействовать" },
            { en: "to apply for", ru: "обращаться за..." },
            { en: "to mourn for", ru: "оплакивать (кого-либо)" },
          ]}
        />
      </Group>
      <Group>
        <p>Дополните английские предложения подходящими словосочетаниями:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Прежде чем я мог что-либо сказать, он направился к двери.",
              en: "Before I could say anything he {{made for}} the door.",
            },
            {
              ru: "Будем надеяться, что урожай будет большим.",
              en: "Let’s {{hope for}} an abundant crop.",
            },
            {
              ru: "На рассвете они отправились в горы.",
              en: "They {{set out for}} the mountains at dawn.",
            },
            {
              ru: "Он по-прежнему оплакивает свою умершую жену.",
              en: "He is still {{mourning for}} his dead wife.",
            },
            {
              ru: "Мы должны принять во внимание высокий процент прибыли.",
              en: "We have to {{allow for}} the high rate of interest.",
            },
            {
              ru: "Ты должен будешь наверстать упущенное время.",
              en: "You will have to {{make up for}} the time you have wasted.",
            },
            {
              ru: "Я собираюсь обратиться за той работой.",
              en: "I’m going to {{apply for}} that job.",
            },
            {
              ru: "Должен ли я послать за врачом?",
              en: "Shall I {{send for}} a doctor?",
            },
            {
              ru: "Не беспокойся, все будет улажено.",
              en: "Don’t worry, everything will be {{provided for}}.",
            },
            {
              ru: "Я думаю, что его ждет неприятный сюрприз.",
              en: "I think he is {{in for}} a nasty surprise.",
            },
            {
              ru: "Ты тоже тоскуешь по отпуску?",
              en: "Are you also {{longing for}} the holidays?",
            },
          ]}
        />
      </Group>
    </>
  );
}
