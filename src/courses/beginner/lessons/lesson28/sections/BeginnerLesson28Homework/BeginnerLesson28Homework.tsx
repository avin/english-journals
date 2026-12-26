import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function BeginnerLesson28Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА 28</h2>
      <Group>
        <p>
          <strong>A.</strong> <em>Переведите на русский язык:</em>
        </p>
        <ol>
          <li>Last week they had been married for twenty years.</li>
          <li>There had been many thefts that year.</li>
          <li>This is all the evidence I could find.</li>
          <li>I came to report a robbery.</li>
          <li>He is still the religious man he was then.</li>
          <li>This is the criminal we have been looking for all this time.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "На прошлой неделе исполнилось двадцать лет, как они женаты.",
            "В том году было много краж.",
            "Это все доказательства, которые я смог найти.",
            "Я пришёл сообщить об ограблении.",
            "Он по-прежнему такой же религиозный человек, каким был тогда.",
            "Это преступник, которого мы искали всё это время.",
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>B.</strong> <em>Переведите на английский язык:</em>
        </p>
        <ol>
          <li>Он бы Вам заплатил, если бы имел деньги.</li>
          <li>Это инструменты, которыми я сделал стол.</li>
          <li>Он был арестован за преступление, которого не совершал.</li>
          <li>Что Вы думаете об их поведении?</li>
          <li>Мне сказали, что я буду освобождён, как только заплачу штраф.</li>
          <li>Когда я его видел в прошлом месяце, он мне сказал, что развёлся со своей женой.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "He would pay you if he had the money.",
            "These are the tools I made the table with.",
            "He was arrested for a crime he had not committed.",
            "What do you think of their behaviour?",
            "I was told that I would be released as soon as I had paid the fine.",
            "When I saw him last month, he told me that he had divorced his wife.",
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>C.</strong> <em>Исправьте ошибку в каждом из предложений:</em>
        </p>
        <ol>
          <li>They were incredible happy.</li>
          <li>We have been married for five years yesterday.</li>
          <li>He is obviously gilty.</li>
          <li>Who is the woman which we saw?</li>
          <li>When they left it has snowed.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "They were incredibly happy.",
            "We had been married for five years yesterday.",
            "He is obviously guilty.",
            "Who is the woman that we saw?",
            "When they left it had snowed.",
          ]}
        />
      </Group>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
