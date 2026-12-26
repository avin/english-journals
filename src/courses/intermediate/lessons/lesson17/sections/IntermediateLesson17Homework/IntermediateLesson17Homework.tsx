import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function IntermediateLesson17Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА 17</h2>
      <Group>
        <p>
          <em>A. Переведите на русский язык:</em>
        </p>
        <ol>
          <li>The critic said he would not review the play.</li>
          <li>He would get up before everybody else.</li>
          <li>He is looking forward to meeting his relatives.</li>
          <li>You are quite right; you shouldn’t reveal it to them.</li>
          <li>A doctor will have to be sent for.</li>
          <li>Will you be kind enough to explain that to me?</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Критик сказал, что не будет рецензировать эту пьесу.",
            "Он, бывало, вставал раньше всех остальных.",
            "Он с нетерпением ждёт встречи со своими родственниками.",
            "Ты совершенно прав; тебе не следует открывать им это.",
            "Придётся послать за врачом.",
            "Не будете ли Вы так добры объяснить мне это?",
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>B. Переведите на английский язык:</em>
        </p>
        <ol>
          <li>Они привыкли каждый вечер читать детям сказки.</li>
          <li>Это письмо доверили его жене.</li>
          <li>Его всегда считали их приятелем.</li>
          <li>Я попросил их остаться подольше, но они не захотели.</li>
          <li>Говорили об их путешествии.</li>
          <li>Вам подходит в субботу вечером?</li>
        </ol>
        <HomeworkAnswers
          items={[
            "They are used to reading fairy tales to the children every evening.",
            "His wife was entrusted with this letter.",
            "He has always been considered their friend.",
            "I asked them to stay longer, but they didn’t want to.",
            "Their journey was talked about.",
            "Does Saturday evening suit you?",
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>C. В каждом из следующих предложений есть ошибка. Найдите её и исправьте:</em>
        </p>
        <ol>
          <li>We asked them to come, but they wanted not.</li>
          <li>He was dedicated the book.</li>
          <li>I happen to meet her in the market square yesterday.</li>
          <li>They said it suited them very good.</li>
          <li>We were refered to somebody else.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "We asked them to come, but they didn’t want to.",
            "The book was dedicated to him.",
            "I happened to meet her in the market square yesterday.",
            "They said it suited them very well.",
            "We were referred to somebody else.",
          ]}
        />
      </Group>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
