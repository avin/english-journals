import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function BeginnerLesson14Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 14</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>
            <em>Переведите на русский язык:</em>
          </p>
          <ol>
            <li>They haven’t cleaned the plates.</li>
            <li>What were those people building?</li>
            <li>Your glass is already empty.</li>
            <li>He has a chair of his own.</li>
            <li>We have never felt so tired.</li>
            <li>Have you bought butter yet?</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Они не почистили тарелки.",
              "Что строили те люди?",
              "Твой стакан уже пуст.",
              "У него есть свой собственный стул.",
              "Мы никогда не чувствовали себя такими усталыми.",
              "Ты уже купил масло?",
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
            <li>Они всё продали.</li>
            <li>Солнце светило, когда мы встали.</li>
            <li>Он не может найти своё собственное пальто.</li>
            <li>Чьи овощи Вы продавали?</li>
            <li>Ты когда-нибудь ходил через этот лес?</li>
            <li>Они уже убрали (почистили) кухню?</li>
          </ol>
          <HomeworkAnswers
            items={[
              "They have sold everything.",
              "The sun was shining when we got up.",
              "He can’t find his own coat.",
              "Whose vegetables were you selling?",
              "Have you ever walked through this wood?",
              "Have they already cleaned the kitchen?",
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
            <li>Who has selled this to you?</li>
            <li>I have a car of mine own.</li>
            <li>We was cleaning the room.</li>
            <li>He has yet poured the coffee.</li>
            <li>She drank a glas of milk.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Who has sold this to you?",
              "I have a car of my own.",
              "We were cleaning the room.",
              "He has already poured the coffee.",
              "She drank a glass of milk.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <p>
        <em>Желаем удачи!</em>
      </p>
    </>
  );
}
