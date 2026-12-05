import { ArrowUpRight, ImagePlus, Paperclip } from "lucide-react";
import { useState } from "react";
import { whatsapp } from "./site.js";

const pieceOptions = ["ring", "necklace", "bracelet", "other"];
const budgetOptions = ["budget1", "budget2", "budget3", "budget4", "budget5"];
const silverOptions = ["silver_925", "silver_gold", "silver_rhodium"];
const goldColors = [
  ["yellow", "#C8A45C"],
  ["white", "#C9C9C4"],
];

export default function RequestForm({
  arabic,
  text,
  piece,
  setPiece,
  initialReference,
}) {
  const [reference, setReference] = useState(initialReference);
  const [metal, setMetal] = useState("");
  const [color, setColor] = useState("");
  const [silver, setSilver] = useState("");
  const [karat, setKarat] = useState("");
  const [budget, setBudget] = useState("");
  const [attachment, setAttachment] = useState(null);
  const [error, setError] = useState("");
  const local = (ar, en) => (arabic ? ar : en);
  const undecided = local("أحتاج مساعدة في الاختيار", "Help me choose");

  function chooseMetal(value) {
    setMetal(value);
    setColor("");
    setSilver("");
    setKarat("");
  }

  function chooseImage(event) {
    const file = event.target.files[0];
    event.target.value = "";
    setAttachment(null);
    if (!file) return;
    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setError(text.imageType);
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setError(text.imageTooLarge);
      return;
    }
    setError("");
    setAttachment(file);
  }

  function submit(event) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const name = values.get("name").trim();
    const details = values.get("details").trim();
    if (!name || !details) {
      setError(text.required);
      return;
    }
    setError("");
    const message = [
      local("طلب تصميم جديد — Saeed Gold", "New design request — Saeed Gold"),
      `${text.fieldName}: ${name}`,
      piece && `${text.fieldType}: ${text[piece]}`,
      reference && `${local("تصميم مرجعي", "Inspiration")}: ${reference}`,
      metal &&
        `${text.fieldMetal}: ${metal === "gold" ? text.metalGold : text.metalSilver}`,
      metal === "gold" && color && `${text.fieldGold}: ${text[color]}`,
      metal === "gold" && karat && `${text.fieldKarat}: ${karat}K`,
      metal === "silver" && silver && `${text.fieldSilver}: ${text[silver]}`,
      budget && `${text.fieldBudget}: ${text[budget]}`,
      `${text.fieldDetails}: ${details}`,
      attachment &&
        local(
          "سأرفق الصورة في المحادثة",
          "I will attach the image in the chat",
        ),
    ]
      .filter(Boolean)
      .join("\n");
    window.open(
      `${whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <form className="request-form" onSubmit={submit}>
      <div className="form-row">
        <label>
          {text.fieldName}
          <input
            name="name"
            autoComplete="name"
            placeholder={text.namePlaceholder}
            required
            maxLength={100}
          />
        </label>
      </div>
      <label>
        {text.fieldType}
        <select
          value={piece}
          onChange={(event) => setPiece(event.target.value)}
        >
          <option value="">{undecided}</option>
          {pieceOptions.map((type) => (
            <option key={type} value={type}>
              {text[type]}
            </option>
          ))}
        </select>
      </label>
      <Choices
        label={text.fieldMetal}
        value={metal}
        options={[
          ["gold", text.metalGold],
          ["silver", text.metalSilver],
          ["", undecided],
        ]}
        onChange={chooseMetal}
      />
      {metal === "gold" && (
        <>
          <Choices
            label={text.fieldGold}
            value={color}
            options={goldColors.map(([key, swatch]) => [
              key,
              text[key],
              swatch,
            ])}
            onChange={(value) => setColor(value === color ? "" : value)}
          />
          <label>
            {text.fieldKarat}
            <select
              value={karat}
              onChange={(event) => setKarat(event.target.value)}
            >
              <option value="">{undecided}</option>
              <option value="18">18K</option>
              <option value="21">21K</option>
            </select>
          </label>
        </>
      )}
      {metal === "silver" && (
        <Choices
          label={text.fieldSilver}
          value={silver}
          options={silverOptions.map((type) => [type, text[type]])}
          onChange={(value) => setSilver(value === silver ? "" : value)}
        />
      )}
      <label>
        {text.fieldBudget}
        <select
          value={budget}
          onChange={(event) => setBudget(event.target.value)}
        >
          <option value="">
            {local("اختر ميزانيتك إن رغبت", "Select a budget (optional)")}
          </option>
          {budgetOptions.map((range) => (
            <option key={range} value={range}>
              {text[range]}
            </option>
          ))}
        </select>
      </label>
      {reference && (
        <div className="reference-note">
          <span>
            {local("تصميم مرجعي", "Inspiration")}: {reference}
          </span>
          <button type="button" onClick={() => setReference("")}>
            {local("إزالة", "Remove")}
          </button>
        </div>
      )}
      <label>
        {text.fieldDetails}
        <textarea
          name="details"
          rows={4}
          placeholder={text.detailsPlaceholder}
          required
          maxLength={1500}
        />
      </label>
      <div className="upload-wrap">
        <span className="field-label">{text.fieldImage}</span>
        <label className="upload-box">
          <input
            type="file"
            accept="image/png,image/jpeg"
            aria-label={text.fieldImage}
            onChange={chooseImage}
          />
          {attachment ? (
            <>
              <Paperclip size={20} />
              <span>{attachment.name}</span>
            </>
          ) : (
            <>
              <ImagePlus size={20} />
              <span>
                {local("اختر صورة مرجعية", "Choose a reference image")}
              </span>
              <small>{text.uploadHint}</small>
            </>
          )}
        </label>
        {attachment && (
          <button
            type="button"
            className="remove-image"
            onClick={() => setAttachment(null)}
          >
            {text.removeImage} ×
          </button>
        )}
        <p className="attachment-note">
          {local(
            "أرفق الصورة يدويًا داخل محادثة واتساب بعد فتحها.",
            "Attach the image manually in WhatsApp after the chat opens.",
          )}
        </p>
      </div>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <button className="btn btn-dark submit-btn" type="submit">
        {local("متابعة عبر واتساب", "Continue in WhatsApp")}{" "}
        <ArrowUpRight size={17} />
      </button>
      <small className="privacy-note">{text.privacy}</small>
    </form>
  );
}

function Choices({ label, options, value, onChange }) {
  return (
    <fieldset>
      <legend>{label}</legend>
      <div className="choice-row">
        {options.map(([key, caption, swatch]) => (
          <button
            key={key}
            type="button"
            className={`color-choice${key === value ? " active" : ""}`}
            aria-pressed={key === value}
            onClick={() => onChange(key)}
          >
            {swatch && <i aria-hidden="true" style={{ background: swatch }} />}
            {caption}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
