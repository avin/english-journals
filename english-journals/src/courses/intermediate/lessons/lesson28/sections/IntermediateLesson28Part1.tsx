import { ExerciseSection } from "@/components/common/ExerciseSection/ExerciseSection";
import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function IntermediateLesson28Part1() {
  return (
    <>
      <h2>УРОК 28. ЧАСТЬ ПЕРВАЯ</h2>
      <ExerciseSection title="A.">
        <Group>
          <p>
            Дополните английские предложения одним из следующих слов: 1. wedding　2. wedding-day　3.
            wedding-ring　4. God　5. bride　6. bridegroom　7. guests　8. bachelor　9. marriage　10.
            divorce　11. relatives　12. service
          </p>
          <TransExercise
            direction="ru-en"
            items={[
              {
                ru: "Невеста была одета в белое.",
                en: "The {{bride}} was dressed in white.",
              },
              {
                ru: "В день их свадьбы была прекрасная погода.",
                en: "The weather was fine on their {{wedding-day}}.",
              },
              {
                ru: "Были приглашены все их родственники.",
                en: "All their {{relatives}} have been invited.",
              },
              {
                ru: "Не употребляй имя Бога без серьезной причины.",
                en: "Don’t use the name of {{God}} without good reason.",
              },
              {
                ru: "Он не будет долго холостяком.",
                en: "He will not be a {{bachelor}} for long.",
              },
              {
                ru: "Знаешь ли ты, сколько будет гостей?",
                en: "Do you know how many {{guests}} there will be?",
              },
              {
                ru: "Во время службы произошел неприятный инцидент.",
                en: "There was an unpleasant incident during the {{service}}.",
              },
              {
                ru: "Обручальные кольца невозможно было найти.",
                en: "The {{wedding-rings}} could not be found.",
              },
              { ru: "Их брак счастливый?", en: "Is their {{marriage}} a happy one?" },
              {
                ru: "Мы идем на золотую свадьбу на следующей неделе.",
                en: "We are attending a golden {{wedding}} next week.",
              },
              {
                ru: "Жених - мой хороший приятель.",
                en: "The {{bridegroom}} is a good friend of mine.",
              },
              {
                ru: "Сколько браков заканчивается разводом?",
                en: "How many marriages end in {{divorce}}?",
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
                ru: "Я не думаю, что те люди религиозны.",
                en: "I don’t think those people are {{religious}}.",
              },
              {
                ru: "За кого она собирается выйти замуж?",
                en: "Whom is she going to {{marry}}?",
              },
              {
                ru: "Невероятно, как быстро он выздоровел.",
                en: "It’s {{incredible}} how fast he has recovered.",
              },
              {
                ru: "Они выглядят очень счастливыми.",
                en: "They {{look}} very happy.",
              },
              {
                ru: "Можешь ли ты объяснить эту огромную разницу?",
                en: "Can you account for this {{enormous}} difference?",
              },
              { ru: "Он скоро с ней разведется.", en: "He will soon {{divorce}} her." },
              {
                ru: "Я думаю, что будет лучше, если я останусь один (неженатым).",
                en: "I think it’s better for me to stay {{single}}.",
              },
              {
                ru: "Двести человек присутствовали на службе.",
                en: "Two hundred people {{attended}} the service.",
              },
              {
                ru: "Я никогда не был так счастлив.",
                en: "I’ve never been so {{happy}}.",
              },
              {
                ru: "Ругаться - глупая привычка.",
                en: "{{Swearing}} is a silly habit.",
              },
              {
                ru: "Они обручены уже полгода.",
                en: "They have been {{engaged}} for half a year.",
              },
              {
                ru: "Трудно поверить, что это уже давно в прошлом.",
                en: "It’s hard to {{believe}} it’s already that long ago.",
              },
            ]}
          />
        </Group>
      </ExerciseSection>
      <Group>
        <p>Переведите на английский язык, используя уже изученные в курсе правила:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Были подожжены несколько амбаров.",
              en: "{{Several barns were set fire to.}}",
            },
            {
              ru: "Очень смеялись над ребятами, которые не отважились сделать это.",
              en: "{{Great fun was made of boys that didn’t dare to do it.}}",
            },
            {
              ru: "Новости об атаке было уделено мало внимания.",
              en: "{{The news of the attack was paid little attention to.}}",
            },
            {
              ru: "Перевод снова был признан ошибочным?",
              en: "{{Was the translation found fault with again?}}",
            },
            {
              ru: "Те дети были сильно высмеяны.",
              en: "{{Those children were made great fun of.}}",
            },
            {
              ru: "Мало внимания было уделено хмурому (свинцовому) небу.",
              en: "{{Little attention was paid to the leaden sky.}}",
            },
            {
              ru: "Коты будут прекрасно ухожены. (страдательный залог)",
              en: "{{The cats will be taken excellent care of.}}",
            },
            {
              ru: "Остальные новости остались почти не замеченными.",
              en: "{{The rest of the news was taken hardly any attention.}}",
            },
            {
              ru: "Что еще здесь нужно сделать?",
              en: "{{What else is there to be done?}}",
            },
            {
              ru: "Лед еще слишком тонкий, чтобы по нему ходить.",
              en: "{{The ice is too thin yet to walk on.}}",
            },
            {
              ru: "Трудно было представить лучшую возможность.",
              en: "{{A better opportunity was hard to imagine.}}",
            },
            {
              ru: "Сложно попасть в движущуюся цель.",
              en: "{{A moving target is difficult to hit.}}",
            },
            {
              ru: "Эта коробка слишком тяжелая, чтобы ее нести.",
              en: "{{This box is too heavy to carry.}}",
            },
            {
              ru: "Когда эти долги должны быть уплачены?",
              en: "{{When are these debts to be paid?}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Изучите очередную группу новых слов. Читайте их громко вслух, обращая внимание на перевод:
        </p>
        <VocabList
          items={[
            { en: "instant", ru: "мгновение, момент" },
            { en: "instance", ru: "пример" },
            { en: "particulars", ru: "детали, подробности" },
            { en: "supremacy", ru: "верховенство, превосходство" },
            { en: "option", ru: "выбор, вариант" },
            { en: "margin", ru: "поле (страницы), прибыль" },
            {
              en: "grudge",
              ru: "недовольство, зависть; в словосочетании: to bear grudge against - иметь зуб (на кого-то)",
            },
            { en: "modification", ru: "модификация, видоизменение" },
            { en: "justification", ru: "оправдание, извинение" },
            { en: "corruption", ru: "коррупция" },
            { en: "denial", ru: "отрицание, опровержение" },
            { en: "endeavours", ru: "усилия, старания" },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите слова еще раз в другом порядке:</p>
        <VocabList
          items={[
            { en: "justification", ru: "оправдание, извинение" },
            { en: "denial", ru: "отрицание, опровержение" },
            { en: "particulars", ru: "детали, подробности" },
            { en: "instant", ru: "мгновение, момент" },
            { en: "corruption", ru: "коррупция" },
            { en: "endeavours", ru: "усилия, старания" },
            { en: "supremacy", ru: "верховенство, превосходство" },
            { en: "option", ru: "выбор, вариант" },
            { en: "instance", ru: "пример" },
            { en: "margin", ru: "поле (страницы), прибыль" },
            { en: "modification", ru: "модификация, видоизменение" },
            {
              en: "grudge",
              ru: "недовольство, зависть; в словосочетании: to bear grudge against - иметь зуб (на кого-то)",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Используем новые слова в предложениях. Читайте их вслух, обращая внимание на перевод:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "They believe in the **supremacy** of white-skinned people.",
              ru: "Они верят в превосходство людей белой расы.",
            },
            {
              en: "In an **instant** the whole scene had changed.",
              ru: "В одно мгновение вся сцена изменилась.",
            },
            {
              en: "His **denial** won’t help him much.",
              ru: "Его опровержение не очень ему поможет.",
            },
            {
              en: "Can’t you give me any more **particulars**?",
              ru: "Не мог бы ты сообщить мне больше подробностей?",
            },
            {
              en: "All his **endeavours** came to nothing.",
              ru: "Все его усилия сошли на нет.",
            },
            {
              en: "Can’t this **corruption** be stopped?",
              ru: "Не может ли эта коррупция быть остановлена?",
            },
            {
              en: "Shall I give you a few **instances**?",
              ru: "Могу ли я привести тебе несколько примеров?",
            },
            {
              en: "Look at the words in the **margin** of the page.",
              ru: "Посмотри слова на поле страницы.",
            },
            {
              en: "There is no **justification** for such behaviour.",
              ru: "Нет оправдания такому поведению.",
            },
            {
              en: "Several **options** are open to you.",
              ru: "У тебя есть выбор из нескольких вариантов.",
            },
            {
              en: "This is the latest **modification**.",
              ru: "Это последняя модификация.",
            },
            {
              en: "He bears a **grudge** against you.",
              ru: "У него зуб на тебя.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Дополните английские предложения одним из новых слов:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Эта модификация необходима для того, чтобы самолет мог использоваться в пустыне.",
              en: "This {{modification}} is necessary for the plane to be used in the desert.",
            },
            {
              ru: "Это оставляет мне мало шансов (досл.: очень узкое поле) для прибыли.",
              en: "That leaves me a very narrow {{margin}} for profit.",
            },
            {
              ru: "Их старания будут успешны?",
              en: "Will their {{endeavours}} be successful?",
            },
            {
              ru: "Ему понадобилось только мгновение, чтобы достичь двери.",
              en: "It took him only an {{instant}} to reach the door.",
            },
            {
              ru: "Вам остался только один выбор.",
              en: "This is the only {{option}} left for us.",
            },
            {
              ru: "Я не мог вспомнить ни одного примера шантажа.",
              en: "I couldn’t remember a single {{instance}} of blackmail.",
            },
            {
              ru: "Газеты не дают никаких подробностей.",
              en: "The newspapers don’t give any {{particulars}}.",
            },
            {
              ru: "Их превосходству в воздухе вскоре пришел конец.",
              en: "Their {{supremacy}} in the air soon came to an end.",
            },
            {
              ru: "Они ищут оправдание своим преступлениям.",
              en: "They are looking for {{justification}} of their crimes.",
            },
            {
              ru: "Будешь ли ты достаточно сильным, чтобы противостоять коррупции?",
              en: "Will you be strong enough to resist {{corruption}}?",
            },
            {
              ru: "Он завидует мне с тех пор, как мне предоставили эту работу.",
              en: "He has had this {{grudge}} against me since this job was given to me.",
            },
            {
              ru: "Твое опровержение звучит не очень убедительно.",
              en: "Your {{denial}} doesn’t sound very convincing.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>И еще одна группа новых слов:</p>
        <VocabList
          items={[
            { en: "at the moment", ru: "в этот момент, сейчас" },
            { en: "to endeavour", ru: "стараться, прикладывать усилия" },
            { en: "momentous", ru: "важный, значительный" },
            { en: "to deny", ru: "отказываться, отговаривать, отрекаться" },
            { en: "instant", ru: "немедленный, мгновенный, растворимый" },
            { en: "to corrupt", ru: "подкупать, портить (морально)" },
            { en: "this instant", ru: "мгновенно, в этот момент, сейчас же" },
            { en: "to justify", ru: "оправдывать, объяснять" },
            { en: "to modify", ru: "модифицировать, видоизменять" },
            { en: "instantly", ru: "в мгновение ока, в тот же миг" },
            { en: "to grudge", ru: "завидовать, жалеть (что-либо)" },
            { en: "for instance", ru: "например" },
          ]}
        />
      </Group>
      <Group>
        <p>Используем новые слова в предложениях. Читайте вслух, работая над произношением.</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "I want you to do it **this instant**.",
              ru: "Я хочу, чтобы Вы сделали это немедленно.",
            },
            {
              en: "Don’t think you can **corrupt** me with your money.",
              ru: "Не думай, что тебе удастся подкупить меня деньгами.",
            },
            {
              en: "Can you **justify** such treatment?",
              ru: "Можешь ли ты оправдать такое обращение?",
            },
            {
              en: "The bullet **instantly** killed him.",
              ru: "Пуля мгновенно его убила.",
            },
            {
              en: "Surely you don’t **grudge** him his success?",
              ru: "Ведь ты, определенно, не завидуешь его успехам?",
            },
            {
              en: "They demand **instant** payment.",
              ru: "Они требуют мгновенной оплаты.",
            },
            {
              en: "Perhaps it doesn’t have to be **modified**.",
              ru: "Быть может, это не нужно модифицировать?",
            },
            {
              en: "**At the moment** it is sold out.",
              ru: "К настоящему моменту это распродано.",
            },
            {
              en: "Our losses can no longer be **denied**.",
              ru: "Наши потери больше нельзя отрицать.",
            },
            {
              en: "Have a look at this, **for instance**.",
              ru: "Взгляни, например, на это.",
            },
            {
              en: "He has always **endeavoured** to keep his business sound.",
              ru: "Он всегда старался, чтобы его бизнес был солидным.",
            },
            {
              en: "We heard about those **momentous** events.",
              ru: "Мы слышали об этих важных событиях.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Дополните английские предложения недостающими словами:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Самолет мгновенно вспыхнул.",
              en: "The plane {{instantly}} caught fire.",
            },
            {
              ru: "Он завидует мне из-за моего большого дома.",
              en: "He {{grudges}} me my large house.",
            },
            {
              ru: "В тот день были приняты важные решения.",
              en: "{{Momentous}} decisions were made that day.",
            },
            {
              ru: "Эти люди, например, должны были ждать очень долго.",
              en: "These people, {{for instance}}, have been kept waiting for too long.",
            },
            {
              ru: "Видел ли ты видоизмененную версию этого?",
              en: "Have you seen it in its {{modified}} version?",
            },
            {
              ru: "Почему ты хочешь оправдать то, что сделал?",
              en: "Why are you trying to {{justify}} what you have done?",
            },
            {
              ru: "В этот момент его здесь нет.",
              en: "He isn’t here {{at the moment}}.",
            },
            {
              ru: "Мы должны стараться создать лучший мир.",
              en: "We have to {{endeavour}} to create a better world.",
            },
            {
              ru: "Любишь ли ты растворимый кофе?",
              en: "Do you like {{instant}} coffee?",
            },
            {
              ru: "Нет смысла отказываться: мы знаем, что Вы это сделали.",
              en: "It’s no use {{denying}}: we know you did it.",
            },
            {
              ru: "Сейчас же иди в свою комнату.",
              en: "Go to your room {{this moment}}.",
            },
            {
              ru: "Власть часто портит людей.",
              en: "Power often {{corrupts}} people.",
            },
          ]}
        />
      </Group>
      <p>
        <em>
          В грамматическом разделе мы рассмотрим еще несколько типов придаточных предложений, часто
          употребляющихся в английском языке. Во всех приведенных примерах эти предложения
          подчеркнуты вместе с союзами и союзными словами. Для простоты мы будем называть эти слова
          союзами. В предложении они выделены жирным шрифтом.
        </em>
      </p>
      <Group>
        <p>
          <strong>A. Придаточные предложения в роли подлежащего (подлежащные предложения):</strong>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "**__What__**__ you propose__ is impossible.",
              ru: "То, что ты предлагаешь, невозможно.",
            },
            {
              en: "__It__ is strange **__that__**__ he didn’t tell you__.",
              ru: "Это странно, что он не сказал тебе.",
            },
          ]}
        />

        <p>
          <em>
            Слово <strong>it</strong> во втором примере замещает подлежащее. Роль подлежащего
            выполняет подчеркнутое придаточное предложение.
          </em>
        </p>
      </Group>
      <Group>
        <p>
          <strong>
            B. Придаточные предложения в роли дополнения (дополнительные предложения):
          </strong>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "She asked me **__what__**__ I thought of it__.",
              ru: "Она спросила меня, что я об этом думаю.",
            },
            {
              en: "I think **__that__**__ it is time to go now__.",
              ru: "Я думаю, что уже пора идти.",
            },
            {
              en: "She knows **__where__**__ they live__.",
              ru: "Она знает, где они живут.",
            },
            {
              en: "They were talking about **__what__**__ they had seen__.",
              ru: "Они разговаривали о том, что видели.",
            },
            {
              en: "I am afraid **__that__**__ they saw me__.",
              ru: "Я боюсь, что они меня видели.",
            },
            {
              en: "Do you think it is necessary **__that__**__ he should know this__?",
              ru: "Ты думаешь, это необходимо, чтобы он это знал?",
            },
          ]}
        />

        <p>
          <em>
            Слово <strong>it</strong> в последнем примере тоже замещает подлежащее. Роль же
            подлежащего выполняет подчеркнутое придаточное предложение.
          </em>
        </p>
      </Group>
      <Group>
        <p>Переведите предложения на английский язык:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "То, что они стараются делать, очень сложно.",
              en: "{{What they endeavour to do is very difficult.}}",
            },
            {
              ru: "Я предполагаю, что она опоздает.",
              en: "{{I expect that she will be late.}}",
            },
            {
              ru: "Жаль, что ты не можешь прийти.",
              en: "{{It’s a pity that you can’t come.}}",
            },
            {
              ru: "Ты знаешь, когда закрываются магазины?",
              en: "{{Do you know when the shops close?}}",
            },
            {
              ru: "Не говори никому о том, что ты только что видел. (страдательный залог)",
              en: "{{What you have just seen should not be told to anybody.}}",
            },
            {
              ru: "Я боюсь, что не могу тебе помочь.",
              en: "{{I’m afraid that I can’t help you.}}",
            },
            {
              ru: "Ясно, что они не могут нам сказать.",
              en: "{{It is clear that they can’t tell us.}}",
            },
            {
              ru: "Ты думаешь, это важно, чтобы ему сделать предоплату?",
              en: "{{Do you think it important that he should be paid in advance?}}",
            },
            {
              ru: "Он считает, что, делая это, можно заработать немного.",
              en: "{{He thinks that there is not much to be gained by doing that.}}",
            },
            {
              ru: "Это почти невероятно, что ты уже здесь.",
              en: "{{It is almost incredible that you are here already.}}",
            },
            {
              ru: "Ты спросил, что уже выполнено?",
              en: "{{Did you ask what had been accomplished?}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          <strong>
            C1. Придаточные предложения в роли определения (определительные предложения):
          </strong>
        </p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "She is **__what__**__ she always wanted to be__.",
              ru: "Она является тем, кем всегда хотела быть.",
            },
            {
              en: "This is not **__what__**__ has been promised to me__.",
              ru: "Это не то, что мне обещали.",
            },
            {
              en: "She doesn’t look **__what__**__ she really is__.",
              ru: "Она не выглядит такой, какой она есть на самом деле.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите на английский язык:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Такой случай был тем, чего она всегда боялась. (досл. перевод)",
              en: "{{Such an accident was what she had always feared.}}",
            },
            {
              ru: "Мой отец имеет такую же специальность, как и у его отца (досл.: является тем, кем был его отец).",
              en: "{{My father is what his father was.}}",
            },
            {
              ru: "Результатом этой забастовки было то, что было предсказано.",
              en: "{{The result of the strike was what had been predicted.}}",
            },
            {
              ru: "Она выглядит такой, какой она есть?",
              en: "{{Does she look what she is?}}",
            },
            {
              ru: "Ты по-прежнему являешься тем, кем был до войны?",
              en: "{{Are you still what you were before the war?}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>C2.</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "She has made you **__what__**__ you are now__.",
              ru: "Она сделала из тебя такого человека, каким ты есть сейчас.",
            },
            {
              en: "You may call it **__what__**__ you like__.",
              ru: "Ты можешь это назвать так, как тебе нравится.",
            },
            {
              en: "They left the room **__as__**__ they had found it__.",
              ru: "Они оставили комнату такой, какой ее застали.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>C3.</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "The news **__that__**__ the fighting had stopped__ made us very happy.",
              ru: "Новость о том, что битва закончилась, сделала нас очень счастливыми.",
            },
            {
              en: "The fact **__that__**__ you are older than I am__ does not mean that I have no rights at all.",
              ru: "(Тот) Факт, что ты старше меня, не означает, что у меня вообще нет никаких прав.",
            },
            {
              en: "The idea **__that__**__ children should be seen but not heard__ is considered old-fashioned now.",
              ru: "(Та) Мысль, что детей должно быть видно, но не слышно, сейчас считается старомодной.",
            },
            {
              en: "There is no doubt **__that__**__ she will recover__.",
              ru: "Нет сомнений, что она поправится.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Переведите на английский язык:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Опасность, что это может сломаться, очень реальна.",
              en: "{{The danger that it may break down is very real.}}",
            },
            {
              ru: "Мысль, что, может быть, уже поздно, постоянно возвращалась к нему.",
              en: "{{The thought that it might be too late already kept coming back to him.}}",
            },
            {
              ru: "Страх, что он может умереть, добавил ему много сил.",
              en: "{{The fear that he might die gave him great strength.}}",
            },
            {
              ru: "Надежда, что это еще может мне удаться, все еще заставляла меня идти.",
              en: "{{The hope that I might succeed yet kept me going.}}",
            },
            {
              ru: "Нет сомнения, что это можно сделать.",
              en: "{{There is no doubt that it can be done.}}",
            },
            {
              ru: "Предложение, что мы должны еще немного подождать, было отвергнуто.",
              en: "{{The suggestion that we should wait a bit longer was rejected.}}",
            },
            {
              ru: "Известие о том, что столица подверглась бомбардировке, дошло до нас вечером.",
              en: "{{The news that the capital had been bombed reached us in the evening.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Изучите прилагательные и образованные от них при помощи суффикса <strong>-ity</strong>{" "}
          существительные:
        </p>
        <VocabList
          items={[
            { en: "pure – purity", ru: "чистый; чистота" },
            { en: "intense – intensity", ru: "интенсивный; интенсивность" },
            { en: "solemn – solemnity", ru: "торжественный; торжество" },
            { en: "dense – density", ru: "плотный; плотность" },
            { en: "vain – vanity", ru: "тщеславный, тщеславие; тщетный, тщета" },
            { en: "simple – simplicity", ru: "простой; простота" },
            { en: "fertile – fertility", ru: "изобильный, плодородный; изобилие, плодородие" },
            { en: "peculiar – peculiarity", ru: "особенный; особенность" },
            { en: "necessary – necessity", ru: "необходимый; необходимость" },
            { en: "odd – oddity", ru: "особенный, странный; особенность, странность" },
            { en: "sincere – sincerity", ru: "искренний; искренность" },
            { en: "severe – severity", ru: "строгий, жестокий; строгость, жестокость" },
            { en: "profound – profundity", ru: "глубокий; глубина" },
            { en: "stupid – stupidity", ru: "глупый; глупость" },
            { en: "immortal – immortality", ru: "бессмертный; бессмертие" },
            { en: "sane – sanity", ru: "здравый, здравомыслящий, здравомыслие" },
            { en: "rapid – rapidity", ru: "скорый; скорость" },
            { en: "generous – generosity", ru: "благородный; благородство" },
            { en: "antique – antiquity", ru: "античный; античность" },
            { en: "timid – timidity", ru: "застенчивый; застенчивость" },
            { en: "neutral – neutrality", ru: "нейтральный; нейтралитет" },
            { en: "brief – brevity", ru: "краткий; краткость" },
            { en: "dexterous – dexterity", ru: "удобный; удобство" },
            { en: "absurd – absurdity", ru: "абсурдный; абсурд" },
            { en: "prosperous – prosperity", ru: "процветающий; процветание" },
            { en: "infirm – infirmity", ru: "слабый; слабость" },
          ]}
        />
      </Group>
      <Group>
        <p>
          Переведите предложения на английский язык, используя изученные в этой части урока правила:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "То, что ты сделал, стоит больших денег.",
              en: "{{What you have made is worth a lot of money.}}",
            },
            {
              ru: "Это ясно, что цены будут и дальше расти.",
              en: "{{It is clear that prices will rise further.}}",
            },
            {
              ru: "Он знает, что нет смысла отказываться.",
              en: "{{He knows that it isn’t any use denying.}}",
            },
            {
              ru: "Это не то, о чем мне говорили.",
              en: "{{That is not what I have been told.}}",
            },
            {
              ru: "Оставь все так, как ты застанешь это.",
              en: "{{Leave everything exactly as you find it.}}",
            },
            {
              ru: "Его пожелание, чтобы он был информирован, будет учтено. (досл. перевод)",
              en: "{{His wish that he should be informed will be respected.}}",
            },
            {
              ru: "Нет сомнения, что их глупость будет стоить им денег.",
              en: "{{There is no doubt that their stupidity will cost them money.}}",
            },
            {
              ru: "Я люблю ее за ее простоту.",
              en: "{{I like her for her simplicity.}}",
            },
            {
              ru: "Это абсурд, что они не видят необходимости в забастовке.",
              en: "{{It is absurd that they don’t see the necessity of a strike.}}",
            },
            {
              ru: "Краткость его речи удивительна.",
              en: "{{The brevity of his speech is remarkable.}}",
            },
            {
              ru: "Разве ты не видишь странности ее поведения?",
              en: "{{Don’t you see the oddity of her behaviour?}}",
            },
            {
              ru: "Он любит читать книги об античности.",
              en: "{{He likes reading books about antiquity.}}",
            },
            {
              ru: "Есть быстрый рост безработицы.",
              en: "{{There is a rapid increase in unemployment.}}",
            },
            {
              ru: "Мы многим обязаны их благородству.",
              en: "{{We owe much to their generosity.}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Прочтите вслух группы слов с одинаковыми звуками:</p>
        <div>
          <p>
            grudge – corruption – much – such – but
            <br />
            momentous – supremacy – stretch – extend – generous
            <br />
            instant – timid – simple – fifth – limb
            <br />
            modification – oddity – prosperous – corruption – prospect
          </p>
        </div>
      </Group>
    </>
  );
}
