import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function BeginnerLesson10Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА 10</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>
            <em>Переведите на русский язык:</em>
          </p>
          <ol>
            <li>Is the garden ready for spring?</li>
            <li>We will see you after the match.</li>
            <li>I know she likes sugar.</li>
            <li>But she drinks coffee without milk.</li>
            <li>They listen to all sorts of music.</li>
            <li>She will stay till November.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Сад готов к весне?",
              "Мы увидимся с тобой после матча.",
              "Я знаю, что ей нравится сахар.",
              "Но она пьёт кофе без молока.",
              "Они слушают самую разную музыку.",
              "Она останется до ноября.",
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
            <li>Я думаю, что это наш кот.</li>
            <li>Она читает журналы?</li>
            <li>Шкаф полон книг.</li>
            <li>Дай мне другие инструменты.</li>
            <li>Эта машинистка пойдёт со мной.</li>
            <li>Матч был осенью.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "I think it is our cat.",
              "Does she read magazines?",
              "The bookcase is full of books.",
              "Give me the other tools.",
              "This typist will go with me.",
              "The match was in autumn.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>
            <em>Исправьте ошибки в каждом из предложений:</em>
          </p>
          <ol>
            <li>The house is ful of newspapers.</li>
            <li>Look at that tree. He is nice.</li>
            <li>Are they raedy?</li>
            <li>Does she likes football?</li>
            <li>How they are?</li>
          </ol>
          <HomeworkAnswers
            items={[
              "The house is full of newspapers.",
              "Look at that tree. It is nice.",
              "Are they ready?",
              "Does she like football?",
              "How are they?",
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
