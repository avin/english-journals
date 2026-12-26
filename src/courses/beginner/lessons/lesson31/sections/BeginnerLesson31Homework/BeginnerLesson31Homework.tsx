import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function BeginnerLesson31Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА 31</h2>
      <Group>
        <p>
          <strong>A.</strong> <em>Переведите на русский язык:</em>
        </p>
        <ol>
          <li>These matters have to be decided by the navy.</li>
          <li>The planes are armed with nuclear weapons.</li>
          <li>The incident was hardly noticed.</li>
          <li>There are complaints about our naval planes.</li>
          <li>The allies agreed on the use of the atomic bomb.</li>
          <li>Are trenches still used in modern wars?</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Эти вопросы должны решаться военно-морским флотом.",
            "Самолёты вооружены ядерным оружием.",
            "Инцидент почти не заметили.",
            "Есть жалобы на наши военно-морские самолёты.",
            "Союзники договорились об использовании атомной бомбы.",
            "Окопы всё ещё используются в современных войнах?",
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>B.</strong> <em>Переведите на английский язык:</em>
        </p>
        <ol>
          <li>Даже гражданское население присоединилось к борьбе.</li>
          <li>Нас обстреляли.</li>
          <li>Враг сдался после долгого боя.</li>
          <li>Это не имеет значения.</li>
          <li>Самолеты тяжело вооружены.</li>
          <li>Мир - идея абстрактная.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Even the civilian population joined the struggle.",
            "We were shot at.",
            "The enemy surrendered after a long battle.",
            "It doesn’t matter.",
            "The planes are heavily armed.",
            "Peace is an abstract idea.",
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>C.</strong> <em>Исправьте ошибки в каждом из следующих предложений:</em>
        </p>
        <ol>
          <li>The tables’s legs are too long.</li>
          <li>They have their owns.</li>
          <li>We had three hour’s rest.</li>
          <li>She has three one.</li>
          <li>This is a peacefull village.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "The tables’ legs are too long.",
            "They have their own.",
            "We had three hours’ rest.",
            "She has three.",
            "This is a peaceful village.",
          ]}
        />
      </Group>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
