import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
export function AdvancedLesson20Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 20</h2>
      <Group>
        <p>
          <strong>20.1. Конструкция «предлог + (a/the) + существительное + предлог»:</strong>
        </p>
        <ul>
          <li>in accordance with — согласно с, в соответствии с</li>
          <li>in addition to — вдобавок к, кроме</li>
          <li>in agreement with — в согласии с</li>
          <li>on the basis of — на основании</li>
          <li>on behalf of — от имени</li>
          <li>in charge of — во главе</li>
          <li>in conjunction with — в связи с, в сочетании с, вместе</li>
          <li>in the event of — на случай, в случае</li>
          <li>in lieu of — вместо</li>
          <li>in obedience to — согласно с</li>
          <li>in peril of — в опасности</li>
          <li>for the purpose of — в целях, с целью</li>
          <li>in pursuit of — в погоне за</li>
          <li>in recognition of — в признание чего-то</li>
          <li>in/with reference to — в связи с, относительно</li>
          <li>in relation to — в отношении, что касается</li>
          <li>for the sake of — ради</li>
          <li>by virtue of — в силу чего-либо, на основании чего-либо</li>
          <li>in the wake of — в результате, вследствие</li>
        </ul>
        <p>Примеры предложений:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "Her case will be dealt with **in accordance with** our university law.",
              ru: "Ее случай будет рассматриваться *в соответствии с* нашим университетским правом.",
            },
            {
              en: "He eats, **in addition to** grain, a great deal of grass.",
              ru: "Он ест, *кроме* зерна, большое количество травы.",
            },
            {
              en: "They are in **complete agreement with** our neighbours.",
              ru: "Они в *полном согласии* с нашими соседями.",
            },
          ]}
        />
      </Group>
    </>
  );
}
