import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function IntermediateLesson11Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 11</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Переведите на русский язык:</p>
          <ol>
            <li>Here are two books. You can take either.</li>
            <li>Each passenger’s luggage was checked.</li>
            <li>That’s all the better for our business.</li>
            <li>All the stations interrupted their broadcasts to bring the news of his death.</li>
            <li>We are disappointed in every respect.</li>
            <li>There are fields on either side of the country road.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Вот две книги. Ты можешь взять любую.",
              "Багаж каждого пассажира был проверен.",
              "Тем лучше для нашего бизнеса.",
              "Все станции прервали свои передачи, чтобы сообщить новость о его смерти.",
              "Мы разочарованы во всех отношениях.",
              "По обе стороны просёлочной дороги находятся поля.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Переведите на английский язык:</p>
          <ol>
            <li>У Вас есть полное право удивляться.</li>
            <li>Любой дом на этой улице имеет сад.</li>
            <li>Каждый из нас хочет Вам что-нибудь дать.</li>
            <li>У него есть все причины, чтобы заказать эту программу.</li>
            <li>Все радиоприемники в этом магазине высочайшего качества.</li>
            <li>И Анна, и Ольга уехали в Англию.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "You have every right to be surprised.",
              "Every house in this street has a garden.",
              "Each of us wants to give you something.",
              "He has every reason to order this programme.",
              "All the radios in this shop are of the highest quality.",
              "Both Anna and Olga have left for England.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>Найдите и исправьте ошибку в каждом из следующих предложений:</p>
          <ol>
            <li>All of people want to be happy.</li>
            <li>We go there each days.</li>
            <li>This set is no longer for sale. Neither has that one.</li>
            <li>Either of those five people will be asked to help.</li>
            <li>It weared out soon.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "All people want to be happy.",
              "We go there each day.",
              "This set is no longer for sale. Neither is that one.",
              "Any of those five people will be asked to help.",
              "It wore out soon.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <p>
        <em>Успехов!</em>
      </p>
    </>
  );
}
