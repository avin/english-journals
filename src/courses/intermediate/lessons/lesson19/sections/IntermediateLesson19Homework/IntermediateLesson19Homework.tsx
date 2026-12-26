import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function IntermediateLesson19Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 19</h2>
      <Group>
        <p>
          <em>A. Переведите на русский язык:</em>
        </p>
        <ol>
          <li>I felt something creeping across my hand.</li>
          <li>I saw him climb over the wall.</li>
          <li>Let me describe to you what I felt.</li>
          <li>They had me translate all their letters.</li>
          <li>We saw the plane crash in the distance.</li>
          <li>They ordered us to give the money back.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Я почувствовал, как что-то ползёт по моей руке.",
            "Я видел, как он перелез через стену.",
            "Позвольте мне описать Вам, что я чувствовал.",
            "Они поручили мне перевести все их письма.",
            "Мы видели, как вдали разбился самолёт.",
            "Они приказали нам вернуть деньги.",
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>B. Переведите на английский язык:</em>
        </p>
        <ol>
          <li>Я хочу, чтобы Вы меня слушали.</li>
          <li>Они надеялись, что мы будем много путешествовать.</li>
          <li>На прошлой неделе мне вырвали зуб.</li>
          <li>Я никогда не чувствовал себя так скверно.</li>
          <li>Я слышал, как он закрыл дверь.</li>
          <li>Они попросили меня, чтобы я не переводил этого сегодня.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "I want you to listen to me.",
            "They hoped that we would travel a lot.",
            "I had a tooth pulled out last week.",
            "I have never felt so bad.",
            "I heard him close the door.",
            "They asked me not to translate it today.",
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>C. Найдите ошибку в каждом из следующих предложений:</em>
        </p>
        <ol>
          <li>We saw them to leave the house.</li>
          <li>He ordered us walk faster.</li>
          <li>They had their car repair.</li>
          <li>He preferred me join him later that evening.</li>
          <li>I have often heard the song singing.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "We saw them leave the house.",
            "He ordered us to walk faster.",
            "They had their car repaired.",
            "He preferred me to join him later that evening.",
            "I have often heard the song sung.",
          ]}
        />
      </Group>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
