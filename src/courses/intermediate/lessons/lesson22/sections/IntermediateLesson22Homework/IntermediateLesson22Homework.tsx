import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function IntermediateLesson22Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 22</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Переведите предложения на русский язык:</p>
          <ol>
            <li>Helping those starving people is a rewarding job.</li>
            <li>I suppose we will all be affected by it.</li>
            <li>We can imagine how they must be feeling now.</li>
            <li>He damaged his car leaving his parking space.</li>
            <li>The rising rate of interest is worrying us.</li>
            <li>She is thinking of leaving her husband.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Помогать тем голодающим людям - благодарная работа.",
              "Я полагаю, это затронет нас всех.",
              "Мы можем представить, что они, должно быть, сейчас чувствуют.",
              "Он повредил свою машину, выезжая со стоянки.",
              "Растущая процентная ставка беспокоит нас.",
              "Она думает о том, чтобы уйти от мужа.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Переведите предложения на английский язык:</p>
          <ol>
            <li>Те люди боятся наступающей зимы.</li>
            <li>Она любит те старомодные лампы для чтения.</li>
            <li>Три дня у них не было никакой воды для питья.</li>
            <li>Этот священник уже слушал исповеди в семь часов утра.</li>
            <li>Мы считаем, что надо послать за врачом.</li>
            <li>Я хочу кофе без молока.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Those people are afraid of the coming winter.",
              "She likes those old-fashioned reading-lamps.",
              "They had no drinking-water for three days.",
              "This priest was already hearing confessions at seven o’clock in the morning.",
              "We think that a doctor should be sent for.",
              "I want coffee without milk.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>Исправьте ошибку в каждом английском предложении:</p>
          <ol>
            <li>She is hating to get up early.</li>
            <li>I am hearing that he has been disinherited.</li>
            <li>He is knowing the answer.</li>
            <li>I haven’t heard some further news.</li>
            <li>On my way home I saw a plane was crashing into a field.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "She hates getting up early.",
              "I hear that he has been disinherited.",
              "He knows the answer.",
              "I haven’t heard any further news.",
              "On my way home I saw a plane crashing into a field.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <p>
        <i>УДАЧИ!</i>
      </p>
    </>
  );
}
