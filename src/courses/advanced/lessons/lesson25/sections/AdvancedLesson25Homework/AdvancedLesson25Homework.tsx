import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
export function AdvancedLesson25Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА УРОКА 25</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Переведите на русский язык:</p>
          <ol>
            <li>I think I can collect this bundle of laundry on my way back from work.</li>
            <li>The weather has brought swarms of flying insects which are tormenting us now.</li>
            <li>A bevy of beautiful girls will probably come to the party tonight.</li>
            <li>He didn't have the look of a man who was at a loss.</li>
            <li>I am supposed to take the minutes of our debate.</li>
            <li>
              He says he never feels exhausted en route and is always willing to get to know new
              people.
            </li>
          </ol>
          <HomeworkAnswers
            items={[
              "Думаю, я смогу забрать этот узел белья на обратном пути с работы.",
              "Погода принесла рои летающих насекомых, которые сейчас нас мучают.",
              "На вечеринку сегодня вечером, вероятно, придёт стайка красивых девушек.",
              "Он не был похож на человека, который растерялся.",
              "Я должен вести протокол наших дебатов.",
              "Он говорит, что никогда не чувствует усталости в пути и всегда готов знакомиться с новыми людьми.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>
            Переведите предложения на английский язык. Там, где это возможно, воспользуйтесь
            словами, с которыми Вы познакомились в этом уроке:
          </p>
          <ol>
            <li>Я не люблю с ней разговаривать, так как она задирает нос.</li>
            <li>Прах нашей мамы будет захоронен в ее семейном склепе.</li>
            <li>На обратном пути на остров мы заметили два больших косяка рыб.</li>
            <li>
              Мы должны получить до конца следующей недели еще одну партию образцов, если мы хотим,
              чтобы исследования были завершены в этом месяце.
            </li>
            <li>
              Теперь в результате экономического кризиса многие организации должны менять свою
              внутреннюю структуру.
            </li>
            <li>
              Ты, должно быть, спутал меня с одним из моих родственников, которые очень похожи на
              меня.
            </li>
          </ol>
          <HomeworkAnswers
            items={[
              "I don’t like talking to her because she gives herself airs.",
              "Our mother’s ashes will be buried in her family tomb.",
              "On the way back to the island we noticed two big shoals of fish.",
              "We must receive another batch of samples by the end of next week if we want the research to be completed this month.",
              "Now, as a result of the economic crisis, many organisations have to change their internal structure.",
              "You must have mistaken me for one of my relatives who look very much like me.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>Выберите правильный ответ:</p>
          <ol>
            <li>
              He is going to ______ to bring the project to completion.
              <br />
              a. great pains
              <br />
              b. to a great pain
              <br />
              c. to a pain
            </li>
            <li>
              A _____ is a place where something is made or where an industrial process is carried
              out.
              <br />
              a. work
              <br />
              b. works
              <br />
              c. working
            </li>
            <li>
              He saw a tuft of _____.
              <br />
              a. grass
              <br />
              b. banknotes
              <br />
              c. teacups
            </li>
            <li>
              That's a _____ of lies.
              <br />
              a. bundle
              <br />
              b. pack
              <br />
              c. range
            </li>
          </ol>
          <HomeworkAnswers items={["a. great pains", "b. works", "a. grass", "b. pack"]} />
        </Group>
      </ExerciseSection>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
