import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
import { MultipleChoice } from "@/components/common/MultipleChoice/MultipleChoice";
export function AdvancedLesson01Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА УРОКА 1</h2>
      <h3>A.</h3>
      <Group>
        <p>Переведите на русский язык:</p>
        <ol>
          <li>Which of you knows how to handle the problem?</li>
          <li>Yesterday we didn&apos;t have enough time to submit our applications.</li>
          <li>
            To be honest, I don&apos;t relish the prospect of spending two weeks in such a boring
            place.
          </li>
          <li>Everybody admires his flair for dealing with disabled children.</li>
          <li>Why do you insist on buying such expensive food?</li>
          <li>I am afraid the salary they offer is not commensurate with my experience.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Кто из вас знает, как справиться с этой проблемой?",
            "Вчера у нас не было достаточно времени, чтобы подать наши заявления.",
            "Честно говоря, меня не радует перспектива провести две недели в таком скучном месте.",
            "Все восхищаются его умением обращаться с детьми с инвалидностью.",
            "Почему ты настаиваешь на покупке такой дорогой еды?",
            "Боюсь, что зарплата, которую они предлагают, не соответствует моему опыту.",
          ]}
        />
      </Group>
      <h3>B.</h3>
      <Group>
        <p>Переведите на английский язык:</p>
        <ol>
          <li>Мы должны поздравить его с окончанием учебы.</li>
          <li>Мы освобождены от написания последнего теста.</li>
          <li>
            Он изучает историю (следует использовать слово <strong>read</strong>).
          </li>
          <li>Мягко говоря, ему нельзя доверять.</li>
          <li>Я не мог удержаться от слез, когда увидел маму через двадцать лет.</li>
          <li>Ты не должен избегать ответа на (этот) вопрос.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "We must congratulate him on graduating.",
            "We are exempt from writing the last test.",
            "He is reading history.",
            "To put it mildly, he can’t be trusted.",
            "I couldn’t help crying when I saw my mother after twenty years.",
            "You mustn’t avoid answering the question.",
          ]}
        />
      </Group>
      <h3>C.</h3>
      <Group>
        <p>Какой из ответов правильный:</p>
        <MultipleChoice
          items={[
            { prompt: "I won't let him ... .", options: ["a) go", "b) going", "c) to go"] },
            {
              prompt: "I don't mind ... .",
              options: ["a) to smoke", "b) smoking", "c) to smoking"],
            },
            {
              prompt: "What induced you ... such a thing?",
              options: ["a) to saying", "b) say", "c) to say"],
            },
            {
              prompt: "I'm bent on ... a writer.",
              options: ["a) becoming", "b) to become", "c) become"],
            },
          ]}
        />
        <HomeworkAnswers items={["a) go", "b) smoking", "c) to say", "a) becoming"]} />
      </Group>
      <p>Удачи!</p>
    </>
  );
}
