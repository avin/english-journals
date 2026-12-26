import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
export function AdvancedLesson27Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА УРОКА 27</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Переведите предложения на русский язык:</p>
          <ol>
            <li>I was discharged from hospital last week but my leg is still aching.</li>
            <li>
              I think I am gradually forgetting everything I learned in your country many years ago
              when I was searching for the criminal who had assassinated your Prime Minister.
            </li>
            <li>
              Whether I'll be carrying on with the experiments this time next year or not still
              remains an open question.
            </li>
            <li>
              I'll be discussing the issues with the Prime Minister tomorrow, and then I'll try to
              clear up all your doubts.
            </li>
            <li>
              He has vanished into thin air and there's no chance of getting in touch with him.
            </li>
            <li>
              Cut it out! You have no commitments which could keep you from handling the problem.
            </li>
          </ol>
          <HomeworkAnswers
            items={[
              "Меня выписали из больницы на прошлой неделе, но нога всё ещё болит.",
              "Думаю, я постепенно забываю всё, что узнал в вашей стране много лет назад, когда искал преступника, который убил вашего премьер-министра.",
              "Буду ли я продолжать эксперименты в это же время в следующем году или нет, по-прежнему остаётся открытым вопросом.",
              "Завтра я буду обсуждать эти вопросы с премьер-министром, а затем постараюсь развеять все ваши сомнения.",
              "Он бесследно исчез, и нет никакой возможности связаться с ним.",
              "Прекрати! У тебя нет обязательств, которые могли бы помешать тебе заняться этой проблемой.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>
            Переведите предложения на английский язык. Там, где это возможно, используйте слова, с
            которыми Вы познакомились в этом уроке:
          </p>
          <ol>
            <li>Я не прибавил в весе с тех пор, как взвешивался три месяца назад.</li>
            <li>
              Я чувствую, что следует вызвать врача, меня тошнит, у меня болит грудь, и я не могу
              дышать.
            </li>
            <li>Правда ли это, что завтра ты будешь разговаривать с Принцем Уэльским?</li>
            <li>
              Надеемся, что он будет играть в самом последнем спектакле этого выдающегося
              драматурга.
            </li>
            <li>Он беззаботный человек. Он бросил школу и не хочет иметь постоянную работу.</li>
            <li>
              Я сыт по горло этими книжными червями. Они не могут предложить ничего интересного.
            </li>
          </ol>
          <HomeworkAnswers
            items={[
              "I haven’t put on weight since I weighed myself three months ago.",
              "I feel that a doctor should be called: I feel sick, my chest hurts and I can’t breathe.",
              "Is it true that you’ll be talking to the Prince of Wales tomorrow?",
              "We hope that he will be acting in the latest play by this outstanding playwright.",
              "He is a carefree person. He dropped out of school and doesn’t want to have a steady job.",
              "I’m fed up with these bookworms. They can’t offer anything interesting.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>Выберите подходящий вариант; в некоторых предложениях возможны оба:</p>
          <ol>
            <li>
              He is being _____.
              <br />
              a. tired
              <br />
              b. silly
            </li>
            <li>
              Will you _____, please?
              <br />
              a. write about that
              <br />
              b. be writing about that
            </li>
            <li>
              Tomorrow at nine o'clock I _____ an international conference.
              <br />
              a. will be opening
              <br />
              b. will open
            </li>
            <li>
              Our children _____ very naughty today.
              <br />
              a. are
              <br />
              b. are being
            </li>
          </ol>
          <HomeworkAnswers
            items={[
              "b. silly",
              "a. write about that",
              "a. will be opening / b. will open (возможны оба варианта)",
              "a. are / b. are being (возможны оба варианта)",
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
