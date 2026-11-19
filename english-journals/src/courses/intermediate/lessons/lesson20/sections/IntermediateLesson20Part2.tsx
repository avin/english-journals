import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
export function IntermediateLesson20Part2() {
  return (
    <>
      <h2>УРОК 20. ЧАСТЬ ВТОРАЯ</h2>
      <Group>
        <p>
          Эта часть урока посвящена повторению наиболее трудных вопросов. Если Вы старательно
          выполните эти упражнения, то домашняя работа не покажется Вам трудной.
        </p>
        <p>Переведите на английский язык:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я слышу, как он играет на пианино.",
              en: "{{I hear him playing the piano.}}",
            },
            {
              ru: "Она видела, как они исчезли за углом.",
              en: "{{She saw them disappear round the corner.}}",
            },
            {
              ru: "Я почувствовала, как он отпустил мою руку.",
              en: "{{I felt him release my hand.}}",
            },
            {
              ru: "Мы видим, что нет смысла продолжать.",
              en: "{{We see that it is no use continuing.}}",
            },
            {
              ru: "Не кажется ли тебе, что мы зарабатываем слишком мало?",
              en: "{{Do you feel that we are earning too little?}}",
            },
            {
              ru: "Он чувствовал, что боль через некоторое время возобновилась.",
              en: "{{He felt the pain coming back after some time.}}",
            },
            {
              ru: "Она отдаст свои часы в ремонт.",
              en: "{{She will have her watch repaired.}}",
            },
            {
              ru: "С этого места мы могли видеть, как порт был атакован самолетом.",
              en: "{{From this place we could see the harbour attacked by the plane.}}",
            },
            {
              ru: "Ты всегда вынуждаешь меня говорить неуместные вещи.",
              en: "{{You always make me say the wrong things.}}",
            },
            {
              ru: "Не заставляй меня остаться здесь на всю ночь.",
              en: "{{Don’t make me stay here all night.}}",
            },
            {
              ru: "Попроси его перевести эту страницу.",
              en: "{{Have him translate this page.}}",
            },
            {
              ru: "Позволь им воспользоваться этим домом во время отпуска.",
              en: "{{Let them have the house during the holidays.}}",
            },
            {
              ru: "Она ожидает, что я буду проводить с ней все время.",
              en: "{{She expects me to spend all my time with her.}}",
            },
            {
              ru: "(Этот) Учитель приказал детям сидеть тихо.",
              en: "{{The teacher ordered the children to be quiet.}}",
            },
            {
              ru: "Он просил меня не злиться.",
              en: "{{He asked me not to be angry.}}",
            },
            {
              ru: "Позволил ли бы ты им говорить такие вещи?",
              en: "{{Would you allow them to say such things?}}",
            },
            {
              ru: "Он заставил их слушать то, что он хотел сказать.",
              en: "{{He forced them to listen to what he wanted to say.}}",
            },
          ]}
        />
        <p>Теперь переведите с английского на русский:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "She judged him to be about 40 years old.",
              ru: "{{Она решила, что ему около 40 лет.}}",
            },
            {
              en: "I supposed their business to be a sound one.",
              ru: "{{Я предполагал, что их бизнес надежен.}}",
            },
            {
              en: "He considered the coat to be too expensive.",
              ru: "{{Он считал, что это пальто слишком дорогое.}}",
            },
            {
              en: "I understand that a complete recovery will take months.",
              ru: "{{Я понимаю, что полное выздоровление займет много месяцев.}}",
            },
            {
              en: "They imagined we knew hardly anything about it.",
              ru: "{{Им казалось, что мы почти ничего об этом не знаем.}}",
            },
            {
              en: "I suppose they are Frenchmen.",
              ru: "{{Я предполагаю, что они французы.}}",
            },
            {
              en: "This fuel will cause the engine to work much better.",
              ru: "{{Это топливо заставит двигатель работать намного лучше.}}",
            },
            {
              en: "Did you get her to have dinner with you?",
              ru: "{{Удалось ли тебе уговорить ее пообедать вместе?}}",
            },
            {
              en: "We persuaded him to enlarge the photograph.",
              ru: "{{Мы уговорили его увеличить фотографию.}}",
            },
            {
              en: "I can trust my wife to remember all their birthdays.",
              ru: "{{Я могу быть уверенным, что моя жена помнит о всех их днях рождения.}}",
            },
            {
              en: "They ordered the subject to be taught at our school.",
              ru: "{{Они приказали преподавать этот предмет в нашей школе.}}",
            },
            {
              en: "I would love that song to be sung tonight.",
              ru: "{{Я бы очень хотел, чтобы эта песня была исполнена сегодня вечером.}}",
            },
            {
              en: "He got me to be advised by somebody else.",
              ru: "{{Он уговорил меня, чтобы я консультировался у кого-нибудь другого.}}",
            },
            {
              en: "He ordered the town to be bombed.",
              ru: "{{Он приказал бомбить город.}}",
            },
            {
              en: "She wishes the house to be built on a hill.",
              ru: "{{Она хочет, чтобы дом был построен на холме.}}",
            },
          ]}
        />
      </Group>
    </>
  );
}
