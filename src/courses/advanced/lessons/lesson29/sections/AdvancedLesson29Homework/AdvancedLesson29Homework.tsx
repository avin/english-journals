import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
export function AdvancedLesson29Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА УРОКА 29</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Переведите предложения на русский язык:</p>
          <ol>
            <li>
              When he was introduced to me many years ago, I didn't know I was talking to a future
              Nobel Prize winner.
            </li>
            <li>
              If you don't have the shelves fixed in the pantry this week, we'll have no room to
              store our home-made wine.
            </li>
            <li>
              The check-ups carried out twice this month indicate that the patient's diet should be
              more nutritious.
            </li>
            <li>He tore his brand-new pants when he was on a trip in the countryside.</li>
            <li>How long does it take to get by subway from this part of the city to that one?</li>
            <li>
              You look real young for your age. What's your recipe for keeping fit and healthy?
            </li>
          </ol>
          <HomeworkAnswers
            items={[
              "Когда его представили мне много лет назад, я не знал, что разговариваю с будущим лауреатом Нобелевской премии.",
              "Если ты не отдашь полки в кладовой в ремонт на этой неделе, нам негде будет хранить наше домашнее вино.",
              "Обследования, проведённые дважды в этом месяце, показывают, что рацион пациента должен быть более питательным.",
              "Он порвал свои совершенно новые брюки, когда был в поездке за городом.",
              "Сколько времени нужно, чтобы доехать на метро из этой части города до той?",
              "Ты выглядишь очень молодо для своего возраста. Каков твой рецепт сохранения формы и здоровья?",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>
            Переведите предложения на английский язык. Там, где это возможно, используйте слова, с
            которыми познакомились в этом уроке:
          </p>
          <ol>
            <li>
              Мы надеемся, что ни одно поражение не отобьет желания к продолжению этих научных
              исследований.
            </li>
            <li>В свободное время я очень люблю заниматься мелким ремонтом.</li>
            <li>
              Сосуды, которые были использованы в эксперименте, не были достаточно хорошо
              простерилизованы.
            </li>
            <li>
              У них как раз закончились подгузники. Следующая поставка будет на следующей неделе.
            </li>
            <li>
              Вы должны прочесть эту книгу с десятой страницы по сто десятую, даже если будете
              вынуждены отказаться от похода в кино.
            </li>
            <li>
              Все ученики этой школы собираются на этой неделе остаться дома, чтобы выразить протест
              против того, как с ними обращаются учителя.
            </li>
          </ol>
          <HomeworkAnswers
            items={[
              "We hope that no failure will discourage anyone from continuing this scientific research.",
              "In my free time I love doing minor repairs.",
              "The vessels used in the experiment had not been sterilized well enough.",
              "They have just run out of diapers. The next delivery will be next week.",
              "You must read this book from page ten through page one hundred ten, even if you have to give up going to the movies.",
              "All the students of this school are going to stay home this week to protest the way the teachers treat them.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>В приведенные ниже предложения следует вставить одно из следующих слов:</p>
          <p>a. cookies　b. fall　c. garbage collectors　d. intersection　e. freeway　f. meet</p>
          <ol>
            <li>What is the speed limit on this _____?</li>
            <li>The prime minister is scheduled to _____ with the president in two days' time.</li>
            <li>I baked a batch of chocolate chip _____.</li>
            <li>In _____ I enjoy going to the mountains.</li>
            <li>The trash will soon be removed by _____.</li>
            <li>
              After reaching the first _____ you need to turn right. Then follow the signs
              carefully.
            </li>
          </ol>
          <HomeworkAnswers
            items={[
              "e. freeway",
              "f. meet",
              "a. cookies",
              "b. fall",
              "c. garbage collectors",
              "d. intersection",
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
