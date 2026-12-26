import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function IntermediateLesson09Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 9</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Переведите на русский язык:</p>
          <ol>
            <li>What I don’t understand is why they turned it down.</li>
            <li>It cannot be that late yet.</li>
            <li>It is dark already, which is even better.</li>
            <li>The people and houses that we passed were all strange to me.</li>
            <li>He sat down in the corner, where he was close to the door.</li>
            <li>Few colleagues of mine will be at the meeting.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Чего я не понимаю, так это почему они от этого отказались.",
              "Ещё не может быть так поздно.",
              "Уже темно, что даже лучше.",
              "Люди и дома, мимо которых мы проезжали, были все мне незнакомы.",
              "Он сел в углу, где был близко к двери.",
              "На собрании будет мало моих коллег.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Переведите на английский язык:</p>
          <ol>
            <li>Два его друга-почтальоны.</li>
            <li>Чего я не понимаю, так это того, почему они его выключили.</li>
            <li>Какую из этих профессий мне выбрать?</li>
            <li>То была неделя, когда докеры угрожали забастовкой.</li>
            <li>Он вел себя как преступник, которым он и был.</li>
            <li>Сапожник, которым я не являюсь, мог бы починить их за десять минут.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Two friends of his are postmen.",
              "What I don’t understand is why they turned it off.",
              "Which of these professions should I choose?",
              "That was the week when the dockers were threatening to strike.",
              "He behaved like a criminal, which he was.",
              "A shoemaker, which I am not, could repair them in ten minutes.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>В каждом из следующих предложений исправьте ошибку:</p>
          <ol>
            <li>I met a friend of you in town.</li>
            <li>He is not a relative of us.</li>
            <li>There is no agreement, what is a pity.</li>
            <li>He looked like a postman, whom he was.</li>
            <li>The factory was temporary closed.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "I met a friend of yours in town.",
              "He is not a relative of ours.",
              "There is no agreement, which is a pity.",
              "He looked like a postman, which he was.",
              "The factory was temporarily closed.",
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
