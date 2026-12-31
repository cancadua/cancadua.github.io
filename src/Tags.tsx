export const Tags = ({ items }: { items: string[] }) => (
  <ul className="tags">
    {items.map((item) => <li key={item}>{item}</li>)}
  </ul>
);
