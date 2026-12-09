// Renders the **bold** segments of a dictionary string as <strong>.
export default function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*\*(.+?)\*\*/g).map((part, index) =>
        index % 2 === 1 ? (
          <strong key={index} className="text-slate-900">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}
