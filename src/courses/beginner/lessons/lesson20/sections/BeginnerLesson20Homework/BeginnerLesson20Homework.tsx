import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function BeginnerLesson20Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 20</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>
            <em>Переведите на русский язык:</em>
          </p>
          <ol>
            <li>Which of these pedestrians are witnesses?</li>
            <li>What news have you heard on the radio?</li>
            <li>Who drove fastest?</li>
            <li>I told them in vain that the seats were taken.</li>
            <li>The underground will take you to your destination most easily.</li>
            <li>Which spectacles are more modern, John’s or Nick’s?</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Кто из этих пешеходов свидетели?",
              "Какие новости ты услышал по радио?",
              "Кто ехал быстрее всех?",
              "Я напрасно говорил им, что места заняты.",
              "На метро Вы легче всего доберётесь до места назначения.",
              "Какие очки более современные: Джона или Ника?",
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
            <li>Мы путешествовали только самолётом.</li>
            <li>Какой из этих полицейских хуже всего регулировал уличное движение?</li>
            <li>Наш дом построен на опасном повороте (досл.: углу).</li>
            <li>С каким мужчиной ты разговаривала?</li>
            <li>Кто из Вас имел преимущество проезда?</li>
            <li>Кто из свидетелей помнит, когда это произошло?</li>
          </ol>
          <HomeworkAnswers
            items={[
              "We travelled only by plane.",
              "Which of these policemen directed the traffic worst?",
              "Our house is built on a dangerous corner.",
              "Which man were you talking to?",
              "Which of you had right of way?",
              "Which of the witnesses remembers when it happened?",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>
            <em>Исправьте ошибки в каждом из следующих предложений:</em>
          </p>
          <ol>
            <li>She buyed only necessary things.</li>
            <li>Who hit him most hard?</li>
            <li>Who of you has lost this time-table?</li>
            <li>How much is this scissors?</li>
            <li>Which are you reads?</li>
          </ol>
          <HomeworkAnswers
            items={[
              "She bought only necessary things.",
              "Who hit him hardest?",
              "Which of you has lost this time-table?",
              "How much are these scissors?",
              "Which are you reading?",
            ]}
          />
        </Group>
      </ExerciseSection>
      <p>
        <em>Желаем Вам удачи!</em>
      </p>
    </>
  );
}
