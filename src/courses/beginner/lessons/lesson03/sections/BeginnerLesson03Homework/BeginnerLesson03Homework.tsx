import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function BeginnerLesson03Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 3</h2>
      <p>После выполнения сверьтесь с ответами под каждым заданием.</p>
      <ExerciseSection title="A.">
        <Group>
          <p>
            <em>Переведите на русский язык:</em>
          </p>
          <ol>
            <li>I think he wants to take a through train.</li>
            <li>The girl looks at the house behind the church.</li>
            <li>Where is his white clock? Where is her mother?</li>
            <li>Do seven girls want to have a good time in the evening?</li>
            <li>The big car goes five times through the town.</li>
            <li>Does the boy look for his new bicycle?</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Я думаю, он хочет поехать прямым поездом.",
              "Девочка смотрит на дом за церковью.",
              "Где его белые часы? Где её мать?",
              "Хотят ли семь девочек хорошо провести время вечером?",
              "Большая машина пять раз проезжает через город.",
              "Ищет ли мальчик свой новый велосипед?",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>
            <em>Переведите на английский язык:</em>
          </p>
          <ol>
            <li>Я думаю, что он хочет жить в приятном городе.</li>
            <li>Куда идут ребята вечером?</li>
            <li>Она просит свою мать пойти на прогулку.</li>
            <li>Некоторые часы не на красном столе.</li>
            <li>Не ждет ли она Петю часто за белым столом?</li>
            <li>Часто ли они ходят в (эту) церковь пешком?</li>
          </ol>
          <HomeworkAnswers
            items={[
              "I think he wants to live in a nice town.",
              "Where do the boys go in the evening?",
              "She asks her mother to go for a walk.",
              "Some clocks are not on the red table.",
              "Doesn’t she often wait for Pete at the white table?",
              "Do they often go to the church on foot?",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>
            <em>Исправьте ошибки в следующих предложениях:</em>
          </p>
          <ol>
            <li>We often is in a nice and big town.</li>
            <li>Where does he wants to live in her hotel?</li>
            <li>I go to a nice restaurant in afternoon.</li>
            <li>We also is not in her big house.</li>
            <li>He often want to go by bus.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "We are often in a nice and big town.",
              "Where does he want to live in her hotel?",
              "I go to a nice restaurant in the afternoon.",
              "We also are not in her big house.",
              "He often wants to go by bus.",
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
