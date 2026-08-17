import Button from "./Button";

export default function Modal({ title, children, onClose }) {
  return (
    <div className="modal-backdrop">
      <section className="modal card">
        <h2>{title}</h2>
        {children}
        <Button variant="secondary" onClick={onClose}>
          Close
        </Button>
      </section>
    </div>
  );
}
