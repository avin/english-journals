import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";

export function BeginnerLesson25Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 25</h2>
      <Group>
        <p>
          <strong>25.1.</strong> Слова <strong>whoever</strong> и <strong>what</strong> могут
          вводить придаточные без определяемого слова. Их значения:
        </p>
        <p>
          <strong>whoever</strong> = anyone who
          <br />
          <strong>what</strong> = the thing or things that
          <br />
          <strong>Whoever</strong> comes first will be helped first.
          <br />
          <strong>What</strong> I have read is very bad news.
        </p>
      </Group>
      <Group>
        <p>
          <strong>25.2.</strong> Настоящее длительное время (
          <strong>Present Continuous Tense</strong>) может служить для:
        </p>
        <p>
          а) описания запланированного или ожидаемого действия или события, которое должно произойти
          в ближайшем будущем, например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I **am meeting** a friend tonight.",
              ru: "Я встречаю друга сегодня вечером.",
            },
            { en: "He **is leaving** this afternoon.", ru: "Он уезжает сегодня днем." },
          ]}
        />
        <p>
          в) выражения эмоционального состояния (напр., злости или раздражения) по отношению к
          описываемому действию, например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He **is** always **reading** the paper!",
              ru: "И всегда-то он читает эту газету!",
            },
            { en: "Why **are** we **stopping**?", ru: "Ну почему мы останавливаемся?" },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>25.3.</strong> Английские <strong>возвратные местоимения</strong> выполняют в
          предложении роль прямого дополнения, относящегося к тому же лицу, что и подлежащее.
          Глаголы, после которых они стоят, переводятся на русский язык с частицей{" "}
          <strong>-ся.</strong> Этим местоимениям в русском языке может соответствовать также
          возвратное местоимение <em>себя (собой, себе).</em>
        </p>
        <p>
          <em>ед. ч. — мн. ч.</em>
          <br />
          1. myself — 1. ourselves
          <br />
          2. yourself — 2. yourselves
          <br />
          3. himself, herself, itself — 3. themselves
          <br />
          oneself
        </p>
        <p>Примеры:</p>
        <p>
          He covered <strong>himself</strong> with blankets.
          <br />
          We are enjoying <strong>ourselves.</strong>
          <br />
          Can you support <strong>yourself?</strong>
        </p>
      </Group>
      <Group>
        <p>
          <strong>25.4.</strong> В предложении возвратное местоимение может быть ударно, если
          подчеркивается его значение. В таком случае оно переводится местоимением <em>себя</em>,
          например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "I was soon **myself** again.", ru: "Я быстро пришел в *себя.*" },
            {
              en: "Don't try to change me; change **yourself**!",
              ru: "Не пытайся изменить меня; измени *себя!*",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>25.5.</strong> Неправильные глаголы:
        </p>
        <p>
          to sow — sowed — sown — сеять
          <br />
          to shear — sheared — shorn — (по)стричь
          <br />
          to set — set — set — помещать, ставить, заходить
        </p>
      </Group>
      <Group>
        <p>
          <strong>25.6.</strong> Правильные глаголы с нетипичными окончаниями:
        </p>
        <p>
          to store — stored — stored — складывать, складировать
          <br />
          to graze — grazed — grazed — пасти(сь)
          <br />
          to dry — dried — dried — сушить(ся), сохнуть
          <br />
          to scare — scared — scared — (на)пугать
        </p>
      </Group>
    </>
  );
}
