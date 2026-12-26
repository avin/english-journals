import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function BeginnerLesson15Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА 15</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>
            <em>Переведите на русский язык:</em>
          </p>
          <ol>
            <li>There were more changes than ever.</li>
            <li>Is it easier to rise early?</li>
            <li>The strangest things happen.</li>
            <li>What do you do during the breaks?</li>
            <li>I remember her sad loss.</li>
            <li>Are these grapes sweeter?</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Перемен было больше, чем когда-либо.",
              "Легче ли вставать рано?",
              "Случаются самые странные вещи.",
              "Что ты делаешь во время перерывов?",
              "Я помню её печальную утрату.",
              "Этот виноград слаще?",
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
            <li>У них самые тяжёлые стулья.</li>
            <li>Моя комната такая же тёмная, как и его.</li>
            <li>Мы живём на самой широкой улице.</li>
            <li>Я была тогда у мясника.</li>
            <li>В библиотеке недостаточно книг.</li>
            <li>Он потратил час на собрание.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "They have the heaviest chairs.",
              "My room is as dark as his.",
              "We live in the widest street.",
              "I was at the butcher’s then.",
              "There are not enough books in the library.",
              "He spent an hour on the meeting.",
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
            <li>The grocer’s is my brother.</li>
            <li>They enjoied the sunrise.</li>
            <li>Is he more rich than you?</li>
            <li>She visitted us.</li>
            <li>These grapes are fresher then those.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "The grocer is my brother.",
              "They enjoyed the sunrise.",
              "Is he richer than you?",
              "She visited us.",
              "These grapes are fresher than those.",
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
