import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function IntermediateLesson13Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 13</h2>
      <ExerciseSection title="А.">
        <Group>
          <p>Переведите на русский:</p>
          <ol>
            <li>You may go after you have finished your work.</li>
            <li>She would have come but she hadn’t been allowed to.</li>
            <li>They had to leave in a hurry.</li>
            <li>You must not damage other people’s property.</li>
            <li>It may be necessary to build more factories.</li>
            <li>They ought to look after their children.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Ты можешь идти после того, как закончишь свою работу.",
              "Она бы пришла, но ей не разрешили.",
              "Им пришлось уехать в спешке.",
              "Нельзя портить чужую собственность.",
              "Возможно, будет необходимо построить больше фабрик.",
              "Им следует присматривать за своими детьми.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="В.">
        <Group>
          <p>Переведите на английский:</p>
          <ol>
            <li>В тот день ему разрешили с ней поговорить.</li>
            <li>Она сказала, что мне нельзя взять это с собой.</li>
            <li>Ты, должно быть, потерял его.</li>
            <li>Тебе придется вести машину медленно.</li>
            <li>Они обязаны присматривать за своими детьми.</li>
            <li>Возможно, будет необходимо построить больше фабрик.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "He was allowed to talk to her that day.",
              "She said that I was not allowed to take it with me.",
              "You must have lost it.",
              "You will have to drive slowly.",
              "They ought to look after their children.",
              "It may be necessary to build more factories.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="С.">
        <Group>
          <p>Найдите ошибку в каждом из следующих предложений:</p>
          <ol>
            <li>I must come back yesterday.</li>
            <li>He might go out last night.</li>
            <li>We shall must wait.</li>
            <li>They were not allowed to tell nobody.</li>
            <li>Will she be permited to do that?</li>
          </ol>
          <HomeworkAnswers
            items={[
              "I had to come back yesterday.",
              "He might have gone out last night.",
              "We shall have to wait.",
              "They were not allowed to tell anybody.",
              "Will she be permitted to do that?",
            ]}
          />
        </Group>
      </ExerciseSection>
      <p>УДАЧИ!</p>
    </>
  );
}
