import { Utility } from "@/constants";
import { cx } from "@/utils";

/** Small mono uppercase label for metadata: dates, numbers, categories. */
export default function MetaLabel({
  as: Tag = "span",
  className,
  children,
  ...rest
}) {
  return (
    <Tag className={cx(Utility.meta, className)} {...rest}>
      {children}
    </Tag>
  );
}
