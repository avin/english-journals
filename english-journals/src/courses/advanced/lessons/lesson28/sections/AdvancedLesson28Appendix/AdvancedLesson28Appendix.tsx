import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
export function AdvancedLesson28Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 28</h2>
      <Group>
        <p>
          28.1. Время Future Perfect служит для описания действия, которое будет закончено до
          какого-то момента в будущем. Оно часто используется с глаголами, предполагающими окончание
          (build, complete, finish), и предлогами типа by, not...till/until + обстоятельство
          времени. Часто также к нему добавляются такие глаголы, как to believe, to expect, to hope
          или to suppose. В этом времени используется также глагол to be, выражающий длительность
          некоторого состояния.
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I'll have finished the work by tomorrow.",
              ru: "Я закончу эту работу до завтра.",
            },
            {
              en: "Next Saturday they'll have been married for ten years.",
              ru: "В следующую субботу пройдет десять лет с тех пор, как они женаты.",
            },
            {
              en: "I expect the research will have been completed by next Monday.",
              ru: "Я надеюсь, что исследования будут закончены до следующего понедельника.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Длительная форма этого времени выражает продолжительность какого-либо действия или
          состояния до определенного момента времени:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Next week I will have been working here for two years.",
              ru: "На следующей неделе пройдет два года с тех пор, как я здесь работаю. (досл.: проработал)",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          28.2. Shall во 2-м и 3-м лице встречается в формальном или торжественном стиле. В обычной
          речи для обещаний и угроз чаще используют will или ’ll. В примерах ниже shall выражает:
        </p>

        <p>
          1) обещаний и угроз, следующих неизбежно из определенных обстоятельств или являющихся
          чьим-то решением:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "You shall be punished.",
              ru: "Ты будешь наказан. (если по-прежнему будешь так себя вести)",
            },
            { en: "You shall get a present.", ru: "Ты получишь подарок. (обещание)" },
          ]}
        />

        <p>Shall в некоторых из вышеупомянутых ситуаций может быть заменена иными формами:</p>

        <p>а) сокращенной формой 'll:</p>
        <TransExercise
          direction="en-ru"
          items={[
            { en: "You'll be punished.", ru: "Ты будешь наказан." },
            {
              en: "He'll suffer for his crimes.",
              ru: "Он будет страдать за свои преступления.",
            },
            { en: "You'll get a present.", ru: "Ты получишь подарок." },
          ]}
        />

        <p>
          б) форма to be going to (относящаяся ко всем лицам), которая в связи с настоящими
          событиями выражает неизбежность, относящуюся к будущему:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Look at the clouds - it's going to rain.",
              ru: "Посмотри на облака - пойдет дождь.",
            },
            {
              en: "You're going to be punished.",
              ru: "Ты будешь наказан. (так как, например, сейчас плохо поступаешь)",
            },
          ]}
        />

        <p>2) всякого рода формальных или юридических утверждений (главным образом, в 3 лице):</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "No one shall be allowed in if he or she is under age.",
              ru: "Никто не имеет права войти, если он несовершеннолетний.",
            },
          ]}
        />
      </Group>
    </>
  );
}
