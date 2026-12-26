import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
export function AdvancedLesson05Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА УРОКА 5</h2>
      <h3>A.</h3>
      <Group>
        <p>Переведите на русский язык:</p>
        <ol>
          <li>We need to make a request for more merchandise.</li>
          <li>We will have to adjust ourselves to new conditions.</li>
          <li>He made a great offer, but we were stupid enough to reject it.</li>
          <li>It is generally accepted that there is too much violence on television.</li>
          <li>I want to do a course in British contemporary literature.</li>
          <li>I am only doing my duty as a soldier.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Нам нужно сделать заявку на большее количество товара.",
            "Нам придётся приспособиться к новым условиям.",
            "Он сделал отличное предложение, но мы были настолько глупы, что отклонили его.",
            "Общепризнано, что на телевидении слишком много насилия.",
            "Я хочу пройти курс современной британской литературы.",
            "Я лишь выполняю свой солдатский долг.",
          ]}
        />
      </Group>
      <h3>B.</h3>
      <Group>
        <p>Переведите на английский язык:</p>
        <ol>
          <li>Сделаешь ли ты этот перевод к сроку (досл.: в требуемое время)?</li>
          <li>Скажешь ли ты нам, где твой сообщник (соучастник)?</li>
          <li>Твои замечания не смешные, а обидные.</li>
          <li>
            Можно ли доказать эту теорию? <em>(следует использовать: provable)</em>
          </li>
          <li>Ты не убедишь меня, чтобы я занял ему хотя бы доллар.</li>
          <li>Предположим, что все будет готово завтра.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "Will you do this translation in the required time?",
            "Will you tell us where your accomplice is?",
            "Your remarks are not funny but offensive.",
            "Is this theory provable?",
            "You won’t persuade me to lend him even a dollar.",
            "Let’s suppose that everything will be ready tomorrow.",
          ]}
        />
      </Group>
      <h3>C.</h3>
      <Group>
        <p>Добавьте к следующим словам make или do:</p>
        <ol>
          <li>____ a comment</li>
          <li>____ exercises</li>
          <li>____ the cleaning</li>
          <li>____ a meal</li>
          <li>____ a statement</li>
          <li>____ a job</li>
          <li>____ an accusation</li>
          <li>____ a degree</li>
          <li>____ an effort</li>
          <li>____ the dishes</li>
        </ol>
        <HomeworkAnswers
          items={[
            "make a comment",
            "do exercises",
            "do the cleaning",
            "make a meal",
            "make a statement",
            "do a job",
            "make an accusation",
            "do a degree",
            "make an effort",
            "do the dishes",
          ]}
        />
      </Group>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
