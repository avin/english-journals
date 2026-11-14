import { Group } from "@/components/common/Group/Group";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function IntermediateLesson31Appendix() {
  return (
    <>
      <h2>ПРИЛОЖЕНИЕ К УРОКУ 31</h2>
      <Group>
        <p>
          31.1. Глаголы с предлогом <strong>with</strong>:
        </p>
        <VocabList
          items={[
            { en: "to shiver with", ru: "дрожать от (например, от холода)" },
            { en: "to put up with", ru: "выдерживать, переносить что-либо" },
            { en: "to be angry with", ru: "быть злым на..." },
            { en: "to keep up with", ru: "держаться наравне, не отставать" },
            { en: "to catch up with", ru: "догнать кого-либо" },
          ]}
        />
      </Group>
      <Group>
        <p>
          31.2. Глаголы с предлогом <strong>for</strong>:
        </p>
        <VocabList
          items={[
            {
              en: "to be in for",
              ru: "иметь что-то перед собой, стоять перед чем-то, ожидать чего-либо",
            },
            { en: "to long for", ru: "тосковать о чем-то, желать чего-либо" },
            { en: "to hope for", ru: "надеяться на..." },
            { en: "to send for", ru: "послать за..., вызвать" },
            { en: "to apply for", ru: "обращаться за..." },
          ]}
        />
      </Group>
      <Group>
        <p>
          31.3. Глаголы с предлогом <strong>from</strong>:
        </p>
        <VocabList
          items={[
            {
              en: "to derive from",
              ru: "происходить от/из..., проистекать из..., быть разработанным на основе...",
            },
            { en: "to judge from", ru: "судить по чему-то" },
            { en: "to distinguish from", ru: "отличать(ся) от..." },
            { en: "to borrow from", ru: "занять у..." },
            { en: "to be different from", ru: "отличаться от..." },
            { en: "to prevent from", ru: "помешать в чем-либо, избежать чего-либо" },
          ]}
        />
      </Group>
      <Group>
        <p>
          31.4. Глаголы с предлогом <strong>to</strong>:
        </p>
        <VocabList
          items={[
            { en: "to be entitled to", ru: "иметь право на..." },
            { en: "to refer to", ru: "ссылаться на, относиться к..." },
            { en: "to apply to", ru: "относиться к..." },
            { en: "to confide to", ru: "поверить (кому-то, чему-то), доверять" },
            { en: "to resign oneself to", ru: "смириться с чем-либо, согласиться с чем-либо" },
            { en: "to attribute to", ru: "приписывать (что-то чему-то)" },
          ]}
        />
      </Group>
    </>
  );
}
