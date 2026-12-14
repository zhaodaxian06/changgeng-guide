import React from "react";

/**
 * 条目头部元信息条：来源等级 / 最后核实 / 核实人 / 复核到期 / 状态
 * 用法：
 * <VerifyBar level="official" verifiedAt="2026-01-05" verifiedBy="研会生活权益部"
 *            reviewDue="2026-07-05" status="draft" />
 */
const STATUS = {
  draft: { label: "草稿·待审", cls: "cg-status--draft" },
  beta: { label: "试运行·公开征错", cls: "cg-status--beta" },
  live: { label: "已核实上线", cls: "cg-status--live" },
};

const LEVEL_LABEL = {
  official: { text: "官方", cls: "cg-badge--official" },
  multi: { text: "经验·多人", cls: "cg-badge--multi" },
  single: { text: "经验·单人", cls: "cg-badge--single" },
};

export default function VerifyBar({
  level = "single",
  verifiedAt = "待填",
  verifiedBy = "待指定",
  reviewDue = "待定",
  status = "draft",
}) {
  const lv = LEVEL_LABEL[level] || LEVEL_LABEL.single;
  const st = STATUS[status] || STATUS.draft;
  return (
    <div className="cg-meta">
      <span className={`cg-badge ${lv.cls}`}>来源：{lv.text}</span>
      <span className="cg-meta__item">最后核实：{verifiedAt}</span>
      <span className="cg-meta__item">核实人：{verifiedBy}</span>
      <span className="cg-meta__item">复核到期：{reviewDue}</span>
      <span className={`cg-status ${st.cls}`}>{st.label}</span>
    </div>
  );
}
