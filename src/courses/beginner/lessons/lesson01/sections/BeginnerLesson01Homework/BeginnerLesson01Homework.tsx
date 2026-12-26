import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
import { MultipleChoice } from "@/components/common/MultipleChoice/MultipleChoice";

export function BeginnerLesson01Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 1</h2>
      <p>
        Выполните следующие упражнения, а затем сверьтесь с ответами под каждым из них. Возможны и
        другие верные варианты перевода.
      </p>
      <ExerciseSection title="А.">
        <Group>
          <p>
            <em>Переведите на русский язык:</em>
          </p>
          <ol>
            <li>I go by bus.</li>
            <li>She has a car.</li>
            <li>So she visits the boy.</li>
            <li>We have to have an apartment.</li>
            <li>She goes to the shopping streets.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Я езжу на автобусе.",
              "У неё есть машина.",
              "Итак, она навещает мальчика.",
              "У нас должна быть квартира.",
              "Она ходит на торговые улицы.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="В.">
        <Group>
          <p>
            <em>Переведите на английский язык:</em>
          </p>
          <ol>
            <li>(Этот) мальчик открывает (эту) дверь.</li>
            <li>Он идёт пешком до (этой) башни.</li>
            <li>На (этой) железнодорожной станции есть двери.</li>
            <li>Итак, мы идём до церковной башни.</li>
            <li>Мы видим жилой дом (apartment building).</li>
          </ol>
          <HomeworkAnswers
            items={[
              "The boy opens the door.",
              "He goes on foot to the tower.",
              "The railway station has doors.",
              "So we go to the church tower.",
              "We see an apartment building.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="С.">
        <Group>
          <p>
            <em>Выберите и напишите правильный ответ: (напр: 1а, 2с и т.д.).</em>
          </p>
          <MultipleChoice
            items={[
              {
                prompt: "В каком из этих слов окончание -s произносится как [z]?",
                options: ["a. sidewalks", "b. shops", "c. stations", "d. streets"],
              },
              {
                prompt: "Какое из предложений правильное?",
                options: [
                  "a. I go and she go.",
                  "b. He has and she has.",
                  "c. We goes and he goes.",
                  "d. I look and we looks.",
                ],
              },
              {
                prompt: "В каком предложении есть ошибка?",
                options: [
                  "a. She has an car.",
                  "b. We have a car.",
                  "c. They have an apartment.",
                  "d. He has a car.",
                ],
              },
            ]}
          />
          <HomeworkAnswers
            items={[
              "c. stations",
              "b. He has and she has.",
              "a. She has an car. (Правильно: She has a car.)",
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
