import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";

export function BeginnerLesson22Homework() {
  return (
    <>
      <h2>ДОМАШНЕЕ ЗАДАНИЕ К УРОКУ 22</h2>
      <Group>
        <p>
          <strong>A.</strong> <em>Переведите на русский язык:</em>
        </p>
        <ol>
          <li>My previous job was filling in forms.</li>
          <li>It's no use withdrawing all that money.</li>
          <li>When did you make your last withdrawal?</li>
          <li>I call that borrowing risky.</li>
          <li>Are you sure there is enough revenue?</li>
          <li>It is better to ask for information before depositing the money.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Моя предыдущая работа состояла в заполнении бланков.",
            "Бесполезно снимать все те деньги.",
            "Когда ты в последний раз снимал деньги со счёта?",
            "Я называю такое заимствование рискованным.",
            "Ты уверен, что дохода достаточно?",
            "Лучше попросить информацию, прежде чем вносить деньги.",
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>B.</strong> <em>Переведите на английский язык:</em>
        </p>
        <ol>
          <li>Мы все заполнили наши собственные формуляры.</li>
          <li>Ставка процента растёт (поднимается).</li>
          <li>Вы готовы реализовать этот чек для меня?</li>
          <li>В теперешней ситуации безопасно давать (кому-то) деньги в долг?</li>
          <li>С этих счетов снято много денег.</li>
          <li>Я часто люблю проверять сальдо.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "We have all filled in our own forms.",
            "The rate of interest is rising.",
            "Are you prepared to cash this cheque for me?",
            "Is it safe to lend money in the present situation?",
            "A lot of money has been withdrawn from these accounts.",
            "I often like checking the balance.",
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>C.</strong> <em>Исправьте ошибку в каждом предложении:</em>
        </p>
        <ol>
          <li>I want more informations.</li>
          <li>Where have you lended it?</li>
          <li>Is there many progress?</li>
          <li>It is safer without to borrow.</li>
          <li>Who withdrawed it?</li>
        </ol>
        <HomeworkAnswers
          items={[
            "I want more information.",
            "Where have you lent it?",
            "Is there much progress?",
            "It is safer without borrowing.",
            "Who withdrew it?",
          ]}
        />
      </Group>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
