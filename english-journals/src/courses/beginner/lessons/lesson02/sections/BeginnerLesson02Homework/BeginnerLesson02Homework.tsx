import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";

export function BeginnerLesson02Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 2</h2>
      <p>
        Выполните приведенные ниже задания и вышлите их на проверку. Рекомендации по поводу
        выполнения и отправки работ Вы найдёте в конце данной тетради.
      </p>
      <ExerciseSection title="А.">
        <Group>
          <p>
            <em>Переведите на русский язык:</em>
          </p>
          <ol>
            <li>He is near the railway station.</li>
            <li>No, he has to go by bus.</li>
            <li>The driver waits for Peter.</li>
            <li>He also likes to speak to Mary.</li>
            <li>There’s a good restaurant in the hotel.</li>
            <li>He enters the room. It has two windows.</li>
            <li>I often visit the restaurant in the evening. I like it.</li>
            <li>He often goes to the church.</li>
            <li>The boy gets a bad bicycle.</li>
            <li>Yes, it is a good railway station.</li>
          </ol>
        </Group>
      </ExerciseSection>
      <ExerciseSection title="В.">
        <Group>
          <p>
            <em>Переведите на английский язык:</em>
          </p>
          <ol>
            <li>Она часто ходит вечером в ресторан.</li>
            <li>Мы смотрим на два красных здания.</li>
            <li>Я люблю посещать торговую улицу.</li>
            <li>(Эта) Комната должна иметь окно.</li>
            <li>(Эта) Фабрика не возле офиса.</li>
            <li>Вы открываете (это) белое окно и смотрите на (этих) двух мальчиков.</li>
            <li>Я знаю (эти) машины на (этой) улице. Они имеют белые двери.</li>
            <li>На (той) красной фабрике есть офис.</li>
            <li>Они получают два велосипеда и едут к (тому) жилому дому.</li>
          </ol>
        </Group>
      </ExerciseSection>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
