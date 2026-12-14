import React from "react";

/**
 * 三类读者的入口卡片。用法：
 * <AudienceCard to="/docs/报考与入学" title="专硕研究生" desc="..." />
 */
export default function AudienceCard({ to, title, desc, tag }) {
  return (
    <a className="cg-card" href={to}>
      <div className="cg-card__head">
        <span className="cg-card__title">{title}</span>
        {tag ? <span className="cg-card__tag">{tag}</span> : null}
      </div>
      <p className="cg-card__desc">{desc}</p>
    </a>
  );
}
