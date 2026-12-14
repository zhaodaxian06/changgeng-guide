import React from "react";

/**
 * 免责声明。正文开头固定放一份（不是页脚）。
 */
export default function Disclaimer({ compact = false }) {
  if (compact) {
    return (
      <p className="cg-disclaimer cg-disclaimer--compact">
        学生自发维护，不代表医院或医学院官方立场；以科室与教学管理部门的正式通知为准。
      </p>
    );
  }
  return (
    <div className="cg-disclaimer">
      <strong>免责声明</strong>
      <p>
        本站由学生自发维护，<strong>不代表医院或医学院官方立场</strong>
        。条目均标注来源等级与核实日期，仅供参考；一切以科室、教学管理部门和医院的正式通知为准。
        发现错误或过期信息，请按「投稿与审核」中的方式提交纠错。
      </p>
    </div>
  );
}
