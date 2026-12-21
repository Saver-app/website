import { DeviceScreenshot } from "@/components/device_screenshot/device_screenshot";
import { Icon } from "@/components/icon/icon";
import { TopicLinks } from "@/components/topic_links/topic_links";
import type { MATERIAL_SYMBOLS } from "@/constants";
import { TOPICS } from "@/lib/topics";
import type { Topic } from "@/lib/topics";
import styles from "./topic_page.module.css";

interface TopicPageProps {
  /** Which of the topics this page is, so it does not link to itself. */
  topic: Topic;
  title: string;
  intro: string;
  actions: React.ReactNode;
  note: string;
  media: React.ReactNode;
  children: React.ReactNode;
}

/* A browser may end a line after any hyphen, which reads badly in a title. */
function keepToDoTogether(title: string) {
  return title.split(/(to-do)/).map((part, index) =>
    part === "to-do" ? (
      <span key={index} className={styles.unbroken}>
        {part}
      </span>
    ) : (
      part
    ),
  );
}

/*
  The frame the topic pages share: what it is and a picture of it, then one
  block after another with its heading beside it, then the way to the others.
  Only the frame is shared. The words belong to each page.
*/
export function TopicPage({
  topic,
  title,
  intro,
  actions,
  note,
  media,
  children,
}: TopicPageProps) {
  const otherTopics = Object.values(TOPICS).filter(
    (other) => other.path !== topic.path,
  );

  return (
    <article className={styles.topicPage}>
      <header className={styles.header}>
        <div>
          <h1>{keepToDoTogether(title)}</h1>
          <p className={styles.intro}>{intro}</p>
          <div className={styles.actions}>{actions}</div>
          <p className={styles.note}>{note}</p>
        </div>
        <div className={styles.media}>{media}</div>
      </header>

      {children}

      <TopicBlock title="More in Saver.">
        <TopicLinks topics={otherTopics} />
      </TopicBlock>
    </article>
  );
}

interface TopicPhoneProps {
  /** A frame written by `npm run generate-device-frames`. */
  name: string;
  alt: string;
}

function TopicPhone({ name, alt }: TopicPhoneProps) {
  return (
    <div className={styles.phone}>
      <DeviceScreenshot
        name={name}
        alt={alt}
        sizes="(min-width: 768px) 250px, 196px"
        priority
      />
    </div>
  );
}

interface TopicCardProps {
  groups: readonly {
    title: string;
    rows: readonly { term: React.ReactNode; description?: string }[];
  }[];
}

/* Stands where the phone would, for the two topics that are not on a phone. */
function TopicCard({ groups }: TopicCardProps) {
  return (
    <div className={styles.card}>
      {groups.map((group) => (
        <section key={group.title}>
          <h2>{group.title}</h2>
          <dl>
            {group.rows.map((row, index) => (
              <div key={index}>
                <dt>{row.term}</dt>
                {row.description && <dd>{row.description}</dd>}
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}

interface TopicBlockProps {
  title: string;
  children: React.ReactNode;
}

function TopicBlock({ title, children }: TopicBlockProps) {
  return (
    <section className={styles.block}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

interface TopicFactsProps {
  facts: readonly {
    icon: (typeof MATERIAL_SYMBOLS)[number];
    title: string;
    description: string;
  }[];
}

function TopicFacts({ facts }: TopicFactsProps) {
  return (
    <ul className={styles.facts} role="list">
      {facts.map((fact) => (
        <li key={fact.title}>
          <span className={styles.tile} aria-hidden="true">
            <Icon name={fact.icon} size={20} />
          </span>
          <h3>{fact.title}</h3>
          <p>{fact.description}</p>
        </li>
      ))}
    </ul>
  );
}

interface TopicNotesProps {
  notes: readonly { title: string; body: React.ReactNode }[];
}

/* Questions and answers, or anything else that is a heading and some text. */
function TopicNotes({ notes }: TopicNotesProps) {
  return (
    <ul className={styles.notes} role="list">
      {notes.map((item) => (
        <li key={item.title}>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </li>
      ))}
    </ul>
  );
}

interface TopicStepsProps {
  steps: readonly { title: string; description: string }[];
}

function TopicSteps({ steps }: TopicStepsProps) {
  return (
    <ol className={styles.facts} role="list">
      {steps.map((step, index) => (
        <li key={step.title}>
          <span className={styles.tile} aria-hidden="true">
            {index + 1}
          </span>
          <h3>{step.title}</h3>
          <p>{step.description}</p>
        </li>
      ))}
    </ol>
  );
}

TopicPage.Phone = TopicPhone;
TopicPage.Card = TopicCard;
TopicPage.Block = TopicBlock;
TopicPage.Facts = TopicFacts;
TopicPage.Notes = TopicNotes;
TopicPage.Steps = TopicSteps;
