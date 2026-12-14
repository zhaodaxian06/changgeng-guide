import React from "react";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";

const ENTRIES = [
  {
    to: "/docs/admission",
    title: "专硕研究生",
    tag: "报考 → 毕业",
    desc: "报考流程、复试与导师双选、规培衔接、毕业与学位。按时间线组织。",
  },
  {
    to: "/docs/clinical",
    title: "临床八年制",
    tag: "见实习",
    desc: "轮转安排、出科考核、值班与请假。以「这一科怎么过」为单位。",
  },
  {
    to: "/docs/bme",
    title: "医工交叉",
    tag: "双导师",
    desc: "双导师与课题衔接、数据合规、论文与专利的边界。",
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
            <Link className="cg-btn" to="/docs/about/contribute">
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
            规则细节：<Link to="/docs/about/sources">来源分级</Link>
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
