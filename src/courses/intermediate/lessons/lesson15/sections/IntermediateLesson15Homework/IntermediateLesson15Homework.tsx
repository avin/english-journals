import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function IntermediateLesson15Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА 15</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Переведите на русский язык:</p>
          <ol>
            <li>Will they forget it? I hope not.</li>
            <li>Who delivered this merchandise?</li>
            <li>Not until yesterday did she tell me the news.</li>
            <li>How am I to do all that in one hour?</li>
            <li>I will have him return it.</li>
            <li>He will have his car repaired.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Они это забудут? Надеюсь, что нет.",
              "Кто доставил этот товар?",
              "Только вчера она сообщила мне эту новость.",
              "Как мне сделать всё это за один час?",
              "Я заставлю его вернуть это.",
              "Ему отремонтируют машину.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Переведите на английский язык:</p>
          <ol>
            <li>Вы должны атаковать их подводные лодки.</li>
            <li>В котором часу они должны встретиться?</li>
            <li>Он отдаст эти деньги? -Боюсь, что нет.</li>
            <li>Только после того, как я объяснил это два раза, он понял.</li>
            <li>Вчера я попросил это проверить.</li>
            <li>Кто это принес?</li>
          </ol>
          <HomeworkAnswers
            items={[
              "You are to attack their submarines.",
              "At what time are they to meet?",
              "Will he give the money back? - I’m afraid not.",
              "Not until I had explained it twice did he understand.",
              "Yesterday I had it checked.",
              "Who brought this?",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>Исправьте ошибки в каждом из предложений:</p>
          <ol>
            <li>Is all the money gone? I don’t hope.</li>
            <li>We don’t can wait for it.</li>
            <li>Who did told you that?</li>
            <li>Hardly we had sat down when he rose again.</li>
            <li>We shall have it destroing.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Is all the money gone? I hope not.",
              "We can’t wait for it.",
              "Who told you that?",
              "Hardly had we sat down when he rose again.",
              "We shall have it destroyed.",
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
