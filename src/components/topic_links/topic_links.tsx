import { Icon } from "@/components/icon/icon";
import type { Topic } from "@/lib/topics";
import styles from "./topic_links.module.css";

interface TopicLinksProps {
  topics: readonly Topic[];
}

export function TopicLinks({ topics }: TopicLinksProps) {
  return (
    <ul className={styles.topicLinks} role="list">
      {topics.map((topic) => (
        <li key={topic.path}>
          <a className={styles.link} href={topic.path}>
            <span className={styles.icon} aria-hidden="true">
              <Icon name={topic.icon} size={20} />
            </span>
            <h3>{topic.name}</h3>
            <p>{topic.summary}</p>
          </a>
        </li>
      ))}
    </ul>
  );
}
