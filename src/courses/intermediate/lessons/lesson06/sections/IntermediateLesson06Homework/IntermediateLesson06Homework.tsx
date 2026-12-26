import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function IntermediateLesson06Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 6</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Переведите на русский язык:</p>
          <ol>
            <li>There are ten million hungry people in that country.</li>
            <li>She has some eight hundred books.</li>
            <li>I saw that there were dozens of flies on the meat.</li>
            <li>He needs a team of strong horses to plough his fields.</li>
            <li>We went to a small ninety-seat cinema.</li>
            <li>What does a six-year-old child know of such things?</li>
          </ol>
          <HomeworkAnswers
            items={[
              "В той стране десять миллионов голодных людей.",
              "У неё около восьмисот книг.",
              "Я увидел, что на мясе были десятки мух.",
              "Ему нужна упряжка сильных лошадей, чтобы вспахать свои поля.",
              "Мы ходили в маленький кинотеатр на девяносто мест.",
              "Что шестилетний ребёнок знает о таких вещах?",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Переведите на английский язык:</p>
          <ol>
            <li>Как долго ты владеешь этим коммерческим предприятием?</li>
            <li>Они сожгли около сотни книг.</li>
            <li>Это открытие было сделано в Киеве несколько лет назад.</li>
            <li>Миллионы людей хотят покинуть (ту) страну.</li>
            <li>В школе мы видели шестилетнего мальчика.</li>
            <li>Много предметов мебели погибло во время пожара.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "How long have you owned this business?",
              "They burnt about a hundred books.",
              "This discovery was made in Kyiv a few years ago.",
              "Millions of people want to leave that country.",
              "At school we saw a six-year-old boy.",
              "Many pieces of furniture were lost in the fire.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>Найдите и исправьте ошибку в каждом из следующих предложений:</p>
          <ol>
            <li>May I have a gross pens, please?</li>
            <li>Five millions people live there.</li>
            <li>We saw a few dozen of birds.</li>
            <li>Hundreds planes were attacking.</li>
            <li>The three-men crew were ready for take-off.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "May I have a gross of pens, please?",
              "Five million people live there.",
              "We saw a few dozen birds.",
              "Hundreds of planes were attacking.",
              "The three-man crew were ready for take-off.",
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
