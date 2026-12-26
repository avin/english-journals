import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";

export function BeginnerLesson21Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 21</h2>
      <Group>
        <p>
          <strong>21.1.</strong> Иногда конструкция{" "}
          <strong>
            "to be + <em>смысловой глагол с окончанием -ing</em>"
          </strong>{" "}
          употребляется как причастие в роли прилагательного; <strong>to be</strong> здесь является
          глаголом-связкой.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "This job **is exhausting.**", ru: "Эта работа *утомительна.*" },
            { en: "That news **is surprising.**", ru: "Та новость *удивительна.*" },
            {
              en: "The scene **is very moving.**",
              ru: "Эта сцена *очень трогательна.*",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>21.2.</strong> Местоимения <strong>one</strong> и <strong>ones</strong> могут в
          предложении заменять ранее упомянутое существительное, например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Can you tell me which are the sweet **ones**?",
              ru: "Ты можешь сказать мне, какие из них сладкие?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>21.3. а) Сравнительная степень прилагательного</strong> употребляется при
          качественном сравнении характеристик двух предметов, например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Is this the **shorter** of the two novels?",
              ru: "Это *более короткий* из этих двух романов?",
            },
            {
              en: "I want the **higher** of these two chairs.",
              ru: "Мне нужен *более высокий* из этих двух стульев.",
            },
          ]}
        />
        <p>
          <strong>б) Сравнительная степень прилагательного</strong> или <strong>наречия</strong>{" "}
          употребляется также для выражения изменения качества или явления в английском языке,
          например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The weather got **hotter** and **hotter.**",
              ru: "Погода становилась *все жарче и жарче.*",
            },
            {
              en: "It became **more** and **more difficult.**",
              ru: "Становилось *все труднее и труднее.*",
            },
            {
              en: "He drove **faster** and **faster.**",
              ru: "Он ехал *все быстрее и быстрее.*",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>21.4.</strong> Глагол <strong>to do</strong> как вспомогательный, помимо
          использования в отрицательных и вопросительных предложениях, употребляется также с целью:
        </p>
        <p>
          а) подчеркнуть важность значения основного глагола (ударение в таком случае падает в
          предложении на глагол <strong>to do</strong>), например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "**Do** come tomorrow!", ru: "Обязательно приходи завтра!" },
            { en: "**Do** sit down!", ru: "Садись же!" },
            {
              en: "**Do** stay till next week!",
              ru: "Обязательно останься до следующей недели!",
            },
          ]}
        />
        <p>
          б) заменить ранее употребленный смысловой глагол (<strong>to do</strong> в таких случаях
          можно пропустить, на него не падает ударение), например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "She works as hard as you (**do**).",
              ru: "Она работает так же упорно, как и ты *(работаешь).*",
            },
          ]}
        />
        <p>
          с) заменить ранее упомянутый глагол или дать дополнительную информацию (
          <strong>to do</strong> под ударением, поэтому не может быть пропущен), например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I asked him to leave and he **did** so.",
              ru: "Я попросил его уйти, и он ушел *(досл.: так и сделал).*",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>21.5.</strong> Глагол <strong>to do</strong> употребляется также как
          самостоятельный смысловой глагол в значении <em>делать</em>, например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "She will **do** her work well.",
              ru: "Она *сделает* свою работу хорошо.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>21.6.</strong> Неправильные глаголы:
        </p>
        <p>
          to strike — struck — struck — производить впечатление, поражать
          <br />
          to choose — chose — chosen — выбирать
          <br />
          to hide — hid — hidden — прятать(ся), скрывать(ся)
          <br />
          to overtake — overtook — overtaken — догонять, обгонять, опережать
        </p>
      </Group>
      <Group>
        <p>
          <strong>21.7.</strong> Правильные глаголы с нетипичными окончаниями:
        </p>
        <p>
          to tire — tired — tired — вызывать усталость
          <br />
          to invite — invited — invited — приглашать
          <br />
          to surprise — surprised — surprised — удивлять
          <br />
          to excite — excited — excited — возбуждать, волновать
          <br />
          to move — moved — moved — двигать(ся), волновать
          <br />
          to brake — braked — braked — тормозить
          <br />
          to accelerate — accelerated — accelerated — ускорять(ся), набирать скорость
        </p>
      </Group>
    </>
  );
}
