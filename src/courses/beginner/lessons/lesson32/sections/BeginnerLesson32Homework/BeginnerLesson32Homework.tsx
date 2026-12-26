import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function BeginnerLesson32Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА 32</h2>
      <Group>
        <p>
          <strong>A.</strong> <em>Переведите на русский язык:</em>
        </p>
        <ol>
          <li>The target being destroyed, the planes returned.</li>
          <li>The tank being damaged, we could not use it.</li>
          <li>If our allies have enough planes, they will give us some.</li>
          <li>Many people say that space travel is too expensive.</li>
          <li>It is useless to attack a tank with rifles.</li>
          <li>People who sell weapons can be found anywhere.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Когда цель была уничтожена, самолёты вернулись.",
            "Так как танк был повреждён, мы не могли его использовать.",
            "Если у наших союзников достаточно самолётов, они дадут нам несколько.",
            "Многие люди говорят, что космические путешествия слишком дорогие.",
            "Бесполезно атаковать танк с винтовками.",
            "Людей, которые продают оружие, можно найти везде.",
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>B.</strong> <em>Переведите на английский язык:</em>
        </p>
        <ol>
          <li>Эти атаки подводных лодок - дело неотложное.</li>
          <li>Поскольку самолеты военно-морского флота бронированные, их трудно подбить.</li>
          <li>Танки нашей армии сыграли решающую роль в той битве.</li>
          <li>Каждый знает, что их самолеты самые лучшие.</li>
          <li>Много судов не досчитались в шестичасовой морской битве.</li>
          <li>Из всех фактов эти самые невероятные.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "These submarine attacks are an urgent matter.",
            "The navy’s planes being armoured, it is difficult to shoot them down.",
            "Our army’s tanks played a decisive role in that battle.",
            "Everyone knows that their planes are the best.",
            "Many ships were lost in the six-hour naval battle.",
            "Of all the facts these are the most incredible.",
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>C.</strong> <em>Исправьте ошибки в каждом из следующих предложений:</em>
        </p>
        <ol>
          <li>Theirs are good, but our are the fastest.</li>
          <li>The rifles you bought last week are Spain.</li>
          <li>We will have to defensive.</li>
          <li>How much aircraft were lost?</li>
          <li>What time will they take of?</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Theirs are good, but ours are the fastest.",
            "The rifles you bought last week are Spanish.",
            "We will have to defend ourselves.",
            "How many aircraft were lost?",
            "What time will they take off?",
          ]}
        />
      </Group>
      <p>
        <em>
          <strong>Поздравляем с окончанием курса и желаем Вам удачи!</strong>
        </em>
      </p>
    </>
  );
}
