import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson29Part1() {
  return (
    <>
      <h2>УРОК 29. ЧАСТЬ ПЕРВАЯ</h2>
      <Group>
        <p>
          Во вступлении к нашему уроку мы обратили внимание на тему течения времени. И вот ее
          продолжение. Читайте вслух новые английские существительные, обращая внимание на их
          перевод:
        </p>
        <VocabList
          items={[
            { en: "season", ru: "сезон, время года" },
            { en: "moment", ru: "момент, минута" },
            { en: "midnight", ru: "полночь" },
            { en: "noon", ru: "полдень" },
            { en: "fortnight", ru: "две недели" },
            { en: "weekday", ru: "будний день" },
            { en: "leap year", ru: "високосный год" },
            { en: "century", ru: "век, столетие" },
            { en: "day before yesterday", ru: "позавчера" },
            { en: "day after tomorrow", ru: "послезавтра" },
            { en: "past", ru: "прошлый, прошлое" },
            { en: "future", ru: "будущий, будущее" },
          ]}
        />
      </Group>
      <Group>
        <p>И в другой последовательности:</p>
        <VocabList
          items={[
            { en: "past", ru: "прошлый, прошлое" },
            { en: "noon", ru: "полдень" },
            { en: "season", ru: "сезон, время года" },
            { en: "day before yesterday", ru: "позавчера" },
            { en: "fortnight", ru: "две недели" },
            { en: "moment", ru: "момент, минута" },
            { en: "future", ru: "будущий, будущее" },
            { en: "day after tomorrow", ru: "послезавтра" },
            { en: "midnight", ru: "полночь" },
            { en: "weekday", ru: "будний день" },
            { en: "century", ru: "век, столетие" },
            { en: "leap year", ru: "високосный год" },
          ]}
        />

        <p>А вот примеры их употребления. Не забывайте о произношении:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "What is the **season** you like best?",
              ru: "Какое время года тебе нравится больше всего?",
            },
            { en: "Wait a **moment**!", ru: "Подожди минуту!" },
            { en: "They came after **midnight**.", ru: "Они пришли после полуночи." },
            { en: "I’ll be there at **noon**.", ru: "Я буду там в полдень." },
            { en: "She died a **fortnight** ago.", ru: "Она умерла две недели назад." },
            { en: "It will be on a **weekday**.", ru: "Это будет в будний день." },
            {
              en: "February has 29 days in a **leap year**.",
              ru: "В високосном году в феврале 29 дней.",
            },
            { en: "This is the twenty-first **century**.", ru: "Это двадцать первый век." },
            {
              en: "We met the **day before yesterday**.",
              ru: "Мы встретились позавчера.",
            },
            {
              en: "Wait till the day after **tomorrow**.",
              ru: "Подожди до послезавтра.",
            },
            {
              en: "I like reading about the **past**.",
              ru: "Мне нравится читать о прошлом.",
            },
            {
              en: "What will the **future** bring us?",
              ru: "Что нам принесёт будущее?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Дополните новыми словами приведенные ниже английские предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я никогда не ложусь спать до полуночи.",
              en: "I never go to bed before {{midnight}}.",
            },
            {
              ru: "Несчастный случай произошёл позавчера.",
              en: "The accident happened the {{day before yesterday}}.",
            },
            {
              ru: "Почему бывают високосные годы?",
              en: "Why are there {{leap years}}?",
            },
            {
              ru: "В прошлом всё было иначе.",
              en: "Things were different in the {{past}}.",
            },
            { ru: "В полдень шёл дождь.", en: "It was raining at {{noon}}." },
            {
              ru: "Лето - самое жаркое время года.",
              en: "Summer is the hottest {{season}}.",
            },
            { ru: "Мы не знаем будущего.", en: "We don’t know the {{future}}." },
            {
              ru: "Они поженятся послезавтра.",
              en: "They will marry the {{day after tomorrow}}.",
            },
            {
              ru: "Мы живём в двадцать первом веке.",
              en: "We live in the twenty-first {{century}}.",
            },
            { ru: "Минутку, пожалуйста.", en: "A {{moment}}, please." },
            {
              ru: "Ты работаешь в будние дни?",
              en: "Do you work on {{weekdays}}?",
            },
            {
              ru: "Они выезжают через две недели.",
              en: "They are leaving in a {{fortnight}}.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь перевод новых слов с русского на английский не составит для Вас особой трудности.
          Проверяйте себя, открывая скрытые ответы:
        </p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "високосный год", en: "{{leap year}}" },
            { ru: "минута, момент", en: "{{moment}}" },
            { ru: "позавчера", en: "{{day before yesterday}}" },
            { ru: "полдень", en: "{{noon}}" },
            { ru: "прошлое", en: "{{past}}" },
            { ru: "будний день", en: "{{weekday}}" },
            { ru: "будущее", en: "{{future}}" },
            { ru: "две недели", en: "{{fortnight}}" },
            { ru: "полночь", en: "{{midnight}}" },
            { ru: "век, столетие", en: "{{century}}" },
            { ru: "сезон, время года", en: "{{season}}" },
            { ru: "послезавтра", en: "{{day after tomorrow}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>Причастие настоящего времени и причастный оборот.</strong>
        </p>
        <p>
          <em>
            Один из наиболее часто встречающихся случаев употребления причастия настоящего времени
            мы можем проиллюстрировать с помощью следующего примера:
          </em>
        </p>
        <p>
          <u>When I entered the room</u>, I saw him at the table.
          <br />
          <u>Когда я вошёл в комнату</u>, я увидел его за столом.
        </p>
        <p>
          <em>
            Подчёркнутая часть этого сложного предложения является придаточным предложением времени,
            которое указывает на время совершения действия в главном предложении.
          </em>
        </p>
        <p>
          <em>
            Вместо придаточного предложения времени можно использовать конструкцию с причастием
            настоящего времени - <strong>причастный оборот:</strong>
          </em>
        </p>
        <p>
          <strong>Entering the room</strong>, I saw him at the table.
        </p>
        <p>
          <em>
            В русском переводе форма причастия настоящего времени часто переводится деепричастием с
            суффиксом <strong>-я:</strong>
          </em>
        </p>
        <p>
          <strong>Войдя в комнату</strong>, я увидел его за столом.
        </p>
        <p>
          <em>
            Заметьте, что для обеих глагольных форм (<strong>entering</strong> и{" "}
            <strong>saw</strong>) <strong>I</strong> является подлежащим.
          </em>
        </p>
      </Group>
      <Group>
        <p>Потренируемся в употреблении причастных оборотов:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Выглядывая из окна, Игорь увидел, как они входят.",
              en: "{{Looking out of the window}}, Igor saw them coming in.",
            },
            {
              ru: "Стоя на горе, мы могли видеть море.",
              en: "{{Standing on the mountain}}, we could see the sea.",
            },
            {
              ru: "Ожидая автобус, она увидела, что движение было оживлённым.",
              en: "{{Waiting for the bus}}, she saw that there was a lot of traffic.",
            },
            {
              ru: "Читая письмо, я не мог поверить своим глазам.",
              en: "{{Reading the letter}}, I couldn’t believe my eyes.",
            },
            {
              ru: "Слушая музыку, он забыл о времени.",
              en: "{{Listening to the music}}, he forgot the time.",
            },
            {
              ru: "Ведя машину домой, он услышал новости по радио.",
              en: "{{Driving home}}, he heard the news on the radio.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Перейдём к новым словам, которые, как и предыдущая группа существительных, касаются темы
          «Время»:
        </p>
        <VocabList
          items={[
            { en: "a.m.", ru: "с 12 часов ночи до 12 часов дня (полностью: ante meridiem)" },
            { en: "p.m.", ru: "с 12 часов дня до 12 часов ночи (полностью: post meridiem)" },
            { en: "formerly", ru: "давно, прежде, раньше" },
            { en: "recently", ru: "недавно" },
            { en: "one day", ru: "однажды, когда-нибудь" },
            { en: "in future", ru: "в будущем" },
          ]}
        />

        <p>
          Употребим эти слова в английских предложениях. Читайте их громко вслух, обращая внимание
          на перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The train is leaving **at 5 p.m.**",
              ru: "Поезд отправляется в пять вечера.",
            },
            {
              en: "The accident happened **at 7.30 a.m.**",
              ru: "Несчастный случай произошёл в 7.30 утра.",
            },
            {
              en: "**Formerly** it wasn’t difficult to get a room.",
              ru: "Прежде нетрудно было получить комнату.",
            },
            {
              en: "They got a pay rise **recently**.",
              ru: "Они недавно получили прибавку к зарплате.",
            },
            {
              en: "**One day** a hurricane damaged their house.",
              ru: "Однажды ураган повредил их дом.",
            },
            {
              en: "**In future** you will have to clean your own room.",
              ru: "В будущем ты должен будешь убирать свою собственную комнату.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь самостоятельно поработайте с новыми словами. Заполните пропуски в английских
          предложениях:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я недавно получила другую работу.",
              en: "I got another job {{recently}}.",
            },
            {
              ru: "Работа начинается в восемь утра.",
              en: "Work starts at 8 {{a.m.}}.",
            },
            {
              ru: "В будущем она должна будет читать все письма.",
              en: "She will have to read all letters {{in future}}.",
            },
            {
              ru: "В шесть вечера (после полудня) магазины закрыты.",
              en: "At 6 {{p.m.}} the shops are closed.",
            },
            {
              ru: "Когда-нибудь ты меня поймёшь.",
              en: "{{One}} day you will understand me.",
            },
            {
              ru: "Прежде машин было немного.",
              en: "{{Formerly}} there were not many cars.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Снова повторим новые слова:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "однажды", en: "{{one day}}" },
            { ru: "с 12 часов дня до 12 часов ночи", en: "{{p.m.}}" },
            { ru: "недавно", en: "{{recently}}" },
            { ru: "давно, прежде, раньше", en: "{{formerly}}" },
            { ru: "с 12 часов ночи до 12 часов дня", en: "{{a.m.}}" },
            { ru: "в будущем", en: "{{in future}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            <strong>Причастный оборот</strong> может употребляться также вместо придаточного
            предложения причины.
            <br />
            Проследим это на следующем примере:
          </em>
        </p>
        <p>
          (As he was poor), the man could not buy a watch.
          <br />
          (Поскольку он был беден), (этот) человек не мог купить часы.
        </p>
        <p>
          <em>Придаточное предложение причины взято в скобки. Заменим его причастным оборотом:</em>
        </p>
        <p>
          [<strong>Being poor</strong>], the man could not buy a watch.
          <br />[<strong>Будучи бедным</strong>], человек не мог купить часы.
        </p>
      </Group>
      <Group>
        <p>Теперь самостоятельно употребите причастный оборот в предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Будучи уставшим, я останусь дома.",
              en: "{{Being tired}}, I will stay at home.",
            },
            {
              ru: "Зная, что было слишком поздно, он ничего не сказал.",
              en: "{{Knowing that}} it was too late, he said nothing.",
            },
            {
              ru: "Не имея денег, она не могла купить туфли.",
              en: "{{Having no money}}, she could not buy the shoes.",
            },
            {
              ru: "Делая очень мало, он получал не очень много денег.",
              en: "{{Doing very little}}, he was not paid much.",
            },
            {
              ru: "Беспокоясь о своём ребёнке, родители не хотели покинуть больницу.",
              en: "{{Worrying about their child}}, the parents didn’t want to leave the hospital.",
            },
            {
              ru: "Возвращаясь очень поздно, я не смог посмотреть матч.",
              en: "{{Returning very late}}, I couldn’t see the match.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь переходим к группе новых глаголов. Вот их три основных формы:</p>
        <p>
          <em>а) правильные:</em>
        </p>
        <VocabList
          items={[
            { en: "to appear — appeared — appeared", ru: "появляться, показываться" },
            { en: "to disappear — disappeared — disappeared", ru: "исчезать, пропадать" },
            { en: "to describe — described — described", ru: "описывать" },
            { en: "to bury — buried — buried", ru: "хоронить, прятать" },
          ]}
        />
        <p>
          <em>б) неправильный:</em>
        </p>
        <VocabList items={[{ en: "to leap — leapt — leapt", ru: "прыгать, скакать" }]} />

        <p>Проследите за их употреблением в предложениях и поупражняйтесь в произношении:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The car **appeared** round the corner.",
              ru: "Машина показалась из-за угла.",
            },
            { en: "The shoplifter **has disappeared**.", ru: "Магазинный вор исчез." },
            {
              en: "She **described** the thief to the policeman.",
              ru: "Она описала вора полицейскому.",
            },
            {
              en: "Where **have** they **buried** him?",
              ru: "Где они его похоронили?",
            },
            {
              en: "The children **leapt** across the ditch.",
              ru: "Дети перепрыгнули через ров.",
            },
            {
              en: "Somebody **has appeared** in one of the windows.",
              ru: "Кто-то появился в одном из окон.",
            },
            { en: "The thief **disappeared** in a hurry.", ru: "Вор спешно исчез." },
            { en: "You have **described** him well.", ru: "Ты хорошо его описала." },
            {
              en: "We **buried** her sister yesterday.",
              ru: "Мы вчера похоронили её сестру.",
            },
            {
              en: "They **have leapt** across the ditch.",
              ru: "Они перепрыгнули через ров.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь самостоятельно подберите форму одного из новых глаголов в английских предложениях:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Солнце исчезло за облаками.",
              en: "The sun {{has disappeared}} behind the clouds.",
            },
            { ru: "Когда оно снова появится?", en: "When will it {{appear}} again?" },
            {
              ru: "Вы можете описать грабителя?",
              en: "Can you {{describe}} the burglar?",
            },
            {
              ru: "Когда эти люди будут похоронены?",
              en: "When will these people {{be buried}}?",
            },
            { ru: "Она вскочила на ноги.", en: "She {{leapt}} to her feet." },
            {
              ru: "Они были похоронены две недели назад.",
              en: "They were {{buried}} a fortnight ago.",
            },
            {
              ru: "Самолёты исчезли вдали.",
              en: "The aeroplanes {{disappeared}} in the distance.",
            },
          ]}
        />
      </Group>
    </>
  );
}
