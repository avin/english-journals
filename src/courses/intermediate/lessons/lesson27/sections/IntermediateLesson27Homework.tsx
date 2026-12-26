import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
export function IntermediateLesson27Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 27</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Переведите на русский язык:</p>
          <ol>
            <li>I will help you provided you stop criticizing me.</li>
            <li>He waited till after dark so that he wouldn’t be seen.</li>
            <li>Then he died, so his book was never finished.</li>
            <li>It seemed as though they would never stop asking questions.</li>
            <li>Though it was still dark, many people had got up already.</li>
            <li>It was a far larger amount of money than I expected.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Я помогу тебе при условии, что ты перестанешь меня критиковать.",
              "Он подождал, пока не стемнело, чтобы его не увидели.",
              "Потом он умер, поэтому его книга так и не была закончена.",
              "Казалось, будто они никогда не перестанут задавать вопросы.",
              "Хотя было ещё темно, многие люди уже встали.",
              "Это была намного бо́льшая сумма денег, чем я ожидал.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Переведите на английский язык:</p>
          <ol>
            <li>
              По мере того, как они богатели (to grow rich), они приобретали (досл.: имели) все
              больше друзей.
            </li>
            <li>Он звонит мне так часто, как это возможно.</li>
            <li>Эта деревня не так спокойна, как когда-то.</li>
            <li>Она добрая, хоть и немного тщеславна.</li>
            <li>Насколько мы знаем, проблем больше не было.</li>
            <li>Мы сделали работу так, как нас научили ее делать.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "As they grew richer, they had more and more friends.",
              "He phones me as often as possible.",
              "This village is not as quiet as it used to be.",
              "She is kind, though a little vain.",
              "As far as we know, there were no more problems.",
              "We did the work as we had been taught to do it.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>Исправьте ошибки в каждом английском предложении:</p>
          <ol>
            <li>Take some money with you unless you should need it.</li>
            <li>If it will rain, we’ll stay at home.</li>
            <li>He was such tired that he fell asleep immediately.</li>
            <li>It’s more expensive as you think.</li>
            <li>He would do it if he knows how.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Take some money with you in case you should need it.",
              "If it rains, we’ll stay at home.",
              "He was so tired that he fell asleep immediately.",
              "It’s more expensive than you think.",
              "He would do it if he knew how.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <p>
        <em>Успехов!</em>
      </p>
    </>
  );
}
