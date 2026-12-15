import { forwardRef, useEffect, useRef, useState } from "react";
import { QRCodeCanvas, QRCodeSVG } from "qrcode.react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { Download, Link2, Loader2, MessageCircle, Printer, X } from "lucide-react";
import logoAsset from "@/assets/logo-tajalmoluk.png.asset.json";
import { useSiteContentValue } from "@/lib/site-content";
import {
  INVOICE_STATUS,
  QUOTE_STATUS,
  effectiveQuoteStatus,
  fmtDate,
  fmtMoney,
  invoiceUrl,
  quoteUrl,
  waLinkTo,
  type DocItem,
  type InvoiceRow,
  type QuoteRow,
} from "@/lib/billing-utils";

/* All colours below are inline hex on purpose: html2canvas (used for the PDF)
 * cannot parse the oklch()/color-mix() colours that Tailwind v4 generates. */

export type DocData = {
  kind: "invoice" | "quote";
  id: string;
  number: string;
  date: string;
  statusLabel: string;
  statusColor: string;
  statusBg: string;
  customer_name: string;
  phone: string;
  address?: string | null;
  vehicle?: string | null;
  items: DocItem[];
  subtotal: number;
  discount: number;
  total: number;
  notes?: string | null;
  payment_method?: string | null;
  valid_until?: string | null;
  url: string;
};

export function invoiceToDoc(inv: InvoiceRow): DocData {
  const st = INVOICE_STATUS[inv.status];
  return {
    kind: "invoice",
    id: inv.id,
    number: inv.invoice_number,
    date: inv.issued_at,
    statusLabel: st.label,
    statusColor: st.color,
    statusBg: st.bg,
    customer_name: inv.customer_name,
    phone: inv.phone,
    address: inv.address,
    vehicle: inv.vehicle,
    items: inv.items,
    subtotal: inv.subtotal,
    discount: inv.discount,
    total: inv.total,
    notes: inv.notes,
    payment_method: inv.payment_method,
    url: invoiceUrl(inv.id),
  };
}

export function quoteToDoc(q: QuoteRow): DocData {
  const st = QUOTE_STATUS[effectiveQuoteStatus(q.status, q.valid_until)];
  return {
    kind: "quote",
    id: q.id,
    number: q.quote_number,
    date: q.created_at,
    statusLabel: st.label,
    statusColor: st.color,
    statusBg: st.bg,
    customer_name: q.customer_name,
    phone: q.phone,
    vehicle: q.vehicle,
    items: q.items,
    subtotal: q.subtotal,
    discount: q.discount,
    total: q.total,
    notes: q.notes,
    valid_until: q.valid_until,
    url: quoteUrl(q.id),
  };
}

const C = {
  ink: "#111827",
  soft: "#4b5563",
  line: "#d1d5db",
  navy: "#0f1b33",
  gold: "#c9a227",
  goldText: "#8a6a10",
  cream: "#faf3dc",
  creamLine: "#eadfb8",
};

const SHOP_NAME = "مؤسسة زين أصل الحماية";
const SHOP_SUB = "للعناية وزينة السيارات — صنعاء، اليمن · 780687704";

