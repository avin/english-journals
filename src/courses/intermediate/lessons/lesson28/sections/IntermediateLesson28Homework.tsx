import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
export function IntermediateLesson28Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 28</h2>
      <Group>
        <p>
          <em>A. Переведите на русский язык:</em>
        </p>
        <ol>
          <li>The idea that this may not be the right job for you is not so strange.</li>
          <li>There is some doubt whether our neutrality can be maintained.</li>
          <li>I am afraid that his generosity has come to an end.</li>
          <li>It is good that he let you know.</li>
          <li>We thought it useful that we should stay a bit longer.</li>
          <li>Is this what you want to do for the rest of your life?</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Мысль о том, что эта работа, возможно, тебе не подходит, не так уж и странна.",
            "Есть некоторые сомнения, можно ли сохранить наш нейтралитет.",
            "Боюсь, что его щедрость подошла к концу.",
            "Хорошо, что он дал тебе знать.",
            "Мы сочли полезным остаться немного дольше.",
            "Это то, что ты хочешь делать всю оставшуюся жизнь?",
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>B. Переведите на английский язык:</em>
        </p>
        <ol>
          <li>То, что ты предлагаешь, вовсе не плохо.</li>
          <li>Факт, что наша страна нейтральна, ничего для них не значит.</li>
          <li>Он считал необходимым то, чтобы его речь была короткой.</li>
          <li>Я не сомневаюсь в ее откровенности.</li>
          <li>То, что ты называешь тщеславием, на самом деле является несмелостью.</li>
          <li>Интенсивность излучения выше, чем ты думаешь.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "What you suggest is not bad at all.",
            "The fact that our country is neutral means nothing to them.",
            "He thought it necessary that his speech should be short.",
            "I don’t doubt her frankness.",
            "What you call vanity is in fact shyness.",
            "The intensity of the radiation is higher than you think.",
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>C. Исправьте ошибки в каждом предложении:</em>
        </p>
        <ol>
          <li>Which you think is not true.</li>
          <li>His anxity surprised us.</li>
          <li>He is which he always wanted to be.</li>
          <li>His vainty is beyond words.</li>
          <li>The news what the plane had crashed was on the radio last night.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "What you think is not true.",
            "His anxiety surprised us.",
            "He is what he always wanted to be.",
            "His vanity is beyond words.",
            "The news that the plane had crashed was on the radio last night.",
          ]}
        />
      </Group>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
