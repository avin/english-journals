import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
import { MultipleChoice } from "@/components/common/MultipleChoice/MultipleChoice";
export function AdvancedLesson20Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА УРОКА 20</h2>
      <h3>A.</h3>
      <Group>
        <p>
          <em>Переведите предложения на русский язык:</em>
        </p>
        <ol>
          <li>I detest talking to him because he is always arguing for the sake of arguing.</li>
          <li>Do you want us to work separately or in conjunction?</li>
          <li>In the event of local military conflicts our lives will be in peril.</li>
          <li>
            I have no doubts that this analysis should not be applied in reference to such a big
            group of people.
          </li>
          <li>If you happen to have some time to spare, please, trim the grass in the garden.</li>
          <li>Did he say we should take two changes of thermal underwear?</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Я терпеть не могу с ним разговаривать, потому что он всегда спорит ради спора.",
            "Вы хотите, чтобы мы работали по отдельности или совместно?",
            "В случае местных военных конфликтов наши жизни будут в опасности.",
            "Я не сомневаюсь, что этот анализ не следует применять к такой большой группе людей.",
            "Если у тебя вдруг найдётся свободное время, подстриги, пожалуйста, траву в саду.",
            "Он сказал, что мы должны взять две смены тёплого белья?",
          ]}
        />
      </Group>
      <h3>B.</h3>
      <Group>
        <p>
          <em>Переведите предложения на английский язык:</em>
        </p>
        <ol>
          <li>На основании того, что он был иностранцем, никто не верил ему и не хотел помочь.</li>
          <li>Ради своих родителей я не хочу с ним ссориться.</li>
          <li>
            На основании того, что нам было сказано, мы пришли к выводу, что он не может руководить
            нашим проектом.
          </li>
          <li>На него всегда можно положиться. Он еще никого не подвел.</li>
          <li>Они целый день обходились без воды.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "On the grounds that he was a foreigner, nobody believed him or wanted to help.",
            "For my parents’ sake I don’t want to quarrel with him.",
            "On the basis of what we had been told, we came to the conclusion that he couldn’t manage our project.",
            "You can always rely on him. He has never let anyone down.",
            "They did without water all day.",
          ]}
        />
      </Group>
      <h3>C.</h3>
      <Group>
        <p>
          <em>Дайте правильный ответ:</em>
        </p>
        <MultipleChoice
          items={[
            { prompt: "It wasn't in accordance _______ our law.", options: ["a. to", "b. with"] },
            {
              prompt: "I am in complete agreement _______ my parents.",
              options: ["a. with", "b. of"],
            },
            { prompt: "They are _______ peril of losing their jobs.", options: ["a. in", "b. at"] },
            { prompt: "She did it in obedience _______ our wishes.", options: ["a. to", "b. of"] },
            { prompt: "He spoke _______ behalf of the committee.", options: ["a. in", "b. on"] },
          ]}
        />
        <HomeworkAnswers items={["b. with", "a. with", "a. in", "a. to", "b. on"]} />
      </Group>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
