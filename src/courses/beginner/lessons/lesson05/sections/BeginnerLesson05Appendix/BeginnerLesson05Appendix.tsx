import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson05Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 5</h2>
      <Group>
        <p>
          5.1. Спряжение глагола <strong>to be</strong> <em>быть</em>:
        </p>
        <p>
          1. I am (I’m) — я есть; We are (we’re) — мы есть
          <br />
          2. You are (you’re) — ты есть; You are (you’re) — вы есть
          <br />
          3. She is (she’s), He is (he’s), It is (it’s) — она, он, оно есть; They are (they’re) —
          они есть
        </p>
      </Group>
      <Group>
        <p>
          5.2. В кратком ответе на общий вопрос часто повторяют вспомогательный глагол или глагол to
          be:
        </p>
        <p>
          Are you a driver? — Yes,{" "}
          <strong>
            <u>I am</u>
          </strong>
          .<br />
          Does she go home? — No,{" "}
          <strong>
            <u>she doesn’t</u>
          </strong>
          .
        </p>
      </Group>
      <Group>
        <p>
          5.3. Формы прошедшего времени глаголов <strong>to be</strong> <em>быть</em> и{" "}
          <strong>to go</strong> <em>идти</em>:
        </p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "я был", en: "**I was**" },
            { ru: "мы ходили", en: "**we went**" },
          ]}
        />
      </Group>
      <Group>
        <p>
          5.4. <strong>Порядок слов</strong> в английском предложении:
        </p>
        <p>(когда) - кто - что делает - где - когда</p>
        <p>
          Если в предложении два обстоятельства времени, то более конкретное из них ставится на
          первое место:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**At five (o’clock)** on Friday afternoon I was here.",
              ru: "В пять часов дня в пятницу я был здесь.",
            },
            {
              en: "I went home **at eight o’clock** in the evening.",
              ru: "Я пошел домой в восемь часов вечера.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          5.5. Одно и то же слово в разном контексте может иметь разные значения.{" "}
          <strong>Right</strong>, например, имеет следующие значения:{" "}
          <em>правота, правильно, верно, хороший, правый</em>.
        </p>
        <VocabList
          items={[
            { en: "All right !", ru: "Хорошо! В порядке! Пусть будет так!" },
            { en: "to the right", ru: "направо" },
            { en: "to be right", ru: "быть правым" },
            { en: "on the right", ru: "справа" },
            { en: "the right man", ru: "нужный (подходящий) человек" },
          ]}
        />
      </Group>
      <Group>
        <p>5.6. Вопросы о времени по-английски задаются так:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "What time is it?", ru: "Который час?" },
            { en: "At what time do you come?", ru: "В котором часу ты приходишь?" },
            { en: "Do you know what time it is?", ru: "Знаете ли Вы, который час?" },
          ]}
        />
      </Group>
      <Group>
        <p>5.7. Следующие предлоги указывают на направление движения:</p>
        <VocabList
          items={[
            { en: "into", ru: "в, в середину" },
            { en: "out of", ru: "из, наружу" },
          ]}
        />
        <TransExercise
          direction="en-ru"
          items={[
            { en: "He goes **into** the room.", ru: "Он **входит в** комнату." },
            { en: "He goes **out of** the office.", ru: "Он **выходит из** офиса." },
          ]}
        />
      </Group>
      <Group>
        <p>
          5.8. При образовании множественного числа к существительному обычно добавляется окончание{" "}
          <strong>-s</strong>:
        </p>
        <p>car - cars; book - books</p>
        <p>Из этого правила есть исключения:</p>
        <p>
          baby - babies
          <br />
          country - countries
          <br />
          factory - factories
        </p>
        <p>
          В том, что это происходит не со всеми существительными, оканчивающимися в единственном
          числе на <strong>-y</strong>, мы можем убедиться, проследив это на следующих примерах:
        </p>
        <p>boy - boys; day - days; railway - railways</p>
      </Group>
      <Group>
        <p>
          5.9. В 3 лице ед. числа в Present Simple большинство глаголов имеют окончание{" "}
          <strong>-s</strong>:
        </p>
        <p>I walk - he walks; I smile - she smiles</p>
        <p>Исключениями являются среди прочих следующие глаголы:</p>
        <p>
          I go - she go<u>es</u>; I fly - it fl<u>ies</u>
        </p>
      </Group>
      <Group>
        <p>
          5.10. В повелительной форме предложение обычно начинается с глагола, перед которым часто
          ставится <strong>please</strong> <em>пожалуйста</em>, чтобы придать предложению вежливую
          форму:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "Don’t do that!", ru: "Не делай этого!" },
            { en: "Speak to him!", ru: "Поговори с ним!" },
            {
              en: "**Please**, bring them their books.",
              ru: "Пожалуйста, принеси им их книги.",
            },
            { en: "Have a good time!", ru: "(Желаю) Приятно проведи время!" },
          ]}
        />
      </Group>
      <Group>
        <p>5.11. Употребление личных и притяжательных местоимений:</p>
        <table>
          <thead>
            <tr>
              <th />
              <th>как подлежащее</th>
              <th>как определение принадлежности</th>
              <th>как дополнение</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>он</td>
              <td>he</td>
              <td>his</td>
              <td>him</td>
            </tr>
            <tr>
              <td>ты, Вы</td>
              <td>you</td>
              <td>your</td>
              <td>you</td>
            </tr>
            <tr>
              <td>они</td>
              <td>they</td>
              <td>their</td>
              <td>them</td>
            </tr>
          </tbody>
        </table>
        <p>Примеры:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**You** went **to them** with **your** father.",
              ru: "**Ты** пошла **к ним** со **своим** отцом.",
            },
            {
              en: "**They** give **his** baby **to you**.",
              ru: "**Они** дают **его** ребенка **тебе**.",
            },
            {
              en: "**She** likes to talk **to him** in **their** house.",
              ru: "**Ей** нравится разговаривать **с ним** в **их** доме.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>5.12. Дни недели в английском языке всегда пишутся с большой буквы:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            { ru: "воскресенье", en: "Sunday" },
            { ru: "пятница", en: "Friday" },
          ]}
        />
      </Group>
    </>
  );
}