export const BillingDocument = forwardRef<HTMLDivElement, { data: DocData }>(
  function BillingDocument({ data }, ref) {
    const branding = useSiteContentValue("branding");
    const isInvoice = data.kind === "invoice";

    const logo = (
      <img
        src={branding.logoUrl || logoAsset.url}
        alt={SHOP_NAME}
        style={{
          height: 62,
          width: "auto",
          maxWidth: 190,
          objectFit: "contain",
          background: "#ffffff",
          borderRadius: 8,
          padding: 4,
        }}
      />
    );

    const status = (
      <span
        style={{
          display: "inline-block",
          padding: "2px 14px",
          borderRadius: 999,
          fontWeight: 800,
          fontSize: 13,
          color: data.statusColor,
          background: data.statusBg,
        }}
      >
        {data.statusLabel}
      </span>
    );

    const number = (
      <div style={{ fontSize: 14, marginTop: 4 }}>
        <span dir="ltr" style={{ fontWeight: 800, display: "inline-block" }}>
          {data.number}
        </span>
        {" · "}
        {fmtDate(data.date)}
      </div>
    );

    return (
      <div
        ref={ref}
        dir="rtl"
        style={{
          background: "#ffffff",
          color: C.ink,
          border: `1px solid ${C.line}`,
          borderRight: isInvoice ? `1px solid ${C.line}` : `14px solid ${C.gold}`,
          maxWidth: 800,
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          boxSizing: "border-box",
          fontSize: 14,
        }}
      >
        {/* Header */}
        {isInvoice ? (
          <div
            style={{
              background: C.navy,
              color: "#ffffff",
              borderBottom: `6px solid ${C.gold}`,
              padding: "26px 28px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
            }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
              {logo}
              <div>
                <div style={{ fontSize: 19, fontWeight: 900 }}>{SHOP_NAME}</div>
                <div style={{ fontSize: 12, color: "#d6dbe6" }}>{SHOP_SUB}</div>
              </div>
            </div>
            <div style={{ textAlign: "left" }}>
              <div style={{ fontSize: 34, fontWeight: 900, color: "#e6c55a" }}>فاتورة</div>
              {number}
            </div>
          </div>
        ) : (
          <div
            style={{
              padding: "28px 28px 0",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: 16,
            }}
          >
            <div>
              <div style={{ fontSize: 36, fontWeight: 900 }}>عرض سعر</div>
              <div style={{ color: C.soft }}>{number}</div>
            </div>
            <div style={{ textAlign: "left" }}>
              {logo}
              <div style={{ fontSize: 17, fontWeight: 900 }}>{SHOP_NAME}</div>
              <div style={{ fontSize: 12, color: C.soft }}>{SHOP_SUB}</div>
            </div>
          </div>
        )}

        <div style={{ padding: "24px 28px", display: "flex", flexDirection: "column", flex: 1 }}>
          {!isInvoice && data.valid_until ? (
            <div
              style={{
                background: C.cream,
                borderRadius: 10,
                padding: "12px 16px",
                marginBottom: 20,
                fontWeight: 800,
              }}
            >
              هذا العرض ساري حتى: {fmtDate(data.valid_until)}
            </div>
          ) : null}

          {/* Customer + status */}
          <div
            style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "space-between" }}
          >
            <div style={{ minWidth: 200, flex: 1 }}>
              <div style={{ color: C.soft, fontSize: 12 }}>
                {isInvoice ? "فاتورة إلى" : "مقدّم إلى"}
              </div>
              <div style={{ fontWeight: 900, fontSize: 18 }}>{data.customer_name}</div>
              <div dir="ltr" style={{ textAlign: "right" }}>
                {data.phone}
              </div>
              {data.address ? <div>{data.address}</div> : null}
              {data.vehicle ? <div>{data.vehicle}</div> : null}
            </div>
            <div style={{ textAlign: "left" }}>
              <div style={{ color: C.soft, fontSize: 12, marginBottom: 4 }}>الحالة</div>
              {status}
              {isInvoice && data.payment_method ? (
                <div style={{ marginTop: 8 }}>طريقة الدفع: {data.payment_method}</div>
              ) : null}
            </div>
          </div>

          {/* Items */}
          <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 22 }}>
            <thead>
              <tr
                style={{
                  background: isInvoice ? C.navy : C.cream,
                  color: isInvoice ? "#ffffff" : C.ink,
                  borderBottom: `3px solid ${C.gold}`,
                  fontSize: 13,
                }}
              >
                <th style={th("center", 32)}>#</th>
                <th style={th("right")}>البند</th>
                <th style={th("center", 56)}>الكمية</th>
                <th style={th("center")}>السعر</th>
                <th style={th("center")}>الإجمالي</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((it, i) => (
                <tr key={i} style={{ breakInside: "avoid" }}>
                  <td style={td("center", isInvoice)}>{i + 1}</td>
                  <td style={td("right", isInvoice)}>{it.name}</td>
                  <td style={td("center", isInvoice)}>{it.qty}</td>
                  <td style={{ ...td("center", isInvoice), whiteSpace: "nowrap" }}>{fmtMoney(it.price)}</td>
                  <td style={{ ...td("center", isInvoice), fontWeight: 800, whiteSpace: "nowrap" }}>
                    {fmtMoney(it.price * it.qty)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* QR + totals */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 24,
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginTop: 24,
              breakInside: "avoid",
            }}
          >
            <div style={{ textAlign: "center" }}>
              <div
                data-qr="1"
                style={{
                  display: "inline-block",
                  padding: 8,
                  background: "#ffffff",
                  border: `1px solid ${C.line}`,
                }}
              >
                <QrImage value={data.url} size={120} />
              </div>
              <div style={{ fontSize: 12, color: C.soft, marginTop: 4 }}>
                {isInvoice ? "امسح لعرض الفاتورة" : "امسح لعرض عرض السعر"}
              </div>
            </div>

            <div style={{ minWidth: 260 }}>
              <Row label="المجموع" value={fmtMoney(data.subtotal)} />
              {data.discount > 0 ? (
                <Row label="الخصم" value={`- ${fmtMoney(data.discount)}`} />
              ) : null}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 16,
                  marginTop: 8,
                  padding: "10px 12px",
                  fontWeight: 900,
                  fontSize: 19,
                  background: isInvoice ? C.navy : C.cream,
                  color: isInvoice ? "#ffffff" : C.goldText,
                }}
              >
                <span>{isInvoice ? "الإجمالي" : "إجمالي العرض"}</span>
                <span>{fmtMoney(data.total)}</span>
              </div>
            </div>
          </div>

          {data.notes ? (
            <div
              style={{
                marginTop: 20,
                padding: 12,
                border: `1px solid ${C.line}`,
                fontSize: 13,
                whiteSpace: "pre-wrap",
              }}
            >
              <div style={{ color: C.soft, fontSize: 12 }}>ملاحظات</div>
              {data.notes}
            </div>
          ) : null}

          {/* Bottom of the page */}
          <div style={{ marginTop: "auto", paddingTop: 48, breakInside: "avoid" }}>
            {isInvoice ? (
              <div style={{ display: "flex", justifyContent: "space-between", gap: 32 }}>
                <div style={signBox}>توقيع المستلم</div>
                <div style={signBox}>ختم المؤسسة</div>
              </div>
            ) : null}
            <div
              style={{
                marginTop: 20,
                paddingTop: 10,
                borderTop: `1px dashed ${C.line}`,
                textAlign: "center",
                fontSize: 12,
                color: C.soft,
              }}
            >
              {isInvoice
                ? "شكراً لثقتكم بنا."
                : "هذا عرض سعر وليس فاتورة، ولا يُلزم قبل تأكيده معنا. الأسعار بالريال اليمني."}
            </div>
          </div>
        </div>
      </div>
    );
  },
);

