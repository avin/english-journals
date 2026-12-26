import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson19Part1() {
  return (
    <>
      <h2>УРОК 19. ЧАСТЬ ПЕРВАЯ</h2>
      <Group>
        <p>Увеличим наш запас слов о погоде, которая является частой темой для разговоров.</p>
        <p>Читайте вслух и следите за значением новых слов:</p>
        <VocabList
          items={[
            { en: "gale", ru: "шторм, ураганный ветер" },
            { en: "hail", ru: "град" },
            { en: "shower", ru: "ливень" },
            { en: "ice", ru: "лёд, мороженое" },
            { en: "shade", ru: "тень" },
            { en: "dew", ru: "роса" },
            { en: "thunderstorm", ru: "гроза" },
            { en: "umbrella", ru: "зонт" },
            { en: "road", ru: "дорога" },
            { en: "hurricane", ru: "ураган" },
            { en: "thaw", ru: "оттепель" },
            { en: "sunny spell(s)", ru: "солнечный период" },
          ]}
        />
      </Group>
      <Group>
        <p>Поупражняемся ещё раз:</p>
        <VocabList
          items={[
            { en: "thaw", ru: "оттепель" },
            { en: "umbrella", ru: "зонт" },
            { en: "shade", ru: "тень" },
            { en: "hail", ru: "град" },
            { en: "sunny spell(s)", ru: "солнечный период" },
            { en: "road", ru: "дорога" },
            { en: "thunderstorm", ru: "гроза" },
            { en: "ice", ru: "лёд, мороженое" },
            { en: "gale", ru: "шторм, ураганный ветер" },
            { en: "hurricane", ru: "ураган" },
            { en: "dew", ru: "роса" },
            { en: "shower", ru: "ливень" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Употребите новые слова в предложениях. Читайте отчетливо вслух, одновременно обращая
          внимание на русский перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "There were many gales in January.",
              ru: "В январе было много штормов.",
            },
            {
              en: "There was some hail this morning.",
              ru: "Сегодня утром было немного града.",
            },
            {
              en: "Where were you during that heavy shower yesterday?",
              ru: "Где Вы были во время того сильного ливня вчера?",
            },
            { en: "There is ice on the water.", ru: "На воде лёд." },
            { en: "People are sitting in the shade.", ru: "Люди сидят в тени." },
            { en: "The dew is on the grass.", ru: "Роса на траве." },
            { en: "There will be a thunderstorm.", ru: "Будет гроза." },
            { en: "Don’t forget your umbrella.", ru: "Не забудь свой зонт." },
            { en: "The road is narrow.", ru: "Дорога узкая." },
            { en: "Hurricanes bring much rain.", ru: "Ураганы приносят много дождя." },
            { en: "Will there be a thaw?", ru: "Будет оттепель?" },
            {
              en: "The weather forecast says: sunny spells.",
              ru: "Прогноз погоды обещает (досл.: говорит) солнечные периоды.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Заполните пропуски в английских предложениях. Не забывайте о произношении:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Мне не нравятся грозы.", en: "I don’t like {{thunderstorms}}." },
            { ru: "Летом много росы?", en: "Is there much {{dew}} in summer?" },
            { ru: "Мы ждём оттепель.", en: "We are waiting for a {{thaw}}." },
            { ru: "Зимой дороги плохие.", en: "The {{roads}} are bad in winter." },
            { ru: "У Вас красивый зонт.", en: "You have a nice {{umbrella}}." },
            { ru: "Весь день идут ливни.", en: "There have been {{showers}} all day." },
            { ru: "Солнечных периодов мало.", en: "There are few {{sunny spells}}." },
            {
              ru: "В тени жара не так тяжела (досл.: не так плоха).",
              en: "In the {{shade}} the heat is not so bad.",
            },
            {
              ru: "Самолёты могут летать в ураган?",
              en: "Can planes fly in a {{hurricane}}?",
            },
            { ru: "Завтра будет шторм.", en: "There will be a {{gale}} tomorrow." },
            {
              ru: "На улицах много льда.",
              en: "There is much {{ice}} in the streets.",
            },
            {
              ru: "Пять минут назад был град.",
              en: "There was {{hail}} five minutes ago.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Вы уже выучили новые слова? Переведите их с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "ураган", en: "{{hurricane}}" },
            { ru: "солнечные периоды", en: "{{sunny spells}}" },
            { ru: "град", en: "{{hail}}" },
            { ru: "гроза", en: "{{thunderstorm}}" },
            { ru: "дорога", en: "{{road}}" },
            { ru: "роса", en: "{{dew}}" },
            { ru: "шторм, ураганный ветер", en: "{{gale}}" },
            { ru: "ливень", en: "{{shower}}" },
            { ru: "зонт", en: "{{umbrella}}" },
            { ru: "лёд", en: "{{ice}}" },
            { ru: "тень", en: "{{shade}}" },
            { ru: "оттепель", en: "{{thaw}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Продолжим изучение английских числительных. Выучите количественные числительные. Они
          отвечают на вопрос <em>сколько?</em> и обозначают количество предметов.
        </p>
        <VocabList
          items={[
            { en: "thirteen", ru: "13" },
            { en: "fourteen", ru: "14" },
            { en: "fifteen", ru: "15" },
            { en: "sixteen", ru: "16" },
            { en: "seventeen", ru: "17" },
            { en: "eighteen", ru: "18" },
            { en: "nineteen", ru: "19" },
            { en: "twenty", ru: "20" },
            { en: "twenty-one", ru: "21" },
            { en: "twenty-two", ru: "22" },
            { en: "twenty-three", ru: "23" },
            { en: "twenty-four", ru: "24" },
            { en: "twenty-five", ru: "25" },
            { en: "twenty-six", ru: "26" },
            { en: "twenty-seven", ru: "27" },
            { en: "twenty-eight", ru: "28" },
            { en: "twenty-nine", ru: "29" },
            { en: "thirty", ru: "30" },
            { en: "forty", ru: "40" },
            { en: "fifty", ru: "50" },
            { en: "sixty", ru: "60" },
            { en: "seventy", ru: "70" },
            { en: "eighty", ru: "80" },
            { en: "ninety", ru: "90" },
            { en: "one hundred", ru: "100" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Чтобы потренироваться в употреблении числительных, переведите следующие предложения с
          русского на английский:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "В году 12 месяцев.", en: "{{A year has twelve months.}}" },
            { ru: "Моей сестре 27 лет.", en: "{{My sister is twenty-seven.}}" },
            { ru: "В сутках 24 часа.", en: "{{A day has twenty-four hours.}}" },
            { ru: "В году 52 недели.", en: "{{There are fifty-two weeks in a year.}}" },
            { ru: "В мае 31 день.", en: "{{May has thirty-one days.}}" },
            { ru: "Он ждёт 15 дней.", en: "{{He has waited for fifteen days.}}" },
            { ru: "В часе 60 минут.", en: "{{An hour has sixty minutes.}}" },
            { ru: "В июне 30 дней.", en: "{{June has thirty days.}}" },
            { ru: "У неё 40 книг.", en: "{{She has forty books.}}" },
            {
              ru: "В феврале того года было 4 недели.",
              en: "{{There were four weeks in February that year.}}",
            },
          ]}
        />
        <p>
          Конечно, каждому числительному мы не будем посвящать отдельного предложения. Но в
          предложениях этого урока Вы встретите их больше.
        </p>
      </Group>
      <Group>
        <p>
          Переходим к группе новых прилагательных. Прочтите их вслух, стараясь запомнить русское
          значение:
        </p>
        <VocabList
          items={[
            { en: "slippery", ru: "скользкий" },
            { en: "severe", ru: "строгий, суровый" },
            { en: "changeable", ru: "изменчивый" },
            { en: "dense", ru: "густой" },
            { en: "oppressive", ru: "душный, тяжёлый" },
            { en: "dangerous", ru: "опасный" },
          ]}
        />
      </Group>
      <Group>
        <p>Прочитайте ещё раз. Не забывайте о произношении:</p>
        <VocabList
          items={[
            { en: "dense", ru: "густой" },
            { en: "dangerous", ru: "опасный" },
            { en: "slippery", ru: "скользкий" },
            { en: "severe", ru: "строгий, суровый" },
            { en: "changeable", ru: "изменчивый" },
            { en: "oppressive", ru: "душный, тяжёлый" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Теперь упражнение на употребление этих слов. Читайте предложения вслух и следите за их
          русским переводом:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "In August the weather is often oppressive.",
              ru: "В августе погода часто душная.",
            },
            { en: "In winter the roads are slippery.", ru: "Зимой дороги скользкие." },
            { en: "Fog is dangerous.", ru: "Туман опасен." },
            {
              en: "In this country the weather is changeable.",
              ru: "В этой стране погода изменчивая.",
            },
            { en: "Last winter was severe.", ru: "Прошлая зима была суровой." },
            { en: "There was a dense fog.", ru: "Был густой туман." },
          ]}
        />
      </Group>
      <Group>
        <p>Дополните необходимыми словами английские предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Эта дорога очень опасна.", en: "This road is very {{dangerous}}." },
            {
              ru: "Мы не можем работать в этой духоте (досл.: душной жаре).",
              en: "We can’t work in this {{oppressive}} heat.",
            },
            {
              ru: "Люди тоже могут меняться (досл.: быть изменчивыми).",
              en: "People can be {{changeable}} too.",
            },
            { ru: "Пол скользкий.", en: "The floor is {{slippery}}." },
            { ru: "Эта зима не была суровой.", en: "This winter was not {{severe}}." },
            {
              ru: "Мы ничего не видели в густом тумане.",
              en: "We saw nothing in the {{dense}} fog.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Теперь переведите новые прилагательные с русского на английский:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "изменчивый", en: "{{changeable}}" },
            { ru: "густой", en: "{{dense}}" },
            { ru: "скользкий", en: "{{slippery}}" },
            { ru: "суровый, строгий", en: "{{severe}}" },
            { ru: "душный, тяжёлый", en: "{{oppressive}}" },
            { ru: "опасный", en: "{{dangerous}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Вы помните, что порядковые числительные отвечают на вопрос <strong>который?</strong> и
            обозначают порядок при счете. По первым урокам курса нам уже знакомы четыре из них:
          </em>
        </p>
        <VocabList
          items={[
            { en: "first", ru: "первый" },
            { en: "second", ru: "второй" },
            { en: "third", ru: "третий" },
            { en: "fourth", ru: "четвёртый" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>
            Большинство порядковых числительных образуется от количественных с помощью -th; first,
            second и third имеют особые формы. Перед порядковыми числительными часто употребляется
            артикль <strong>the</strong>, но возможны и другие определители: my first book.
          </em>
        </p>
        <p>Запомните написание и произношение порядковых числительных от 1 до 90.</p>
        <VocabList
          items={[
            { en: "first", ru: "1-й" },
            { en: "second", ru: "2-й" },
            { en: "third", ru: "3-й" },
            { en: "fourth", ru: "4-й" },
            { en: "fifth", ru: "5-й" },
            { en: "sixth", ru: "6-й" },
            { en: "seventh", ru: "7-й" },
            { en: "eighth", ru: "8-й" },
            { en: "ninth", ru: "9-й" },
            { en: "tenth", ru: "10-й" },
            { en: "eleventh", ru: "11-й" },
            { en: "twelfth", ru: "12-й" },
            { en: "thirteenth", ru: "13-й" },
            { en: "fourteenth", ru: "14-й" },
            { en: "fifteenth", ru: "15-й" },
            { en: "sixteenth", ru: "16-й" },
            { en: "seventeenth", ru: "17-й" },
            { en: "eighteenth", ru: "18-й" },
            { en: "nineteenth", ru: "19-й" },
            { en: "twentieth", ru: "20-й" },
            { en: "twenty-first", ru: "21-й" },
            { en: "twenty-second", ru: "22-й" },
            { en: "twenty-third", ru: "23-й" },
            { en: "thirtieth", ru: "30-й" },
            { en: "fortieth", ru: "40-й" },
            { en: "fiftieth", ru: "50-й" },
            { en: "sixtieth", ru: "60-й" },
            { en: "seventieth", ru: "70-й" },
            { en: "eightieth", ru: "80-й" },
            { en: "ninetieth", ru: "90-й" },
          ]}
        />
      </Group>
      <Group>
        <p>Вы еще встретитесь с числительными в упражнениях наших уроков. Выучим новые глаголы:</p>
        <p>
          <em>а) правильные</em>
        </p>
        <table>
          <tbody>
            <tr>
              <td>to need — нуждаться</td>
              <td>needed</td>
              <td>needed</td>
            </tr>
            <tr>
              <td>to melt — таять</td>
              <td>melted</td>
              <td>melted</td>
            </tr>
            <tr>
              <td>to drizzle — моросить</td>
              <td>drizzled</td>
              <td>drizzled</td>
            </tr>
            <tr>
              <td>to drop — ронять, падать</td>
              <td>dropped</td>
              <td>dropped</td>
            </tr>
          </tbody>
        </table>
        <p>
          <em>б) неправильные</em>
        </p>
        <table>
          <tbody>
            <tr>
              <td>to blow — дуть</td>
              <td>blew</td>
              <td>blown</td>
            </tr>
            <tr>
              <td>to freeze — заморозить, замерзать</td>
              <td>froze</td>
              <td>frozen</td>
            </tr>
            <tr>
              <td>to set (in) — начинаться</td>
              <td>set</td>
              <td>set</td>
            </tr>
          </tbody>
        </table>
      </Group>
      <Group>
        <p>
          Понаблюдайте за употреблением новых глаголов в предложениях. Читайте вслух и следите за
          русским переводом:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I needed a hammer.", ru: "Мне нужен был молоток." },
            { en: "The wind blew very hard.", ru: "Ветер дул очень сильно." },
            { en: "The water has frozen.", ru: "Вода замёрзла." },
            { en: "The thaw has set in.", ru: "Настала оттепель." },
            { en: "All the ice has melted.", ru: "Весь лёд растаял." },
            { en: "It drizzled all day.", ru: "Весь день моросило." },
            { en: "The temperature has dropped.", ru: "Температура упала." },
            { en: "I dropped my cup.", ru: "Я уронила свою чашку." },
            { en: "He has always needed help.", ru: "Он всегда нуждался в помощи." },
            { en: "It has drizzled for hours.", ru: "Моросит несколько часов." },
            {
              en: "The wind has blown the newspaper from the table.",
              ru: "Ветер сдул газету со стола.",
            },
            {
              en: "It froze hard last winter.",
              ru: "Прошлой зимой были сильные морозы (досл.: сильно морозило).",
            },
            {
              en: "The ice melted in a short time.",
              ru: "За короткое время лёд растаял.",
            },
            {
              en: "The temperature dropped on the seventh day.",
              ru: "На седьмой день температура упала.",
            },
            { en: "You have dropped that magazine.", ru: "Ты уронил тот журнал." },
            {
              en: "The thaw set in during the fifth week.",
              ru: "Во время пятой недели началась оттепель.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Выберите соответствующие формы глаголов и заполните пропуски в английских предложениях:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Что-то упало со стола.",
              en: "Something {{dropped}} from the table.",
            },
            { ru: "Лёд тает весной.", en: "The ice {{melts}} in spring." },
            { ru: "Дул шторм (сильный ветер).", en: "The gale {{was}} blowing." },
            {
              ru: "Три недели не было мороза (досл.: не морозило).",
              en: "It didn’t {{freeze}} for three weeks.",
            },
            {
              ru: "Она часто нуждалась в своём зонте.",
              en: "She often {{needed}} her umbrella.",
            },
            { ru: "Оттепель началась поздно.", en: "The thaw {{set in}} late." },
            { ru: "Всё ещё моросит.", en: "It is still {{drizzling}}." },
            { ru: "Ты что-то уронила?", en: "Have you {{dropped}} anything?" },
            {
              ru: "Температура не сильно упала.",
              en: "The temperature hasn’t {{dropped}} much.",
            },
            {
              ru: "Лёд на улице растаял.",
              en: "The ice in the street has {{melted}}.",
            },
            {
              ru: "Ветер усилил холод.",
              en: "The wind {{made}} the cold worse.",
            },
            {
              ru: "В январе дул холодный ветер.",
              en: "The cold wind {{blew}} in January.",
            },
            { ru: "Мои пальцы замёрзли.", en: "My fingers {{froze}}." },
            {
              ru: "Тебе когда-нибудь нужны были инструменты?",
              en: "Have you ever {{needed}} tools?",
            },
            {
              ru: "В том году лето наступило рано.",
              en: "The summer {{set}} in early that year.",
            },
            {
              ru: "Если моросит, я поеду автобусом.",
              en: "If it is {{drizzling}}, I’ll take a bus.",
            },
            {
              ru: "Температура упала меньше.",
              en: "The temperature {{dropped}} less.",
            },
          ]}
        />
      </Group>
    </>
  );
}
