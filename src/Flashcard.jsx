export default function Flashcard({ q, sid, onSelect }) {
  return (
    <div onClick={() => onSelect(q.id)} className={q.id === sid ? "selected" : ""}>
      <p>{q.id == sid ? q.answer : q.question}</p>
    </div>
  );
}
