import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";

export function BeginnerLesson13Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 13</h2>
      <Group>
        <p>
          13.1. <strong>Простое настоящее время</strong> (Present Indefinite) используется для:
        </p>
        <p>a) выражения привычного, обычного, регулярного действия, например:</p>
        <p>
          We <strong>get up</strong> at seven.
          <br />
          We <strong>go</strong> to a match on Sundays.
        </p>
        <p>b) констатации факта, например:</p>
        <p>
          He <strong>likes</strong> music.
          <br />
          We <strong>live</strong> next to the post-office.
        </p>
        <p>
          c) выражения действия, которое происходит в данный момент, но только с глаголами мысли,
          речи, чувства, например:
        </p>
        <p>
          We <strong>hear</strong> the plane.
          <br />
          We <strong>see</strong> him through the window.
        </p>
        <p>d) выражения действия в недалёком будущем (с глаголами движения), например:</p>
        <p>
          In an hour I <strong>take</strong> a plane to London.
          <br />
          He <strong>starts</strong> his new work on Friday.
        </p>
      </Group>
      <Group>
        <p>
          13.2. Слово <strong>fat</strong> имеет два значения:
        </p>
        <p>
          a) <em>толстый</em>　Have you seen that <strong>fat</strong> man?
        </p>
        <p>
          b) <em>жир, жирный</em>　Isn’t this cheese too <strong>fat</strong> for you?
          <br />
          Too much <strong>fat</strong> is not good for us.
        </p>
      </Group>
      <Group>
        <p>
          13.3. Три разных состояния в русском языке выражены одинаковой формой в английском языке:
        </p>
        <VocabList
          items={[
            { en: "to be in a hurry", ru: "спешить, быть в спешке" },
            { en: "to be hungry", ru: "быть голодным" },
            { en: "to be thirsty", ru: "испытывать жажду" },
          ]}
        />
      </Group>
      <Group>
        <p>13.4. Самостоятельные формы притяжательных местоимений:</p>
        <p>
          mine　ours
          <br />
          yours　yours
          <br />
          his
          <br />
          hers　theirs
        </p>
      </Group>
      <Group>
        <p>
          13.5. Притяжательная форма вопросительного местоимения <strong>who</strong> <em>кто</em> -{" "}
          <strong>whose</strong> <em>чей</em>:
        </p>
        <p>
          <strong>Whose</strong> coat is this?
          <br />
          <strong>Whose</strong> mother have you seen?
          <br />
          <strong>Whose</strong> picture have you bought?
        </p>
      </Group>
      <Group>
        <p>
          13.6. Слово <strong>another</strong> имеет два значения:
        </p>
        <p>
          a) <em>ещё один</em>　Give me <strong>another</strong> cup, please.
        </p>
        <p>
          b) <em>другой</em>　They live in <strong>another</strong> street.
        </p>
      </Group>
      <Group>
        <p>
          13.7. Слово <strong>why</strong> может стоять в начале вопросительного предложения,
          например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[{ en: "**Why** have you bought it?", ru: "*Почему* Вы купили это?" }]}
        />
        <p>
          Словом <strong>because</strong> начинается ответ:
        </p>
        <TransExercise
          direction="en-ru"
          items={[{ en: "**Because** I like it.", ru: "*Потому что* мне это нравится." }]}
        />
      </Group>
      <Group>
        <p>
          13.8. Для выражения длительного действия, совершающегося в момент речи, в английском языке
          употребляется <strong>простое длительное время</strong> (Present Continuous Tense):
        </p>
        <p>
          глагол <strong>to be</strong> в прост. наст. врем. + основной глагол с окончанием{" "}
          <strong>-ing</strong>
        </p>
        <p>Примеры:</p>
        <p>
          He <strong>is reading</strong> a newspaper.
          <br />
          We <strong>are writing</strong> a letter.
          <br />
          She <strong>is eating</strong> an apple.
        </p>
      </Group>
      <Group>
        <p>
          13.9. Два значения слова <strong>only</strong>:
        </p>
        <p>
          a) <em>только</em>　I have <strong>only</strong> one book.
        </p>
        <p>
          b) <em>единственный</em>　This is my <strong>only</strong> chair.
        </p>
      </Group>
    </>
  );
}