/**
 * The QR is drawn on a hidden canvas and shown as a plain PNG <img>.
 * html2canvas (used for the PDF) drops inline SVG QR codes on some browsers,
 * but always draws <img> data URLs. Until the PNG is ready, the SVG shows.
 */
function QrImage({ value, size }: { value: string; size: number }) {
  const holder = useRef<HTMLDivElement>(null);
  const [src, setSrc] = useState("");

  useEffect(() => {
    const canvas = holder.current?.querySelector("canvas");
    if (!canvas) return;
    try {
      setSrc(canvas.toDataURL("image/png"));
    } catch {
      /* keep the SVG fallback */
    }
  }, [value, size]);

  return (
    <>
      <div ref={holder} style={{ display: "none" }} aria-hidden="true">
        <QRCodeCanvas value={value} size={size * 3} level="M" />
      </div>
      {src ? (
        <img
          src={src}
          width={size}
          height={size}
          alt="QR"
          style={{ display: "block", width: size, height: size }}
        />
      ) : (
        <QRCodeSVG value={value} size={size} />
      )}
    </>
  );
}

const signBox: React.CSSProperties = {
  flex: 1,
  maxWidth: 220,
  borderTop: "1px solid #111827",
  textAlign: "center",
  paddingTop: 4,
  fontSize: 13,
};

function th(align: "right" | "center", width?: number): React.CSSProperties {
  return { padding: "10px 6px", textAlign: align, width, fontWeight: 800 };
}
function td(align: "right" | "center", isInvoice: boolean): React.CSSProperties {
  return {
    padding: "10px 6px",
    textAlign: align,
    borderBottom: `1px solid ${isInvoice ? C.line : C.creamLine}`,
  };
}
function Row({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", gap: 16, padding: "2px 0" }}>
      <span style={{ color: C.soft }}>{label}</span>
      <span style={{ fontWeight: 700 }}>{value}</span>
    </div>
  );
}

/* ------------------------------------------------------------------ */

/* html2canvas 1.4.1 cannot read modern CSS colours (oklch, color-mix, color()),
 * which Tailwind v4 / shadcn put on almost every element (border-color,
 * outline-color, ...). Before capturing, every such computed value inside the
 * document is replaced by a plain rgba() value as an inline style. */
