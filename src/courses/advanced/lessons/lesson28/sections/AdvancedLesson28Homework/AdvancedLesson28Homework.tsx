import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
export function AdvancedLesson28Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА УРОКА 28</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>Переведите предложения на русский язык:</p>
          <ol>
            <li>
              The property shall be handed over to the local community immediately after I die.
            </li>
            <li>
              According to one of the student hostel rules no visitors shall be allowed in after ten
              p.m. unless in an emergency.
            </li>
            <li>They refused to give the names of persons suspected of extortion.</li>
            <li>Soon two years will have passed since she was killed in a plane crash.</li>
            <li>How much money do we need to raise to bail them out?</li>
            <li>They are the sort of criminals who have no right to apply for parole.</li>
          </ol>
          <HomeworkAnswers
            items={[
              "Собственность должна быть передана местной общине сразу же после моей смерти.",
              "Согласно одному из правил студенческого общежития, посетители не допускаются после десяти вечера, кроме экстренных случаев.",
              "Они отказались назвать имена людей, подозреваемых в вымогательстве.",
              "Скоро исполнится два года, как она погибла в авиакатастрофе.",
              "Сколько денег нам нужно собрать, чтобы внести за них залог?",
              "Это такие преступники, которые не имеют права просить о досрочном освобождении.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>
            Переведите предложения на английский язык. Там, где это возможно, используйте слова, с
            которыми Вы познакомились в последних уроках:
          </p>
          <ol>
            <li>С тех пор как они пришли к власти, преступность резко снизилась.</li>
            <li>Становится все более пасмурно. Наверное, будет дождь.</li>
            <li>
              Условия публикации этой книги таковы, что она не будет содержать описаний насилия.
            </li>
            <li>Прежде чем его арестуют, он обманет многих людей и обворует много домов.</li>
            <li>Мы заплатим этот налог до конца следующего месяца.</li>
            <li>
              Хотя у них и много проблем, требующих решения, они не сдались и по-прежнему стараются
              склонить нас к своим планам.
            </li>
          </ol>
          <HomeworkAnswers
            items={[
              "Since they came to power, the crime rate has dropped sharply.",
              "It’s getting cloudier and cloudier. It’s probably going to rain.",
              "The conditions of publication of this book are that it shall contain no descriptions of violence.",
              "By the time he is arrested, he will have deceived many people and burgled many houses.",
              "We will have paid this tax by the end of next month.",
              "Although they have many problems to solve, they have not given up and are still trying to win us over to their plans.",
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="C.">
        <Group>
          <p>Выберите правильный ответ:</p>
          <ol>
            <li>
              _____ I bring you a cup of tea?
              <br />
              a. Shall
              <br />
              b. Will
              <br />
              c. Have
            </li>
            <li>
              В формулировке школьного правила:
              <br />
              There _____ be no racial discrimination in this school.
              <br />
              a. shall
              <br />
              b. will
              <br />
              c. ought
            </li>
            <li>
              By the time he _____, we'll have finished the work.
              <br />
              a. will protest
              <br />
              b. shall protest
              <br />
              c. protests
            </li>
            <li>
              This time next year we _____ together for a year.
              <br />
              a. have been
              <br />
              b. are
              <br />
              c. will have been
            </li>
          </ol>
          <HomeworkAnswers items={["a. Shall", "a. shall", "c. protests", "c. will have been"]} />
        </Group>
      </ExerciseSection>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
