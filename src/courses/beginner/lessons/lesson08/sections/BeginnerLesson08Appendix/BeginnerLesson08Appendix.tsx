import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";

export function BeginnerLesson08Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 8</h2>
      <Group>
        <p>
          8.1. Образование формы множественного числа некоторых существительных происходит не по
          правилам:
        </p>
        <p>
          m<u>a</u>n - m<u>e</u>n<br />
          wom<u>a</u>n - wom<u>e</u>n
        </p>
        <p>
          <strong>People</strong> в значении «люди» употребляется с глаголом во множественном числе;
          для одного человека используется <strong>person</strong>.
        </p>
        <TransExercise
          direction="en-ru"
          items={[{ en: "These **people are** tall.", ru: "Эти люди высокие." }]}
        />
      </Group>
      <Group>
        <p>8.2. Степени сравнения некоторых коротких прилагательных:</p>
        <table>
          <tbody>
            <tr>
              <td>
                fast
                <br />
                быстрый
              </td>
              <td>
                fast<u>er</u>
                <br />
                быстрее
              </td>
              <td>
                the fast<u>est</u>
                <br />
                самый быстрый
              </td>
            </tr>
            <tr>
              <td>
                big
                <br />
                большой
              </td>
              <td>
                bigg<u>er</u>
                <br />
                больше
              </td>
              <td>
                the bigg<u>est</u>
                <br />
                самый большой
              </td>
            </tr>
          </tbody>
        </table>
      </Group>
      <Group>
        <p>8.3. Три основные формы некоторых неправильных глаголов:</p>
        <table>
          <thead>
            <tr>
              <th>неопределенная форма</th>
              <th>простое прошедшее время</th>
              <th>причастие прошедшего времени</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>to take</td>
              <td>took</td>
              <td>taken</td>
            </tr>
            <tr>
              <td>to come</td>
              <td>came</td>
              <td>come</td>
            </tr>
            <tr>
              <td>to put</td>
              <td>put</td>
              <td>put</td>
            </tr>
            <tr>
              <td>to make</td>
              <td>made</td>
              <td>made</td>
            </tr>
            <tr>
              <td>to cut</td>
              <td>cut</td>
              <td>cut</td>
            </tr>
            <tr>
              <td>to shine</td>
              <td>shone</td>
              <td>shone</td>
            </tr>
          </tbody>
        </table>
      </Group>
      <Group>
        <p>8.4. Числительные, обозначающие десятки:</p>
        <p>
          ten　twenty　thirty
          <br />
          forty　fifty　sixty
          <br />
          seventy　eighty　ninety
        </p>
      </Group>
      <p>
        8.5. Модальный глагол <strong>must</strong> не изменяется по лицам и не имеет форм
        инфинитива, прошедшего времени и причастия.
      </p>
      <Group>
        <p>
          8.6. Настоящее завершенное время образуется с помощью глагола <strong>to have</strong>,
          изменяющегося по лицам, и смыслового глагола в форме причастия прошедшего времени.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "She **has come** home.",
              ru: "Она *пришла* домой. (*Она уже дома.*)",
            },
          ]}
        />
      </Group>
    </>
  );
}
