import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function IntermediateLesson03Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 3</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Переведите на русский язык:</p>
          <ol>
            <li>Will you tell me, please?</li>
            <li>A horse is not stupid; it can remember things.</li>
            <li>I am not going to tell you.</li>
            <li>Is that a frog? It has such long legs!</li>
            <li>Don’t put it in the corridor; it is too narrow.</li>
            <li>Yes, this is our donkey; we have had him for a long time.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Вы мне скажете, пожалуйста?",
              "Лошадь не глупа; она может запоминать вещи.",
              "Я не собираюсь тебе говорить.",
              "Это лягушка? У неё такие длинные лапы!",
              "Не ставь это в коридор; он слишком узкий.",
              "Да, это наш осёл; он у нас уже давно.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Переведите на английский язык:</p>
          <ol>
            <li>Там - оса. Не трогай ее!</li>
            <li>Где мой ключ? Я думаю, ты его потерял по дороге сюда.</li>
            <li>Вон твоя сестра. Скажи ей, что я не понимаю.</li>
            <li>Посмотри на этого паука. У него восемь лап.</li>
            <li>Я знаю, но я не против.</li>
            <li>Ты видишь вон ту белку? Она часто бывает в моем саду.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "There is a wasp. Don’t touch it!",
              "Where is my key? I think you lost it on the way here.",
              "There is your sister. Tell her that I don’t understand.",
              "Look at this spider. It has eight legs.",
              "I know, but I don’t mind.",
              "Do you see that squirrel over there? It is often in my garden.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>Исправьте ошибку в каждом из следующих предложений:</p>
          <ol>
            <li>She told that he was late.</li>
            <li>Is that a weasel? They is even smaller than I expected.</li>
            <li>I am going to sell this chair; he is too big for my room.</li>
            <li>Have you seen our father? We haven’t seen it for weeks.</li>
            <li>I don’t want that car; he makes too much noise.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "She said that he was late.",
              "Is that a weasel? It is even smaller than I expected.",
              "I am going to sell this chair; it is too big for my room.",
              "Have you seen our father? We haven’t seen him for weeks.",
              "I don’t want that car; it makes too much noise.",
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
