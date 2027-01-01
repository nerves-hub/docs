// Draws a deployment workflow as numbered steps, styled by `.workflow-*` in style.css.
// Each step is { kind, name, detail }, where kind is "update", "watch", "approve" or "rest".
export const WorkflowSteps = ({ label, steps }) => {
  const kinds = {
    update: { icon: "download", text: "Update" },
    watch: { icon: "eye", text: "Watch" },
    approve: { icon: "user-check", text: "Approve" },
    rest: { icon: "download", text: "Update" },
  };

  return (
    <div className="workflow not-prose">
      <ol className="workflow-steps" aria-label={label}>
        {steps.map((step, index) => (
          <li key={index} className={`workflow-step workflow-${step.kind}`}>
            <div className="workflow-kind">
              <Icon icon={kinds[step.kind].icon} size={14} />
              <span>{kinds[step.kind].text}</span>
              <span className="workflow-number">{index + 1}</span>
            </div>
            <div className="workflow-name">{step.name}</div>
            <div className="workflow-detail">{step.detail}</div>
          </li>
        ))}
      </ol>
    </div>
  );
};
