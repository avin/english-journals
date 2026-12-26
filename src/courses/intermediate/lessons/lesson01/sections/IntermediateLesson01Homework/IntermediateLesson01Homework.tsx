import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function IntermediateLesson01Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 1</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Переведите на русский язык:</p>
          <ol>
            <li>They bought their tickets at the travel agency.</li>
            <li>All travellers have to change here.</li>
            <li>We have just said goodbye to them.</li>
            <li>He will see you off at the airport.</li>
            <li>Life is very pleasant here.</li>
            <li>I’ll buy her a season ticket for a present.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Они купили свои билеты в туристическом агентстве.",
              "Все пассажиры должны сделать здесь пересадку.",
              "Мы только что попрощались с ними.",
              "Он проводит тебя в аэропорту.",
              "Жизнь здесь очень приятная.",
              "Я куплю ей в подарок сезонный билет.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Переведите на английский язык:</p>
          <ol>
            <li>Какой она беззаботный ребенок!</li>
            <li>Они совершали поездки в Германию два раза в неделю.</li>
            <li>Во время поездки у нее болела голова.</li>
            <li>Ты можешь помолчать для разнообразия?</li>
            <li>Со смертью трудно смириться.</li>
            <li>Вы не можете получить свои деньги обратно без квитанции.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "What a carefree child she is!",
              "They made trips to Germany twice a week.",
              "She had a headache during the trip.",
              "Can you be quiet for a change?",
              "It is difficult to resign oneself to death.",
              "You cannot get your money back without a receipt.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>Исправьте ошибку в каждом из этих предложений:</p>
          <ol>
            <li>The room can be used as library.</li>
            <li>He went out without hat.</li>
            <li>The life is not easy.</li>
            <li>What a beautiful flowers!</li>
            <li>Do you take interest in it?</li>
          </ol>
          <HomeworkAnswers
            items={[
              "The room can be used as a library.",
              "He went out without a hat.",
              "Life is not easy.",
              "What beautiful flowers!",
              "Do you take an interest in it?",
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
