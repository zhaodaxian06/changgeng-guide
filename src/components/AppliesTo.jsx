import React from "react";

/**
 * 适用性条：一篇内容给谁看、什么年份窗口、临床强度。
 * 用法：
 * <AppliesTo who="专硕 · 八年制 · 4+4 · 专博" not="学硕 · 学博 · 医工交叉"
 *            clinical="全程 / 阶段" years="第 4–8 年" />
 * 所有参数都可省略；三个都不传时不渲染。
 */
export default function AppliesTo({ who, not, clinical, years }) {
  const items = [
    who ? { k: "适用", v: who, cls: "cg-applies__item--yes" } : null,
    not ? { k: "不适用", v: not, cls: "cg-applies__item--no" } : null,
    clinical ? { k: "临床强度", v: clinical } : null,
    years ? { k: "年份窗口", v: years } : null,
  ].filter(Boolean);

  if (items.length === 0) return null;

  return (
    <div className="cg-applies">
      {items.map((it) => (
        <span key={it.k} className={`cg-applies__item ${it.cls || ""}`}>
          <span className="cg-applies__k">{it.k}</span>
          <span className="cg-applies__v">{it.v}</span>
        </span>
      ))}
    </div>
  );
}
