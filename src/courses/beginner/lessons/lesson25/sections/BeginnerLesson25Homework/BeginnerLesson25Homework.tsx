import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function BeginnerLesson25Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА 25</h2>
      <Group>
        <p>
          <strong>A.</strong> <em>Переведите на русский язык:</em>
        </p>
        <ol>
          <li>We have harvested all our corn, except the rye.</li>
          <li>Are the cattle still grazing?</li>
          <li>If you use good seed, these fields will yield a good crop.</li>
          <li>Rodents eat much of the stored corn.</li>
          <li>Without fertilizer the crop will fail.</li>
          <li>The dairy makes butter and cheese.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Мы собрали всё наше зерно, кроме ржи.",
            "Скот всё ещё пасётся?",
            "Если ты используешь хорошие семена, эти поля дадут хороший урожай.",
            "Грызуны съедают много хранящегося зерна.",
            "Без удобрений урожай погибнет.",
            "Молочный завод производит масло и сыр.",
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>B.</strong> <em>Переведите на английский язык:</em>
        </p>
        <ol>
          <li>Смешанное хозяйство здесь невыгодно.</li>
          <li>На следующей неделе мы будем стричь овец.</li>
          <li>Мы не можем взяться только за выращивание пшеницы.</li>
          <li>Ты всегда мне говоришь, что я должен делать!</li>
          <li>Мы посадили достаточно картофеля?</li>
          <li>Вороны - вредные птицы.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Mixed farming is not profitable here.",
            "Next week we will shear the sheep.",
            "We cannot go in for growing wheat only.",
            "You are always telling me what I have to do!",
            "Have we planted enough potatoes?",
            "Crows are harmful birds.",
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>C.</strong> <em>Исправьте ошибку в каждом из следующих предложений:</em>
        </p>
        <ol>
          <li>Are they enjoying themself?</li>
          <li>The corn has dryd.</li>
          <li>We have shore the sheep.</li>
          <li>These fields are fertil.</li>
          <li>We have taken the milk to the dairy yesterday.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Are they enjoying themselves?",
            "The corn has dried.",
            "We have shorn the sheep.",
            "These fields are fertile.",
            "We took the milk to the dairy yesterday.",
          ]}
        />
      </Group>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
