import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
export function IntermediateLesson31Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 31</h2>
      <Group>
        <p>
          <em>A. Переведите на русский язык:</em>
        </p>
        <ol>
          <li>You can dispense with giving us all the particulars.</li>
          <li>The letter deals with private matters only.</li>
          <li>After hearing it he made for the nearest record-shop.</li>
          <li>Judging from their faces they were not glad at all.</li>
          <li>She refrained from saying anything in reply.</li>
          <li>They tell me he is very much attached to the old house.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Вы можете не сообщать нам всех подробностей.",
            "В письме речь идёт только о личных делах.",
            "Услышав это, он направился в ближайший магазин грампластинок.",
            "Судя по их лицам, они совсем не были рады.",
            "Она воздержалась от какого-либо ответа.",
            "Мне говорят, что он очень привязан к старому дому.",
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>B. Переведите на английский язык:</em>
        </p>
        <ol>
          <li>Ты не можешь себе вообразить трудности, с которыми нам пришлось справляться.</li>
          <li>Эти воды кишат разной рыбой.</li>
          <li>Мама отругала дочь за то, что она носила грязную юбку.</li>
          <li>Новые законы не относятся к этим случаям.</li>
          <li>Приходило ли тебе на ум, что они могут быть утомлены ожиданием?</li>
          <li>Я не знаю, могу ли я ему это сказать.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "You can’t imagine the difficulties we had to cope with.",
            "These waters teem with all kinds of fish.",
            "Mum scolded her daughter for wearing a dirty skirt.",
            "The new laws don’t apply to these cases.",
            "Has it occurred to you that they may be tired of waiting?",
            "I don’t know whether I can tell him this.",
          ]}
        />
      </Group>
      <Group>
        <p>
          <em>C. Исправьте ошибки в предложениях:</em>
        </p>
        <ol>
          <li>Have they catched up with them yet?</li>
          <li>The place teams with mice.</li>
          <li>I prevented him to do it.</li>
          <li>What is she refering to?</li>
          <li>We payed no attention to his remarks.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Have they caught up with them yet?",
            "The place teems with mice.",
            "I prevented him from doing it.",
            "What is she referring to?",
            "We paid no attention to his remarks.",
          ]}
        />
      </Group>
      <p>
        <em>Успехов!</em>
      </p>
    </>
  );
}
