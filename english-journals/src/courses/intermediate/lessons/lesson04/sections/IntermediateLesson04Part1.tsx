import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function IntermediateLesson04Part1() {
  return (
    <>
      <h2>УРОК 4. ЧАСТЬ ПЕРВАЯ</h2>
      <ExerciseSection title="А.">
        <Group>
          <p>Вставьте в каждое из следующих предложений одно из данных слов:</p>
          <p>
            1. hour　2. minute　3. o’clock　4. one
            <br />
            5. three　6. six　7. eight　8. ten
            <br />
            9. nine　10. father　11. home　12. chair
            <br />
            13. square　14. statue
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              { ru: "Шесть - это полдюжины.", en: "{{Six}} is half a dozen." },
              { ru: "У нас десять пальцев.", en: "We have {{ten}} fingers." },
              { ru: "Мой отец знает Вашего.", en: "My {{father}} knows yours." },
              {
                ru: "Через минуту я буду с Вами.",
                en: "I will be with you in a {{minute}}.",
              },
              { ru: "Она все еще дома?", en: "Is she still at {{home}}?" },
              {
                ru: "Поставь тот стул в угол.",
                en: "Put that {{chair}} in the corner.",
              },
              { ru: "У Земли есть один спутник.", en: "The Earth has {{one}} moon." },
              {
                ru: "Эта работа займет полчаса.",
                en: "This job will take half an {{hour}}.",
              },
              {
                ru: "Они все еще живут на той площади.",
                en: "They still live in that {{square}}.",
              },
              {
                ru: "В Вашем городе много памятников?",
                en: "Are there many {{statues}} in your town?",
              },
              {
                ru: "Девять - это половина от восемнадцати.",
                en: "{{Nine}} is half as much as eighteen.",
              },
              {
                ru: "Я всегда встаю в семь часов.",
                en: "I always get up at seven {{o’clock}}.",
              },
              {
                ru: "В этом поезде восемь вагонов.",
                en: "This train has {{eight}} carriages.",
              },
              {
                ru: "В какую игру играют тремя мячами?",
                en: "What game is played with {{three}} balls?",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="Б.">
        <Group>
          <p>Вставьте пропущенные слова:</p>
          <TransExercise
            direction="ru-en"
            items={[
              { ru: "Он берет все (эти) тарелки.", en: "He {{takes}} all the plates." },
              {
                ru: "Много людей пошло в (этот) сад.",
                en: "Many people went {{into}} the garden.",
              },
              {
                ru: "Будет вторая возможность.",
                en: "There will be a {{second}} opportunity.",
              },
              { ru: "Спасибо Вам за ваш визит.", en: "{{Thank}} you for your visit." },
              {
                ru: "Сегодня мой последний день здесь.",
                en: "{{Today}} is my last day here.",
              },
              { ru: "Кому ты это отдал?", en: "Whom have you {{given}} it to?" },
              { ru: "Она нам часто пишет.", en: "She often {{writes}} to us." },
              {
                ru: "Это займет только минутку.",
                en: "It will {{take}} only a minute.",
              },
              {
                ru: "Ты уже написал то письмо?",
                en: "Have you {{written}} that letter yet?",
              },
              {
                ru: "Она взяла (это) радио в свою комнату.",
                en: "She {{took}} the radio {{into}} her room.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Повторите материал «Грамматического справочника» (пункты указаны на полях) и вставьте
          пропущенные глаголы в английские предложения:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Она очень хорошо *водит* (свою) машину.",
              en: "She {{drives}} very well.",
            },
            {
              ru: "Он нас *навещает* каждый год.",
              en: "He {{visits}} us every year.",
            },
            {
              ru: "Солнце *восходит* на востоке.",
              en: "The sun {{rises}} in the east.",
            },
            {
              ru: "Он всегда *завтракает* в восемь.",
              en: "He always {{has}} breakfast at eight.",
            },
            {
              ru: "Они *хотят* уехать сейчас.",
              en: "They {{want}} to leave now.",
            },
            {
              ru: "Он *ходит* туда каждый вечер.",
              en: "He {{goes}} there every night.",
            },
            {
              ru: "Мы *заинтересованы* в этом.",
              en: "We {{take an interest}} in it.",
            },
            {
              ru: "Ее сестра *преподает* итальянский.",
              en: "Her sister {{teaches}} Italian.",
            },
            {
              ru: "Я *слышу* музыку снаружи.",
              en: "I {{hear}} music outside.",
            },
            {
              ru: "Она *пишет* десять писем в день.",
              en: "She {{writes}} ten letters a day.",
            },
            {
              ru: "Погода *меняется* очень часто.",
              en: "The weather {{changes}} very often.",
            },
            {
              ru: "Она *платит* эти деньги вовремя.",
              en: "She {{pays}} the money in time.",
            },
            {
              ru: "Он о ней очень *беспокоится*.",
              en: "He {{worries}} a lot about her.",
            },
            {
              ru: "Магазины *открываются* в девять.",
              en: "The shops {{open}} at nine.",
            },
            {
              ru: "Эта новость нас *удивляет*.",
              en: "This news {{surprises}} us.",
            },
            {
              ru: "Он *выключает* свет.",
              en: "He {{switches}} off the light.",
            },
            {
              ru: "Они *помнят* хорошо.",
              en: "They {{remember}} well.",
            },
            {
              ru: "Как правило, снег *идет* зимой.",
              en: "Snow {{falls}} in winter as a rule.",
            },
            {
              ru: "Он *тратит* все свои деньги на книги.",
              en: "He {{spends}} all his money on books.",
            },
            {
              ru: "Что она с этим *делает*?",
              en: "What {{does}} she do with it?",
            },
            {
              ru: "Мой брат *чинит* часы.",
              en: "My brother {{repairs}} clocks.",
            },
            {
              ru: "Он *удобряет* землю дважды в год.",
              en: "He {{fertilises}} the soil twice a year.",
            },
            {
              ru: "Они *предпочитают* другую комнату.",
              en: "They {{prefer}} the other room.",
            },
            {
              ru: "Она всегда *входит* тихо.",
              en: "She always {{enters}} quietly.",
            },
            {
              ru: "(Этот) Мальчик *использует* свою кровать как сиденье.",
              en: "The boy {{uses}} his bed as a seat.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите вслух новые существительные и посмотрите, как они переводятся:</p>
        <VocabList
          items={[
            { en: "customs", ru: "таможня" },
            { en: "customs officer", ru: "таможенник" },
            { en: "take-off", ru: "взлет" },
            { en: "helicopter", ru: "вертолет" },
            { en: "flight", ru: "полет, рейс" },
            { en: "visibility", ru: "видимость" },
            { en: "Atlantic Ocean", ru: "Атлантический океан" },
            { en: "hijacker", ru: "воздушный террорист" },
            { en: "collision", ru: "столкновение" },
            { en: "altitude", ru: "высота" },
            { en: "instruments", ru: "приборы, инструменты" },
            { en: "fear", ru: "страх" },
          ]}
        />
      </Group>
      <Group>
        <p>Прочитайте эти слова еще раз, но теперь уже в другом порядке:</p>
        <VocabList
          items={[
            { en: "collision", ru: "столкновение" },
            { en: "helicopter", ru: "вертолет" },
            { en: "customs officer", ru: "таможенник" },
            { en: "fear", ru: "страх" },
            { en: "flight", ru: "полет, рейс" },
            { en: "take-off", ru: "взлет" },
            { en: "customs", ru: "таможня" },
            { en: "instruments", ru: "инструменты, приборы" },
            { en: "Atlantic Ocean", ru: "Атлантический океан" },
            { en: "hijacker", ru: "воздушный террорист" },
            { en: "altitude", ru: "высота" },
            { en: "visibility", ru: "видимость" },
          ]}
        />
      </Group>
      <Group>
        <p>
          В следующих предложениях употреблены новые слова. Прочтите эти предложения вслух, обращая
          внимание на перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "It takes six hours to cross the **Atlantic Ocean**.",
              ru: "Необходимо шесть часов, чтобы пересечь Атлантический океан.",
            },
            {
              en: "She has no **fear** of flying.",
              ru: "У нее нет страха перед полетами (она не боится летать).",
            },
            {
              en: "**Collisions** don’t happen very often.",
              ru: "Столкновения происходят нечасто.",
            },
            {
              en: "Flying a **helicopter** is difficult.",
              ru: "Управлять вертолетом - трудно.",
            },
            {
              en: "At **customs** your luggage will be checked.",
              ru: "На таможне Ваш багаж будет проверен (осмотрен).",
            },
            {
              en: "At what **altitude** are we flying?",
              ru: "На какой высоте мы летим?",
            },
            {
              en: "It is five minutes before **take-off**.",
              ru: "До взлета пять минут.",
            },
            {
              en: "I think I will take a later **flight**.",
              ru: "Я думаю, что полечу более поздним рейсом.",
            },
            {
              en: "The **customs officers** have to be very severe.",
              ru: "Таможенники должны быть очень строгими.",
            },
            {
              en: "Is **visibility** sufficient to take off?",
              ru: "Видимость достаточна для того, чтобы взлететь?",
            },
            {
              en: "The **hijacker** was killed.",
              ru: "Воздушный террорист был убит.",
            },
            {
              en: "You can’t fly in this fog without **instruments**.",
              ru: "Вы не можете лететь в таком тумане без помощи приборов.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь употребите одно из новых слов в следующих предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "В страхе он не знал, что делать.",
              en: "In his {{fear}} he didn’t know what to do.",
            },
            {
              ru: "Вы когда-нибудь летали на вертолете?",
              en: "Have you ever flown in a {{helicopter}}?",
            },
            {
              ru: "На таможне я должен был выложить все из своей сумки.",
              en: "At {{customs}} I had to empty my bag.",
            },
            {
              ru: "Если видимость не улучшится, мы не взлетим.",
              en: "If {{visibility}} doesn’t get better, we will not take off.",
            },
            { ru: "Когда следующий вылет?", en: "When is the next {{flight}}?" },
            {
              ru: "Он никогда не пересекал Атлантический океан.",
              en: "He has never crossed the {{Atlantic Ocean}}.",
            },
            {
              ru: "Террорист сказал, что убьет стюардессу.",
              en: "The {{hijacker}} said he would kill the flight attendant.",
            },
            {
              ru: "Это случилось прямо перед вылетом.",
              en: "It happened shortly before {{take-off}}.",
            },
            {
              ru: "Капитану было приказано изменить высоту.",
              en: "The captain was told to change {{altitude}}.",
            },
            {
              ru: "Таможенник попросил его немного подождать.",
              en: "The {{customs}} officer asked him to wait a moment.",
            },
            {
              ru: "То столкновение произошло на взлетной полосе.",
              en: "That {{collision}} took place on the runway.",
            },
            {
              ru: "В приборах какие-то неполадки.",
              en: "There is something wrong with the {{instruments}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите вслух новые слова, обращая внимание на перевод:</p>
        <VocabList
          items={[
            { en: "vertical", ru: "вертикаль(ный)" },
            { en: "to pass through", ru: "проходить через..., сквозь..." },
            { en: "horizontal", ru: "горизонталь(ный)" },
            { en: "to fail", ru: "терпеть неудачу, выйти из строя, отказать в работе" },
            { en: "single-engined", ru: "с одним мотором" },
            { en: "to force", ru: "принуждать, вынуждать силой" },
            { en: "transatlantic", ru: "трансатлантический" },
            { en: "to change course", ru: "изменить курс" },
            { en: "intense", ru: "интенсивный" },
            { en: "to navigate", ru: "вести корабль (самолет)" },
            { en: "strict", ru: "строгий" },
            { en: "to collide", ru: "сталкиваться" },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь те же самые слова, но в другом порядке:</p>
        <VocabList
          items={[
            { en: "strict", ru: "строгий" },
            { en: "single-engined", ru: "с одним мотором" },
            { en: "to fail", ru: "терпеть неудачу, выйти из строя, отказать в работе" },
            { en: "to collide", ru: "сталкиваться" },
            { en: "vertical", ru: "вертикаль(ный)" },
            { en: "to force", ru: "принуждать, заставлять силой" },
            { en: "to pass through", ru: "проходить через..., сквозь..." },
            { en: "intense", ru: "интенсивный" },
            { en: "transatlantic", ru: "трансатлантический" },
            { en: "horizontal", ru: "горизонталь(ный)" },
            { en: "to navigate", ru: "вести корабль (самолет)" },
            { en: "to change course", ru: "изменить курс" },
          ]}
        />
      </Group>
      <Group>
        <p>
          В следующих предложениях употреблены новые слова. Прочтите эти предложения вслух, обращая
          внимание на перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Is there a **transatlantic** flight today?",
              ru: "Сегодня есть трансатлантический рейс?",
            },
            {
              en: "One of the engines **failed**.",
              ru: "Один из двигателей (моторов) вышел из строя.",
            },
            {
              en: "The plane is **navigated** to its destination.",
              ru: "Самолет ведут к пункту его назначения.",
            },
            {
              en: "Can it make a **vertical** landing?",
              ru: "Он может совершить вертикальную посадку?",
            },
            {
              en: "Air traffic is **intense**.",
              ru: "Воздушное движение интенсивно.",
            },
            {
              en: "We often **changed course**.",
              ru: "Мы часто меняли курс.",
            },
            {
              en: "They have to be very **strict** with people who try to smuggle.",
              ru: "Они должны быть очень строги с людьми, которые пытаются провезти контрабанду.",
            },
            {
              en: "A **single-engined** plane will take you there.",
              ru: "Вас туда доставит одномоторный самолет.",
            },
            {
              en: "You have to **pass through** customs first.",
              ru: "Сначала Вам придется пройти таможню.",
            },
            {
              en: "Most planes take off **horizontally**.",
              ru: "Большинство самолетов взлетают горизонтально.",
            },
            {
              en: "The planes almost **collided**.",
              ru: "Самолеты почти столкнулись.",
            },
            {
              en: "We are **forced** to stay on the ground.",
              ru: "Нас вынуждают оставаться на земле.",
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
              ru: "Для вертикального приземления нам не нужна посадочная полоса.",
              en: "For a {{vertical}} landing we don’t need a runway.",
            },
            {
              ru: "В прошлом пилотам приходилось вести самолет с малым количеством (почти без) приборов.",
              en: "In the past pilots had to {{navigate}} with few instruments.",
            },
            {
              ru: "Мы вынуждены быть очень строгими в этом вопросе.",
              en: "We have to be very {{strict}} in this matter.",
            },
            {
              ru: "Капитан пытался удержать самолет в горизонтальном положении.",
              en: "The captain tried to keep the plane {{horizontal}}.",
            },
            {
              ru: "Что нам делать, если второй двигатель выйдет из строя?",
              en: "What shall we do if the other engine {{fails}}?",
            },
            {
              ru: "Нам придется изменить курс, чтобы избежать плохой погоды.",
              en: "We have to {{change}} course to avoid bad weather.",
            },
            {
              ru: "Террорист заставил капитана возвращаться.",
              en: "The hijacker {{forced}} the captain to return.",
            },
            {
              ru: "Воздушное движение становится все более интенсивным.",
              en: "The air traffic has grown more and more {{intense}}.",
            },
            {
              ru: "Они еще не прошли таможню.",
              en: "They haven’t {{passed}} through customs yet.",
            },
            {
              ru: "Одномоторный самолет обычно меньше.",
              en: "A {{single-engined}} plane is usually smaller.",
            },
            {
              ru: "Есть четыре трансатлантических рейса в неделю.",
              en: "There are four {{transatlantic}} flights a week.",
            },
            {
              ru: "Машины столкнулись в густом тумане.",
              en: "The cars {{collided}} in a dense fog.",
            },
          ]}
        />
      </Group>
      <p>И ещё немного грамматики.</p>
      <Group>
        <p>
          <em>
            О корабле или другом транспортном средстве обычно говорят <strong>it</strong>. В
            традиционном употреблении иногда встречается <strong>she</strong>.
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I bought this car last week. **She’s** beautiful, isn’t she?",
              ru: "Я купил эту машину на прошлой неделе. Она (машина) прекрасна, не так ли?",
            },
            {
              en: "**She** can carry three hundred passengers across the Atlantic Ocean.",
              ru: "Он (самолет, корабль) может перевозить триста пассажиров через Атлантический океан.",
            },
            {
              en: "I crossed the ocean once on that **ship**. **She** was wrecked in a hurricane last year.",
              ru: "Однажды я пересекал океан на том корабле. Он был разбит ураганом в прошлом году.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          После слов <strong>and, as, than, except, like, but</strong> обычно употребляются
          личные местоимения. Возвратные местоимения иногда используются для вежливости или
          выделения, но не вместо подлежащего.
        </p>
        <VocabList
          items={[
            { en: "except", ru: "за исключением" },
            { en: "like", ru: "подобно, как и" },
            { en: "but", ru: "кроме, за исключением" },
          ]}
        />
        <p>Вот несколько примеров:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Those words were addressed to you and **myself/me**.",
              ru: "Те слова были адресованы тебе и мне.",
            },
            {
              en: "My son and **I** saw the match yesterday.",
              ru: "Мой сын и я смотрели матч вчера.",
            },
            {
              en: "He earns as much as **yourself/you**.",
              ru: "Он зарабатывает столько же, сколько и ты.",
            },
            {
              en: "Everyone but **himself/him** saw it.",
              ru: "Все, кроме него, видели это.",
            },
            {
              en: "All the boys except **yourself/you** were there.",
              ru: "Все ребята, кроме Вас, были там.",
            },
            {
              en: "A man like **himself/him** is admired by many people.",
              ru: "Такой человек, как он, нравится многим людям.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Некоторые глаголы всегда употребляются вместе с возвратными местоимениями. Запомните их:
        </p>
        <VocabList
          items={[
            { en: "to resign oneself to", ru: "подчиняться, покоряться" },
            { en: "to avail oneself of", ru: "воспользоваться" },
            { en: "to pride oneself on", ru: "гордиться" },
            { en: "to confine oneself to", ru: "ограничить себя" },
          ]}
        />
        <p>Вот несколько примеров:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He **resigns himself** to his loss.",
              ru: "Он смирился с потерей.",
            },
            {
              en: "We will **avail ourselves** of the opportunity.",
              ru: "Мы воспользуемся возможностью.",
            },
            {
              en: "She **prides herself** on her job.",
              ru: "Она гордится своей работой.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          После предлогов, указывающих на место, обычно употребляется личное местоимение, хотя на
          русский язык оно зачастую переводится возвратным.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Can I take it **with me**?",
              ru: "Я могу это взять с собой?",
            },
            {
              en: "We have a long journey **before us**.",
              ru: "Нам предстоит долгое путешествие. (досл.: Мы имеем долгое путешествие перед собой.)",
            },
            {
              en: "Did you see who was standing **behind you**?",
              ru: "Вы видели человека (стоящего) позади себя?",
            },
            {
              en: "He has hardly any money **on him**.",
              ru: "У него едва ли есть с собой деньги.",
            },
            {
              en: "She saw the sea far **below her**.",
              ru: "Она видела море далеко под собой.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите следующие предложения на английский язык:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Ограничимся ли мы этим делом?",
              en: "{{Shall we confine ourselves to the matter?}}",
            },
            {
              ru: "Я не смог починить это вовремя, так как я проспал.",
              en: "{{I couldn’t repair it in time because I overslept.}}",
            },
            {
              ru: "Такой мужчина, как Вы, может зарабатывать гораздо больше.",
              en: "{{A man like yourself can earn a lot more.}}",
            },
            {
              ru: "Он не смог уйти так же рано, как я.",
              en: "{{He could not leave as early as me.}}",
            },
            {
              ru: "Мы смотрели на то, что было перед нами.",
              en: "{{We looked at the scene before us.}}",
            },
            {
              ru: "Ты можешь это для меня сделать?",
              en: "{{Can you do that for me?}}",
            },
            { ru: "Ты принес их с собой?", en: "{{Have you brought them with you?}}" },
            {
              ru: "Она (машина) может развивать скорость сто миль в час.",
              en: "{{She can do one hundred miles an hour.}}",
            },
            {
              ru: "Самое плохое у нас уже позади.",
              en: "{{We have the worst part behind us.}}",
            },
            {
              ru: "Сказать это может кто угодно, но не он.",
              en: "{{Anyone but him can say that.}}",
            },
            {
              ru: "Он гордится своей быстрой машиной.",
              en: "{{He prides himself on his fast car.}}",
            },
            { ru: "Он этим воспользуется.", en: "{{He will avail himself of it.}}" },
            {
              ru: "Она всегда получала меньше тебя.",
              en: "{{She has always earned less than you.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            <strong>It</strong> может указывать на предмет или использоваться, когда мы называем человека.
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Who is that **boy**? **It** is Mr. Brown’s son.",
              ru: "Кто этот мальчик? Это сын м-ра Брауна.",
            },
            {
              en: "Who is that **woman**? **It** is my secretary.",
              ru: "Кто та женщина? Это мой секретарь.",
            },
            {
              en: "What is **this**? **It** is a tool to cut glass.",
              ru: "Что это? Это инструмент для резки стекла.",
            },
            {
              en: "What kind of **bird** is that? **It** is an eagle.",
              ru: "Что то за птица? Это орёл.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            <strong>They они</strong> употребляется для обозначения нескольких людей или предметов, а также одного человека,
            когда его пол неизвестен или не важен,
            например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Who are those **people**? **They** are customs officers.",
              ru: "Кто те люди? Это (они) офицеры-таможенники.",
            },
            {
              en: "What are **these**? **They** are batteries.",
              ru: "Что это? Это (они) батарейки.",
            },
          ]}
        />
        <p>
          <em>
            Когда говорящий узнаёт или называет группу людей, также может использоваться местоимение{" "}
            <strong>it</strong>.
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Who are those **people**? **It** is Mr. Black and his sons.",
              ru: "Кто те люди? Это м-р Блэк с сыновьями.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Личные местоимения <strong>he, she, it</strong> используются для сообщения
            дополнительных сведений об одном человеке или предмете.
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "There goes my friend’s **father**. **He** is eighty years old.",
              ru: "Это идет отец моего друга. Ему восемьдесят лет.",
            },
            {
              en: "That man is a **pilot**. **He** lives opposite our office.",
              ru: "Тот мужчина - пилот. Он живет напротив нашего офиса.",
            },
            {
              en: "Come and have a look at this **watch**. **It** is a very expensive one.",
              ru: "Иди взгляни на эти часы. Они очень дорогие.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            <strong>They</strong> используется для сообщения дополнительной информации о нескольких
            людях.
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "These are my **parents**. **They** have just returned from France.",
              ru: "Это мои родители. Они только что вернулись из Франции.",
            },
            {
              en: "I bought these **vegetables** last week. **They** are not fresh enough now.",
              ru: "Я купила эти овощи на прошлой неделе. Сейчас они недостаточно свежи.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          Закрепим правила, выполнив следующее упражнение. Заполните пропуски в английских
          предложениях. Пользуйтесь красным фильтром.
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я не знаю тех людей. Они здесь впервые.",
              en: "I don’t know those people. {{They}} are here for the first time.",
            },
            {
              ru: "Кто тот высокий мужчина? Это мой брат.",
              en: "Who is that tall man? {{It}} is my brother.",
            },
            {
              ru: "Кто это? Это одна из стюардесс.",
              en: "Who is that? {{It}} is one of the flight attendants.",
            },
            {
              ru: "Что это за животные? Это (они) есть барсуки.",
              en: "What animals are those? {{They}} are badgers.",
            },
            {
              ru: "Я знаю эту книгу. Ее не стоит покупать.",
              en: "I know that book. {{It}} is not worth buying.",
            },
            {
              ru: "Кто те женщины перед магазином? Это миссис Смит и ее дочери.",
              en: "Who are the women in front of that shop? {{It’s}} Mrs. Smith and her daughters.",
            },
            {
              ru: "Я хочу помочь той женщине. Она несет очень тяжелую сумку.",
              en: "I want to help that woman. {{She}} is carrying a very heavy bag.",
            },
            {
              ru: "Кто та женщина, с которой Вы разговаривали несколько минут назад? Это одна из наших секретарей.",
              en: "Who is the woman you spoke to a few minutes ago? {{It’s}} one of our secretaries.",
            },
            {
              ru: "Моя мать будет рада Вас видеть. Она давно ждет Вас.",
              en: "My mother will be glad to see you. {{She}} has been expecting you for a long time.",
            },
            {
              ru: "Кто те люди, что стоят там? Они наши новые соседи.",
              en: "Who are the people over there? {{They}} are our new neighbours.",
            },
            {
              ru: "Оставьте этого человека в покое. Он надежен.",
              en: "Leave that man alone. {{He}} is reliable.",
            },
            {
              ru: "Что это? Это (они есть) серьги.",
              en: "What are these? {{They}} are earrings.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Упражнение на этой странице включает все грамматические правила этой части урока.
          Переведите с русского языка на английский:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Ты собираешься продать свою машину? - Да, она у меня уже двенадцать лет.",
              en: "{{Are you going to sell your car? - Yes, I’ve had her for twelve years.}}",
            },
            {
              ru: "Ее можно починить до полудня?",
              en: "{{Can she be repaired before noon?}}",
            },
            {
              ru: "Мы с женой едем в Италию.",
              en: "{{My wife and I are going to Italy.}}",
            },
            {
              ru: "Ограничьтесь фактами, пожалуйста.",
              en: "{{Confine yourself to the facts, please.}}",
            },
            {
              ru: "Ее муж гораздо старше ее.",
              en: "{{Her husband is much older than she.}}",
            },
            {
              ru: "Кто те люди, которые Вам машут?",
              en: "{{Who are those people waving to you?}}",
            },
            { ru: "Они мои соседи.", en: "{{They are my neighbours.}}" },
            {
              ru: "Перед нами стояло много людей.",
              en: "{{Lots of people were standing in front of us.}}",
            },
            {
              ru: "Это правда, что мы нечасто просыпаем.",
              en: "{{It is true that we don’t often oversleep.}}",
            },
            {
              ru: "Об этом сказали всем, кроме нас.",
              en: "{{It was told to everyone except ourselves.}}",
            },
            {
              ru: "Те люди - путешественники - коммерсанты (коммивояжеры).",
              en: "{{Those men are commercial travellers.}}",
            },
            {
              ru: "Они останавливаются в дорогом отеле.",
              en: "{{They stay at an expensive hotel.}}",
            },
            {
              ru: "Я думаю, что вижу твою сестру. Она идет к нам.",
              en: "{{I think I see your sister. She is coming towards us.}}",
            },
            {
              ru: "Он не мог воспользоваться этой возможностью.",
              en: "{{He could not avail himself of the opportunity.}}",
            },
            {
              ru: "Мой брат собирается навестить меня завтра.",
              en: "{{My brother is visiting me tomorrow.}}",
            },
            {
              ru: "Он путешествует чаще, чем я.",
              en: "{{He travels more often than me.}}",
            },
            {
              ru: "Тебе придется смириться с тем, что у тебя нет машины.",
              en: "{{You will have to resign yourself to having no car.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочитайте вслух данные цепочки слов, работая над произношением гласных:</p>
        <p>
          f<u>ai</u>l — r<u>ai</u>n — d<u>ay</u> — st<u>ay</u> — M<u>ay</u>
          <br />
          coll<u>i</u>de — sm<u>i</u>le — k<u>i</u>nd — w<u>i</u>de — dr<u>i</u>ve
          <br />f<u>ear</u> — h<u>ear</u> — h<u>ere</u> — app<u>ear</u> — n<u>ear</u>
          <br />c<u>u</u>stoms — b<u>u</u>t — sh<u>u</u>t — D<u>u</u>tch — b<u>u</u>s
        </p>
      </Group>
    </>
  );
}
