import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function IntermediateLesson05Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 5</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Переведите на русский язык:</p>
          <ol>
            <li>My niece died last week.</li>
            <li>She no longer wants to be a teacher.</li>
            <li>Her progress has been slow.</li>
            <li>He has always been a woman-hater.</li>
            <li>What are these aircraft used for?</li>
            <li>The public don’t know what to do.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Моя племянница умерла на прошлой неделе.",
              "Она больше не хочет быть учительницей.",
              "Её успехи были медленными.",
              "Он всегда был женоненавистником.",
              "Для чего используются эти самолёты?",
              "Общественность не знает, что делать.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Переведите на английский язык:</p>
          <ol>
            <li>Эта информация была дана ее женихом.</li>
            <li>Полиция работает ночью.</li>
            <li>Зарплата быстро поднялась.</li>
            <li>Его богатства огромны.</li>
            <li>(Эта) Армия была атакована на рассвете.</li>
            <li>(Эта) Общественность не знает, чего ожидать.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "This information was given by her fiancé.",
              "The police work at night.",
              "Wages have risen quickly.",
              "His riches are enormous.",
              "The army was attacked at dawn.",
              "The public don’t know what to expect.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>Найдите и исправьте ошибку в каждом из следующих предложений:</p>
          <ol>
            <li>She wants to be a doctress.</li>
            <li>Her fiancee is a nice man.</li>
            <li>How many man doctors are there?</li>
            <li>My wages is very low.</li>
            <li>The revenue are hardly sufficient.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "She wants to be a doctor.",
              "Her fiancé is a nice man.",
              "How many men doctors are there?",
              "My wages are very low.",
              "The revenue is hardly sufficient.",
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
