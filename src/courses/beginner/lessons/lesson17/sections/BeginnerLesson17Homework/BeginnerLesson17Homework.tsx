import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function BeginnerLesson17Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 17</h2>
      <ExerciseSection title="А.">
        <Group>
          <p>
            <em>Переведите на русский язык:</em>
          </p>
          <ol>
            <li>We fully support him.</li>
            <li>The work is done easily.</li>
            <li>There isn’t anything to deliver.</li>
            <li>The books were wrapped.</li>
            <li>A large discount was given.</li>
            <li>Are all customers served nicely?</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Мы полностью его поддерживаем.",
              "Работа делается легко.",
              "Нечего доставлять.",
              "Книги были завёрнуты.",
              "Была предоставлена большая скидка.",
              "Всех ли покупателей хорошо обслуживают?",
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
            <li>Мы охотно Вам поможем.</li>
            <li>Сведения сдаются еженедельно.</li>
            <li>В этом магазине едва ли есть тележки для покупок.</li>
            <li>Мы обращаемся за той же самой работой.</li>
            <li>День был удивительно солнечным.</li>
            <li>Она была дорого одета.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "We will gladly help you.",
              "The information is handed in weekly.",
              "There are hardly any trolleys in this shop.",
              "We are applying for the same job.",
              "The day was surprisingly sunny.",
              "She was expensively dressed.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="В.">
        <Group>
          <p>
            <em>Исправьте ошибки в каждом предложении:</em>
          </p>
          <ol>
            <li>I haven’t saw anybody.</li>
            <li>Their wages is raising.</li>
            <li>The employes were fired.</li>
            <li>There are something I want to show you.</li>
            <li>It is reduced yesterday.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "I haven’t seen anybody.",
              "Their wages are rising.",
              "The employees were fired.",
              "There is something I want to show you.",
              "It was reduced yesterday.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <p>Удачи!</p>
    </>
  );
}
