import { Icon } from "@/components/icon/icon";
import styles from "./plan_picker.module.css";

export interface Plan {
  id: "free" | "plus" | "pro";
  name: string;
  price: string;
  pricePerYear?: string;
  /** How much syncs, in the order it is shown. */
  limits: Readonly<
    Record<"spaces" | "tasks" | "bookmarks" | "habits" | "people", number>
  >;
  /** Something only this plan has. */
  extra?: string;
  action: string;
  href: string;
  /** Marked in the list, and the one selected to begin with. */
  popular?: boolean;
}

const NUMBERS = new Intl.NumberFormat("en-US");

/*
  Pick a plan on one side, read what it gives you on the other.

  These are ordinary radio buttons, and the stylesheet shows the details that
  belong to the checked one. So the picker needs no script, the arrow keys work,
  and all three plans are in the page for search engines and assistants.
*/
export function PlanPicker({ plans }: { plans: readonly Plan[] }) {
  return (
    <div className={styles.planPicker}>
      <div className={styles.choices} role="radiogroup" aria-label="Plan">
        {plans.map((plan) => (
          <label key={plan.id} className={styles.choice}>
            <input
              type="radio"
              name="plan"
              value={plan.id}
              defaultChecked={plan.popular}
            />
            <span className={styles.name}>
              {plan.name}{" "}
              {plan.popular && <span className={styles.badge}>Popular</span>}
            </span>{" "}
            <span className={styles.price}>
              {plan.price}
              {plan.pricePerYear && (
                <>
                  {" "}
                  <small>a month</small>{" "}
                  <small className={styles.pricePerYear}>
                    {plan.pricePerYear} a year
                  </small>
                </>
              )}
            </span>
          </label>
        ))}
      </div>

      <div className={styles.details}>
        {plans.map((plan) => (
          <article
            key={plan.id}
            className={styles.plan}
            data-plan={plan.id}
            aria-label={plan.name}
          >
            <dl>
              {Object.entries(plan.limits).map(([label, limit]) => (
                <div key={label}>
                  <dt>{label}</dt> <dd>{NUMBERS.format(limit)}</dd>
                </div>
              ))}
            </dl>
            <div className={styles.action}>
              {plan.extra && (
                <p>
                  <Icon name="check" size={18} />
                  {plan.extra}
                </p>
              )}
              <a
                href={plan.href}
                target={plan.href.startsWith("http") ? "_blank" : undefined}
                rel={plan.href.startsWith("http") ? "noreferrer" : undefined}
              >
                {plan.action}
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
