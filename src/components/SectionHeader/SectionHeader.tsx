import './SectionHeader.css';

interface Props {
  number: string;
  heading: string;
  accentWord: string;
}

export default function SectionHeader({ number, heading, accentWord }: Props) {
  const parts = heading.split(accentWord);

  return (
    <div className="section-header reveal">
      <span className="section-header__number">{number}</span>
      <h2 className="section-header__heading">
        {parts[0]}
        <em>{accentWord}</em>
        {parts[1] ?? ''}
      </h2>
    </div>
  );
}