const MODERN_COLOR = /(oklch|oklab|color-mix|lab|lch|color)\(/i;
const PURE_MODERN_COLOR = /^(oklch|oklab|color-mix|lab|lch|color)\(/i;
const NONE_WHEN_COMPLEX = new Set([
  "box-shadow",
  "text-shadow",
  "background-image",
  "filter",
  "backdrop-filter",
  "-webkit-mask-image",
  "mask-image",
]);

let colorCtx: CanvasRenderingContext2D | null = null;

function toRgba(value: string): string | null {
  try {
    if (!colorCtx) {
      const c = document.createElement("canvas");
      c.width = 1;
      c.height = 1;
      colorCtx = c.getContext("2d", { willReadFrequently: true });
    }
    const ctx = colorCtx;
    if (!ctx) return null;
    ctx.fillStyle = "#010203"; // sentinel: unchanged after assignment = unsupported value
    ctx.fillStyle = value;
    if (ctx.fillStyle === "#010203") return null;
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
    return `rgba(${r}, ${g}, ${b}, ${(a / 255).toFixed(3)})`;
  } catch {
    return null;
  }
}

function sanitizeColors(root: HTMLElement) {
  const nodes: HTMLElement[] = [root, ...Array.from(root.querySelectorAll<HTMLElement>("*"))];
  for (const node of nodes) {
    const cs = getComputedStyle(node);
    for (let i = 0; i < cs.length; i++) {
      const prop = cs.item(i);
      if (prop.startsWith("--")) continue;
      const v = cs.getPropertyValue(prop);
      if (!v || !MODERN_COLOR.test(v)) continue;
      if (PURE_MODERN_COLOR.test(v.trim())) {
        const rgba = toRgba(v.trim());
        node.style.setProperty(prop, rgba ?? (prop === "color" ? "#0f172a" : "transparent"));
      } else if (NONE_WHEN_COMPLEX.has(prop)) {
        node.style.setProperty(prop, "none");
      }
    }
  }
}

/**
 * Renders the document off-screen (so a scrolled modal / fixed overlay can't
 * crop or blank it), then builds an A4 PDF. If the logo can't be captured
 * (cross-origin), retries without images rather than failing.
 */
export async function downloadElementPdf(el: HTMLElement, filename: string) {
  const holder = document.createElement("div");
  holder.setAttribute("dir", "rtl");
  holder.style.cssText =
    "position:absolute;top:0;left:-10000px;width:800px;background:#ffffff;pointer-events:none;";
  const clone = el.cloneNode(true) as HTMLElement;
  clone.style.margin = "0";
  clone.style.maxWidth = "800px";
  clone.style.width = "800px";
  clone.style.minHeight = "1128px"; // full A4 page at 800px wide
  holder.appendChild(clone);
  document.body.appendChild(holder);

  try {
    sanitizeColors(clone);
    const scale = clone.scrollHeight > 2500 ? 1.5 : 2;
    const render = (withImages: boolean) =>
      html2canvas(clone, {
        scale,
        backgroundColor: "#ffffff",
        useCORS: true,
        logging: false,
        imageTimeout: 10000,
        onclone: (doc) => {
          // The page's own <html>/<body> backgrounds may use oklch too.
          doc.documentElement.style.background = "#ffffff";
          doc.body.style.background = "#ffffff";
        },
        ignoreElements: withImages
          ? undefined
          : (node) =>
              node.tagName === "IMG" && !(node.getAttribute("src") ?? "").startsWith("data:"),
      });

    let canvas: HTMLCanvasElement;
    try {
      canvas = await render(true);
    } catch {
      canvas = await render(false);
    }

    const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
    const pageW = pdf.internal.pageSize.getWidth();
    const pageH = pdf.internal.pageSize.getHeight();
    const pxPerMm = canvas.width / pageW;
    const sliceH = Math.floor(pageH * pxPerMm);

    // Position of the QR inside the document, in canvas pixels.
    const qr = clone.querySelector<HTMLImageElement>("[data-qr] img");
    const base = clone.getBoundingClientRect();
    const qrBox = qr?.getBoundingClientRect();
    const ratio = canvas.width / base.width;

    let y = 0;
    let page = 0;
    // ignore a leftover of a few pixels so no blank page is added
    while (canvas.height - y > 4) {
      const h = Math.min(sliceH, canvas.height - y);
      const slice = document.createElement("canvas");
      slice.width = canvas.width;
      slice.height = h;
      const ctx = slice.getContext("2d");
      if (!ctx) throw new Error("canvas unavailable");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, slice.width, slice.height);
      ctx.drawImage(canvas, 0, y, canvas.width, h, 0, 0, canvas.width, h);
      if (page > 0) pdf.addPage();
      pdf.addImage(slice.toDataURL("image/png"), "PNG", 0, 0, pageW, h / pxPerMm);

      // Draw the QR directly into the PDF so it can never be lost by the capture.
      if (qr && qrBox && qr.src.startsWith("data:")) {
        const top = (qrBox.top - base.top) * ratio;
        if (top >= y && top < y + h) {
          pdf.addImage(
            qr.src,
            "PNG",
            ((qrBox.left - base.left) * ratio) / pxPerMm,
            (top - y) / pxPerMm,
            (qrBox.width * ratio) / pxPerMm,
            (qrBox.height * ratio) / pxPerMm,
          );
        }
      }
      y += h;
      page++;
    }

    try {
      pdf.save(filename);
    } catch {
      // Some in-app browsers block the download; open the PDF instead.
      window.open(pdf.output("bloburl").toString(), "_blank");
    }
  } finally {
    document.body.removeChild(holder);
  }
}

export function docWhatsappMessage(d: DocData) {
  const what = d.kind === "invoice" ? "فاتورتك" : "عرض السعر الخاص بك";
  return [
    `مرحباً ${d.customer_name} 👋`,
    `${what} من زين رقم ${d.number}`,
    `الإجمالي: ${fmtMoney(d.total)}`,
    d.url,
  ].join("\n");
}

const PRINT_ID = "billing-print-root";

/** Prints only the document, on A4, from any page or from the admin viewer. */
function printElement(el: HTMLElement) {
  document.getElementById(PRINT_ID)?.remove();
  const root = document.createElement("div");
  root.id = PRINT_ID;
  root.setAttribute("dir", "rtl");

  const style = document.createElement("style");
  style.textContent = `
    #${PRINT_ID} { display: none; }
    @media print {
      @page { size: A4; margin: 8mm; }
      html, body { background: #ffffff !important; margin: 0 !important; padding: 0 !important;
        height: auto !important; min-height: 0 !important; overflow: visible !important; }
      body > *:not(#${PRINT_ID}) { display: none !important; }
      #${PRINT_ID} { display: block !important; }
      #${PRINT_ID} * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    }
  `;

  const clone = el.cloneNode(true) as HTMLElement;
  clone.style.margin = "0";
  clone.style.maxWidth = "none";
  clone.style.width = "100%";
  clone.style.minHeight = "270mm";

  root.append(style, clone);
  document.body.appendChild(root);
  window.print();
}

/** Buttons under a document: PDF, WhatsApp to customer, copy link, print. */
export function DocActions({
  data,
  docRef,
  hideWhatsapp,
  onShared,
}: {
  data: DocData;
  docRef: React.RefObject<HTMLDivElement | null>;
  showPrint?: boolean;
  /** Public pages hide the "send to customer" button (the viewer IS the customer). */
  hideWhatsapp?: boolean;
  onShared?: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);

  // drop the print copy when the document is closed
  useEffect(() => () => document.getElementById(PRINT_ID)?.remove(), []);

  const pdf = async () => {
    if (!docRef.current) return;
    setBusy(true);
    try {
      await downloadElementPdf(docRef.current, `${data.number}.pdf`);
    } catch (err) {
      console.error("[pdf] failed:", err);
      alert(`تعذّر إنشاء ملف PDF\n${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setBusy(false);
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(data.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      prompt("انسخ الرابط:", data.url);
    }
  };

  return (
    <div className="flex flex-wrap gap-2 justify-center print:hidden">
      <button onClick={pdf} disabled={busy} className="btn-gold">
        {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
        تحميل PDF
      </button>
      {hideWhatsapp ? null : (
        <a
          href={waLinkTo(data.phone, docWhatsappMessage(data))}
          target="_blank"
          rel="noreferrer"
          onClick={onShared}
          className="btn-outline"
        >
          <MessageCircle className="w-4 h-4" />
          إرسال للعميل واتساب
        </a>
      )}
      <button onClick={copy} className="btn-outline">
        <Link2 className="w-4 h-4" />
        {copied ? "تم النسخ ✓" : "نسخ الرابط"}
      </button>
      <button
        onClick={() => docRef.current && printElement(docRef.current)}
        className="btn-outline"
      >
        <Printer className="w-4 h-4" />
        طباعة A4
      </button>
    </div>
  );
}

/** Full-screen viewer used from the admin panels. */
export function DocumentViewer({
  data,
  onClose,
  onShared,
}: {
  data: DocData;
  onClose: () => void;
  onShared?: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 overflow-auto p-3"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div className="max-w-3xl mx-auto space-y-3" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="bg-white rounded-full p-2 shadow"
            aria-label="إغلاق"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <BillingDocument ref={ref} data={data} />
        <div className="bg-white rounded-2xl p-3">
          <DocActions data={data} docRef={ref} onShared={onShared} />
        </div>
      </div>
    </div>
  );
}
