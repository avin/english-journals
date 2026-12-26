import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function BeginnerLesson09Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА 9</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>
            <em>Переведите на русский язык:</em>
          </p>
          <ol>
            <li>Are they still in hospital?</li>
            <li>We saw red and white ties.</li>
            <li>I knew his parents.</li>
            <li>They have breakfast at nine.</li>
            <li>The bus has forty seats.</li>
            <li>We eat bread in the morning.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Они всё ещё в больнице?",
              "Мы видели красные и белые галстуки.",
              "Я знал его родителей.",
              "Они завтракают в девять.",
              "В автобусе сорок мест.",
              "Утром мы едим хлеб.",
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
            <li>Книжный шкаф в углу.</li>
            <li>Ты занята?</li>
            <li>Я никогда (до этого) не водила машину.</li>
            <li>Каждый ребенок должен ходить в школу.</li>
            <li>Двери снова открыты.</li>
            <li>Надень (на ноги) эти носки.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "The bookcase is in the corner.",
              "Are you busy?",
              "I have never driven a car before.",
              "Every child has to go to school.",
              "The doors are open again.",
              "Put on these socks.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>
            <em>Исправьте ошибку в каждом предложении:</em>
          </p>
          <ol>
            <li>These fireman have come in time.</li>
            <li>There are a cellar in the prison.</li>
            <li>I have often seen oxes.</li>
            <li>Are there your knifes?</li>
            <li>Breakfast are at eight.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "These firemen have come in time.",
              "There is a cellar in the prison.",
              "I have often seen oxen.",
              "Are these your knives?",
              "Breakfast is at eight.",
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
