import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";

export function IntermediateLesson13Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 13</h2>
      <Group>
        <p>
          13.1. Модальный глагол «may» выражает разрешение, возможность или желание в настоящем
          времени:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "They may arrive early.", ru: "Они могут приехать рано." },
            { en: "Long may she live!", ru: "Пусть она живет долго!" },
          ]}
        />
      </Group>
      <Group>
        <p>13.2. Разрешение в прошедшем времени выражается конструкцией «to be allowed to»:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We were not allowed to tell anybody.",
              ru: "Нам не позволили говорить кому-либо.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          13.3. Конструкции «to be allowed to» и «to be permitted to» заменяют глагол «may» при
          образовании сложных временных форм:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "She will be allowed to leave an hour earlier.",
              ru: "Ей позволят уйти на час раньше.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>13.4. «Might» обозначает разрешение в косвенной речи:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He said that I might not do that.",
              ru: "Он сказал, что мне нельзя делать это.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          13.5. «Might» может обозначать слабую вероятность, а также употребляться в сослагательном
          наклонении:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "They might hear something tonight.",
              ru: "Возможно, они услышат что-то вечером.",
            },
            { en: "You might help your sister.", ru: "Ты мог бы помочь своей сестре." },
          ]}
        />
      </Group>
      <Group>
        <p>
          13.6. Модальный глагол «must» в простом настоящем времени выражает команду, приказ, а
          также действие, которое необходимо, обязательно или неизбежно:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "You must leave now!", ru: "Ты должен уйти сейчас!" },
            { en: "All people must die.", ru: "Все люди должны умереть." },
          ]}
        />
      </Group>
      <Group>
        <p>13.7. «Must» также употребляется в косвенной речи.</p>
        <TransExercise
          direction="en-ru"
          items={[{ en: "He said that I must leave.", ru: "Он сказал, что я должен уйти." }]}
        />
      </Group>
      <Group>
        <p>
          13.8. В сложных временных формах и в прошедшем времени употребляется «to have to» вместо
          «must»:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "We will have to be careful.",
              ru: "Нам придется быть осторожными.",
            },
            {
              en: "He has always had to walk.",
              ru: "Ему всегда приходилось ходить пешком.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>13.9. «Must not» обозначает «запрещение»:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "They must not enter the room yet.",
              ru: "Им еще нельзя входить в комнату.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>13.10. «Ought to» употребляется для выражения морального долга или предложения:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "He ought to help them.", ru: "Он должен им помочь." },
            {
              en: "That oughtn’t to be too difficult.",
              ru: "Это не должно быть слишком сложным.",
            },
          ]}
        />
      </Group>
    </>
  );
}
