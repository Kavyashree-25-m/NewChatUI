export default function FileUpload({ value, onChange }) {
  function handleChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    onChange({
      name: file.name,
      size: file.size,
      type: file.type,
    });
  }

  return (
    <label className="file-upload">
      <strong>Upload supporting evidence</strong>
      <span>Choose a document from your device</span>
      <input type="file" onChange={handleChange} />
      {value?.name ? (
        <span className="file-selected">Selected: {value.name}</span>
      ) : null}
    </label>
  );
}
