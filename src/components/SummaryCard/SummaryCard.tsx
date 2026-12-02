import "./SummaryCard.css";

interface SummaryCardProps {
  title: string;
  value: number;
  description: string;
  variant: "purple" | "green" | "orange";
}

function SummaryCard({ title, value, description, variant }: SummaryCardProps) {
  return (
    <article className={`summary-card summary-card--${variant}`}>
      <span className="summary-card__title">{title}</span>
      <strong className="summary-card__value">{value}</strong>
      <span className="summary-card__description">{description}</span>
    </article>
  );
}

export default SummaryCard;
