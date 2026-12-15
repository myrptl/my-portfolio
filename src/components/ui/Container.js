import { Utility } from "@/constants";
import { cx } from "@/utils";

export default function Container({ as: Tag = "div", className, children }) {
  return <Tag className={cx(Utility.container, className)}>{children}</Tag>;
}
