import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function IntermediateLesson10Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 10</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Переведите на русский язык:</p>
          <ol>
            <li>You aren’t too tired, are you?</li>
            <li>Your income has risen considerably, hasn’t it?</li>
            <li>We need neither his advice nor his medicines.</li>
            <li>Is he dead? I’m afraid so.</li>
            <li>Are the shops closed? They seem to be so.</li>
            <li>Your father says it is too late, and so it is.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Ты не слишком устал, не так ли?",
              "Твой доход значительно вырос, не так ли?",
              "Нам не нужны ни его совет, ни его лекарства.",
              "Он мёртв? Боюсь, что да.",
              "Магазины закрыты? Похоже, что да.",
              "Твой отец говорит, что слишком поздно, и так оно и есть.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Переведите на английский язык:</p>
          <ol>
            <li>Он что-нибудь пропишет? Я думаю, да.</li>
            <li>Это ещё не повреждено, и я надеюсь, оно так и останется.</li>
            <li>Другие докеры также не могут это разгрузить.</li>
            <li>Они не уволят ни тебя, ни его.</li>
            <li>Ваш доход значительно вырос, не так ли?</li>
            <li>Это ещё не распродано, не так ли?</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Will he prescribe anything? I think so.",
              "It is not damaged yet, and I hope it will remain so.",
              "The other dockers can’t unload it either.",
              "They will dismiss neither you nor him.",
              "Your income has risen considerably, hasn’t it?",
              "It isn’t sold out yet, is it?",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>В каждом из данных предложений исправьте ошибку:</p>
          <ol>
            <li>We like neither him or her.</li>
            <li>Have they left? I think it.</li>
            <li>He is a painter, wasn’t he?</li>
            <li>That business is reasonable profitable.</li>
            <li>We cannot compete neither.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "We like neither him nor her.",
              "Have they left? I think so.",
              "He is a painter, isn’t he?",
              "That business is reasonably profitable.",
              "We cannot compete either.",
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
