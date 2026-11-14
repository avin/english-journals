import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function IntermediateLesson20Part1() {
  return (
    <>
      <h2>УРОК 20. ЧАСТЬ ПЕРВАЯ</h2>
      <p>
        В начале этого урока повторим слова на тему <strong>“Уличное движение”</strong>.
      </p>
      <ExerciseSection title="A.">
        <Group>
          <p>
            Вставьте следующие слова в английские предложения: 1. accident　2. witnesses　3.
            ambulance　4. onlookers　5. zebra-crossing　6. traffic-lights　7. pedestrians　8. right
            of way　9. time-table　10. cab　11. destination　12. underground
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Даже на переходе вы подвергаетесь опасности.",
                en: "Even on a {{zebra-crossing}} you are not safe.",
              },
              {
                ru: "Самый быстрый способ добраться туда - это поехать на метро.",
                en: "The fastest way to get there is by {{underground.}}",
              },
              {
                ru: "Это была не очень серьезная авария.",
                en: "It was not a very serious {{accident}}",
              },
              {
                ru: "Почему Вы не остановились? Разве Вы не видели светофора?",
                en: "Why didn’t you stop? Didn’t you see the {{traffic-lights}}?",
              },
              {
                ru: "На улице всегда много зевак, если что-то происходит.",
                en: "There are always many {{onlookers}} in the street when something is going on.",
              },
              {
                ru: "Я не знал, что Вы имеете преимущество на этой дороге.",
                en: "I didn’t know you had {{right}} of way on this road.",
              },
              {
                ru: "Полиция хотела знать, были ли какие-нибудь свидетели.",
                en: "The police wanted to know if there were any {{witnesses}}",
              },
              {
                ru: "Это прошлогоднее расписание.",
                en: "This is last year’s {{time-table}}",
              },
              {
                ru: "Если Вы поедете на такси, то выйдет дороже.",
                en: "If you go by {{cab}} it will be more expensive.",
              },
              {
                ru: "Скоро мы достигнем места (нашего) назначения.",
                en: "We shall soon reach our {{destination.}}",
              },
              {
                ru: "Она была в группе пешеходов, переходящих улицу.",
                en: "She was among a number of {{pedestrians}} crossing the street.",
              },
              {
                ru: "Вызвали ли скорую помощь?",
                en: "Has an {{ambulance}} been sent for?",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Дополните английские предложения недостающими по смыслу словами:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "(Эта) Женщина была тяжело ранена.",
                en: "The woman was badly {{injured}}",
              },
              {
                ru: "Она должна ездить каждый день.",
                en: "She has to {{travel}} every day.",
              },
              {
                ru: "Не обязательно ему это говорить.",
                en: "It’s not {{necessary}} to tell him.",
              },
              {
                ru: "Можно было это предупредить.",
                en: "It could have been {{prevented}}",
              },
              {
                ru: "Нам следует серьезно поговорить.",
                en: "We should have a {{serious}} talk together.",
              },
              {
                ru: "(Этот) Ребенок был сбит автобусом.",
                en: "The child was {{run}} over by a bus.",
              },
              {
                ru: "Она была без сознания много часов.",
                en: "She has been {{unconscious}} for hours.",
              },
              {
                ru: "Этот автомобиль врезался (досл.: ударился) в дом на противоположной стороне улицы.",
                en: "The car {{hit}} a house on the other side of the street.",
              },
              { ru: "Я напрасно их ждал.", en: "I waited for them {{in vain}}." },
              {
                ru: "Полчаса движение регулировал полицейский.",
                en: "For half an hour the traffic was {{directed}} by a policeman.",
              },
              {
                ru: "Чем вызвано это происшествие?",
                en: "What {{caused}} the accident?",
              },
              {
                ru: "Мы путешествуем в основном поездом.",
                en: "We travel {{mainly}} by train.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>
          Из грамматики повторим продолжительное время, конструкцию “<strong>to be</strong> +
          причастие несовершенного вида” и некоторые глаголы в сочетании с дополнением. Переведите
          предложения на английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "В тот день дул очень сильный ветер.",
              en: "{{The wind blew very hard that day.}}",
            },
            {
              ru: "Они убили их всех во время первой атаки.",
              en: "{{They killed all of them during the first attack.}}",
            },
            {
              ru: "Сожги это письмо, пожалуйста.",
              en: "{{Burn this letter, please.}}",
            },
            {
              ru: "Он разрушил гараж, врезавшись в него на своём автомобиле.",
              en: "{{He wrecked the shed by running his car into it.}}",
            },
            { ru: "Это еще неизвестно.", en: "{{It is not known yet.}}" },
            {
              ru: "Мы не удивлены, что ты здесь.",
              en: "{{We are not surprised to find you here.}}",
            },
            { ru: "Все окна были закрыты.", en: "{{All the windows were closed.}}" },
            { ru: "Они все ушли?", en: "{{Are they all gone?}}" },
            { ru: "Он был очень взволнован.", en: "{{He was very excited.}}" },
            {
              ru: "Я не думаю, что они разочарованы.",
              en: "{{I don’t think they are disappointed.}}",
            },
            { ru: "Они сидели в тени.", en: "{{They were sitting in the shade.}}" },
            {
              ru: "Остаются они здесь на обед?",
              en: "{{Are they stopping here for dinner?}}",
            },
            {
              ru: "Здесь становится слишком жарко.",
              en: "{{It’s getting too hot here.}}",
            },
            {
              ru: "Он курил уже четвертую сигарету.",
              en: "{{He was already smoking his fourth cigarette.}}",
            },
            { ru: "Погода меняется.", en: "{{The weather is changing.}}" },
            {
              ru: "Я писала письма все вчерашнее утро.",
              en: "{{I was writing letters all yesterday morning.}}",
            },
            { ru: "Часы били двенадцать.", en: "{{The clock was striking twelve.}}" },
            {
              ru: "Медсестра измеряла ей температуру.",
              en: "{{A nurse was taking her temperature.}}",
            },
            {
              ru: "Какой врач его обследует?",
              en: "{{Which doctor is examining him?}}",
            },
            { ru: "Она работает целый день.", en: "{{She has been working all day.}}" },
            {
              ru: "Я упаковываю вещи для отпуска.",
              en: "{{I’m packing for the holidays.}}",
            },
            {
              ru: "Он был в гостях у своих родителей, когда снова увидел ее.",
              en: "{{He was visiting his parents when he saw her again.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите новые слова вслух, обращая внимание на перевод:</p>
        <VocabList
          items={[
            { en: "infection", ru: "инфекция" },
            { en: "antibiotic", ru: "антибиотик" },
            { en: "diagnosis", ru: "диагноз" },
            { en: "cough", ru: "кашель" },
            { en: "flu", ru: "грипп" },
            { en: "relief", ru: "облегчение" },
            { en: "recovery", ru: "выздоровление" },
            { en: "cure", ru: "лекарство" },
            { en: "pill", ru: "пилюля, таблетка" },
            { en: "remedy", ru: "лекарство, средство" },
            { en: "wound", ru: "рана" },
            { en: "treatment", ru: "лечение" },
          ]}
        />
      </Group>
      <Group>
        <p>Те же самые слова старательно повторите в ином порядке:</p>
        <VocabList
          items={[
            { en: "cure", ru: "лекарство" },
            { en: "cough", ru: "кашель" },
            { en: "treatment", ru: "лечение" },
            { en: "infection", ru: "инфекция" },
            { en: "relief", ru: "облегчение" },
            { en: "wound", ru: "рана" },
            { en: "antibiotic", ru: "антибиотик" },
            { en: "pill", ru: "пилюля, таблетка" },
            { en: "diagnosis", ru: "диагноз" },
            { en: "flu", ru: "грипп" },
            { en: "remedy", ru: "лекарство, средство" },
            { en: "recovery", ru: "выздоровление" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Понаблюдайте за употреблением новых слов в предложении. Внимательно прочтите вслух эти
          предложения и их перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "What is the best **remedy** against an ordinary cold?",
              ru: "Какое средство от обычной простуды является лучшим?",
            },
            {
              en: "It’s a **relief** to hear it is nothing serious.",
              ru: "Большое облегчение услышать, что нет ничего серьезного.",
            },
            {
              en: "I’m worried about that **cough** of yours.",
              ru: "Я обеспокоен твоим кашлем.",
            },
            {
              en: "What is the doctor’s **diagnosis**?",
              ru: "Каков диагноз доктора?",
            },
            {
              en: "Her **recovery** will take five weeks.",
              ru: "Ее выздоровление займет пять недель.",
            },
            {
              en: "I shall prescribe an **antibiotic**.",
              ru: "Я пропишу антибиотик.",
            },
            {
              en: "Is this **treatment** necessary?",
              ru: "Это лечение необходимо?",
            },
            {
              en: "It is only a flesh **wound**.",
              ru: "Это только поверхностная рана.",
            },
            {
              en: "An **infection** has to be avoided.",
              ru: "Нужно избегать инфекции.",
            },
            {
              en: "There is no **cure** for it yet.",
              ru: "Против этого еще нет лекарства.",
            },
            {
              en: "There are various kinds of **flu**.",
              ru: "Существуют разные виды гриппа.",
            },
            {
              en: "**Swallow** this medicine.",
              ru: "Проглоти это лекарство.",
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
              ru: "На его лице отразилось облегчение.",
              en: "His {{relief}} showed on his face.",
            },
            {
              ru: "Иногда антибиотик не помогает.",
              en: "Sometimes an {{antibiotic}} won’t help.",
            },
            {
              ru: "Вам следует попробовать это старомодное средство.",
              en: "You should try this old-fashioned {{remedy}}.",
            },
            {
              ru: "Такая инфекция может сделать Вас больным.",
              en: "Such an {{infection}} can make you ill.",
            },
            {
              ru: "Я боюсь, что его диагноз неверен.",
              en: "I’m afraid his {{diagnosis}} is wrong.",
            },
            {
              ru: "Ежедневные процедуры - это то, что Вам нужно.",
              en: "Daily {{treatment}} is what you need.",
            },
            {
              ru: "Лекарство от той болезни будет скоро найдено.",
              en: "A {{cure}} for that disease will soon be found.",
            },
            {
              ru: "Употребление здоровой пищи поможет твоему выздоровлению.",
              en: "Eating wholesome food will help your {{recovery}}.",
            },
            {
              ru: "Всегда ли таблетки должны иметь неприятный вкус?",
              en: "Do {{pills}} always have to taste bad?",
            },
            {
              ru: "(Эта) Рана была довольно глубокой.",
              en: "The {{wound}} was rather deep.",
            },
            {
              ru: "Не думай, что грипп не может тебя убить.",
              en: "Don’t think that {{flu}} can’t kill you.",
            },
            {
              ru: "Вам следует обратиться к доктору по поводу кашля у ребенка.",
              en: "You should see a doctor about the baby’s {{cough}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Внимательно прочтите новые слова вслух и запомните перевод:</p>
        <VocabList
          items={[
            { en: "persistent", ru: "упорный, настойчивый, постоянный" },
            { en: "to heal", ru: "заживить, вылечить, оздоровить" },
            { en: "immediate", ru: "немедленный, безотлагательный, спешный, срочный" },
            { en: "to treat", ru: "лечить, трактовать, обрабатывать" },
            { en: "to relieve", ru: "облегчать, смягчать (боль)" },
            { en: "weak", ru: "слабый" },
            { en: "effective", ru: "эффективный, действенный" },
            { en: "to vomit", ru: "(вы)рвать, стошнить" },
            { en: "catching", ru: "заразный" },
            { en: "to sneeze", ru: "чихать" },
            { en: "deadly", ru: "смертельный" },
            { en: "to cough", ru: "кашлять" },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите вслух предложения с новыми словами:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "This medicine will **relieve** your headache.",
              ru: "Это лекарство облегчит твою головную боль.",
            },
            {
              en: "I think hospital treatment will be **effective**.",
              ru: "Я думаю, что лечение в больнице будет эффективным.",
            },
            {
              en: "Use your handkerchief to **sneeze** into.",
              ru: "Пользуйся носовым платком во время насморка (досл.:для чихания).",
            },
            {
              en: "That disease used to be **deadly**.",
              ru: "Та болезнь когда-то была смертельной.",
            },
            {
              en: "Have they **treated** you well?",
              ru: "Они хорошо тебя лечили?",
            },
            {
              en: "She is still very **weak**.",
              ru: "Она все еще очень слабая.",
            },
            {
              en: "Those pills make me **vomit**.",
              ru: "Те таблетки вызывают у меня рвоту.",
            },
            {
              en: "His **persistent** coughing kept us awake.",
              ru: "Его постоянный кашель не давал нам спать.",
            },
            { en: "The wound has almost healed.", ru: "Рана почти зажила." },
            {
              en: "Immediate treatment is necessary.",
              ru: "Необходимо срочное лечение.",
            },
            { en: "Flu is catching.", ru: "Грипп заразен." },
            {
              en: "I hardly ever cough when I have a cold.",
              ru: "Я редко кашляю, когда простужен.",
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
              ru: "(Эти) Хорошие новости явно принесли ей облегчение.",
              en: "The good news visibly {{relieved}} her.",
            },
            {
              ru: "Объявили их немедленный отъезд.",
              en: "Their {{immediate}} departure was announced.",
            },
            {
              ru: "Они собираются лечить это антибиотиками.",
              en: "They are going to {{treat}} it with antibiotics.",
            },
            {
              ru: "Его постоянные вопросы раздражали нас.",
              en: "His {{persistent}} questions irritated us.",
            },
            { ru: "Время излечивает все раны.", en: "Time {{heals}} all wounds." },
            {
              ru: "Заразные болезни могут сделать миллионы людей больными.",
              en: "{{Catching}} diseases can make millions of people ill.",
            },
            {
              ru: "Это значительно снизило безработицу.",
              en: "It {{effectively}} reduced unemployment.",
            },
            {
              ru: "Аудитория не могла удержаться от кашля во время представления.",
              en: "The audience couldn’t help {{coughing}} during the performance.",
            },
            {
              ru: "Простуда вызвала у меня насморк.",
              en: "The cold made me {{sneeze.}}",
            },
            {
              ru: "Он был слишком слабый, чтобы стоять на ногах.",
              en: "He was too {{weak}} to stand on his legs.",
            },
            {
              ru: "Это излучает смертельную радиацию.",
              en: "It emits {{deadly}} radiation.",
            },
            {
              ru: "Пациентку стошнило на подушку.",
              en: "The patient has {{vomited}} on her pillow.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Конструкция “<strong>дополнение + инфинитив с частицей to</strong>” употребляется после
            некоторых глаголов, выражающих мнение или предположение:
          </em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I **know** __him to be__ a good man.",
              ru: "Я знаю, что он хороший человек.",
            },
            {
              en: "He **believed** __them to be__ relatives of mine.",
              ru: "Он думал, что они мои родственники.",
            },
            {
              en: "They **thought** __her to be__ very rich.",
              ru: "Они думали, что она очень богата.",
            },
            {
              en: "I **understand** __him to be__ ill now.",
              ru: "Я понимаю, что он сейчас болен.",
            },
            {
              en: "She **judged** __the man to be__ dead.",
              ru: "Она решила, что мужчина умер.",
            },
            {
              en: "I **imagined** __you to be__ glad about it.",
              ru: "Я представил, что ты будешь этому рад.",
            },
            {
              en: "We **suppose** her to be happy about the raise.",
              ru: "Мы полагаем, что она счастлива своим повышением.",
            },
            {
              en: "He **considered** it to be old-fashioned.",
              ru: "Он считал это старомодным.",
            },
          ]}
        />
        <p>
          <em>
            Как Вы заметили, в каждом предложении был употреблен глагол <strong>to be</strong>.
            Такая конструкция употребляется только в литературном английском языке.
          </em>
        </p>
      </Group>
      <Group>
        <p>
          В разговорной речи в этом случае используется придаточное предложение вместо инфинитива,
          например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I **understand** __that he is__ ill now.",
              ru: "Я понимаю, что он сейчас болен.",
            },
            {
              en: "We **suppose** __that she is__ very rich.",
              ru: "Мы предполагаем, что она очень богата.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Придаточное предложение используется как в литературном языке, так и в разговорной речи,
            когда после дополнения следует <u>любой</u> глагол, кроме <strong>to be</strong>.
          </em>
        </p>
        <p>Вот примеры:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I **know** __that he__ often __goes__ there.",
              ru: "Я знаю, что он часто туда ходит.",
            },
            {
              en: "We **supposed** __that they__ would __leave__ soon.",
              ru: "Мы предполагали, что они вскоре уедут.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Конструкция “<strong>дополнение + инфинитив с частицей to</strong>” употребляется также
            после глаголов:
          </em>
        </p>
        <VocabList
          items={[
            { en: "to cause", ru: "вызывать, являться причиной" },
            { en: "to trust", ru: "доверять" },
            { en: "to persuade", ru: "склонить (к чему-либо), уговорить" },
          ]}
        />
        <p>
          <strong>to get</strong> — в значении <em>заставить, склонить, уговорить</em>
        </p>
        <p>Примеры предложений:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "It **caused** __him to__ run away as fast as he could.",
              ru: "Это заставило его бежать прочь так быстро, как он только мог.",
            },
            {
              en: "We **persuaded** __her to__ join us.",
              ru: "Мы уговорили ее присоединиться к нам.",
            },
            {
              en: "I **got** __him to__ show it to me.",
              ru: "Я уговорил его показать это мне.",
            },
            {
              en: "You can **trust** __them to__ do it well.",
              ru: "Можно верить, что они сделают это хорошо.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите предложения на английский язык, используя новые грамматические правила:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Он предполагал, что я являюсь членом профсоюза.",
              en: "{{He supposed me to be a member of the trade union.}}",
            },
            {
              ru: "Я понимаю, что ты художник.",
              en: "{{I understand you to be an artist.}}",
            },
            { ru: "Они считали ее слепой.", en: "{{They judged her to be blind.}}" },
            {
              ru: "Я знаю, что на них можно положиться.",
              en: "{{I know them to be reliable.}}",
            },
            { ru: "Мы считаем, что это плохо.", en: "{{We consider this to be bad.}}" },
            {
              ru: "Считаешь ли ты, что он готов сделать это?",
              en: "{{Do you think him to be prepared to do it?}}",
            },
            {
              ru: "Она мечтала, чтобы ее приятель был богат.",
              en: "{{She imagined her boy-friend to be rich.}}",
            },
            {
              ru: "Я предполагаю, что эта книга волнующа.",
              en: "{{I believe this book to be exciting.}}",
            },
            {
              ru: "Он считает, что они сняли деньги со счета в прошлую пятницу.",
              en: "{{He thinks that they withdrew the money last Friday.}}",
            },
            {
              ru: "Я предполагаю, что они сейчас прибыли туда.",
              en: "{{I suppose they have arrived there now.}}",
            },
            {
              ru: "Неужели ты не веришь, что я закончу вовремя?",
              en: "{{Don’t you trust me to finish it in time?}}",
            },
            {
              ru: "Она не могла уговорить его остаться дома.",
              en: "{{She couldn’t persuade him to stay at home.}}",
            },
            {
              ru: "Что заставило тебя покинуть собрание?",
              en: "{{What caused you to leave the meeting?}}",
            },
            {
              ru: "Он не мог добиться, чтобы она его слушала.",
              en: "{{He couldn’t get her to listen to him.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Познакомьтесь еще с несколькими выражениями медицинской тематики:</p>
        <VocabList
          items={[
            { en: "He is overworked.", ru: "Он перетрудился." },
            { en: "The doctor feels her pulse.", ru: "Врач проверяет ее пульс." },
            { en: "My chest was X-rayed.", ru: "Мне сделали рентген грудной клетки." },
            { en: "He suffers from lung cancer.", ru: "Он страдает раком легких." },
            {
              en: "Our doctor has an extensive practice.",
              ru: "Наш доктор имеет обширную практику.",
            },
            { en: "Who is your family doctor?", ru: "Кто ваш семейный врач?" },
            { en: "He will have to be operated on.", ru: "Его нужно будет оперировать." },
            {
              en: "He has been taken to the operating theatre.",
              ru: "Его забрали в операционную.",
            },
            {
              en: "The operation can no longer be postponed.",
              ru: "Операцию нельзя уже больше откладывать.",
            },
          ]}
        />
        <p>
          Запомните, что русскому слову <em>оперировать</em> соответствует в английском языке
          словосочетание <strong>to operate on</strong>.
        </p>
      </Group>
      <Group>
        <p>
          <em>
            Инфинитив в описанных выше конструкциях может выступать в страдательном залоге. Тогда он
            имеет форму <strong>to be + причастие прошедшего времени</strong>. Это справедливо для
            глаголов, приведенных выше, за исключением тех, которые выражают мнение или
            предположение.
          </em>
        </p>
        <p>Внимательно прочтите примеры предложений:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He **ordered** the tools __to be returned__.",
              ru: "Он приказал вернуть эти инструменты.",
            },
            {
              en: "He **commanded** the town __to be attacked__.",
              ru: "Он приказал атаковать город.",
            },
            {
              en: "The author **allowed** the book __to be translated__.",
              ru: "Автор разрешил, чтобы книга была переведена.",
            },
            {
              en: "She **wished** the money __to be paid__ today.",
              ru: "Она хотела, чтобы деньги были уплачены сегодня.",
            },
            {
              en: "We **preferred** the news __not to be revealed__.",
              ru: "Мы хотели, чтобы эти новости были обнародованы.",
            },
            {
              en: "His behaviour **caused** him __to be taken__ to the police-station.",
              ru: "Его поведение привело к тому, что его забрали в полицейский участок.",
            },
            {
              en: "I couldn’t **get** her __to be helped__ by another nurse.",
              ru: "Я не мог уговорить ее, чтобы за ней ухаживала другая медсестра.",
            },
            {
              en: "They finally **persuaded** him __to be driven__ home.",
              ru: "В конце концов они настояли на том, чтобы его отвезли домой.",
            },
            {
              en: "You can **trust** the children __to be taken__ good care of.",
              ru: "Вы можете верить, что дети будут под хорошим присмотром.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Переведите предложения на английский язык, употребляя изученные грамматические
          конструкции:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я бы не вынесла, если бы тебя лечили таким образом.",
              en: "{{I would hate you to be treated in such a way.}}",
            },
            {
              ru: "Он ожидает, что это закончится раньше.",
              en: "{{He expects it to be finished sooner.}}",
            },
            {
              ru: "Позволят ли они отложить собрание?",
              en: "{{Will they permit the meeting to be postponed?}}",
            },
            {
              ru: "Я хотел бы, чтобы это было принесено сюда.",
              en: "{{I wish it to be brought here.}}",
            },
            {
              ru: "Он разрешил, чтобы заключенных проведали.",
              en: "{{He allowed the prisoners to be visited.}}",
            },
            {
              ru: "Мы сделали так, чтобы было предоставлено гораздо больше информации.",
              en: "{{We caused much more information to be given.}}",
            },
            {
              ru: "Я уговорил его, чтобы его тихо увели.",
              en: "{{I persuaded him to be led away quietly.}}",
            },
            {
              ru: "Мы не могли убедить его в том, чтобы он обследовался у врача.",
              en: "{{We couldn’t get him to be examined by a doctor.}}",
            },
            {
              ru: "Он хотел, чтобы это стихотворение было напечатано.",
              en: "{{He wanted the poem to be printed.}}",
            },
            {
              ru: "Он хотел, чтобы другие тоже были приглашены.",
              en: "{{He would like the others to be invited too.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите вслух и запомните следующие выражения:</p>
        <VocabList
          items={[
            { en: "I’m itching all over.", ru: "У меня все тело чешется." },
            { en: "He’s got a hangover.", ru: "У него похмелье." },
            { en: "You have put on a lot of weight.", ru: "Ты очень поправился." },
            { en: "She is shivering with fever.", ru: "Она дрожит от лихорадки." },
            { en: "He has a hoarse voice.", ru: "У него хриплый голос." },
            {
              en: "Have you ever been seasick?",
              ru: "Вы когда-нибудь страдали от морской болезни?",
            },
            { en: "It is an incurable disease.", ru: "Это неизлечимая болезнь." },
            { en: "We were ill at ease.", ru: "Мы чувствовали себя смущенными." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Приступим к последнему упражнению, выполняя которое, Вы повторите новый грамматический
          материал этого урока. Переведите предложения на английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Мы знаем, что это эффективное средство.",
              en: "{{We know it to be an effective remedy.}}",
            },
            {
              ru: "Я понимаю, что рана еще не зажила.",
              en: "{{I understand that the wound hasn’t healed yet.}}",
            },
            {
              ru: "Она уговорила врача, чтобы он выписал ей другие таблетки.",
              en: "{{She persuaded the doctor to prescribe other pills.}}",
            },
            {
              ru: "Ты можешь быть уверенным, что антибиотик приведет к немедленному облегчению.",
              en: "{{You can trust an antibiotic to bring immediate relief.}}",
            },
            {
              ru: "Она настояла, чтобы ее мужа лечили самые лучшие доктора.",
              en: "{{She ordered her husband to be treated by the best doctors.}}",
            },
            {
              ru: "Я хотел бы, чтобы его боль успокоилась.",
              en: "{{I should like his pain to be relieved.}}",
            },
            {
              ru: "Эта больная женщина не позволила поставить диагноз.",
              en: "{{The sick woman didn’t permit a diagnosis to be made.}}",
            },
            {
              ru: "Позволите ли Вы, чтобы Ваш ребенок был прооперирован?",
              en: "{{Will you allow your child to be operated on?}}",
            },
            {
              ru: "Он уговорил жену обратиться в больницу.",
              en: "{{He persuaded his wife to be taken to hospital.}}",
            },
            {
              ru: "Не могу его заставить обследоваться.",
              en: "{{I can’t get him to be examined.}}",
            },
            {
              ru: "Могу ли я быть уверенным, что Вы будете употреблять эти таблетки ежедневно?",
              en: "{{Can I really trust the pills to be taken daily by you?}}",
            },
            {
              ru: "Он хочет, чтобы его лечение прекратилось.",
              en: "{{He wants his treatment to be stopped.}}",
            },
            {
              ru: "Он хотел, чтобы деньги выплачивались частями.",
              en: "{{He wished the money to be paid in instalments.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите вслух группы слов, которые содержат одинаковые гласные:</p>
        <p>weak　–　relief　–　sneeze　–　treat　–　heal</p>
        <p>deadly　–　effective　–　remedy　–　infection　–　ten</p>
        <p>pills　–　persistent　–　vomit　–　skin　–　limb</p>
        <p>catching　–　hangover　–　cancer　–　factory　–　damage</p>
      </Group>
    </>
  );
}
