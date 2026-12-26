import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";

export function BeginnerLesson24Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 24</h2>
      <Group>
        <p>
          <strong>24.1. How</strong> может начинать эмоционально окрашенное восклицательное
          предложение, относясь к прилагательному или глаголу, например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**How** __nice__ of them to help!",
              ru: "**Как** *приятно* с их стороны помочь!",
            },
            { en: "**How** they __work__!", ru: "**Как** они *работают!*" },
          ]}
        />
        <p>
          Перед существительным, к которому относится прилагательное, в такой конструкции может
          стоять неопределённый артикль <strong>a (an)</strong>, например:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**How** __nice a__ man he is!",
              ru: "**Какой** он приятный человек!",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>24.2.</strong> Местоимения <strong>who, whom, whose, what, which, that</strong>,
          употребляемые в качестве союзного слова, то есть для связи частей сложноподчиненного
          предложения, образуют разряд <strong>относительных местоимений.</strong>
        </p>
      </Group>
      <Group>
        <p>
          <strong>24.3.</strong> Местоимения <strong>who, whom</strong> в роли союзных слов
          употребляются, когда придаточное предложение определяет существительное, обозначающее
          людей, а местоимение <strong>which</strong> - если речь идет о неодушевленных предметах и
          животных. Местоимение <strong>that</strong> может относиться к людям, животным и предметам
          в ограничительных придаточных.
        </p>
      </Group>
      <Group>
        <p>
          <strong>24.4.</strong> Определительные придаточные предложения относятся к
          существительному (в главном предложении), называя его признак, и отвечают на вопрос{" "}
          <em>какой?</em>
        </p>
      </Group>
      <Group>
        <p>
          <strong>24.5.</strong> Виды придаточных определительных предложений.
        </p>
        <p>1. Ограничительные придаточные конкретизируют признак лица (предмета):</p>
        <p>
          а) <em>индивидуализирующие;</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The letter **that I received from him yesterday** is very important.",
              ru: "Письмо, *которое я получил от него вчера*, очень важное.",
            },
          ]}
        />
        <p>
          б) <em>классифицирующие;</em>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "A letter **which is written in pencil** is difficult to read.",
              ru: "Письмо, *которое написано карандашом*, трудно читать.",
            },
          ]}
        />
        <p>
          2. Описательные придаточные служат для описания лица (предмета) или для сообщения о нем
          дополнительных сведений.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "In the street I met some children **who showed me the way to the station**.",
              ru: "На улице я встретил детей, *которые показали мне дорогу к вокзалу.*",
            },
          ]}
        />
        <p>
          Описательные придаточные обычно отделяются от главного запятыми; ограничительные — нет.
        </p>
      </Group>
      <Group>
        <p>
          <strong>24.6.</strong> Неправильные глаголы:
        </p>
        <p>
          to grow — grew — grown — выращивать
          <br />
          to dig — dug — dug — копать
          <br />
          to grind — ground — ground — молоть
          <br />
          to grow — grew — grown — культивировать
        </p>
      </Group>
    </>
  );
}
