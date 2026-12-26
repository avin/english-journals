import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function BeginnerLesson13Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 13</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>
            <em>Переведите на русский язык:</em>
          </p>
          <ol>
            <li>That wrist-watch is his.</li>
            <li>Pass me the salt, please.</li>
            <li>They are building a factory.</li>
            <li>Whose desk is this?</li>
            <li>She feels tired.</li>
            <li>They have already begun.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Те наручные часы его.",
              "Передайте мне соль, пожалуйста.",
              "Они строят фабрику.",
              "Чей это письменный стол?",
              "Она чувствует себя усталой.",
              "Они уже начали.",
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
            <li>Она пытается припарковать свою машину.</li>
            <li>Дай ему ещё одну сигарету.</li>
            <li>Те почтовые марки Ваши?</li>
            <li>Мы спешим.</li>
            <li>Я делаю часы.</li>
            <li>Почему он ещё работает?</li>
          </ol>
          <HomeworkAnswers
            items={[
              "She is trying to park her car.",
              "Give him another cigarette.",
              "Are those stamps yours?",
              "We are in a hurry.",
              "I am making a clock.",
              "Why is he still working?",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>
            <em>Исправьте ошибки в данных предложениях:</em>
          </p>
          <ol>
            <li>Why are they leaveing?</li>
            <li>Have you thirsty?</li>
            <li>They have build a house.</li>
            <li>Are these tickets their?</li>
            <li>I have catch the bus.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Why are they leaving?",
              "Are you thirsty?",
              "They have built a house.",
              "Are these tickets theirs?",
              "I have caught the bus.",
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
