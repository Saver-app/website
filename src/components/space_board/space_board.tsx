"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";

import {
  BookmarkRow,
  HabitCard,
  TaskRow,
  type Bookmark,
  type Habit,
  type Task,
} from "@/components/app_items/app_items";
import itemStyles from "@/components/app_items/app_items.module.css";
import { Icon } from "@/components/icon/icon";
import type { MATERIAL_SYMBOLS } from "@/constants";
import { TOPICS } from "@/lib/topics";
import styles from "./space_board.module.css";

interface Plan {
  id: string;
  label: string;
  icon: (typeof MATERIAL_SYMBOLS)[number];
  tasks: readonly Task[];
  bookmarks: readonly Bookmark[];
  habit: Habit;
}

/*
  Four things people plan, each with a few real-looking entries. All four have
  three tasks, three bookmarks, and one habit, so the board keeps its height
  when somebody switches between them.
*/
const PLANS: readonly Plan[] = [
  {
    id: "trip",
    label: "A trip",
    icon: "flight",
    tasks: [
      { title: "Book the flights", done: true },
      { title: "Buy the Japan Rail Pass" },
      { title: "Pack the plug adapter" },
    ],
    bookmarks: [
      { title: "Hakone: an easy trip from Tokyo", site: "japan.travel" },
      { title: "Kyoto in autumn", site: "en.wikipedia.org" },
      { title: "Making sushi at home", site: "en.wikipedia.org" },
    ],
    habit: {
      title: "Learn 10 words",
      streak: 9,
      goal: 5,
      week: [true, true, true, null, null, null, null],
    },
  },
  {
    id: "home",
    label: "Your home",
    icon: "home",
    tasks: [
      { title: "Pick up fresh groceries" },
      { title: "Call the plumber", done: true },
      { title: "Water the bonsai" },
    ],
    bookmarks: [
      { title: "Bonsai care basics", site: "en.wikipedia.org" },
      { title: "Making sushi at home", site: "en.wikipedia.org" },
      { title: "Lemon tree care", site: "en.wikipedia.org" },
    ],
    habit: {
      title: "Tidy 10 minutes",
      streak: 4,
      goal: 7,
      week: [true, true, true, true, null, null, null],
    },
  },
  {
    id: "semester",
    label: "A semester",
    icon: "school",
    tasks: [
      { title: "Hand in the lab report" },
      { title: "Print the reading list", done: true },
      { title: "Ask Nina about the slides" },
    ],
    bookmarks: [
      { title: "Spaced repetition", site: "en.wikipedia.org" },
      { title: "How citation works", site: "en.wikipedia.org" },
      { title: "Rule of thirds", site: "en.wikipedia.org" },
    ],
    habit: {
      title: "Read 20 minutes",
      streak: 12,
      goal: 5,
      week: [true, false, true, true, null, null, null],
    },
  },
  {
    id: "week",
    label: "Your week",
    icon: "sunny",
    tasks: [
      { title: "Plan the summer photo book", done: true },
      { title: "Call Alex about dinner" },
      { title: "Book a weekend cabin" },
    ],
    bookmarks: [
      { title: "Lisbon: places to visit", site: "en.wikipedia.org" },
      { title: "Iceland road trip", site: "en.wikipedia.org" },
      { title: "Meditation for beginners", site: "en.wikipedia.org" },
    ],
    habit: {
      title: "Drink water",
      streak: 12,
      goal: 7,
      week: [true, true, true, true, null, null, null],
    },
  },
];

/* The heading of a column, which leads to the page about that part of Saver. */
function ColumnHeading({
  topic,
  children,
}: {
  topic: (typeof TOPICS)[keyof typeof TOPICS];
  children: string;
}) {
  return (
    <h3>
      <Link href={topic.path}>
        <Icon name={topic.icon} size={20} />
        {children}
      </Link>
    </h3>
  );
}

/*
  "What are you planning?": pick one, and the three lists fill with what
  belongs to it. Everything can be ticked, the way it works in the app.
*/
export function SpaceBoard() {
  const [selected, setSelected] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const plan = PLANS[selected];

  const handleKeyDown = (event: React.KeyboardEvent) => {
    const target = {
      ArrowRight: (selected + 1) % PLANS.length,
      ArrowLeft: (selected + PLANS.length - 1) % PLANS.length,
      Home: 0,
      End: PLANS.length - 1,
    }[event.key];

    if (target === undefined) {
      return;
    }

    event.preventDefault();
    setSelected(target);
    tabRefs.current[target]?.focus();
  };

  return (
    <div className={`${styles.spaceBoard} ${itemStyles.items}`}>
      <div
        className={styles.plans}
        role="tablist"
        aria-label="What are you planning?"
        onKeyDown={handleKeyDown}
      >
        {PLANS.map((other, index) => (
          <button
            key={other.id}
            ref={(element) => {
              tabRefs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`${baseId}-${other.id}`}
            aria-selected={index === selected}
            aria-controls={`${baseId}-board`}
            tabIndex={index === selected ? 0 : -1}
            onClick={() => setSelected(index)}
          >
            <Icon name={other.icon} size={19} />
            {other.label}
          </button>
        ))}
      </div>

      <div
        className={styles.board}
        role="tabpanel"
        id={`${baseId}-board`}
        aria-labelledby={`${baseId}-${plan.id}`}
      >
        <div className={styles.column}>
          <ColumnHeading topic={TOPICS.toDoList}>Tasks</ColumnHeading>
          {/* The key starts each plan afresh and replays the entrance. */}
          <div className={styles.entries} key={plan.id}>
            {plan.tasks.map((task) => (
              <TaskRow key={task.title} task={task} />
            ))}
          </div>
        </div>

        <div className={styles.column}>
          <ColumnHeading topic={TOPICS.bookmarkManager}>Bookmarks</ColumnHeading>
          <div className={styles.entries} key={plan.id}>
            {plan.bookmarks.map((bookmark) => (
              <BookmarkRow key={bookmark.title} bookmark={bookmark} />
            ))}
          </div>
        </div>

        <div className={styles.column}>
          <ColumnHeading topic={TOPICS.habitTracker}>Habits</ColumnHeading>
          <div className={styles.entries} key={plan.id}>
            <HabitCard habit={plan.habit} />
          </div>
        </div>
      </div>
    </div>
  );
}
