import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
export function AdvancedLesson22Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА УРОКА 22</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Переведите предложения на русский язык:</p>
          <ol>
            <li>
              There was a good deal of snow inside the house owing to the fact that John had left
              the door open.
            </li>
            <li>
              Yesterday our Parliament decided to definitely break off diplomatic relations with
              that country.
            </li>
            <li>She told her boyfriend to completely shave off his beard.</li>
            <li>
              The fact that you haven't gained these qualifications yet doesn't mean you can't be a
              teacher of English.
            </li>
            <li>
              The fact that she doesn't like being spoken to like that doesn't surprise anybody.
            </li>
            <li>He is renowned for his inventions throughout the country.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "В доме было довольно много снега из-за того, что Джон оставил дверь открытой.",
              "Вчера наш парламент решил окончательно разорвать дипломатические отношения с той страной.",
              "Она велела своему парню полностью сбрить бороду.",
              "То, что ты ещё не получил этой квалификации, не означает, что ты не можешь быть учителем английского языка.",
              "То, что ей не нравится, когда с ней так разговаривают, никого не удивляет.",
              "Он известен своими изобретениями по всей стране.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>
            Переведите предложения на английский язык. Там, где это возможно, используйте слова и
            грамматические конструкции, с которыми Вы познакомились в последних уроках:
          </p>
          <ol>
            <li>
              То, что она не написала тебе ни одного письма за два месяца, не означает, что она
              занята (досл.: в заботах).
            </li>
            <li>
              Я не думаю, что его идея заключается в том, чтобы захватить их врасплох или испугать.
            </li>
            <li>Кто отвечает за то, что мост обвалился под тяжестью нескольких грузовиков?</li>
            <li>
              Ни один из двух полицейских не обратил внимание на то, что у преступников не было
              оружия.
            </li>
            <li>Я уже два часа пытаюсь понять, как я должен это сделать.</li>
            <li>
              Почему он не может удержаться, чтобы не делать такие пренебрежительные замечания?
            </li>
          </ol>
          <HomeworkAnswers
            items={[
              "The fact that she hasn’t written you a single letter for two months doesn’t mean that she is busy.",
              "I don’t think his idea is to catch them by surprise or to frighten them.",
              "Who is responsible for the fact that the bridge collapsed under the weight of several lorries?",
              "Neither of the two policemen paid attention to the fact that the criminals had no weapons.",
              "I’ve been trying to understand how to do it for two hours.",
              "Why can’t he refrain from making such disparaging remarks?",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>Правильно объедините части предложений:</p>
          <ol>
            <li>The fact that she is pretty</li>
            <li>I don't want to</li>
            <li>He nervously</li>
            <li>I paid no attention to the fact</li>
          </ol>
          <ol type="a">
            <li>really visit him.</li>
            <li>is indisputable.</li>
            <li>that she was wearing a mini-skirt.</li>
            <li>began to explain his plan.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "The fact that she is pretty is indisputable.",
              "I don’t want to really visit him.",
              "He nervously began to explain his plan.",
              "I paid no attention to the fact that she was wearing a mini-skirt.",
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
