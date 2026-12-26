import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function IntermediateLesson14Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 14</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Переведите на русский язык:</p>
          <ol>
            <li>Do you need to listen to them?</li>
            <li>You needn’t have read all of it.</li>
            <li>They had to believe what they were told.</li>
            <li>Do you dare to be late for work?</li>
            <li>They are used to earning much.</li>
            <li>He used to be fond of it.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Тебе нужно их слушать?",
              "Тебе не нужно было читать это всё.",
              "Им пришлось поверить тому, что им сказали.",
              "Ты смеешь опаздывать на работу?",
              "Они привыкли много зарабатывать.",
              "Раньше он этим увлекался.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Переведите на английский язык:</p>
          <ol>
            <li>Они привыкли много зарабатывать.</li>
            <li>Она, бывало, не занимала денег.</li>
            <li>Он когда-то этим увлекался.</li>
            <li>Она не осмеливалась выключить этот прибор.</li>
            <li>Он посмел опоздать?</li>
            <li>Они смели сказать им, чтобы они уходили.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "They are used to earning much.",
              "She didn’t use to borrow money.",
              "He used to be fond of it.",
              "She didn’t dare to switch off this appliance.",
              "Did he dare to be late?",
              "They dared to tell them to leave.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>В каждом предложении найдите ошибку:</p>
          <ol>
            <li>You needn’t have borrow so much money.</li>
            <li>Does he needs to know?</li>
            <li>He doesn’t dare to say that yesterday.</li>
            <li>Did he use go there?</li>
            <li>He didn’t used to work hard.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "You needn’t have borrowed so much money.",
              "Does he need to know?",
              "He didn’t dare to say that yesterday.",
              "Did he use to go there?",
              "He didn’t use to work hard.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <p>УДАЧИ!</p>
    </>
  );
}
