import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function BeginnerLesson29Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА 29</h2>
      <Group>
        <p>
          <strong>A.</strong> <em>Переведите на русский язык:</em>
        </p>
        <ol>
          <li>Leaping over a chair, the burglar ran out of the house.</li>
          <li>Dialling his number, I forgot what I wanted to say.</li>
          <li>Describing the robbery, I saw the policeman didn’t believe me.</li>
          <li>Being digital, the watch had a display.</li>
          <li>My holidays will start in a fortnight.</li>
          <li>On that occasion his presence was necessary.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Перепрыгнув через стул, взломщик выбежал из дома.",
            "Набирая его номер, я забыл, что хотел сказать.",
            "Описывая ограбление, я видел, что полицейский мне не верит.",
            "Так как часы были цифровыми, у них был дисплей.",
            "Мой отпуск начнётся через две недели.",
            "В том случае его присутствие было необходимо.",
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>B.</strong> <em>Переведите на английский язык:</em>
        </p>
        <ol>
          <li>Я закончил письмо и пошёл спать.</li>
          <li>Будучи голодным, я хотел сначала позавтракать.</li>
          <li>Время от времени он опаздывал.</li>
          <li>Слыша самолёт, я не могла его увидеть.</li>
          <li>Послезавтра будет мой день рождения.</li>
          <li>Часы пробили двенадцать, когда они показались.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Having finished the letter, I went to bed.",
            "Being hungry, I wanted to have breakfast first.",
            "From time to time he was late.",
            "Hearing the plane, I could not see it.",
            "The day after tomorrow will be my birthday.",
            "The clock struck twelve when they appeared.",
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>C.</strong> <em>Исправьте ошибку в каждом из предложений:</em>
        </p>
        <ol>
          <li>I was permitted going.</li>
          <li>Did you enjoy your holydays?</li>
          <li>She has returned yesterday.</li>
          <li>On what ocasion was that?</li>
          <li>The clock was strikeing.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "I was permitted to go.",
            "Did you enjoy your holidays?",
            "She returned yesterday.",
            "On what occasion was that?",
            "The clock was striking.",
          ]}
        />
      </Group>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
