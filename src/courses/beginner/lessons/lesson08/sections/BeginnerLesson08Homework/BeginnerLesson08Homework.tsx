import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function BeginnerLesson08Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА 8</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>
            <em>Переведите на русский язык:</em>
          </p>
          <ol>
            <li>A lot of people don’t like snow.</li>
            <li>These women came first.</li>
            <li>What else have you made?</li>
            <li>He cut his hand in the park.</li>
            <li>They took too much.</li>
            <li>The sun shines on my black shoes.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Многим людям не нравится снег.",
              "Эти женщины пришли первыми.",
              "Что ещё ты сделал?",
              "Он порезал руку в парке.",
              "Они взяли слишком много.",
              "Солнце светит на мои чёрные туфли.",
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
            <li>Трудно стричь твои волосы?</li>
            <li>
              Я взял чашку кофе <em>(наст. заверш. вр.)</em>.
            </li>
            <li>Это коричневое дерево выше.</li>
            <li>Скоро пойдет дождь.</li>
            <li>Пожалуйста, надень туфли!</li>
            <li>Она приедет через сорок минут.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Is it difficult to cut your hair?",
              "I have taken a cup of coffee.",
              "This brown tree is taller.",
              "It will rain soon.",
              "Put on your shoes, please!",
              "She will come in forty minutes.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>
            <em>Исправьте ошибки в следующих предложениях:</em>
          </p>
          <ol>
            <li>We have maked this chair.</li>
            <li>Was the wether nice in December?</li>
            <li>We took the bigest bus.</li>
            <li>Are there fourty trees in the garden?</li>
            <li>She has cutted her foot.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "We have made this chair.",
              "Was the weather nice in December?",
              "We took the biggest bus.",
              "Are there forty trees in the garden?",
              "She has cut her foot.",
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
