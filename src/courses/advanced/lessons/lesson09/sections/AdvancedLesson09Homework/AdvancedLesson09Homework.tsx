import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
export function AdvancedLesson09Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 9</h2>
      <h3>A.</h3>
      <Group>
        <p>Переведите предложения на русский язык:</p>
        <ol>
          <li>You must know that your words are getting across.</li>
          <li>Are you going to get away during the Christmas holidays?</li>
          <li>There have been a few burglaries at our house since we moved here last month.</li>
          <li>He grabbed the jewels and got away.</li>
          <li>I have enough money to get by.</li>
          <li>The fashion magazine shows what sophisticated women should wear this summer.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Ты должен знать, что твои слова доходят до людей.",
            "Ты собираешься уехать на рождественские каникулы?",
            "С тех пор как мы переехали сюда в прошлом месяце, в нашем доме было несколько краж со взломом.",
            "Он схватил драгоценности и скрылся.",
            "У меня достаточно денег, чтобы прожить.",
            "Журнал мод показывает, что следует носить этим летом утончённым женщинам.",
          ]}
        />
      </Group>
      <h3>B.</h3>
      <Group>
        <p>
          Переведите предложения на английский язык, используя в каждом из них подходящий phrasal
          verb:
        </p>
        <ol>
          <li>Я знаю, к чему ты клонишь, и ты прав.</li>
          <li>Не ешь так много, так как ты не влезешь в свою одежду.</li>
          <li>Я должен с этим покончить.</li>
          <li>Целый день я пытаюсь ему дозвониться.</li>
          <li>Встретимся сегодня утром, чтобы об этом поговорить.</li>
          <li>Я чувствую себя лучше, но по-прежнему мне больно глотать.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "I know what you’re getting at, and you are right.",
            "Don’t eat so much, as you won’t get into your clothes.",
            "I must get it over with.",
            "I’ve been trying to get through to him all day.",
            "Let’s get together this morning to talk about it.",
            "I’m getting better, but it still hurts to swallow.",
          ]}
        />
      </Group>
      <h3>C.</h3>
      <Group>
        <p>Какие глаголы имеют одинаковые значения? Переведите их на русский язык:</p>
        <p>1. get at — a. get away</p>
        <p>2. get off — b. get along</p>
        <p>3. get on — c. get across</p>
        <p>4. get over — d. drive at</p>
        <HomeworkAnswers
          items={[
            "1d. get at = drive at - клонить к чему-то",
            "2a. get off = get away - убежать, вырваться",
            "3b. get on = get along - ладить, справляться",
            "4c. get over = get across - донести, передать (мысль)",
          ]}
        />
      </Group>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
