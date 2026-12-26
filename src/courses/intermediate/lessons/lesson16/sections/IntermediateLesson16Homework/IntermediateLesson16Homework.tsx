import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function IntermediateLesson16Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА 16</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Переведите на русский язык:</p>
          <ol>
            <li>He will not listen to our words of advice.</li>
            <li>You should take good care of your body.</li>
            <li>If it should happen, you are to let me know.</li>
            <li>Will you buy the tickets for me, please?</li>
            <li>Shall I sell this amplifier?</li>
            <li>Why should you pay him so much?</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Он не желает слушать наши советы.",
              "Тебе следует хорошо заботиться о своём теле.",
              "Если это вдруг случится, ты должен дать мне знать.",
              "Купите мне билеты, пожалуйста.",
              "Продать мне этот усилитель?",
              "Почему ты должен так много ему платить?",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Переведите на английский язык:</p>
          <ol>
            <li>Они будут знать, когда начинать.</li>
            <li>Мне заказать столик в ресторане?</li>
            <li>Проверь шины моего автомобиля.</li>
            <li>Он должен вернуться в любой момент.</li>
            <li>Они должны сейчас быть готовыми.</li>
            <li>Зачем мне нужно было оставаться здесь еще на неделю?</li>
          </ol>
          <HomeworkAnswers
            items={[
              "They will know when to begin.",
              "Shall I book a table at the restaurant?",
              "Check the tyres of my car.",
              "He should be back at any moment.",
              "They should be ready now.",
              "Why should I have stayed here for another week?",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>Исправьте ошибки в каждом из предложений:</p>
          <ol>
            <li>Shall he shuts the door?</li>
            <li>If he might ask for me, tell him I’m out of town.</li>
            <li>He shall know, he has children of his own.</li>
            <li>Hardly we had left when it started raining.</li>
            <li>Why should they to ask her?</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Shall he shut the door?",
              "If he should ask for me, tell him I’m out of town.",
              "He should know, he has children of his own.",
              "Hardly had we left when it started raining.",
              "Why should they ask her?",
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
