import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
export function AdvancedLesson11Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА УРОКА 11</h2>
      <h3>A.</h3>
      <Group>
        <p>Переведите предложения на русский язык:</p>
        <ol>
          <li>To tell the truth, I don't believe in animal-assisted therapy.</li>
          <li>I can never tell these twins apart.</li>
          <li>I'll tell you what - let's go fishing today.</li>
          <li>That therapy is effective in treating neurological disorders.</li>
          <li>Don't tell me you've lost all your money.</li>
          <li>It's no use telling him the truth.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "По правде говоря, я не верю в терапию с помощью животных.",
            "Я никогда не могу отличить этих близнецов друг от друга.",
            "Вот что я тебе скажу: пойдём сегодня на рыбалку.",
            "Эта терапия эффективна при лечении неврологических расстройств.",
            "Только не говори мне, что ты потерял все свои деньги.",
            "Бесполезно говорить ему правду.",
          ]}
        />
      </Group>
      <h3>B.</h3>
      <Group>
        <p>
          Переведите предложения на английский язык. Там, где это возможно, используйте слова, с
          которыми Вы познакомились в этом уроке:
        </p>
        <ol>
          <li>Нет указаний, относящихся к тому, что следует сделать в этой ситуации.</li>
          <li>Известны ли тебе результаты этих исследований?</li>
          <li>Кроме одной женщины, в автобусе никого не было.</li>
          <li>Они сказали нам, что им не нужна ни еда, ни новая одежда.</li>
          <li>Он проходит реабилитацию около двух месяцев.</li>
          <li>
            В этом месяце мой учитель отчитывал меня несколько раз за невыполнение домашних заданий.
          </li>
        </ol>
        <HomeworkAnswers
          items={[
            "There are no instructions as to what should be done in this situation.",
            "Do you know the results of this research?",
            "Except for one woman, there was nobody on the bus.",
            "They told us that they needed neither food nor new clothes.",
            "He has been undergoing rehabilitation for about two months.",
            "My teacher has told me off several times this month for not doing my homework.",
          ]}
        />
      </Group>
      <h3>C.</h3>
      <Group>
        <p>
          В приведенных ниже словосочетаниях и предложениях есть ошибки. Запишите их в исправленном
          виде:
        </p>
        <ol>
          <li>to say a story</li>
          <li>there is fun</li>
          <li>there is hot</li>
          <li>to say a lie</li>
          <li>to say the time</li>
          <li>He told about it to me.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "to tell a story",
            "it is fun",
            "it is hot",
            "to tell a lie",
            "to tell the time",
            "He told me about it.",
          ]}
        />
      </Group>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
