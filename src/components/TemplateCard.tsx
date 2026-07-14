type TemplateCardProps = {
  title: string;
  description: string;
  active?: boolean;
  onClick: () => void;
};

export default function TemplateCard({ title, description, active = false, onClick }: TemplateCardProps) {
  return (
    <button className={`template-card ${active ? 'active' : ''}`} onClick={onClick}>
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </button>
  );
}
