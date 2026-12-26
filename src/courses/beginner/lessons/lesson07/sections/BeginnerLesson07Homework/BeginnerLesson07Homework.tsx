import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";

export function BeginnerLesson07Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА 7</h2>
      <p>Вот Ваше задание к этому уроку:</p>
      <ExerciseSection title="A.">
        <Group>
          <p>
            <em>Переведите на русский язык:</em>
          </p>
          <ol>
            <li>Some of these animals can fly.</li>
            <li>I want to buy a radio.</li>
            <li>Which is better, a brother or a friend?</li>
            <li>Why does he worry?</li>
            <li>She saw their cat.</li>
          </ol>
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>
            <em>Переведите на английский язык:</em>
          </p>
          <ol>
            <li>Почему ты не показываешь своих ног?</li>
            <li>Самый лучший конь слишком дорогой.</li>
            <li>Я знаю, что он будет слушать.</li>
            <li>Офис моего отца - высокое здание.</li>
            <li>Они ждали в парке.</li>
            <li>Я видел (этот) корабль пять раз.</li>
          </ol>
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>
            <em>Исправьте ошибки в следующих предложениях:</em>
          </p>
          <ol>
            <li>Why don’t she drink coffee?</li>
            <li>He worrys about the cat.</li>
            <li>Which are better, water or tea?</li>
            <li>They see him last night.</li>
            <li>It were too long ago.</li>
            <li>I have two foots.</li>
          </ol>
        </Group>
      </ExerciseSection>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
