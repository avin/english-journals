import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
export function AdvancedLesson31Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА УРОКА 31</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Переведите предложения на русский язык:</p>
          <ol>
            <li>
              No further social disturbances are expected unless the government fails to fulfil its
              promises.
            </li>
            <li>
              Access to these data is denied to anyone who is not the holder of such a magnetic
              card.
            </li>
            <li>Why did he say they would never give her their consent to marry this man?</li>
            <li>By the time you make up your mind, someone else will purchase the house.</li>
            <li>As a last resort I can turn for information and help to my ex-wife.</li>
            <li>I was overcome with joy when I saw hope surge up in him.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Дальнейших общественных беспорядков не ожидается, если только правительство не нарушит своих обещаний.",
              "Доступ к этим данным закрыт для любого, кто не является владельцем такой магнитной карты.",
              "Почему он сказал, что они никогда не дадут ей согласия на брак с этим мужчиной?",
              "К тому времени, когда ты примешь решение, дом купит кто-то другой.",
              "В крайнем случае я могу обратиться за информацией и помощью к своей бывшей жене.",
              "Меня охватила радость, когда я увидел, как в нём вспыхнула надежда.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Переведите предложения на английский язык:</p>
          <ol>
            <li>Считается, что это лекарство самое лучшее при таком недомогании.</li>
            <li>Говорят, что некоторое сокращение персонала в предприятии будет неизбежным.</li>
            <li>Всем нам было интересно, тяжело ли он ранен.</li>
            <li>Никто не предполагал, что они примут окончательное решение только завтра.</li>
            <li>Не мечтай, а берись за работу.</li>
            <li>Твои шансы сдать экзамены минимальны.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "This medicine is considered to be the best for such an ailment.",
              "Some reduction of staff in the company is said to be unavoidable.",
              "We all wondered whether he was seriously injured.",
              "Nobody supposed that they would make the final decision only tomorrow.",
              "Don’t daydream; get down to work.",
              "Your chances of passing the exams are minimal.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>Правильно объедините части предложений:</p>
          <ol>
            <li>She has been</li>
            <li>They said they’d</li>
            <li>Whenever you’re in</li>
            <li>When the document has been drawn up</li>
          </ol>
          <ol type="a">
            <li>it must be submitted.</li>
            <li>granted a scholarship.</li>
            <li>join us soon.</li>
            <li>doubt turn to me.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "She has been granted a scholarship.",
              "They said they’d join us soon.",
              "Whenever you’re in doubt turn to me.",
              "When the document has been drawn up it must be submitted.",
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
