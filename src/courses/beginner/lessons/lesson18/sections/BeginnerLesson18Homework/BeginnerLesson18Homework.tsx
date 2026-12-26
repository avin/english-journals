import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function BeginnerLesson18Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 18</h2>
      <ExerciseSection title="А.">
        <Group>
          <p>
            <em>Переведите на русский язык:</em>
          </p>
          <ol>
            <li>Are these houses to let?</li>
            <li>It can be ironed easily.</li>
            <li>She was offered a cheap fridge.</li>
            <li>I can’t find the mop anywhere.</li>
            <li>We were shown a fast car.</li>
            <li>They left earlier.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Эти дома сдаются?",
              "Это можно легко погладить.",
              "Ей предложили дешёвый холодильник.",
              "Я нигде не могу найти швабру.",
              "Нам показали быструю машину.",
              "Они ушли раньше.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="Б.">
        <Group>
          <p>
            <em>Переведите на английский язык:</em>
          </p>
          <ol>
            <li>Песня была спета прекрасно.</li>
            <li>Я где-то это оставил.</li>
            <li>Нам предоставлена большая скидка.</li>
            <li>Она работала тяжелее всего.</li>
            <li>Он не любит её меньше.</li>
            <li>Ему обещана более высокая зарплата.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "The song was sung beautifully.",
              "I have left it somewhere.",
              "We have been given a large discount.",
              "She worked hardest.",
              "He doesn’t love her less.",
              "He has been promised a higher salary.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="В.">
        <Group>
          <p>
            <em>Найдите и исправьте ошибку в каждом предложении:</em>
          </p>
          <ol>
            <li>She were given a radio.</li>
            <li>We will go more early.</li>
            <li>I haven’t seen it somewhere.</li>
            <li>It is usualy out of order.</li>
            <li>He bought it most cheap.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "She was given a radio.",
              "We will go earlier.",
              "I haven’t seen it anywhere.",
              "It is usually out of order.",
              "He bought it cheapest.",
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
