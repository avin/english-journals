import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function IntermediateLesson19Part2() {
  return (
    <>
      <h2>УРОК 19. ЧАСТЬ ВТОРАЯ</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>
            Вставьте данные слова в английские предложения: 1. double bed　2. sheets　3. blanket　4.
            pillow　5. bedspreads　6. alarm-clock　7. wardrobe　8. rug　9. dressing-gown　10. single
            bed　11. dreams　12. nightmare
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Ты бы мог проснуться вовремя без будильника?",
                en: "Would you wake up in time without an {{alarm-clock}}?",
              },
              {
                ru: "Мне приснился (досл.: у меня был) страшный сон.",
                en: "I had a horrible {{nightmare}}.",
              },
              {
                ru: "Наш гардеробный шкаф слишком мал для всей нашей одежды.",
                en: "Our {{wardrobe}} is too small for all our clothes.",
              },
              {
                ru: "Она поспешно надела халат.",
                en: "She hurriedly put on a {{dressing-gown}}.",
              },
              {
                ru: "Мы не можем поставить двуспальную кровать в этой комнате.",
                en: "We can’t put a {{double bed}} in this room.",
              },
              {
                ru: "Она делает прекрасные покрывала.",
                en: "She makes beautiful {{bedspreads}}.",
              },
              {
                ru: "Положим коврик под тот маленький стол.",
                en: "Let’s put a {{rug}} under that small table.",
              },
              {
                ru: "(Эта) Одинарная кровать была недостаточно большой для (этого) толстого мужчины.",
                en: "The {{single}} bed was not large enough for the fat man.",
              },
              {
                ru: "Со временем простыни пожелтели.",
                en: "The {{sheets}} have grown yellow in the course of time.",
              },
              {
                ru: "Обычно мы не помним своих снов.",
                en: "We usually don’t remember our {{dreams}}.",
              },
              {
                ru: "Летом достаточно одного одеяла.",
                en: "One {{blanket}} is enough in summer.",
              },
              {
                ru: "Мне подложить подушку тебе под (досл.: под твою) спину?",
                en: "Shall I put a {{pillow}} behind your back?",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Вставьте в английские предложения слова, подходящие по смыслу:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Я сейчас слишком сонная, чтобы читать.",
                en: "I am too {{sleepy}} now to read.",
              },
              { ru: "Он всегда встает в семь.", en: "He always {{gets}} up at seven." },
              {
                ru: "Эта мебель уже не современная.",
                en: "This furniture is no longer {{modern}}.",
              },
              { ru: "Я бреюсь перед завтраком.", en: "I {{shave}} before breakfast." },
              { ru: "Мы живем на тихой улице.", en: "We live in a {{quiet}} street." },
              {
                ru: "Ей снилось, что она падает из самолета.",
                en: "She {{dreamt}} of falling from a plane.",
              },
              {
                ru: "Положи, пожалуйста, те грязные тарелки в раковину.",
                en: "Put those {{dirty}} plates in the sink, please.",
              },
              {
                ru: "Ты не даешь мне спать своим храпом всю ночь.",
                en: "You are keeping me awake by {{snoring}} all night.",
              },
              {
                ru: "Их поведение исключительно неприятно.",
                en: "Their behaviour is most {{unpleasant}}.",
              },
              { ru: "Они уже проснулись?", en: "Have they {{woken}} up yet?" },
              { ru: "Что за шумное место!", en: "What a {{noisy}} place this is!" },
              {
                ru: "Едва я разделась, они выключили свет.",
                en: "Hardly had I {{undressed}} when they switched off the light.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Повторите основные правила образования и употребления страдательного залога. Переведите на
          английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Нас попросили, чтобы мы вышли.", en: "{{We were asked to leave.}}" },
            {
              ru: "Каждый год ловится много птиц.",
              en: "{{Every year many birds are caught.}}",
            },
            {
              ru: "Служба состоится в этой церкви.",
              en: "{{The service will be held in this church.}}",
            },
            {
              ru: "Убийство было совершено в сарае за домом.",
              en: "{{The murder was committed in the shed behind the house.}}",
            },
            {
              ru: "Письмо было подписано в моем присутствии.",
              en: "{{The letter was signed in my presence.}}",
            },
            {
              ru: "Его ремень безопасности не был пристегнут.",
              en: "{{His seat belt had not been fastened.}}",
            },
            {
              ru: "Это будет сделано на этой неделе.",
              en: "{{It will be done this week.}}",
            },
            {
              ru: "Был ли крещен (этот) ребенок?",
              en: "{{Has the child been baptized?}}",
            },
            {
              ru: "Им было сказано не беспокоиться.",
              en: "{{They have been told not to worry.}}",
            },
            {
              ru: "(Этих) Коров доят ежедневно.",
              en: "{{The cows are milked every day.}}",
            },
            {
              ru: "Это было написано на очень маленьком клочке бумаги.",
              en: "{{It has been written on a very small piece of paper.}}",
            },
            {
              ru: "Кем управлялся автомобиль?",
              en: "{{By whom was the car driven?}}",
            },
            { ru: "Это было очищено?", en: "{{Has it been cleaned?}}" },
            {
              ru: "Эта газета читается миллионами людей.",
              en: "{{This newspaper is read by millions of people.}}",
            },
            {
              ru: "Он погиб в результате несчастного случая.",
              en: "{{He was killed in an accident.}}",
            },
            {
              ru: "Много кораблей разбилось во время (того) урагана.",
              en: "{{Many ships were wrecked in the hurricane.}}",
            },
            { ru: "Когда сгорел дом?", en: "{{When was the house burnt down?}}" },
            {
              ru: "Это было сочинено весной 1873 года.",
              en: "{{It was composed in the spring of 1873.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Изучите очередную группу новых существительных. Прочтите их вслух и запомните русский
          перевод:
        </p>
        <VocabList
          items={[
            { en: "fever", ru: "горячка, лихорадка" },
            { en: "wrinkle", ru: "морщина" },
            { en: "rheumatism", ru: "ревматизм" },
            { en: "limb", ru: "конечность" },
            { en: "joint", ru: "сустав, сгиб" },
            { en: "hypertension", ru: "повышенное давление" },
            { en: "forehead", ru: "лоб" },
            { en: "perspiration", ru: "пот, потение" },
            { en: "skin", ru: "кожа" },
            { en: "indigestion", ru: "несварение" },
            { en: "muscle", ru: "мышца" },
            { en: "inflammation", ru: "воспаление" },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь повторим в другом порядке:</p>
        <VocabList
          items={[
            { en: "indigestion", ru: "несварение" },
            { en: "joint", ru: "сустав, сгиб" },
            { en: "fever", ru: "горячка, лихорадка" },
            { en: "inflammation", ru: "воспаление" },
            { en: "forehead", ru: "лоб" },
            { en: "hypertension", ru: "повышенное давление" },
            { en: "limb", ru: "конечность" },
            { en: "wrinkle", ru: "морщина" },
            { en: "muscle", ru: "мышца" },
            { en: "skin", ru: "кожа" },
            { en: "perspiration", ru: "пот, потение" },
            { en: "rheumatism", ru: "ревматизм" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Понаблюдайте за употреблением новых слов в предложениях. Прочтите вслух и запомните
          русский перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Finishing the job in time took a lot of **perspiration**.",
              ru: "Своевременное окончание работы стоило им больших усилий. (досл.: Им пришлось попотеть.)",
            },
            {
              en: "Your arms and legs are your **limbs**.",
              ru: "Твои руки и ноги - это твои конечности.",
            },
            {
              en: "We speak of a **fever** when the body temperature is too high.",
              ru: "Мы говорим о горячке, когда температура тела слишком высокая.",
            },
            {
              en: "He has a very dark **skin**.",
              ru: "У него очень темная кожа.",
            },
            {
              en: "It will give me **indigestion**.",
              ru: "Это вызовет у меня несварение.",
            },
            {
              en: "Her **rheumatism** is getting worse and worse.",
              ru: "Ее ревматизм ухудшается и ухудшается.",
            },
            {
              en: "You need strong **muscles** for that.",
              ru: "Вам нужны для этого сильные мышцы.",
            },
            {
              en: "He touched his **forehead** and saw there was blood on his fingers.",
              ru: "Он прикоснулся ко лбу и увидел, что на его пальцах кровь.",
            },
            {
              en: "My **joints** feel stiff.",
              ru: "Я чувствую скованность в суставах.",
            },
            {
              en: "There were hardly any **wrinkles** in her face.",
              ru: "На ее лице почти не было морщин.",
            },
            {
              en: "The doctor said it was a bad **inflammation**.",
              ru: "Доктор сказал, что это было сильное воспаление.",
            },
            {
              en: "Don’t take too much salt when you have **hypertension**.",
              ru: "Не употребляйте слишком много соли, если у Вас повышенное давление.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Заполните пропуски в английских предложениях.</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "У нее высокий лоб, как у отца.",
              en: "She has the high {{forehead}} of her father.",
            },
            {
              ru: "Для этой работы нам нужны мускулистые мужчины.",
              en: "For this job we need {{muscular}} men.",
            },
            {
              ru: "Твоя кожа не выглядит здоровой.",
              en: "Your {{skin}} doesn’t look healthy.",
            },
            {
              ru: "Сустав - это место, в котором соединяются (досл.: встречаются) две кости.",
              en: "A {{joint}} is where two bones meet.",
            },
            {
              ru: "Потение поможет Вам снова почувствовать прохладу.",
              en: "{{Perspiration}} will make you feel cool again.",
            },
            {
              ru: "Из-за морщин он выглядел старше, чем был.",
              en: "The {{wrinkles}} made him look older than he was.",
            },
            {
              ru: "Ревматизмом болеют преимущественно пожилые люди.",
              en: "It is mostly older people that have {{rheumatism}}.",
            },
            {
              ru: "Будь внимательным, чтобы не сломать там конечностей.",
              en: "Take care not to break any {{limbs}} there.",
            },
            {
              ru: "У него слабый желудок: он часто страдает несварением.",
              en: "He has a weak stomach: he often has {{indigestion}}.",
            },
            {
              ru: "Эта сильная горячка опасна, если продлится слишком долго.",
              en: "This high {{fever}} is dangerous if it lasts too long.",
            },
            {
              ru: "Такое воспаление не лишено риска.",
              en: "Such an {{inflammation}} is not without risk.",
            },
            {
              ru: "Вы можете иметь повышенное давление, не зная об этом.",
              en: "You may have {{hypertension}} not knowing about it.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Выучите последнюю группу новых слов этого урока. Прочтите их внимательно вслух:</p>
        <VocabList
          items={[
            { en: "wrinkled", ru: "морщинистый, покрытый морщинами." },
            { en: "to cure", ru: "вылечить, излечивать" },
            { en: "smooth", ru: "гладкий" },
            { en: "to recover", ru: "выздороветь" },
            { en: "inflamed", ru: "в воспаленном состоянии" },
            { en: "to examine", ru: "осматривать, обследовать" },
            { en: "muscular", ru: "мускулистый" },
            { en: "to bleed", ru: "кровоточить" },
            { en: "wholesome", ru: "здоровый (о климате, пище, воздухе)" },
            { en: "to suffer from", ru: "страдать от" },
            { en: "painless", ru: "безболезненный" },
            { en: "to perspire", ru: "потеть" },
          ]}
        />
        <p>
          Глагол <strong>to bleed</strong> является неправильным и имеет следующие формы:
        </p>
        <p>bleed　　bled　　bled</p>
      </Group>
      <Group>
        <p>
          Прочтите громко вслух английские предложения с новыми словами и ознакомьтесь с их
          переводом:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "This is not going to be quite **painless**.",
              ru: "Это не будет совсем уж безболезненным.",
            },
            {
              en: "The child’s nose is **bleeding**.",
              ru: "Из носа ребенка течет кровь.",
            },
            {
              en: "The old man’s skin was still **smooth**.",
              ru: "Кожа (этого) старого человека по-прежнему была гладкой.",
            },
            {
              en: "She has **suffered from** it all her life.",
              ru: "Она страдает от этого всю свою жизнь.",
            },
            {
              en: "He was stopped by two **muscular** men.",
              ru: "Он был остановлен двумя мускулистыми мужчинами.",
            },
            {
              en: "I hardly ever **perspire**.",
              ru: "Я почти никогда не потею.",
            },
            {
              en: "You should eat **wholesome** food more regularly.",
              ru: "Вам следует есть здоровую пищу более регулярно.",
            },
            {
              en: "It must be **inflamed** because it looks red.",
              ru: "Это, должно быть, воспалено, так как выглядит красным.",
            },
            {
              en: "Did the doctor also **examine** you?",
              ru: "(Этот) Доктор тоже вас обследовал?",
            },
            {
              en: "Have you ever seen such a **wrinkled** face?",
              ru: "Видели ли Вы когда-либо такое морщинистое лицо?",
            },
            {
              en: "Even the best doctors couldn’t **cure** her.",
              ru: "Даже лучшие доктора не могли вылечить ее.",
            },
            {
              en: "He **recovered** in a very short time.",
              ru: "Он выздоровел за очень короткое время.",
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
              ru: "“Это не будет сильно кровоточить”, - сказал доктор.",
              en: "“It won’t {{bleed}} much”, the doctor said.",
            },
            {
              ru: "Мне сказали, что я выздоровею в течение двух недель.",
              en: "I was told that I would {{recover}} within a fortnight.",
            },
            {
              ru: "Ту болезнь пока нельзя вылечить.",
              en: "That illness can’t be {{cured}} yet.",
            },
            {
              ru: "Здоровый климат - это то, в чем Вы нуждаетесь.",
              en: "What you need is a {{wholesome}} climate.",
            },
            {
              ru: "Мы сильно потели в жару.",
              en: "We {{perspired}} heavily in the heat.",
            },
            {
              ru: "У всех детей были (досл.: Все эти дети имели) воспаленные глаза.",
              en: "All the children had {{inflamed}} eyes.",
            },
            { ru: "Он страдает ревматизмом.", en: "He {{suffers}} from rheumatism." },
            {
              ru: "У пловцов развиваются мускулистые плечи.",
              en: "Swimmers develop {{muscular}} shoulders.",
            },
            {
              ru: "Сегодня это может быть сделано безболезненно.",
              en: "Today it can be done in a {{painless}} way.",
            },
            {
              ru: "У всех яблок была (досл.: Все яблоки имели ...) морщинистая кожица.",
              en: "All the apples had {{wrinkled}} skins.",
            },
            {
              ru: "Я не могу ничего сказать до тех пор, пока не обследую Вас.",
              en: "I can’t say anything until I have {{examined}} you.",
            },
            {
              ru: "Ветра не было, поэтому переправа прошла гладко.",
              en: "There was no wind so we had a {{smooth}} crossing.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Познакомьтесь с короткими выражениями, часто употребляемыми в медицине. Прочтите их вслух:
        </p>
        <VocabList
          items={[
            { en: "I’ll take your temperature.", ru: "Я измерю Вам температуру." },
            { en: "I’m aching all over.", ru: "У меня все болит." },
            { en: "Nothing serious, I hope?", ru: "Надеюсь, ничего серьезного?" },
            { en: "You’ll soon pull through.", ru: "Скоро Вы выздоровеете." },
            { en: "I feel wretched.", ru: "Я чувствую себя ужасно." },
            { en: "She has had a tooth out.", ru: "Ей вырвали зуб." },
            { en: "The child is a little feverish.", ru: "У ребенка легкая горячка." },
            { en: "Prevention is better than cure.", ru: "Профилактика лучше лечения." },
            {
              en: "on the grounds of ill-health",
              ru: "из-за плохого состояния здоровья (официальное)",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Конструкция “
          <strong>
            <em>дополнение + инфинитив с частицей</em> to
          </strong>
          ” употребляется после некоторых глаголов, выражающих просьбу или пожелание. При переводе
          таких конструкций на русский язык часто употребляются союзы <em>что, чтобы.</em>
        </p>
        <p>Например:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "They **told** __her__ **to** wrap it up.",
              ru: "Они сказали ей, чтобы она запаковала это.",
            },
            {
              en: "We **asked** __him__ **not to** smoke.",
              ru: "Мы попросили его не курить.",
            },
            {
              en: "They **permitted** __us__ **to** leave.",
              ru: "Они позволили нам уйти.",
            },
            {
              en: "I **want** __you__ **to** tell me everything.",
              ru: "Я хочу, чтобы Вы мне все рассказали.",
            },
            {
              en: "He **commanded** __us__ **to** attack.",
              ru: "Он приказал нам атаковать.",
            },
            {
              en: "He **allowed** __me__ **to** visit them.",
              ru: "Он позволил мне навестить их.",
            },
            {
              en: "They **forced** __me__ **to** give them my money.",
              ru: "Они заставили меня отдать им мои деньги.",
            },
            {
              en: "I **would like** __you__ **to** wait a minute.",
              ru: "Я хотел бы, чтобы Вы минутку подождали.",
            },
            {
              en: "He **expects** __you__ **to** work harder.",
              ru: "Он ожидает, что Вы будете работать усерднее.",
            },
            {
              en: "We **ordered** __her__ **to** write it down.",
              ru: "Мы приказали ей это записать.",
            },
            {
              en: "I **would love** __you__ **to** stay with us.",
              ru: "Я бы очень хотел, чтобы Вы остались с нами.",
            },
            {
              en: "He **preferred** __us__ **not to** know who gave it.",
              ru: "Он предпочел, чтобы мы не знали, кто это дал.",
            },
            {
              en: "I **hate** __you__ **to** say such things.",
              ru: "Ненавижу, когда ты говоришь такие вещи.",
            },
          ]}
        />
        <p>
          <em>
            Вы заметили, что отрицательная форма инфинитива образуется добавлением{" "}
            <strong>not</strong> перед частицей <strong>to</strong>.
          </em>
        </p>
      </Group>
      <Group>
        <p>Переведите на английский язык, используя изученную конструкцию:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я разрешил ему пользоваться моим автомобилем.",
              en: "{{I permitted him to use my car.}}",
            },
            {
              ru: "Я не хочу, чтобы Вы их пригласили.",
              en: "{{I don’t want you to invite them.}}",
            },
            {
              ru: "Он попросил меня, чтобы я не писал эту статью.",
              en: "{{He asked me not to write this article.}}",
            },
            {
              ru: "Она сказала нам увеличить фотографию.",
              en: "{{She told us to enlarge the photograph.}}",
            },
            {
              ru: "Я ожидаю, что они продадут те картины.",
              en: "{{I expect them to sell those paintings.}}",
            },
            {
              ru: "Я хотел бы, чтобы ты позаботилась о моих детях сегодня.",
              en: "{{I would like you to take care of my children today.}}",
            },
            {
              ru: "Он сказал ей не ходить туда одной.",
              en: "{{He told her not to go there alone.}}",
            },
            {
              ru: "Он заставил их сознаться в (совершенном) преступлении.",
              en: "{{He forced them to confess the crime.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Перейдем к последнему упражнению этого урока. В нем используются инфинитивные конструкции,
          с которыми Вы познакомились. Переведите предложения на английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Он почувствовал, как они внесли его в дом.",
              en: "{{He felt them carry him into the house.}}",
            },
            { ru: "Я слышал, как он рано вышел.", en: "{{I heard him leave early.}}" },
            {
              ru: "Видели ли Вы, как она делала что-либо странное?",
              en: "{{Did you see her doing anything strange?}}",
            },
            {
              ru: "Я вижу, что для этого слишком уж поздно.",
              en: "{{I see that it is far too late for it.}}",
            },
            {
              ru: "Он почувствовал, как собака лижет его руку.",
              en: "{{He felt the dog licking his hand.}}",
            },
            {
              ru: "Мы слышали, как наши друзья звали нас.",
              en: "{{We heard our friends calling to us.}}",
            },
            {
              ru: "Когда я заглянул внутрь, то увидел, как он пишет письмо.",
              en: "{{When I looked in I saw him writing a letter.}}",
            },
            {
              ru: "Я однажды слышал, как это пели во Франции.",
              en: "{{I once heard it sung in France.}}",
            },
            {
              ru: "Мы видели, как в прошлом году построили тот сарай.",
              en: "{{We saw that shed built last year.}}",
            },
            {
              ru: "Позволь мне подержать это минутку.",
              en: "{{Let me hold it for a minute.}}",
            },
            {
              ru: "Это заставило меня почувствовать себя счастливым.",
              en: "{{It made me feel happy.}}",
            },
            {
              ru: "Пожалуйста, сделай так, чтобы мне это доставили.",
              en: "{{Have it delivered to me, please.}}",
            },
            {
              ru: "Я попросил ее измерить ему температуру.",
              en: "{{I asked her to take his temperature.}}",
            },
            {
              ru: "Мы хотели бы, чтобы Вы остались до конца.",
              en: "{{We would like you to stay till the end.}}",
            },
            {
              ru: "Я хочу, чтобы Вы выяснили, есть ли у ребенка горячка.",
              en: "{{I want you to find out if the child is feverish.}}",
            },
            {
              ru: "Мы ожидаем, что Вы заплатите сегодня.",
              en: "{{We expect you to pay today.}}",
            },
            {
              ru: "Он хотел остаться дома, потому что плохо себя чувствовал.",
              en: "{{He wanted to stay at home because he wasn’t feeling well.}}",
            },
            {
              ru: "Вы не можете заставить его сдаться.",
              en: "{{You cannot force him to yield.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите вслух английские слова, в которых повторяются одинаковые гласные звуки:</p>
        <p>healthy　–　digest　–　protect　–　chest　–　ten</p>
        <p>skin　–　limb　–　stiff　–　wrinkle　–　children</p>
        <p>bleed　–　fever　–　seem　–　read　–　feel</p>
        <p>inflamed　–　brain　–　pain　–　rain　–　same</p>
      </Group>
    </>
  );
}
