import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function IntermediateLesson12Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 12</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Переведите на русский язык:</p>
          <ol>
            <li>I feel none the better after sleeping so long.</li>
            <li>One who doesn’t like other people cannot like himself.</li>
            <li>I haven’t been able to find this street.</li>
            <li>She says she has paid, but she hasn’t.</li>
            <li>I could have heard it if I had turned on my radio earlier.</li>
            <li>None of the witnesses knew which direction he had come from.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Мне нисколько не лучше после такого долгого сна.",
              "Тот, кому не нравятся другие люди, не может нравиться самому себе.",
              "Я не смог найти эту улицу.",
              "Она говорит, что заплатила, но она не заплатила.",
              "Я мог бы это услышать, если бы включил своё радио раньше.",
              "Никто из свидетелей не знал, с какой стороны он пришёл.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Переведите на английский:</p>
          <ol>
            <li>Ни одна из этих программ не актуальна.</li>
            <li>Она из тех, кто хорошо водит машину.</li>
            <li>Можешь идти, если вернешься до одиннадцати.</li>
            <li>Папа сказал, что он может играть на полчаса дольше.</li>
            <li>Я не смог услышать музыку, потому что они продолжают разговаривать.</li>
            <li>В тот жаркий день нам разрешили пойти поплавать.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "None of these programmes is topical.",
              "She is one of those who drive well.",
              "You may go if you are back before eleven.",
              "Dad said that he could play for half an hour longer.",
              "I couldn’t hear the music because they kept talking.",
              "We were allowed to go swimming on that hot day.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>В каждом из следующих предложений найдите и исправьте ошибку:</p>
          <ol>
            <li>We need sugar, but there is none too many of it.</li>
            <li>You have seen it yesterday.</li>
            <li>Neither of these seven people earn enough.</li>
            <li>Cans she read this signature?</li>
            <li>You could have teached me if you had wanted to.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "We need sugar, but there is none too much of it.",
              "You saw it yesterday.",
              "None of these seven people earns enough.",
              "Can she read this signature?",
              "You could have taught me if you had wanted to.",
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
