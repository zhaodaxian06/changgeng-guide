import React from "react";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";

const ENTRIES = [
  {
    to: "/docs/tags/八年制",
    title: "八年制",
    tag: "8 年 · 阶段临床",
    desc: "卓越医师-科学家 / 协和。基础、科研、临床三段怎么排，什么时候进医院。",
  },
  {
    to: "/docs/tags/专硕",
    title: "专硕",
    tag: "全程临床 · 住培并轨",
    desc: "临床医学专业学位硕士。报考、轮转、出科、住培结业与学位。",
  },
  {
    to: "/docs/tags/4-4",
    title: "4+4",
    tag: "4 年 · 第 3 年实习",
    desc: "卓越学者型医师项目。非医学本科推免入口，2 年医学 + 1 年实习 + 1 年进阶。",
  },
  {
    to: "/docs/tags/专博",
    title: "专博",
    tag: "部分临床 · 住三院",
    desc: "卓越医师（全日制/非全日制）。申请—考核、住培证、住三院之一、偶尔回校上课。",
  },
  {
    to: "/docs/tags/医工交叉",
    title: "医工交叉",
    tag: "不进临床 · 两地跑",
    desc: "临床医学交叉人才培养项目。1 年课程 + 1–2 年实践科研，双导师与数据合规。",
  },
  {
    to: "/docs/tags/学硕-学博",
    title: "学硕 / 学博",
    tag: "不进临床 · 两地跑",
    desc: "学术学位方向。课程、科研、毕业要求，本部与医院两头跑。",
  },
  {
    to: "/docs/programs/tracks",
    title: "我不确定自己属于哪类",
    tag: "对照表",
    desc: "七条路线怎么选：学位、学制、入口、什么时候进医院，一页对齐。",
  },
];

const REASONS = [
  {
    k: "三级来源",
    v: "官方 / 经验·多人 / 经验·单人，每条都标，不混着写。",
  },
  {
    k: "核实日期",
    v: "每条都有最后核实时间与复核到期日，过期会被标记。",
  },
  {
    k: "可纠错",
    v: "发现错误可以提交依据，修正记录留在版本历史里。",
  },
];

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout title="长庚指南" description={siteConfig.tagline}>
      <header className="cg-hero">
        <div className="cg-hero__inner">
          <p className="cg-hero__eyebrow">学生自发维护 · 非官方</p>
          <h1 className="cg-hero__title">长庚指南</h1>
          <p className="cg-hero__tagline">
            把散落在群聊和口口相传里的信息，
            <br className="cg-br" />
            整理成能搜索、能核对、能交接的条目。
          </p>
          <div className="cg-hero__actions">
            <Link className="cg-btn cg-btn--primary" to="/docs/intro">
              开始阅读
            </Link>
            <Link className="cg-btn" to="/docs/contribute/review">
              我要投稿
            </Link>
          </div>
          <p className="cg-hero__note">
            不代表清华大学、医学院或附属医院官方立场；一切以正式通知为准。
          </p>
        </div>
      </header>

      <main className="cg-main">
        <section>
          <h2 className="cg-section__title">选择你的入口</h2>
          <div className="cg-cards">
            {ENTRIES.map((e) => (
              <Link key={e.to} className="cg-card" to={e.to}>
                <div className="cg-card__head">
                  <span className="cg-card__title">{e.title}</span>
                  <span className="cg-card__tag">{e.tag}</span>
                </div>
                <p className="cg-card__desc">{e.desc}</p>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <h2 className="cg-section__title">为什么可以信一点</h2>
          <div className="cg-reasons">
            {REASONS.map((r) => (
              <div key={r.k} className="cg-reason">
                <div className="cg-reason__k">{r.k}</div>
                <p className="cg-reason__v">{r.v}</p>
              </div>
            ))}
          </div>
          <p className="cg-links">
            规则细节：<Link to="/docs/contribute/sources">来源分级</Link>
            {" · "}
            <Link to="/docs/about/privacy">隐私与免责</Link>
            {" · "}
            <Link to="/docs/about/roadmap">路线图与经费</Link>
          </p>
        </section>
      </main>
    </Layout>
  );
}
