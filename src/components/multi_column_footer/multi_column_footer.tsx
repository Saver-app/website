import { Wordmark } from "@/components/wordmark/wordmark";
import { FooterColumn } from "./components/footer_column";
import styles from "./multi_column_footer.module.css";

interface MultiColumnFooterProps {
  footnoteLeading?: React.ReactNode;
  footnoteTrailing?: React.ReactNode;
  children?: React.ReactNode;
}

interface MultiColumnFooterStackProps {
  children?: React.ReactNode;
}

export function MultiColumnFooter({
  children,
  footnoteLeading,
  footnoteTrailing,
}: MultiColumnFooterProps) {
  return (
    <footer className={styles.multiColumnFooter}>
      <div className={styles.linkColumns}>{children}</div>
      <div className={styles.footnotes}>
        <div>{footnoteLeading}</div>
        <div className={styles.footnoteTrailing}>{footnoteTrailing}</div>
      </div>
      {/* The navbar already names the site, so this one is only a picture. */}
      <div className={styles.wordmark}>
        <Wordmark alt="" />
      </div>
    </footer>
  );
}

MultiColumnFooter.Column = FooterColumn;

function MultiColumnFooterStack({ children }: MultiColumnFooterStackProps) {
  return <div className={styles.linkColumnStack}>{children}</div>;
}

MultiColumnFooter.Stack = MultiColumnFooterStack;
