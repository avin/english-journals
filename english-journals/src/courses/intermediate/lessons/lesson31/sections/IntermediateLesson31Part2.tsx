import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function IntermediateLesson31Part2() {
  return (
    <>
      <h2>УРОК 31. ЧАСТЬ ВТОРАЯ</h2>
      <p>Повторите слова, связанные с военной и армейской тематикой.</p>
      <ExerciseSection title="A.">
        <Group>
          <p>
            Дополните английские предложения следующими словами: 1. army　2. navy　3. air force　4.
            civilians　5. trenches　6. weapons　7. enemy　8. allies　9. cartridges　10. atom
            bomb　11. battle　12. submarines
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Атомная бомба была сброшена на Хиросиму в 1945 году.",
                en: "An {{atom bomb}} was dropped on Hiroshima in 1945.",
              },
              {
                ru: "Эффективно ли это оружие против танков?",
                en: "Are these {{weapons}} effective against tanks?",
              },
              {
                ru: "Достаточно ли авианосцев имеет наш военно-морской флот?",
                en: "Has our {{navy}} got enough aircraft carriers?",
              },
              {
                ru: "Под Курском состоялось известное танковое сражение.",
                en: "A famous tank {{battle}} was fought at Kursk.",
              },
              {
                ru: "Много солдат погибло в окопах.",
                en: "Many soldiers died in the {{trenches}}.",
              },
              {
                ru: "Их Шестая армия была разбита под Сталинградом.",
                en: "Their Sixth {{Army}} was defeated at Stalingrad.",
              },
              {
                ru: "Наши подводные лодки потопили в тот день пять кораблей.",
                en: "Our {{submarines}} sank five ships that day.",
              },
              {
                ru: "Мы получили очень нужную помощь от наших союзников.",
                en: "We got much needed help from our {{allies}}.",
              },
              {
                ru: "Эти патроны применяются против бронированных самолетов.",
                en: "These {{cartridges}} are used against armoured planes.",
              },
              {
                ru: "Они старались избегать убийства гражданских лиц.",
                en: "They tried to avoid killing {{civilians}}.",
              },
              {
                ru: "Военно-воздушные силы бомбили их фабрики день и ночь.",
                en: "The {{air force}} kept bombing their factories day and night.",
              },
              {
                ru: "Вскоре враг должен был отступить.",
                en: "The {{enemy}} soon had to withdraw.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <ExerciseSection title="B.">
        <Group>
          <p>Дополните английские предложения недостающими словами:</p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Только военные цели будут атакованы.",
                en: "Only {{military}} targets will be attacked.",
              },
              {
                ru: "Этот самолет может перевозить даже самые большие грузовики.",
                en: "This plane can {{carry}} even the biggest lorries.",
              },
              { ru: "Это тактическое оружие.", en: "These are {{tactical}} weapons." },
              {
                ru: "Мы должны будем потопить больше их кораблей.",
                en: "We will have to {{sink}} more of their ships.",
              },
              {
                ru: "Ядерная энергия совершенно безопасна?",
                en: "Is {{nuclear}} energy completely safe?",
              },
              {
                ru: "Он собирается пойти в армию.",
                en: "He is going to {{join}} the army.",
              },
              {
                ru: "Будь внимателен: это боевые патроны.",
                en: "Watch out: these are {{live}} cartridges.",
              },
              {
                ru: "Он не хотел слышать о капитуляции.",
                en: "He wouldn’t hear of {{surrendering}}.",
              },
              {
                ru: "Сколько кораблей принимало участие в том морском сражении?",
                en: "How many ships took part in that {{naval}} battle?",
              },
              { ru: "Они сражались мужественно.", en: "They {{fought}} valiantly." },
              {
                ru: "Он носил гражданскую одежду.",
                en: "He was wearing {{civilian}} clothes.",
              },
              {
                ru: "Нас обстреливали с тыла.",
                en: "We were {{fired at}} from behind.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>Повторим употребление герундия и инфинитива. Переведите на английский язык:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Ей нравится плавать?", en: "{{Does she like swimming?}}" },
            {
              ru: "Разве ты не видишь, что он ничего не хочет сейчас говорить?",
              en: "{{Can’t you see he prefers not to say anything now?}}",
            },
            {
              ru: "Множество людей любит путешествовать.",
              en: "{{A lot of people love travelling.}}",
            },
            {
              ru: "Я хочу обсудить с тобой это дело.",
              en: "{{I want to discuss this matter with you.}}",
            },
            {
              ru: "Твои шторы нуждаются в стирке.",
              en: "{{Your curtains need washing.}}",
            },
            {
              ru: "Ты пробовал когда-нибудь выпить много кофе, чтобы не заснуть?",
              en: "{{Have you ever tried drinking a lot of coffee to stay awake?}}",
            },
            {
              ru: "Мы напрасно пытались привлечь его внимание.",
              en: "{{We tried in vain to draw his attention.}}",
            },
            {
              ru: "Ты хотел бы послушать некоторые мои записи?",
              en: "{{Would you like to listen to some of my records?}}",
            },
            {
              ru: "Я предпочитаю лучше сделать что-нибудь сам, чем платить кому-нибудь за то, чтобы это сделали для меня.",
              en: "{{I prefer doing things myself to having to pay somebody to do them for me.}}",
            },
            { ru: "Она ненавидит спешку.", en: "{{She hates hurrying.}}" },
            {
              ru: "Я хотел бы посмотреть те фотографии сейчас.",
              en: "{{I would love to see those photographs now.}}",
            },
            {
              ru: "Мне неприятно покидать тебя сейчас.",
              en: "{{I hate to leave you now.}}",
            },
            {
              ru: "Твоя рубашка нуждается в починке.",
              en: "{{Your shirt needs mending.}}",
            },
            {
              ru: "Растения должны получать достаточно воды и солнечного света.",
              en: "{{Plants need to get enough water and sunlight.}}",
            },
            {
              ru: "Пол нужно подмести (досл.: нуждается в подметании).",
              en: "{{The floor needs sweeping.}}",
            },
            {
              ru: "Скажи ему, что его ждут у телефона.",
              en: "{{Tell him someone is on the phone for him.}}",
            },
            {
              ru: "Я старался услышать, что он говорил, но было слишком шумно (досл.: много шума).",
              en: "{{I tried to hear what he was saying but there was too much noise.}}",
            },
            {
              ru: "Он хочет, чтобы я обо всем этом забыл.",
              en: "{{He wants me to forget all about it.}}",
            },
            {
              ru: "Нет смысла иметь радио, если нет электричества.",
              en: "{{It’s no use having a radio if there’s no electricity.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Выучите новые слова. Читайте их вслух и старайтесь запомнить перевод:</p>
        <VocabList
          items={[
            { en: "practice", ru: "практика, опыт, дело" },
            { en: "caution", ru: "внимание, осторожность" },
            { en: "suspense", ru: "неопределенность, тревожное ожидание, напряжение (в фильме)" },
            { en: "resort", ru: "место отдыха, курорт" },
            { en: "procedure", ru: "процедура, действие, порядок" },
            { en: "avarice", ru: "алчность, жадность" },
            { en: "idler", ru: "лентяй, бездельник" },
            { en: "survival", ru: "выживание" },
            { en: "reluctance", ru: "нежелание, неохота" },
            { en: "miser", ru: "скряга, скупой" },
            { en: "idleness", ru: "праздность, лень, безделье" },
          ]}
        />
      </Group>
      <Group>
        <p>Повторите новые слова в ином порядке:</p>
        <VocabList
          items={[
            { en: "idleness", ru: "праздность, лень, безделье" },
            { en: "suspense", ru: "неопределенность, тревожное ожидание, напряжение (в фильме)" },
            { en: "miser", ru: "скряга, скупой" },
            { en: "caution", ru: "внимание, осторожность" },
            { en: "resort", ru: "место отдыха, курорт" },
            { en: "avarice", ru: "алчность, жадность" },
            { en: "practice", ru: "практика, опыт, дело" },
            { en: "reluctance", ru: "нежелание, неохота" },
            { en: "idler", ru: "лентяй, бездельник" },
            { en: "survival", ru: "выживание" },
            { en: "procedure", ru: "процедура, действие, порядок" },
          ]}
        />
      </Group>
      <Group>
        <p>Используем новые слова в предложениях. Читайте их громко вслух:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "That Christmas story is about **a miser**.",
              ru: "Эта рождественская история об одном скряге.",
            },
            {
              en: "**Idleness** is said to be a vice.",
              ru: "Говорят, что лень - это недостаток.",
            },
            {
              en: "With **reluctance** he rose from his chair.",
              ru: "Он неохотно встал со своего кресла.",
            },
            {
              en: "The man was widely known for his **avarice**.",
              ru: "Этот человек был известен своей жадностью.",
            },
            {
              en: "**Idlers** are people who avoid work.",
              ru: "Лентяи - это люди, которые избегают работы.",
            },
            {
              en: "It’s a film with a lot of **suspense**.",
              ru: "Это фильм, который держит в напряжении.",
            },
            {
              en: "At that moment their **survival** seemed uncertain.",
              ru: "В тот момент их выживание казалось неопределенным.",
            },
            {
              en: "We advise you to exercise some **caution** in this matter.",
              ru: "Мы советуем проявить немного осторожности в этом деле.",
            },
            {
              en: "They spent their holidays at a well-known seaside **resort**.",
              ru: "Они провели отпуск на известном морском курорте.",
            },
            {
              en: "You cannot start the engine unless you know the correct **procedure**.",
              ru: "Вы не можете запустить двигатель, если не знаете, как это сделать (*досл.:* правильной процедуры).",
            },
            {
              en: "He has had a lot of **practice** in that kind of thing.",
              ru: "Он имеет большой опыт в такого рода делах.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Дополните предложения новыми словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Фирма борется за выживание.",
              en: "The company is fighting for {{survival}}.",
            },
            {
              ru: "Зимой эти курортные места пустынны.",
              en: "In winter these {{resorts}} are deserted.",
            },
            {
              ru: "Девочку ругали за ее лень.",
              en: "The girl was scolded for her {{idleness}}.",
            },
            {
              ru: "Горное восхождение должно выполняться с осторожностью.",
              en: "Climbing mountains should be done with {{caution}}.",
            },
            {
              ru: "Его алчность делала его слепым по отношению к потребностям других людей.",
              en: "His {{avarice}} made him blind to the needs of other people.",
            },
            {
              ru: "Ради безопасности порядок действий постоянно изменяется.",
              en: "For safety’s sake the {{procedure}} is regularly changed.",
            },
            {
              ru: "Они говорят, что совершенство достигается практикой.",
              en: "They say that {{practice}} makes perfect.",
            },
            {
              ru: "Книги того писателя полны тревожного ожидания.",
              en: "That writer’s books are full of {{suspense}}.",
            },
            {
              ru: "В это время улицы полны праздными людьми.",
              en: "At that time the streets are full of {{idlers}}.",
            },
            {
              ru: "Я могу понять его нежелание так долго быть вдали от дома.",
              en: "I can understand his {{reluctance}} to be away from home for such a long time.",
            },
            {
              ru: "Смерть скряги никого не опечалила.",
              en: "The {{miser’s}} death made nobody sad.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Прочтите вслух очередную группу новых слов, обращая внимание на их правильное произношение
          и значение:
        </p>
        <VocabList
          items={[
            { en: "particular", ru: "специфический, особенный" },
            { en: "to practise", ru: "упражняться, практиковаться" },
            { en: "dishonest", ru: "нечестный" },
            { en: "to respect", ru: "уважать" },
            { en: "reluctant", ru: "неохотный" },
            { en: "to propose to", ru: "предложить; сделать предложение" },
            { en: "stingy", ru: "скупой, скудный" },
            { en: "to raise", ru: "поднимать; собирать (деньги)" },
            { en: "idle", ru: "ленивый, праздный, неработающий" },
            { en: "to caution", ru: "предостерегать, предупреждать" },
            { en: "cautious", ru: "осторожный" },
            { en: "to proceed", ru: "продолжать, переходить к..., приняться за..." },
          ]}
        />
      </Group>
      <Group>
        <p>
          Употребим новые слова в предложениях. Читайте их вслух и обращайте внимание на перевод:
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "He **proposed** a change of procedure to them.",
              ru: "Он предложил им изменить процедуру.",
            },
            {
              en: "He is not the kind of person that can be **idle** day after day.",
              ru: "Он не является таким человеком, который может ничего не делать (быть праздным) день за днем.",
            },
            {
              en: "He has never been known to be **dishonest**.",
              ru: "Он никогда не был известен как нечестный человек.",
            },
            {
              en: "Do you know how to **proceed** in a matter like this?",
              ru: "Знаешь ли ты, как вести дело, подобное этому?",
            },
            {
              en: "He answered my question **cautiously**.",
              ru: "Он ответил на мой вопрос с осторожностью.",
            },
            {
              en: "Money **was raised** to help the victims of the hurricane.",
              ru: "Были собраны деньги, чтобы помочь жертвам урагана.",
            },
            {
              en: "He **was reluctant** to go there all by himself.",
              ru: "Он не хотел ехать туда совсем один.",
            },
            {
              en: "I **respect** those hard-working people.",
              ru: "Я уважаю тех работящих людей.",
            },
            {
              en: "Do you want me to come at any **particular** time?",
              ru: "Ты хочешь, чтобы я пришел в какое-то определенное время?",
            },
            {
              en: "You will have to **practise** every day.",
              ru: "Тебе придется упражняться ежедневно.",
            },
            {
              en: "He is too **stingy** to offer you a drink.",
              ru: "Он слишком скупой, чтобы предложить тебе выпить.",
            },
            {
              en: "We **were cautioned** to travel only by night.",
              ru: "Нас предупредили, чтобы мы путешествовали только ночью.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Дополните английские предложения недостающими словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            { ru: "Продолжай с осторожностью!", en: "{{Proceed}} with caution!" },
            {
              ru: "Я не приму участия в тех нечестных делах.",
              en: "I won’t take part in those {{dishonest}} practices.",
            },
            {
              ru: "Собирается ли он сделать ей предложение?",
              en: "Is he going to {{propose to}} her?",
            },
            {
              ru: "Это оборудование простаивает неделями.",
              en: "This equipment has been standing {{idle}} for weeks.",
            },
            {
              ru: "Они отрабатывали приземление самолетов на очень короткой взлетной полосе.",
              en: "They {{practised}} landing their planes on a very short runway.",
            },
            {
              ru: "Дети не хотели идти спать.",
              en: "The children were {{reluctant}} to go to bed.",
            },
            {
              ru: "Он повысил голос, чтобы его слышали.",
              en: "He raised his voice in order to be heard.",
            },
            {
              ru: "Он тратит свои деньги очень осторожно.",
              en: "He spends his money in a very {{cautious}} way.",
            },
            {
              ru: "Как можно уважать того, кто ворует?",
              en: "How can you {{respect}} somebody who steals?",
            },
            {
              ru: "Я предупредил их, чтобы они ничего не трогали.",
              en: "I {{cautioned}} them not to touch anything.",
            },
            {
              ru: "Ты должен сделать это особым способом.",
              en: "You have to do it in a {{particular}} way.",
            },
            {
              ru: "Скупые люди не будут тратить деньги на такого рода вещи.",
              en: "{{Stingy}} people will not spend money on that kind of thing.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Изучите глаголы с предлогом <strong>from</strong>:
        </p>
        <VocabList
          items={[
            {
              en: "to derive from",
              ru: "происходить от/из..., проистекать из..., разработать на основе...",
            },
            { en: "to refrain from", ru: "воздерживаться от..." },
            { en: "to judge from", ru: "судить по чему-то" },
            { en: "to conceal from", ru: "скрывать от кого-либо" },
            { en: "to distinguish from", ru: "отличать(ся) от..." },
            { en: "to protect from", ru: "защищать(ся) от..." },
            { en: "to escape from", ru: "убегать из..." },
            { en: "to be different from", ru: "отличаться от..." },
            { en: "to prevent from", ru: "помешать в чем-либо, избежать чего-либо" },
            { en: "to borrow from", ru: "занять у..." },
            { en: "to originate from", ru: "происходить от..." },
          ]}
        />
      </Group>
      <Group>
        <p>Дополните английские предложения недостающими словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "У кого ты занял эти деньги?",
              en: "From whom have you {{borrowed}} the money?",
            },
            {
              ru: "Он пытался спрятать это от меня за спиной.",
              en: "He tried to {{conceal}} it from me behind his back.",
            },
            {
              ru: "Интенсивное движение помешало мне прийти вовремя.",
              en: "The heavy traffic {{prevented}} me from being on time.",
            },
            {
              ru: "Судя по твоей одежде, идет дождь.",
              en: "{{Judging}} from your clothes it’s raining.",
            },
            {
              ru: "Две следующие модели были разработаны на основе этого самолета.",
              en: "Two further types were {{derived}} from this plane.",
            },
            {
              ru: "Еще один заключенный убежал из той же самой тюрьмы.",
              en: "Another prisoner has {{escaped}} from the same prison.",
            },
            {
              ru: "Как мы можем защитить себя от этих насекомых?",
              en: "How can we {{protect}} ourselves from these insects?",
            },
            {
              ru: "Твоя мебель не очень отличается от моей.",
              en: "Your furniture is not very {{different}} from mine.",
            },
            {
              ru: "Она не могла удержаться, чтобы не сказать нам то, что она об этом знает.",
              en: "She couldn’t {{refrain}} from telling us what she knew about it.",
            },
            {
              ru: "Я не могу отличить один автомобиль от другого.",
              en: "I cannot {{distinguish}} one car from another.",
            },
            {
              ru: "Эти произведения искусства испанского происхождения.",
              en: "These pieces of art {{originate}} from Spain.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Изучите глаголы с предлогом <strong>to</strong>:
        </p>
        <VocabList
          items={[
            { en: "to see to", ru: "присматривать за чем-то, заниматься чем-то" },
            { en: "to be entitled to", ru: "иметь право на..." },
            { en: "to pay attention to", ru: "обращать внимание на..." },
            { en: "to refer to", ru: "ссылаться на..., относиться к..." },
            { en: "to occur to", ru: "приходить на ум кому-либо" },
            { en: "to apply to", ru: "относиться к..." },
            { en: "to attribute to", ru: "приписывать (что-то чему-то)" },
            { en: "to confide to", ru: "поверить (кому-то, чему-то), доверять" },
            { en: "to be opposed to", ru: "быть против чего-то" },
            { en: "to resign oneself to", ru: "смириться с чем-либо; согласиться с чем-либо" },
            { en: "to be attached to", ru: "быть привязанным к..." },
          ]}
        />
      </Group>
      <Group>
        <p>Употребите эти глаголы в следующих предложениях:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Он никогда не был привязан к богатствам.",
              en: "He had never been {{attached}} to riches.",
            },
            {
              ru: "Это относится ко всем присутствующим здесь людям.",
              en: "This {{applies}} to all the people present here.",
            },
            {
              ru: "Чему приписывается это бедствие?",
              en: "What is the disaster {{attributed}} to?",
            },
            {
              ru: "Ты имеешь право знать правду.",
              en: "You are {{entitled}} to know the truth.",
            },
            {
              ru: "Могу ли я доверить тебе секрет?",
              en: "Can I {{confide}} a secret to you?",
            },
            {
              ru: "Она уже смирилась с тем, что проведет ту ночь в одиночестве.",
              en: "She had already {{resigned}} herself to being alone that night.",
            },
            {
              ru: "Ему никогда не приходило на ум то, что другие тоже могут быть правы.",
              en: "It never {{occurred}} to him that others might be right too.",
            },
            {
              ru: "Он сослался на то, что я говорил за день перед этим.",
              en: "He {{referred}} to what I had said the day before.",
            },
            {
              ru: "Не обращай внимание на того глупого человека.",
              en: "Don’t {{pay attention}} to that silly man.",
            },
            { ru: "Я сразу же займусь этим.", en: "I will {{see}} to it at once." },
            {
              ru: "Я с самого начала был против этого.",
              en: "I have been {{opposed}} to it from the beginning.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          В следующем упражнении повторим материал, изученный в этом уроке. Переведите на английский
          язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я не буду дольше мириться с твоей ленью.",
              en: "{{I won’t put up with your idleness any longer.}}",
            },
            {
              ru: "Их ждет разочарование.",
              en: "{{They are in for a disappointment.}}",
            },
            {
              ru: "Мы не смогли помешать ему испортить наш день.",
              en: "{{We couldn’t prevent him from spoiling our day.}}",
            },
            {
              ru: "Почему ты против этой процедуры?",
              en: "{{Why are you opposed to this procedure?}}",
            },
            {
              ru: "Тот мальчик по-прежнему сердит на своего учителя.",
              en: "{{That boy is still angry with his teacher.}}",
            },
            {
              ru: "Мы должны принимать во внимание тот факт, что она еще ребенок.",
              en: "{{We have to allow for the fact that she is still a child.}}",
            },
            {
              ru: "Я думаю, что это слово произошло от какого-то французского слова.",
              en: "{{I think this word is derived from a French one.}}",
            },
            {
              ru: "Конечно, ты имеешь право сделать собственный выбор.",
              en: "{{Of course you are entitled to make your own choice.}}",
            },
            {
              ru: "Ты ошибаешься, если думаешь, что мы можем обойтись без армии.",
              en: "{{You are wrong if you think we can dispense with an army.}}",
            },
            {
              ru: "Надежность компенсирует недостаточную скорость автомобиля.",
              en: "{{Reliability makes up for the car’s lack of speed.}}",
            },
            {
              ru: "Откуда происходит этот стиль музыки?",
              en: "{{Where does this kind of music originate from?}}",
            },
            {
              ru: "Художник сослался на свои предыдущие картины.",
              en: "{{The artist referred to his earlier paintings.}}",
            },
            {
              ru: "Не говори так быстро. Я не могу за тобой успеть.",
              en: "{{Don’t speak so fast. I can’t keep up with you.}}",
            },
            {
              ru: "Давайте надеяться на лучшее, и приготовимся к худшему.",
              en: "{{Let’s hope for the best and prepare for the worst.}}",
            },
            {
              ru: "Как ты можешь отличить одного котенка от другого?",
              en: "{{How can you distinguish one kitten from another?}}",
            },
            {
              ru: "Я боюсь, что тебе следует с этим примириться.",
              en: "{{I am afraid you will have to resign yourself to it.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Поупражняйтесь в произношении. Читайте группы слов, в которых повторяются одинаковые
          звуки:
        </p>
        <div>
          <p>
            resort — caution — abroad — daughter — audible
            <br />
            miser — idle — pride — kind — nine
            <br />
            suspense — respect — ten — defend — less
            <br />
            proceed — lead — mean — seem — eighteen
          </p>
        </div>
      </Group>
    </>
  );
}
