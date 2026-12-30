"use client";

import { useState } from "react";

import { Icon } from "@/components/icon/icon";
import styles from "./app_items.module.css";

export interface Task {
  title: string;
  done?: boolean;
}

export interface Habit {
  title: string;
  /** Days in a row, counting the ones ticked below. */
  streak: number;
  /** Days a week it is meant to be done. */
  goal: number;
  /** One entry per day, Monday first. `null` is a day that has not come yet. */
  week: readonly (boolean | null)[];
}

export interface Bookmark {
  title: string;
  site: string;
}

const WEEKDAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

/* The date the week starts on, as in the screenshots of the app. */
const FIRST_DATE = 16;

function Tick() {
  return (
    <span className={styles.tick} aria-hidden="true">
      <svg viewBox="0 0 24 24" focusable="false">
        <path d="M20 6 9 17l-5-5" />
      </svg>
    </span>
  );
}

export function TaskRow({ task }: { task: Task }) {
  const [done, setDone] = useState(Boolean(task.done));

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={done}
      className={styles.row}
      onClick={() => setDone(!done)}
    >
      <Tick />
      <span className={styles.rowText}>
        <span className={styles.taskTitle}>{task.title}</span>
      </span>
    </button>
  );
}

export function BookmarkRow({ bookmark }: { bookmark: Bookmark }) {
  return (
    <div className={styles.row}>
      <span className={styles.bookmarkIcon} aria-hidden="true">
        <Icon name="bookmark" size={18} />
      </span>
      <span className={styles.rowText}>
        <span>{bookmark.title}</span>{" "}
        <span className={styles.site}>{bookmark.site}</span>
      </span>
    </div>
  );
}

export function HabitCard({ habit }: { habit: Habit }) {
  const [week, setWeek] = useState(habit.week);
  const daysDone = week.filter(Boolean).length;
  const earlierDays = habit.streak - habit.week.filter(Boolean).length;

  return (
    <div className={styles.habit}>
      <div className={styles.habitHeader}>
        <span className={styles.streak}>
          <Icon name="local_fire_department" size={15} />
          <span>{earlierDays + daysDone}</span>
        </span>
        <span className={styles.habitTitle}>{habit.title}</span>
        <span className={styles.goal}>
          {daysDone} of {habit.goal} per week
        </span>
      </div>

      <div className={styles.progress} aria-hidden="true">
        <span
          style={{ width: `${Math.min(100, (daysDone / habit.goal) * 100)}%` }}
        />
      </div>

      <div className={styles.week}>
        {week.map((done, index) => (
          <button
            key={WEEKDAYS[index]}
            type="button"
            role="checkbox"
            aria-checked={Boolean(done)}
            aria-label={`${habit.title}, ${WEEKDAYS[index]}`}
            disabled={done === null}
            className={styles.day}
            onClick={() =>
              setWeek(week.map((day, other) => (other === index ? !day : day)))
            }
          >
            <span className={styles.weekday}>{WEEKDAYS[index][0]}</span>
            <span className={styles.date}>{FIRST_DATE + index}</span>
            <Tick />
          </button>
        ))}
      </div>
    </div>
  );
}
