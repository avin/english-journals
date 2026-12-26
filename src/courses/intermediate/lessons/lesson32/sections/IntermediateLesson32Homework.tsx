import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
export function IntermediateLesson32Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 32</h2>
      <Group>
        <p>
          <em>A. Переведите на русский язык:</em>
        </p>
        <ol>
          <li>Everything you need has been provided for.</li>
          <li>Why should I want to conceal it from them?</li>
          <li>They were amazed at the performance of the new plane.</li>
          <li>We have been able to profit by your advice.</li>
          <li>Don’t you understand she was referring to your clothes?</li>
          <li>This game has been derived from a much older one.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Всё, что Вам нужно, предусмотрено.",
            "Зачем мне скрывать это от них?",
            "Они были поражены характеристиками нового самолёта.",
            "Мы смогли извлечь пользу из Вашего совета.",
            "Разве ты не понимаешь, что она имела в виду твою одежду?",
            "Эта игра произошла от гораздо более старой.",
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>B. Переведите на английский язык:</em>
        </p>
        <ol>
          <li>Он не может обойтись без хорошего секретаря.</li>
          <li>Мы были возмущены их невежливыми замечаниями.</li>
          <li>Трудно будет компенсировать эти потери.</li>
          <li>Ты уверен в его честности?</li>
          <li>Она очень привязана к своей тете.</li>
          <li>Могу ли я рассчитывать на твою помощь?</li>
        </ol>
        <HomeworkAnswers
          items={[
            "He can’t do without a good secretary.",
            "We were indignant at their impolite remarks.",
            "It will be difficult to make up for these losses.",
            "Are you convinced of his honesty?",
            "She is very attached to her aunt.",
            "Can I count on your help?",
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>C. Исправьте ошибки в следующих предложениях:</em>
        </p>
        <ol>
          <li>Do you aprove of it?</li>
          <li>Do it on your leisure.</li>
          <li>That criminal is looking upon as dangerous.</li>
          <li>Can he be relyed on?</li>
          <li>They have keeped up with us to the end.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Do you approve of it?",
            "Do it at your leisure.",
            "That criminal is looked upon as dangerous.",
            "Can he be relied on?",
            "They have kept up with us to the end.",
          ]}
        />
      </Group>
      <p>
        <em>Успехов!</em>
      </p>
    </>
  );
}
