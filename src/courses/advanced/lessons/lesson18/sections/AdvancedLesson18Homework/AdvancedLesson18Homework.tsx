import { Group } from "@/components/common/Group/Group";
import { HomeworkAnswers } from "@/components/common/HomeworkAnswers/HomeworkAnswers";
export function AdvancedLesson18Homework() {
  return (
    <>
      <h2>ДОМАШНЯЯ РАБОТА УРОКА 18</h2>
      <h3>A.</h3>
      <Group>
        <p>
          <em>Переведите предложения на русский язык:</em>
        </p>
        <ol>
          <li>We insist that all the details be recorded on a computer.</li>
          <li>I get the impression that technology has not progressed in the last few years.</li>
          <li>Should you come into conflict with them, everybody will refuse to support you.</li>
          <li>
            Yesterday thousands of people took to the streets to protest against the government's
            social policy.
          </li>
          <li>Be careful with that washing-machine - it's brand-new.</li>
          <li>
            All the tenants refuse to pay their electricity bills and intentionally damage the
            landlord's property.
          </li>
        </ol>
        <HomeworkAnswers
          items={[
            "Мы настаиваем, чтобы все подробности были записаны на компьютере.",
            "У меня складывается впечатление, что за последние несколько лет технология не продвинулась вперёд.",
            "Если ты вступишь с ними в конфликт, все откажутся тебя поддержать.",
            "Вчера тысячи людей вышли на улицы, чтобы протестовать против социальной политики правительства.",
            "Будь осторожен с той стиральной машиной - она совершенно новая.",
            "Все жильцы отказываются оплачивать счета за электричество и умышленно портят имущество домовладельца.",
          ]}
        />
      </Group>
      <h3>B.</h3>
      <Group>
        <p>
          <em>
            Переведите предложения на английский язык. Там, где это возможно, используйте слова, с
            которыми Вы познакомились в этом уроке:
          </em>
        </p>
        <ol>
          <li>Все рабочие протестовали против роста цен.</li>
          <li>Я по-прежнему получаю огромные счета за телефон и электричество.</li>
          <li>Хозяин не хочет отдать мне мой залог, хотя в квартире ничего не было повреждено.</li>
          <li>Я предполагаю, что они ищут просторную квартиру с видом на лес.</li>
          <li>Жаль, что в нашей квартире нет встроенных шкафов.</li>
          <li>Хотя это новая газовая плита, она уже испорчена.</li>
        </ol>
        <HomeworkAnswers
          items={[
            "All the workers protested against the rise in prices.",
            "I still get huge telephone and electricity bills.",
            "The landlord doesn’t want to give me back my deposit, although nothing was damaged in the flat.",
            "I suppose they are looking for a spacious flat overlooking the forest.",
            "It’s a pity there are no built-in wardrobes in our flat.",
            "Although this is a new gas cooker, it is already out of order.",
          ]}
        />
      </Group>
      <h3>C.</h3>
      <Group>
        <p>
          <em>
            Укажите рядом со словом, глагол это или существительное, в зависимости от произношения:
          </em>
        </p>
        <ol>
          <li>protest -</li>
          <li>conduct -</li>
          <li>progress -</li>
          <li>conflict -</li>
          <li>export -</li>
        </ol>
        <HomeworkAnswers
          items={[
            "[ˈprəʊtest] - существительное, [prəˈtest] - глагол",
            "[ˈkɒndʌkt] - существительное, [kənˈdʌkt] - глагол",
            "[ˈprəʊɡres] - существительное, [prəˈɡres] - глагол",
            "[ˈkɒnflɪkt] - существительное, [kənˈflɪkt] - глагол",
            "[ˈekspɔːt] - существительное, [ɪkˈspɔːt] - глагол",
          ]}
        />
      </Group>
      <p>
        <em>Удачи!</em>
      </p>
    </>
  );
}
