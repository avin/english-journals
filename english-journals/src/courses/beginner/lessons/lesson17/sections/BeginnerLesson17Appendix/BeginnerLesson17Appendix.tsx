import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";

export function BeginnerLesson17Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 17</h2>
      <Group>
        <p>17.1. Конструкция страдательного залога:</p>
        <p>
          <strong>форма to be + причастие прошедшего времени смыслового глагола.</strong>
        </p>
        <p>
          Вспомогательный глагол <strong>to be</strong> означает здесь <em>есть, был, стал</em> в
          зависимости от времени, в котором происходит действие.
        </p>
        <p>
          Прямое дополнение (объект действия - Од) предложения действительного залога становится
          подлежащим предложения страдательного залога.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "Someone gives me the book.", ru: "Кто-то даёт мне книгу." },
            { en: "The book is given to me.", ru: "Книга даётся мне." },
          ]}
        />
      </Group>
      <Group>
        <p>
          17.2. Существительным, стоящим во множественном числе, в предложении соответствует форма
          глагола <strong>to be</strong> во множественном числе, например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "The surroundings are beautiful.", ru: "Окрестности прекрасны." },
            { en: "Oats are cheap.", ru: "Овес дешевый." },
            { en: "Our wages are rising.", ru: "Наши зарплаты повышаются." },
          ]}
        />
      </Group>
      <p>
        17.3. Неопределённое местоимение <strong>some</strong> обычно употребляется в утвердительных
        предложениях. В вопросительных и отрицательных предложениях чаще всего употребляется{" "}
        <strong>any</strong>. <strong>Not any</strong> в предложении заменяется словом{" "}
        <strong>no</strong>.
      </p>
      <p>17.4. Прилагательное в английском языке является неизменяемой частью речи.</p>
      <Group>
        <p>
          17.5. Наречие - это неизменяемая часть речи, которая отвечает на вопросы{" "}
          <em>где? когда? куда? откуда? почему? зачем? и как?</em>; в предложении относится к
          глаголу, причастию, прилагательному, наречию; многие наречия образуются путем добавления суффикса{" "}
          <strong>-ly</strong> к прилагательному, существительному, причастию.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "We can do it easily.", ru: "Мы можем легко делать это." },
            { en: "She sings beautifully.", ru: "Она красиво поет." },
            { en: "They were coming daily.", ru: "Они приходили ежедневно." },
          ]}
        />
      </Group>
      <p>
        17.6. Неопределенное местоимение <strong>somebody</strong> обычно употребляется в утвердительных
        предложениях; <strong>anybody</strong> — в вопросительных и отрицательных;{" "}
        <strong>not anybody</strong> в предложении часто заменяется словом <strong>nobody</strong>.
      </p>
      <p>
        17.7. Неопределенное местоимение <strong>something</strong> обычно употребляется в утвердительных
        предложениях; <strong>anything</strong> — в вопросительных и отрицательных;{" "}
        <strong>not anything</strong> в предложении часто заменяется словом <strong>nothing</strong>
        .
      </p>
      <Group>
        <p>
          17.8. При образовании наречий от других частей речи происходит ряд изменений на письме:
        </p>
        <p>
          full — fully
          <br />
          simple — simply
          <br />
          day — daily
          <br />
          true — truly
          <br />
          easy — easily
        </p>
      </Group>
      <Group>
        <p>
          17.9. Обратите внимание на написание новых глаголов в их трех формах. Запомните окончания:
        </p>
        <table>
          <tbody>
            <tr>
              <td>to negotiate - вести переговоры</td>
              <td>negotiated</td>
              <td>negotiated</td>
            </tr>
            <tr>
              <td>to raise - повышать</td>
              <td>raised</td>
              <td>raised</td>
            </tr>
            <tr>
              <td>to fire - увольнять с работы</td>
              <td>fired</td>
              <td>fired</td>
            </tr>
            <tr>
              <td>to apply (for...) - обращаться</td>
              <td>applied</td>
              <td>applied</td>
            </tr>
            <tr>
              <td>to reduce - сокращать</td>
              <td>reduced</td>
              <td>reduced</td>
            </tr>
            <tr>
              <td>to serve - обслуживать</td>
              <td>served</td>
              <td>served</td>
            </tr>
            <tr>
              <td>to wrap - паковать</td>
              <td>wrapped</td>
              <td>wrapped</td>
            </tr>
          </tbody>
        </table>
      </Group>
    </>
  );
}
