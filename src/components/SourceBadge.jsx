import React from "react";

const LEVELS = {
  official: { label: "官方", cls: "cg-badge--official", hint: "招生简章、院内通知、公开文件" },
  multi: { label: "经验·多人", cls: "cg-badge--multi", hint: "3 人以上独立口述且一致" },
  single: { label: "经验·单人", cls: "cg-badge--single", hint: "单一口述，未交叉验证" },
};

/**
 * 来源等级徽章。用法：
 * <SourceBadge level="official" />
 */
export default function SourceBadge({ level = "single" }) {
  const item = LEVELS[level] || LEVELS.single;
  return (
    <span className={`cg-badge ${item.cls}`} title={item.hint}>
      {item.label}
    </span>
  );
}
