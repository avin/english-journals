import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function IntermediateLesson21Part1() {
  return (
    <>
      <h2>УРОК 21. ЧАСТЬ ПЕРВАЯ</h2>
      <p>Первые упражнения посвятим повторению уже знакомых Вам слов.</p>
      <ExerciseSection title="A.">
        <Group>
          <p>
            Дополните английские предложения одним из следующих слов: 1. situation　2. scenes　3.
            film　4. disease　5. difference　6. gesture　7. persons　8. invention　9. play　10.
            task　11. struggle　12. spy
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Борьба между этими двумя народами длилась много лет.",
                en: "The {{struggle}} between the two peoples went on for years.",
              },
              {
                ru: "Эта задача будет очень тяжелой для такого старого человека.",
                en: "This {{task}} will be too difficult for such an old man.",
              },
              {
                ru: "От какой болезни она страдает?",
                en: "What {{disease}} is she suffering from?",
              },
              {
                ru: "Я не вижу никакой разницы между этими двумя.",
                en: "I can’t see any {{difference}} between the two.",
              },
              {
                ru: "Представление было отложено, потому что некоторые актеры заболели (досл.: были больны).",
                en: "The {{play}} was postponed because some of the actors were ill.",
              },
              {
                ru: "Он едва ли знал кого-либо из тех людей, которых там встретил.",
                en: "He hardly knew any of the {{persons}} he met there.",
              },
              {
                ru: "Как мы оказались в этой ситуации?",
                en: "How did we get into this {{situation}}?",
              },
              {
                ru: "Многие сцены были неподходящими для маленьких детей.",
                en: "Many of the {{scenes}} were unsuitable for young children.",
              },
              {
                ru: "Мы хотим знать, на какую страну работает шпион.",
                en: "We want to know what country the {{spy}} works for.",
              },
              {
                ru: "Оплата наших билетов была, конечно, приятным жестом.",
                en: "Paying for our tickets was certainly a nice {{gesture}}.",
              },
              {
                ru: "Тот фильм был выпущен много лет назад.",
                en: "That {{film}} was released many years ago.",
              },
              {
                ru: "Большинство людей считало это важным изобретением.",
                en: "The {{invention}} was considered important by most people.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Заполните пропуски в английских предложениях:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Эта растущая безработица очень тревожна.",
                en: "This rising unemployment is very {{alarming}}.",
              },
              {
                ru: "Его книги были передвинуты на другой край стола.",
                en: "His books had been {{moved}} to the other end of the table.",
              },
              {
                ru: "Он водит иностранный автомобиль.",
                en: "He drives a {{foreign}} car.",
              },
              {
                ru: "Я никогда не был так взволнован.",
                en: "I have never been so {{excited}}.",
              },
              {
                ru: "В его голосе произошло заметное изменение.",
                en: "There was a {{remarkable}} change in his voice.",
              },
              { ru: "Где ты спрятал это?", en: "Where have you {{hidden}} it?" },
              {
                ru: "Кажется, это будет впечатляющее путешествие.",
                en: "That sounds like an {{exciting}} journey.",
              },
              {
                ru: "Я не хочу, чтобы ты меня снова разочаровал.",
                en: "I don’t want you to {{disappoint}} me again.",
              },
              {
                ru: "Кто захотел бы дать деньги на такие бесполезные вещи?",
                en: "Who would give money for such {{useless}} things?",
              },
              {
                ru: "Почему ты выбрал тот цвет?",
                en: "Why have you {{chosen}} that colour?",
              },
              {
                ru: "У нас не было (досл.: мы не имели) необходимости тревожить их.",
                en: "We needn’t have {{alarmed}} them.",
              },
              { ru: "Это была трогательная сцена.", en: "It was a {{moving}} scene." },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Очередное упражнение посвящено повторению настоящего длительного времени. Переведите
          предложения на английский язык, обращая особое внимание на употребление причастия
          настоящего времени:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Она едет на своем новом автомобиле.",
              en: "{{She is driving her new car.}}",
            },
            {
              ru: "Дети смотрят фильм по телевизору.",
              en: "{{The children are watching a film on television.}}",
            },
            {
              ru: "Какую книгу ты читаешь?",
              en: "{{What kind of book are you reading?}}",
            },
            { ru: "Кому она пишет?", en: "{{To whom is she writing?}}" },
            {
              ru: "Отдаешь ли ты себе отчет в том, что мы делаем это для тебя?",
              en: "{{Are you aware that we are doing this for you?}}",
            },
            {
              ru: "Я не знаю, о чем Вы говорите.",
              en: "{{I don’t know what you are talking about.}}",
            },
            {
              ru: "Светит солнце, не хотели бы Вы присоединиться ко мне на прогулке?",
              en: "{{The sun is shining, won’t you join me for a walk?}}",
            },
            {
              ru: "Они как раз входят на фабрику.",
              en: "{{They are entering the factory now.}}",
            },
            {
              ru: "(Этот) Ребенок помогает своему отцу в саду.",
              en: "{{The child is helping his father in the garden.}}",
            },
            { ru: "Цены все ещё растут.", en: "{{The prices are still rising.}}" },
            { ru: "Устанавливается оттепель.", en: "{{The thaw is setting in.}}" },
            {
              ru: "Мы задерживаемся в Харькове на ночь.",
              en: "{{We are stopping in Kharkov for the night.}}",
            },
            {
              ru: "Сегодня вечером они обедают с друзьями.",
              en: "{{They are dining with friends tonight.}}",
            },
            {
              ru: "Я встречаюсь с ней в аэропорту.",
              en: "{{I am meeting her at the airport.}}",
            },
            {
              ru: "Завтра она уезжает в Англию.",
              en: "{{She is leaving for England tomorrow.}}",
            },
            {
              ru: "Почему ты всегда говоришь, что мне делать? *(упрек)*",
              en: "{{Why are you always telling me what to do?}}",
            },
            {
              ru: "Они всегда смотрят телевизор. *(жалоба)*",
              en: "{{They are always watching television.}}",
            },
            {
              ru: "Почему мы снова останавливаемся?",
              en: "{{Why are we stopping again?}}",
            },
            {
              ru: "Мы сажаем молодые деревья.",
              en: "{{We are planting young trees.}}",
            },
            {
              ru: "Они стреляют в нас с крыши.",
              en: "{{They are firing at us from the roof.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Познакомьтесь с новыми словами и прочтите их вслух:</p>
        <VocabList
          items={[
            { en: "friendship", ru: "дружба" },
            { en: "enmity", ru: "вражда" },
            { en: "the Middle Ages", ru: "Средневековье (название эпохи)" },
            { en: "youth", ru: "молодежь, юноша" },
            { en: "resignation", ru: "отказ, отречение, покорность" },
            { en: "minor", ru: "малолетний, несовершеннолетний" },
            { en: "infant", ru: "новорождённый" },
            { en: "cradle", ru: "колыбель" },
            { en: "honeymoon", ru: "медовый месяц" },
            { en: "twins", ru: "близнецы" },
            { en: "infant mortality", ru: "смертность среди новорождённых" },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь повторите эти же слова в другом порядке:</p>
        <VocabList
          items={[
            { en: "resignation", ru: "отказ, отречение, покорность" },
            { en: "youth", ru: "молодежь, юноша" },
            { en: "twins", ru: "близнецы" },
            { en: "friendship", ru: "дружба" },
            { en: "infant mortality", ru: "смертность среди новорождённых" },
            { en: "enmity", ru: "вражда" },
            { en: "the Middle Ages", ru: "Средневековье" },
            { en: "minor", ru: "малолетний, несовершеннолетний" },
            { en: "cradle", ru: "колыбель" },
            { en: "infant", ru: "новорождённый" },
            { en: "honeymoon", ru: "медовый месяц" },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите вслух предложения с новыми словами, обращая внимание на перевод:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "At seventeen you are still **a minor**.",
              ru: "В семнадцать лет ты все еще несовершеннолетний.",
            },
            {
              en: "**Infants** haven’t got teeth.",
              ru: "У новорождённых нет зубов. (досл.: Новорожденные не имеют зубов.)",
            },
            {
              en: "When were **the Middle Ages**?",
              ru: "Когда было Средневековье?",
            },
            {
              en: "They spent their **honeymoon** travelling.",
              ru: "Они провели свой медовый месяц, путешествуя.",
            },
            {
              en: "We have **a cradle** standing ready for the baby.",
              ru: "Мы приготовили колыбель для ребенка.",
            },
            {
              en: "There came an unexpected end to their **friendship**.",
              ru: "Их дружба внезапно закончилась.",
            },
            {
              en: "He accepted his loss with **resignation**.",
              ru: "Он принял свою потерю с покорностью.",
            },
            {
              en: "I saw a tall **youth** standing in front of me.",
              ru: "Я увидел высокого юношу, стоящего передо мной.",
            },
            {
              en: "Most **twins** resemble each other very much.",
              ru: "Большинство близнецов очень сильно похожи друг на друга.",
            },
            {
              en: "**Infant mortality** is very high in that country.",
              ru: "Смертность среди новорождённых в той стране очень высокая.",
            },
            {
              en: "Their **enmity** makes things very difficult.",
              ru: "Их вражда сильно затрудняет многие вещи.",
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
              ru: "Мы познакомились с этими людьми во время нашего медового месяца.",
              en: "We met these people on our {{honeymoon}}.",
            },
            {
              ru: "Ты не можешь считать, что близнецы - это неудача.",
              en: "You can’t consider {{twins}} a misfortune.",
            },
            { ru: "Я восхищаюсь ее смирением.", en: "I admire her {{resignation}}." },
            {
              ru: "Она положила младенца перед чьей-то дверью.",
              en: "She laid the {{infant}} in front of somebody’s door.",
            },
            {
              ru: "Пусть наша дружба длится вечно!",
              en: "May our {{friendship}} last forever!",
            },
            {
              ru: "Мы не можем продавать это несовершеннолетним.",
              en: "We can not sell this to {{minors}}.",
            },
            {
              ru: "Она любит читать о Средневековье.",
              en: "She likes reading about {{the Middle Ages}}.",
            },
            {
              ru: "Молодость его отца не была счастливой.",
              en: "His father’s {{youth}} was not a happy one.",
            },
            {
              ru: "Где ты купила эту прекрасную колыбель?",
              en: "Where have you bought this beautiful {{cradle}}?",
            },
            {
              ru: "Смертность среди новорождённых постепенно падает.",
              en: "{{Infant mortality}} is steadily decreasing.",
            },
            {
              ru: "Именно тот инцидент привел к появлению вражды между ними.",
              en: "It was that incident that led to their {{enmity}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Перед Вами еще одна группа новых слов. Прочтите громко и выразительно:</p>
        <VocabList
          items={[
            { en: "lively", ru: "живой, энергичный" },
            { en: "to bear", ru: "вынашивать, носить" },
            { en: "lifelong", ru: "пожизненный" },
            { en: "to survive", ru: "пережить, перенести" },
            { en: "minor", ru: "несущественный, неважный, меньший" },
            { en: "to age", ru: "стареть" },
            { en: "middle-aged", ru: "человек средних лет" },
            { en: "to congratulate", ru: "поздравлять" },
            { en: "to value", ru: "ценить, оценивать" },
            { en: "medieval", ru: "средневековый" },
            { en: "to give birth to", ru: "родить (кого-либо)" },
            { en: "of age", ru: "совершеннолетний" },
          ]}
        />
        <p>
          Глагол <strong>to bear</strong> является неправильным и имеет следующие формы:
          bear　bore　borne
        </p>
      </Group>
      <Group>
        <p>Прочтите предложения с новыми словами вслух, обращая внимание на перевод:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "She **has given birth** to a healthy baby daughter.",
              ru: "Она родила здоровую дочь.",
            },
            {
              en: "The Earth is only a **minor** planet.",
              ru: "Земля - это только маленькая планета.",
            },
            {
              en: "You haven’t **aged** at all.",
              ru: "Ты совсем не постарела.",
            },
            {
              en: "It led to **lifelong** friendship.",
              ru: "Это привело к дружбе на всю жизнь.",
            },
            {
              en: "I still don’t know how we **survived**.",
              ru: "До сих пор не знаю, как мы выжили.",
            },
            {
              en: "His eldest son is not yet **of age**.",
              ru: "Его старший сын еще несовершеннолетний.",
            },
            {
              en: "Let me **congratulate** you on your success in business.",
              ru: "Позволь мне поздравить тебя с успехом в бизнесе.",
            },
            {
              en: "A **middle-aged** gentleman wanted to speak to me for a moment.",
              ru: "Какой-то мужчина средних лет хотел со мной минутку поговорить.",
            },
            {
              en: "I **can’t bear** listening to him any more.",
              ru: "Я не могу больше выносить его слова.",
            },
            {
              en: "She is a very **lively** child.",
              ru: "Она очень подвижный ребенок.",
            },
            {
              en: "They **value** our friendship very much.",
              ru: "Они очень ценят нашу дружбу.",
            },
            {
              en: "What was life in a **medieval** town like?",
              ru: "Какой была жизнь в средневековом городе?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Запомните, пожалуйста, что глагол <strong>to congratulate</strong> сочетается с предлогом{" "}
          <strong>on</strong>, например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He **congratulated** me **on** my birthday.",
              ru: "Он *поздравил* меня с днем рождения.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            В английском языке часто используется конструкция{" "}
            <strong>“for + существительное в роли дополнения + инфинитив”</strong>. Она обычно
            следует после существительного, местоимения, прилагательного или глагола. После глаголов
            чаще всего выступают те из них, за которыми следует предлог <strong>for</strong>,
            например: <strong>to wait for</strong>.
          </em>
        </p>
        <p>
          Прочтите следующие предложения. В них подчеркнуты те слова, после которых появляется
          описанная выше конструкция:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "It is __time__ **for him to do** something about it.",
              ru: "Для него уже настало время сделать что-то по этому поводу.",
            },
            {
              en: "He gave a __command__ **for the soldiers to withdraw**.",
              ru: "Он отдал приказ солдатам отступать.",
            },
            {
              en: "He is __anxious__ **for me to get** the information.",
              ru: "Он очень хочет получить от меня информацию.",
            },
            {
              en: "I am still __waiting__ **for you to tell** me.",
              ru: "Я по-прежнему жду, что ты мне скажешь.",
            },
            {
              en: "That is __something__ **for them to** explain.",
              ru: "Это то, что им нужно объяснить.",
            },
            {
              en: "Will there be __anything__ **for me to** do?",
              ru: "Будет ли что-нибудь, что мне нужно сделать?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Описанная конструкция может также выступать в качестве <strong>подлежащего</strong> или{" "}
            <strong>именного сказуемого</strong>:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**For him to do** such a thing would be hard to imagine.",
              ru: "Трудно представить, чтобы он сделал такое.",
            },
            {
              en: "**For them to pay** in time would be the last thing to expect.",
              ru: "Трудно рассчитывать на то, что они заплатят вовремя.",
            },
            {
              en: "**For the weather to change** is something we are all waiting for.",
              ru: "Все мы ждем, чтобы изменилась погода.",
            },
            {
              en: "The most decent thing would be **for you to marry** her.",
              ru: "Наиболее подходящим поступком с твоей стороны было бы жениться на ней.",
            },
            {
              en: "The best thing would be **for him to confess** his crime.",
              ru: "Лучше всего для него было бы сознаться в своем преступлении.",
            },
            {
              en: "The next step will be **for our fighters to attack**.",
              ru: "Следующим шагом будет атака наших истребителей.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            В некоторых случаях конструкцию “for + дополнение + инфинитив” можно заменить{" "}
            <strong>условным предложением</strong> с союзом <strong>if</strong>, например:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "__For the crops to be abundant,__ the weather will have to be favourable.",
              ru: "Чтобы урожай был богатым, погода должна быть благоприятной.",
            },
            {
              en: "__If the crops are to be abundant,__ the weather will have to be favourable.",
              ru: "Чтобы урожай был богатым, погода должна быть благоприятной.",
            },
          ]}
        />
        <p>
          <em>Несмотря на различную конструкцию, эти предложения по смыслу одинаковы.</em>
        </p>
      </Group>
      <Group>
        <p>Переведите предложения на русский язык:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "It will be necessary for you to travel alone.",
              ru: "{{Вам будет необходимо путешествовать одному.}}",
            },
            {
              en: "For him to visit his father regularly would make the old man very happy.",
              ru: "{{Если бы он навещал своего отца регулярно, это сделало бы старика очень счастливым.}}",
            },
            {
              en: "Will it be safe for them to stay here?",
              ru: "{{Будет ли безопасно для них остаться здесь?}}",
            },
            {
              en: "I waited for her to get out of the car.",
              ru: "{{Я ждал, пока она выйдет из автомобиля.}}",
            },
            {
              en: "There is much for him to account for.",
              ru: "{{Существует много вещей, которые ему придётся объяснить.}}",
            },
            {
              en: "For the bus to be late is something that happens almost every day.",
              ru: "{{Опоздание автобуса - это то, что происходит почти ежедневно.}}",
            },
            {
              en: "Perhaps an even better thing would be for you to ask him yourself.",
              ru: "{{Наверное, ещё лучше тебе спросить его самому.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите предложения на английский язык:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Уже слишком поздно, чтобы ты шла домой.",
              en: "{{It is too late for you to go home now.}}",
            },
            {
              ru: "У меня ещё будет случай, увидеться с ними.",
              en: "{{There will be another occasion for me to see them.}}",
            },
            {
              ru: "Для тебя это хорошая возможность поговорить с ней.",
              en: "{{This is a good opportunity for you to speak to her.}}",
            },
            {
              ru: "Терпеливо ожидать - для неё непривычно.",
              en: "{{For her to wait patiently is an unusual thing.}}",
            },
            {
              ru: "Лучше всего было бы, если бы ты быстро нашел другую работу.",
              en: "{{The best thing would be for you to find another job soon.}}",
            },
            {
              ru: "Чтобы таблетки были эффективными, нужно пить их дважды в день.",
              en: "{{For the pills to be effective they have to be taken twice a day.}}",
            },
          ]}
        />
      </Group>
    </>
  );
}
