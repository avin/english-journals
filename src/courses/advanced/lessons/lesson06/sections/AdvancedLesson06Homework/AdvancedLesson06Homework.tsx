import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
export function AdvancedLesson06Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА УРОКА 6</h2>
      <h3>A.</h3>
      <Group>
        <p>Переведите на русский язык:</p>
        <ol>
          <li>How many fits have you had since I last examined you?</li>
          <li>I haven&apos;t got the slightest idea how to handle this problem.</li>
          <li>You cannot remain here any longer because you are exposed to their attack.</li>
          <li>You oughtn&apos;t to look down on them only because they are illiterate.</li>
          <li>
            Is it true that more and more women want to have their babies by natural childbirth?
          </li>
          <li>I&apos;m addicted to nicotine.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Сколько приступов у Вас было с тех пор, как я осматривал Вас в последний раз?",
            "Я не имею ни малейшего представления, как справиться с этой проблемой.",
            "Вы не можете здесь больше оставаться, потому что подвергаетесь опасности их нападения.",
            "Тебе не следует смотреть на них свысока только потому, что они неграмотные.",
            "Правда ли, что всё больше женщин хотят рожать естественным путём?",
            "У меня никотиновая зависимость.",
          ]}
        />
      </Group>
      <h3>B.</h3>
      <Group>
        <p>Переведите на английский язык:</p>
        <ol>
          <li>
            Я никогда не завтракаю. <em>(не используйте глагол to eat)</em>
          </li>
          <li>Ваша жена попала в аварию. Она и сейчас в больнице.</li>
          <li>
            Только половина этих детей умеет читать и писать.{" "}
            <em>(не используйте глаголов to write и to read)</em>
          </li>
          <li>Я еще не видел такой странной рекламы (телевизионной).</li>
          <li>Сколько времени тебе понадобится для получения степени магистра?</li>
          <li>Не считаешь ли ты, что по телевидению идет слишком много рекламы?</li>
        </ol>
        <HomeworkAnswers
          items={[
            "I never have breakfast.",
            "Your wife has had an accident. She is still in hospital.",
            "Only half of these children are literate.",
            "I have never seen such a strange commercial before.",
            "How long will it take you to get a master’s degree?",
            "Don’t you think there is too much advertising on television?",
          ]}
        />
      </Group>
      <h3>C.</h3>
      <Group>
        <p>
          Какие из приведенных существительных представлены во множественном числе? Подчеркните их:
        </p>
        <ol>
          <li>medium</li>
          <li>phenomena</li>
          <li>criterion</li>
          <li>theses</li>
          <li>crisis</li>
        </ol>
        <HomeworkAnswers
          items={["phenomena (ед. число - phenomenon)", "theses (ед. число - thesis)"]}
        />
      </Group>
    </>
  );
}
