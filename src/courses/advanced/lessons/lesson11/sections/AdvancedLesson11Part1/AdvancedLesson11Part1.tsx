import { Group } from "@/components/common/Group/Group";
import { TransExercise } from "@/components/common/TransExercise/TransExercise";
import { VocabList } from "@/components/common/VocabList/VocabList";
export function AdvancedLesson11Part1() {
  return (
    <>
      <h2>УРОК 11. ЧАСТЬ ПЕРВАЯ</h2>
      <p>Урок начнем с повторения некоторых слов, которые связаны с радио и телевидением.</p>
      <Group>
        <p>
          <strong>A.</strong> Дополните английские предложения недостающими словами или выражениями:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я не могу найти дистанционное управление.",
              en: "I can't find the {{remote control}}.",
            },
            {
              ru: "Какую радиостанцию ты обычно слушаешь?",
              en: "What {{radio station}} do you usually listen to?",
            },
            {
              ru: "В этом районе прием очень хороший.",
              en: "In this region the {{reception}} is very good.",
            },
            {
              ru: "Вчера я не мог слушать эту станцию, так как было много помех.",
              en: "I couldn't listen to that station yesterday because there was a lot of {{interference}}.",
            },
            {
              ru: "Уже некоторое время я ищу хороший телевизор.",
              en: "For some time I've been looking for a good {{TV set}}.",
            },
            {
              ru: "Изображение удивительно хорошее.",
              en: "The {{picture}} is surprisingly {{good}}.",
            },
            {
              ru: "Я должен купить еще один усилитель.",
              en: "I need to buy another {{amplifier}}.",
            },
            {
              ru: "В этом кинотеатре большой экран.",
              en: "In this cinema there's a large {{screen}}.",
            },
            {
              ru: "У меня никогда не было достаточно времени, чтобы смотреть мои любимые программы.",
              en: "I have never had enough time to watch my favourite {{programmes}}.",
            },
            {
              ru: "Сколько динамиков в этом радиоприемнике?",
              en: "How many {{loudspeakers}} are there in this radio set?",
            },
            {
              ru: "Визит Папы будет показан по телевидению.",
              en: "The Pope's visit will be {{televised}}.",
            },
            { ru: "Изображение очень четкое.", en: "The picture is very {{clear}}." },
            {
              ru: "Я не могу это смотреть, так как изображение искажено.",
              en: "I can't watch it because the picture is {{distorted}}.",
            },
            {
              ru: "Этот радиоприемник недостаточно чувствительный, чтобы принимать такие отдаленные станции.",
              en: "This radio set isn't {{sensitive}} enough to receive such remote stations.",
            },
            {
              ru: "У меня больше нет желания слушать ту радиостанцию. Давай переключим на другую.",
              en: "I don't feel like listening to that radio station any more. Let's {{switch over}} to another one.",
            },
            {
              ru: "Эти динамики недостаточно мощные, чтобы усилить этот звук.",
              en: "These loudspeakers aren't powerful enough to {{amplify}} this sound.",
            },
            {
              ru: "Этот фильм не будет дублирован.",
              en: "This film won't be {{dubbed}}.",
            },
            {
              ru: "Изображение слишком яркое, чтобы смотреть тот фильм.",
              en: "The picture is too {{bright}} to watch that film.",
            },
            { ru: "Что они объявили?", en: "What did they {{announce}}?" },
            {
              ru: "Это не переносной радиоприемник; Вы не можете взять его с собой.",
              en: "This isn't a {{portable}} radio set; you can't take it with you.",
            },
            {
              ru: "Эта передача будет идти в прямом эфире.",
              en: "It is going to be a {{live}} programme.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          <strong>B.</strong> Повторим использование местоимений <strong>all</strong>,{" "}
          <strong>each</strong> и <strong>every</strong>. Дополните предложения недостающими
          словами:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Все (они) присутствовали на собрании.",
              en: "They were {{all}} present at the meeting.",
            },
            {
              ru: "Он утверждает, что знает об этом все.",
              en: "He claims he knows {{all}} about it.",
            },
            {
              ru: "Это все, что я об этом слышал.",
              en: "That's {{all}} I've heard about it.",
            },
            { ru: "Все люди нуждаются в любви.", en: "{{All people}} need love." },
            {
              ru: "Все люди должны быть ответственными.",
              en: "{{All people}} should be responsible.",
            },
            {
              ru: "Я удивлен, что это все.",
              en: "I'm surprised that this is {{all}}.",
            },
            {
              ru: "Я разочарован тем, что все члены партии были против этого.",
              en: "I'm disappointed that {{all the members}} of the party were against it.",
            },
            {
              ru: "Все, что я знаю, так это то, что он умирает и никто не хочет ему помочь.",
              en: "{{All}} I know is that he is dying and no one wants to help him.",
            },
            { ru: "Они все живут вместе.", en: "They {{all}} live together." },
            {
              ru: "По моему мнению, это еще больше осложнило ситуацию.",
              en: "In my opinion that made the situation {{all the more complicated}}.",
            },
            {
              ru: "Она опрокинула кофе на (всю) себя.",
              en: "She spilled coffee {{all over herself}}.",
            },
            {
              ru: "У каждого из нас есть свое занятие.",
              en: "{{Each of us}} has something different to do.",
            },
            {
              ru: "Каждый из наших детей говорит на двух иностранных языках.",
              en: "{{Each of our children}} speaks two foreign languages.",
            },
            {
              ru: "Каждая дверь того здания была заперта.",
              en: "{{Each door}} of that building was locked.",
            },
            {
              ru: "Каждый студент будет иметь шанс поговорить с ним лично.",
              en: "{{Each student}} will have a chance to talk to him in person.",
            },
            {
              ru: "Тебе следует заходить каждую неделю.",
              en: "You should drop by {{every week}}.",
            },
            {
              ru: "Каждый врач принимает эту присягу.",
              en: "{{Every doctor}} takes this oath.",
            },
          ]}
        />
      </Group>

      <Group>
        <p>
          Представим новые слова, связанные с текстом, который расположен в этой части урока.
          Прочтите их несколько раз:
        </p>
        <VocabList
          items={[
            { en: "body", ru: "существенная часть, совокупность; состав (людей), коллектив" },
            { en: "scientist", ru: "ученый" },
            { en: "bond", ru: "связь, узы, оковы" },
            { en: "inconclusive", ru: "неубедительный; нерешающий, неокончательный" },
            { en: "indication", ru: "указание, показание; отсчет, признак; симптом" },
            { en: "aside from", ru: "кроме, за исключением" },
            { en: "benefit", ru: "выгода, польза; помогать, приносить пользу" },
            { en: "companionship", ru: "товарищеские отношения, товарищество" },
            { en: "isolated", ru: "изолированный, одинокий" },
            { en: "vulnerable", ru: "уязвимый, ранимый" },
            { en: "therapeutic", ru: "терапевтический, лечебный" },
            { en: "neurological", ru: "неврологический; на нервной почве" },
            { en: "disorder", ru: "расстройство, нарушение, расстройства, нарушения" },
            { en: "child abuse", ru: "жестокое обращение с детьми" },
            { en: "impairment", ru: "ухудшение, повреждение" },
          ]}
        />
      </Group>

      <Group>
        <p>Внимательно прочтите предложения с новыми словами:</p>
        <TransExercise
          direction="en-ru"
          items={[
            {
              en: "There is a growing **body** of evidence that he is guilty.",
              ru: "Существует все возрастающее количество доказательств того, что он виновен.",
            },
            {
              en: "**Scientists** have not discovered any cure for this disease.",
              ru: "Ученые не открыли лекарство от этой болезни.",
            },
            {
              en: "There is a close **bond** between me and my sister.",
              ru: "Меня и мою сестру связывают тесные узы.",
            },
            {
              en: "The evidence is still **inconclusive**.",
              ru: "Доказательства все еще неубедительны.",
            },
            {
              en: "Can you give me any **indication** about how to reply to his letter?",
              ru: "Можешь ли ты дать мне какое-нибудь указание о том, как ответить на его письмо?",
            },
            {
              en: "I won't accept this job because it is boring and **aside from** that, it isn't well paid.",
              ru: "Я не буду принимать эту работу, потому что она скучна и, кроме того, она плохо оплачивается.",
            },
            {
              en: "We didn't get much **benefit** from our holidays.",
              ru: "Мы не получили много пользы от нашего отпуска.",
            },
            {
              en: "She longed for **companionship**.",
              ru: "Она тосковала по товариществу.",
            },
            {
              en: "I'm feeling more and more **isolated**.",
              ru: "Я чувствую себя все более изолированным.",
            },
            {
              en: "This girl is **vulnerable** to criticism.",
              ru: "Эта девочка уязвима для критики.",
            },
            {
              en: "He believes in the **therapeutic** effect of work.",
              ru: "Он верит в лечебный эффект работы.",
            },
            {
              en: "This is a **neurological** disease.",
              ru: "Это неврологическое заболевание.",
            },
            {
              en: "There is evidence showing that this is a kidney **disorder**.",
              ru: "Есть доказательства того, что это почечное расстройство.",
            },
            {
              en: "The book is about **child abuse**.",
              ru: "Эта книга о жестоком обращении с детьми.",
            },
            {
              en: "This disease may lead to hearing **impairment**.",
              ru: "Это заболевание может привести к ухудшению слуха.",
            },
          ]}
        />
      </Group>
      <Group>
        <p>
          Обратите внимание на конструкцию со словом body, которая встретилась в одном из
          предложений:
        </p>
        <p>There is a growing body of evidence that he is guilty.</p>
      </Group>
      <Group>
        <p>Для закрепления новых слов дополните ими английские предложения:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Как нам получить большой объём данных?",
              en: "How can we get a vast {{body}} of data?",
            },
            {
              ru: "Эти страны связаны узами дружбы.",
              en: "These countries are linked by {{bonds}} of friendship.",
            },
            {
              ru: "Встреча между этими странами была безрезультатной.",
              en: "The meeting between these countries was {{inconclusive}}.",
            },
            {
              ru: "Существует много признаков того, что процентные ставки вскоре вырастут.",
              en: "There are many {{indications}} that the interest rate will soon rise.",
            },
            {
              ru: "Ньютон был выдающимся ученым.",
              en: "Newton was an outstanding {{scientist}}.",
            },
            {
              ru: "Кроме Джона, никто не провалил экзамен.",
              en: "{{Aside from}} John nobody failed the exam.",
            },
            {
              ru: "Мне не хватает общества моей мамы.",
              en: "I miss my mother's {{companionship}}.",
            },
            {
              ru: "Я думаю, что вскоре он будет изолирован.",
              en: "I think he will soon become {{isolated}}.",
            },
            {
              ru: "Пожилые люди, которые живут в одиночестве, особенно ранимы.",
              en: "Elderly people who live alone are especially {{vulnerable}}.",
            },
            {
              ru: "Этот воздух оказывает на меня лечебное действие.",
              en: "This air has a {{therapeutic}} effect on me.",
            },
            {
              ru: "Это — прогрессирующее заболевание нервной системы.",
              en: "This is a progressive {{neurological}} disease.",
            },
            {
              ru: "Она страдает от расстройства желудка.",
              en: "She suffers from a stomach {{disorder}}.",
            },
            {
              ru: "Можешь ли ты доказать, что это было жестокое обращение с детьми?",
              en: "Can you prove that it was {{child abuse}}?",
            },
            {
              ru: "Я надеюсь, что это не приведет к ухудшению зрения.",
              en: "I hope it won't lead to vision {{impairment}}.",
            },
            {
              ru: "Какая от этого польза для нас?",
              en: "What's the {{benefit}} of that for us?",
            },
          ]}
        />
      </Group>
      <Group>
        <p>Запомните еще два выражения со словом impairment:</p>
        <p>
          <strong>hearing impairment</strong> — ухудшение слуха
        </p>
        <p>
          <strong>vision impairment</strong> — ухудшение зрения
        </p>
      </Group>
      <Group>
        <p>
          Знакомство с новыми словами позволит Вам понять первую часть нашего текста, посвященного
          исследованиям полезного влияния животных на здоровье людей. Прочтите текст очень
          внимательно:
        </p>
        <div>
          <p>
            <strong>Pet Owning and Human Health</strong>
          </p>
          <p>
            A growing body of research suggests that pets may be more than good companions; they may
            be good for our health too. Although pet owning has been common for thousands of years,
            only recently have scientists begun studying the human-animal bond and the effect it can
            have on our mental and physical health. While results are still inconclusive, there are
            indications that aside from the benefit of companionship for people who feel isolated or
            vulnerable, therapeutic involvement with pets can be effective in treating heart
            disease, neurological disorders, child abuse, family stress, learning impairment and
            physical disabilities.
          </p>
        </div>
        <p>
          Переведите все предложения текста на русский язык. Для облегчения мы разделим его на
          короткие фрагменты:
        </p>
        <TransExercise
          direction="en-ru"
          excludeFromPractice
          items={[
            {
              en: "A growing body of research suggests that pets may be more than good companions;",
              ru: "Все возрастающий объем исследований позволяет предположить, что домашние животные могут быть больше, чем хорошими компаньонами;",
            },
            {
              en: "they may be good for our health too.",
              ru: "они могут быть полезны и для нашего здоровья.",
            },
            {
              en: "Although pet owning has been common for thousands of years, only recently have scientists begun studying the human-animal bond",
              ru: "Хотя содержание домашних животных принято уже тысячи лет, только недавно ученые начали изучать связь между людьми и животными",
            },
            {
              en: "and the effect it can have on our mental and physical health.",
              ru: "и влияние, которое она может иметь на наше психическое и физическое здоровье.",
            },
            {
              en: "While results are still inconclusive,",
              ru: "Хотя результаты еще неокончательные,",
            },
            {
              en: "there are indications that aside from the benefit of companionship for people who feel isolated or vulnerable, therapeutic involvement with pets can be effective in treating heart disease,",
              ru: "существуют признаки того, что, кроме пользы от общения для людей, которые чувствуют себя изолированными или уязвимыми, терапевтическое вовлечение домашних животных может быть эффективным при лечении болезней сердца,",
            },
            {
              en: "neurological disorders, child abuse, family stress,",
              ru: "неврологических расстройств, жестокого обращения с детьми, семейного стресса,",
            },
            {
              en: "learning impairment and physical disabilities.",
              ru: "нарушений способности к обучению и физических недостатков.",
            },
          ]}
        />
        <p>Прочтите текст еще раз, чтобы правильно ответить на следующие вопросы:</p>
        <TransExercise
          direction="en-en2"
          items={[
            {
              en: "What does a growing body of research suggest?",
              en2: "{{A growing body of research suggests that animals may be more than good companions; they may be good for our health too.}}",
            },
            {
              en: "How long has pet owning been common?",
              en2: "{{Pet owning has been common for thousands of years.}}",
            },
            {
              en: "What have scientists begun studying recently?",
              en2: "{{Recently scientists have begun studying the human-animal bond and the effect it can have on our mental and physical health.}}",
            },
            {
              en: "What can therapeutic involvement with pets be effective in?",
              en2: "{{Therapeutic involvement with pets can be effective in treating heart disease, neurological disorders, child abuse, family stress, learning impairment and physical disabilities.}}",
            },
          ]}
        />
      </Group>

      <Group>
        <p>Переведите словосочетания и предложения на английский язык:</p>
        <TransExercise
          direction="ru-en"
          excludeFromPractice
          items={[
            {
              ru: "все большее количество исследований",
              en: "{{a growing body of research}}",
            },
            { ru: "общепринято тысячи лет", en: "{{common for thousands of years}}" },
            { ru: "связь между людьми и животными", en: "{{the human-animal bond}}" },
            {
              ru: "изучать связь между людьми и животными",
              en: "{{to study the human-animal bond}}",
            },
            {
              ru: "физическое и психическое здоровье",
              en: "{{mental and physical health}}",
            },
            { ru: "кроме пользы от", en: "{{aside from the benefit of}}" },
            { ru: "лечить болезни сердца", en: "{{to treat heart disease}}" },
            {
              ru: "Результаты по-прежнему неокончательные.",
              en: "{{Results are still inconclusive.}}",
            },
            {
              ru: "Существуют признаки того, что ...",
              en: "{{There are indications that ...}}",
            },
          ]}
        />
      </Group>
      <Group>
        <p>В грамматическом разделе повторим конструкции there is и it is.</p>
        <p>
          There is — находится, существует, есть; it is — это, есть. It's raining. There is a lot of
          rain.
        </p>
        <p>
          It's hot. It's Thursday. It's ten miles from X to Z. How's it going? It's fun being here.
        </p>
        <p>It's no use doing that. Также возможно: There's no use (in) doing that.</p>
        <p>
          <s>There is hot.</s> <s>There is Thursday.</s> <s>There's ten miles from X to Z.</s>{" "}
          <s>How's there going?</s> <s>There's fun being here.</s>
        </p>
      </Group>

      <Group>
        <p>Самостоятельно переведите предложения на английский язык:</p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Есть ли что-нибудь, что ты хотел бы обсудить со мной?",
              en: "{{Is there anything you would like to discuss with me?}}",
            },
            { ru: "Снег идет уже неделю.", en: "{{It has been snowing for a week.}}" },
            {
              ru: "Прошлой зимой было много снега.",
              en: "{{There was a lot of snow last winter.}}",
            },
            {
              ru: "Нет смысла обсуждать это сейчас.",
              en: "{{It's no use discussing it now.}}",
            },
            { ru: "Есть ли кто-нибудь снаружи?", en: "{{Is there anyone outside?}}" },
            {
              ru: "Было весело подниматься на такие высокие горы.",
              en: "{{It was fun climbing such high mountains.}}",
            },
            {
              ru: "Сколько деревень есть в этом районе?",
              en: "{{How many villages are there in this region?}}",
            },
            {
              ru: "В этом городе нет театров.",
              en: "{{There are no theatres in this town.}}",
            },
            { ru: "Это вопрос пяти минут.", en: "{{It's a matter of five minutes.}}" },
            {
              ru: "Произошла неприятная авария.",
              en: "{{There has been a nasty accident.}}",
            },
            { ru: "Какой прекрасный день!", en: "{{What a nice day it is!}}" },
          ]}
        />
      </Group>
      <Group>
        <p>
          В последнем упражнении этой части урока закрепим новые слова и грамматические правила.
          Переведите на английский язык:
        </p>
        <TransExercise
          direction="ru-en"
          items={[
            {
              ru: "Я не уверен в том, является ли это неврологическим расстройством.",
              en: "{{I'm not sure whether this is a neurological disorder.}}",
            },
            {
              ru: "Появляется все больше доказательств того, что он был причастен к убийству.",
              en: "{{There's a growing body of evidence that he was involved in the murder.}}",
            },
            {
              ru: "У тебя нет причины чувствовать себя все более изолированным.",
              en: "{{You have no reason to feel more and more isolated.}}",
            },
            {
              ru: "Нравится ли Вам его общество?",
              en: "{{Do you enjoy his companionship?}}",
            },
            { ru: "Какой сегодня день?", en: "{{What day is it today?}}" },
            { ru: "Сегодня будет жарко.", en: "{{It's going to be hot today.}}" },
            {
              ru: "Я думаю, что в комнате никого нет.",
              en: "{{I think there's nobody in the room.}}",
            },
            {
              ru: "Нет смысла начинать новый проект.",
              en: "{{It's no use launching a new project.}}",
            },
            {
              ru: "В июле было немного дождей.",
              en: "{{There wasn't much rain in July.}}",
            },
            { ru: "Будет ли сегодня дождь?", en: "{{Is it going to rain today?}}" },
            { ru: "Целый день облачно.", en: "{{It's been cloudy all day.}}" },
            { ru: "Вчера была гроза.", en: "{{There was a thunderstorm yesterday.}}" },
          ]}
        />
      </Group>
    </>
  );
}
