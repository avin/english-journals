import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function IntermediateLesson18Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА 18</h2>
      <Group>
        <p>
          <em>A. Переведите на русский язык:</em>
        </p>
        <ol>
          <li>No notice was taken of the others.</li>
          <li>She will be made fun of at the office.</li>
          <li>The child will be taken good care of.</li>
          <li>A time-table was hung on the door.</li>
          <li>What’s the use of writing it again?</li>
          <li>I don’t care if it will be performed.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "На остальных не обратили внимания.",
            "Над ней будут смеяться в офисе.",
            "О ребёнке будут хорошо заботиться.",
            "На дверь повесили расписание.",
            "Какой смысл писать это снова?",
            "Мне всё равно, будут ли это исполнять.",
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>B. Переведите на английский язык:</em>
        </p>
        <ol>
          <li>Это уже требовали?</li>
          <li>На это не обращают внимания.</li>
          <li>За (тем) домом построен какой-то сарай.</li>
          <li>Я думала, что (этот) продавец проследит за этим.</li>
          <li>Ты ошибаешься: он не является автором этого романа.</li>
          <li>Кто поджёг этот дом?</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Has it already been demanded?",
            "No attention is paid to it.",
            "Some kind of shed has been built behind the house.",
            "I thought that the shop assistant would see to it.",
            "You are mistaken: he is not the author of this novel.",
            "Who set fire to this house?",
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>C. Исправьте ошибки в следующих предложениях:</em>
        </p>
        <ol>
          <li>What has been found fault?</li>
          <li>They haven’t took notice of it.</li>
          <li>The table was put a book on.</li>
          <li>She has layed claim to her husband’s money.</li>
          <li>No attention was paid their behaviour.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "What has been found fault with?",
            "They haven’t taken notice of it.",
            "A book was put on the table.",
            "She has laid claim to her husband’s money.",
            "No attention was paid to their behaviour.",
          ]}
        />
      </Group>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
