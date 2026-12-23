import React from "react";
import useBaseUrl from "@docusaurus/useBaseUrl";

/**
 * 配图 + 图注。用法：
 * <Figure src="/img/changgeng/dorm-bed.webp" alt="宿舍床位"
 *         caption="长庚博士后公寓宿舍（图源：《长庚指南攻略 1.0》）" />
 */
export default function Figure({ src, alt, caption, width }) {
  return (
    <figure className="cg-figure">
      <img
        src={useBaseUrl(src)}
        alt={alt || caption || ""}
        loading="lazy"
        style={width ? { width } : undefined}
      />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
