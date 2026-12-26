import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function BeginnerLesson05Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 5</h2>
      <p>
        <em>После выполнения сверьтесь с ответами под каждым заданием.</em>
      </p>
      <ExerciseSection title="A.">
        <Group>
          <p>
            <em>Переведите на русский язык:</em>
          </p>
          <ol>
            <li>Who has to give this to my father?</li>
            <li>What time does she fly home?</li>
            <li>He takes their letters to your desk.</li>
            <li>Don’t give them his book at five!</li>
            <li>Her daughter takes two babies into the chapel.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Кто должен дать это моему отцу?",
              "В котором часу она летит домой?",
              "Он относит их письма на твой письменный стол.",
              "Не давай им его книгу в пять!",
              "Её дочь относит двух малышей в часовню.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>
            <em>Составьте краткие вопросительные предложения, используя следующие слова:</em>
          </p>
          <ol>
            <li>who, give, them.</li>
            <li>fly, she, Russia.</li>
            <li>boy, love, girl.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Who gives it to them?",
              "Does she fly to Russia?",
              "Does the boy love the girl?",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>
            <em>Переведите на английский язык:</em>
          </p>
          <ol>
            <li>(Эта) Девушка любит тебе улыбаться?</li>
            <li>Поездка к тому маленькому ребенку занимает много времени.</li>
            <li>(Этот) Отец хочет завтра уехать из (этого) города со своей дочерью?</li>
            <li>Не выходи из кухни через эту дверь.</li>
            <li>Она поехала в воскресенье утром автобусом к их дому.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Does the girl like to smile at you?",
              "The trip to that little child takes a long time.",
              "Does the father want to leave the town with his daughter tomorrow?",
              "Don’t go out of the kitchen through this door.",
              "She went to their house by bus on Sunday morning.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="D.">
        <Group>
          <p>
            <em>Найдите и исправьте ошибки в следующих предложениях:</em>
          </p>
          <ol>
            <li>I was in that countries for two days.</li>
            <li>At what time does she flies to the right town?</li>
            <li>Please, speak to them in him office.</li>
            <li>Do the nice girl have to know these names?</li>
            <li>He always went there to see a chapels.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "I was in that country for two days.",
              "At what time does she fly to the right town?",
              "Please, speak to them in his office.",
              "Does the nice girl have to know these names?",
              "He always went there to see a chapel.",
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
