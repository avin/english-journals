import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function BeginnerLesson06Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 6</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>
            <em>Переведите на русский язык:</em>
          </p>
          <ol>
            <li>My sister knows more than one way to go to the station.</li>
            <li>This has been a big question for her for a long time.</li>
            <li>I pay them money for many fish and some expensive animals.</li>
            <li>He would be in the garden at ten in the morning.</li>
            <li>Tomorrow I’ll know the names of the seven daughters.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Моя сестра знает не один путь до станции.",
              "Это уже давно большой вопрос для неё.",
              "Я плачу им деньги за много рыб и нескольких дорогих животных.",
              "Он был бы в саду в десять утра.",
              "Завтра я буду знать имена этих семи дочерей.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>
            <em>Переведите на английский язык:</em>
          </p>
          <ol>
            <li>Это займет много времени - написать более, чем двенадцать книг.</li>
            <li>Мы должны были бы заплатить вместе за этих дорогих рыб.</li>
            <li>Иногда она хотела бы поработать в их саду.</li>
            <li>Вчера моя сестра и ее дочь были в том дешёвом магазине.</li>
            <li>Они хотят попытаться держать их животных в этом саду.</li>
            <li>В воскресенье этот мужчина всегда берет своего сына в эту часовню.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "It will take a long time to write more than twelve books.",
              "We would have to pay together for these expensive fish.",
              "Sometimes she would like to work in their garden.",
              "Yesterday my sister and her daughter were in that cheap shop.",
              "They want to try to keep their animals in this garden.",
              "On Sunday this man always takes his son to this chapel.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>
            <em>Найдите и исправьте ошибки в следующих предложениях:</em>
          </p>
          <ol>
            <li>It will take many time to take the babies to these houses.</li>
            <li>Sometimes you’ll be in a expensive hotel for more than ten days.</li>
            <li>There are many girls who’ll like to hear my.</li>
            <li>She always takes two busses on the way to her sister.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "It will take much time to take the babies to these houses.",
              "Sometimes you’ll be in an expensive hotel for more than ten days.",
              "There are many girls who’ll like to hear me.",
              "She always takes two buses on the way to her sister.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
