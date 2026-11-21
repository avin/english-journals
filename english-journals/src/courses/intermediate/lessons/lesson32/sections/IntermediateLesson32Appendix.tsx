import { Group } from "@/components/common/Group/Group";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function IntermediateLesson32Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 32</h2>
      <Group>
        <p>
          32.1. Глаголы с предлогом <strong>of</strong>:
        </p>
        <VocabList
          items={[
            { en: "to dispose of", ru: "распорядиться, отделаться (от чего-либо)" },
            { en: "to die of", ru: "умереть от..." },
            { en: "to accuse of", ru: "обвинять в чем-либо" },
            { en: "to boast of", ru: "хвастаться, хвалиться" },
            {
              en: "to be capable of",
              ru: "быть способным к..., быть в состоянии что-либо сделать",
            },
            { en: "to be in want of", ru: "нуждаться в ком-либо, чем-либо (книжное; обычно need)" },
          ]}
        />
      </Group>
      <Group>
        <p>
          32.2. Глаголы с предлогом <strong>at</strong>:
        </p>
        <VocabList
          items={[
            { en: "at your leisure", ru: "в удобное для тебя время" },
            { en: "to smile at", ru: "улыбаться кому-то" },
            { en: "to be displeased at", ru: "быть недовольным чем-либо" },
            { en: "to fire at", ru: "стрелять в..." },
            { en: "to be offended at", ru: "быть обиженным на..." },
          ]}
        />
      </Group>
      <Group>
        <p>32.3. Глаголы с разными предлогами:</p>
        <VocabList
          items={[
            { en: "to live on", ru: "жить на..., жить за (пенсию, зарплату)" },
            { en: "to look upon", ru: "смотреть как на..., считать за..." },
            { en: "to take after", ru: "быть похожим на кого-то" },
            { en: "to feed on", ru: "питаться" },
            { en: "to dwell on", ru: "останавливаться (на каком-то вопросе)" },
            { en: "to divide into", ru: "делить на..." },
            { en: "to rely on", ru: "считаться с..., рассчитывать на..." },
          ]}
        />
      </Group>
    </>
  );
}
