import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function IntermediateLesson21Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 21</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Переведите предложения на русский язык:</p>
          <ol>
            <li>They live a stone’s throw from the railway station.</li>
            <li>For the fog to disappear there will have to be more wind.</li>
            <li>She watches television until it is time for her to go to bed.</li>
            <li>They stood enjoying the beauty of their garden for a moment.</li>
            <li>We sat in silence when the door was thrown open.</li>
            <li>I understand that this loss is hard to bear.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Они живут в двух шагах от железнодорожной станции.",
              "Чтобы туман рассеялся, понадобится более сильный ветер.",
              "Она смотрит телевизор, пока ей не придёт время ложиться спать.",
              "Какое-то мгновение они стояли, наслаждаясь красотой своего сада.",
              "Мы сидели молча, когда дверь распахнулась.",
              "Я понимаю, что эту потерю тяжело перенести.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Переведите предложения на английский язык:</p>
          <ol>
            <li>Кому это принадлежит?</li>
            <li>
              Для неё было невозможно работать в двух местах. (досл.: Это было невозможным для неё
              работать в двух местах.)
            </li>
            <li>Это будет хорошая возможность для Вас, чтобы остаться с нами.</li>
            <li>Он прервал меня, чтобы задать вопрос.</li>
            <li>Мы проводим весь отпуск в Испании.</li>
            <li>Она с нетерпением ждала, чтобы вернулся её сын.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Who does this belong to?",
              "It was impossible for her to work in two places.",
              "It will be a good opportunity for you to stay with us.",
              "He interrupted me to ask a question.",
              "We spend our whole holiday in Spain.",
              "She was longing for her son to return.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>Исправьте ошибку в каждом английском предложении:</p>
          <ol>
            <li>I am knowing that you don’t want my friendship.</li>
            <li>We sat to smoke all night.</li>
            <li>How much land do they posess?</li>
            <li>It’s to late for you to buy it now.</li>
            <li>That bag is containing potatoes.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "I know that you don’t want my friendship.",
              "We sat smoking all night.",
              "How much land do they possess?",
              "It’s too late for you to buy it now.",
              "That bag contains potatoes.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <p>
        <em>УДАЧИ!</em>
      </p>
    </>
  );
}
