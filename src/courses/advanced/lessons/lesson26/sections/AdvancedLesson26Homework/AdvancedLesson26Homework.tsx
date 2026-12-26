import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
export function AdvancedLesson26Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА УРОКА 26</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Переведите предложения на русский язык:</p>
          <ol>
            <li>A sudden change in diet may cause stomach upsets.</li>
            <li>
              None of the notaries public I know has witnessed the signing of these documents.
            </li>
            <li>You can recognize forget-me-nots by their tiny blue flowers.</li>
            <li>In heavy industry another 800 lay-offs were announced last week.</li>
            <li>We are about to invest large sums overseas.</li>
            <li>
              Though now under control, cholera is still one of the most debilitating illnesses.
            </li>
          </ol>
          <HomeworkAnswers
            items={[
              "Внезапное изменение в питании может вызвать расстройство желудка.",
              "Ни один из нотариусов, которых я знаю, не засвидетельствовал подписание этих документов.",
              "Незабудки можно узнать по их крошечным голубым цветкам.",
              "На прошлой неделе в тяжёлой промышленности было объявлено ещё о 800 увольнениях.",
              "Мы собираемся вложить крупные суммы за границей.",
              "Хотя холера сейчас находится под контролем, она по-прежнему одна из самых изнурительных болезней.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>
            Переведите предложения на английский язык. Там, где это возможно, используйте слова, с
            которыми вы познакомились в последних уроках:
          </p>
          <ol>
            <li>Много генеральных прокуроров в этой стране содействовали укреплению закона.</li>
            <li>Зятья, как правило, не любят своих тещ.</li>
            <li>Дети и взрослые играли вчера на площадке для игр.</li>
            <li>Ни один из пешеходов не остановился и не оказал раненому мужчине первой помощи.</li>
            <li>Эти сорта кофе дороже тех, которые продаются в супермаркете.</li>
            <li>
              Едва ли возможно поверить в то, что его поведение представляло опасность для его
              коллег.
            </li>
          </ol>
          <HomeworkAnswers
            items={[
              "Many attorneys general in this country have contributed to strengthening the law.",
              "Sons-in-law, as a rule, don’t like their mothers-in-law.",
              "Children and grown-ups were playing in the playground yesterday.",
              "None of the passers-by stopped and gave first aid to the wounded man.",
              "These coffees are more expensive than those sold in the supermarket.",
              "It is hardly possible to believe that his behaviour posed a danger to his colleagues.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>Выберите правильный ответ:</p>
          <ol>
            <li>
              I love _____.
              <br />
              a. forget-me-nots
              <br />
              b. forget-me-not
            </li>
            <li>
              How many _____ were there nearby?
              <br />
              a. passer-bys
              <br />
              b. passers-by
            </li>
            <li>
              How many _____ witnessed the accident?
              <br />
              a. grown-ups
              <br />
              b. growns-up
            </li>
            <li>
              She is one of the best _____.
              <br />
              a. mothers-in-law
              <br />
              b. mother-in-laws
            </li>
          </ol>
          <HomeworkAnswers
            items={["a. forget-me-nots", "b. passers-by", "a. grown-ups", "a. mothers-in-law"]}
          />
        </Group>
      </ExerciseSection>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
