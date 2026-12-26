import { Group } from "@/components/common/Group/Group";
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
      </Group>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
