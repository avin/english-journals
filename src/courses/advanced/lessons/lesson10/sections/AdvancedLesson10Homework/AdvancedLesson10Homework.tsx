import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
export function AdvancedLesson10Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 10</h2>
      <h3>A.</h3>
      <Group>
        <p>Переведите предложения на русский язык:</p>
        <ol>
          <li>The accident happened at the junction of Leicester Road and York Street.</li>
          <li>To my surprise he turned out to be an old friend of my parents&apos;.</li>
          <li>He was only slightly injured.</li>
          <li>I have a vague memory of visiting this place once as a child.</li>
          <li>You should have swerved off the road.</li>
          <li>There isn&apos;t any money left.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Авария произошла на перекрёстке Лестер-роуд и Йорк-стрит.",
            "К моему удивлению, он оказался старым другом моих родителей.",
            "Он был лишь легко ранен.",
            "Я смутно помню, как однажды был в этом месте ребёнком.",
            "Тебе следовало свернуть с дороги.",
            "Денег не осталось.",
          ]}
        />
      </Group>
      <h3>B.</h3>
      <Group>
        <p>Переведите предложения на английский язык:</p>
        <ol>
          <li>Нынешней зимой не будет снега.</li>
          <li>Должен быть способ схватить его.</li>
          <li>Эта подводная лодка атаковала наш корабль и потопила (уничтожила) его.</li>
          <li>Он часто рассказывает отвратительные истории о своих соседях.</li>
          <li>Знаешь ли ты, что Том снова поссорился со своей женой?</li>
          <li>Должно быть, кто-то был в твоей комнате, когда я разговаривал с тобой.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "There will be no snow this winter.",
            "There must be a way to catch him.",
            "This submarine attacked our ship and destroyed it.",
            "He often tells disgusting stories about his neighbours.",
            "Do you know that Tom has quarrelled with his wife again?",
            "There must have been someone in your room when I was talking to you.",
          ]}
        />
      </Group>
      <h3>C.</h3>
      <Group>
        <p>Исправьте ошибки в каждом предложении:</p>
        <ol>
          <li>There is going to rain today.</li>
          <li>If only there were more sunny day!</li>
          <li>Will be anyone to represent your company at the meeting?</li>
          <li>There will be my birthday in two days.</li>
          <li>There a computer is in the room.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "It is going to rain today.",
            "If only there were more sunny days!",
            "Will there be anyone to represent your company at the meeting?",
            "It will be my birthday in two days.",
            "There is a computer in the room.",
          ]}
        />
      </Group>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
