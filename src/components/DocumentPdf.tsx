import { Document, Font, Image, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import type { Business, DocData, DocumentType } from "@/lib/types";
import { naira, totals } from "@/lib/money";
import { theme } from "@/lib/theme";
import { documents } from "@/lib/documents";

// DejaVu Sans includes the ₦ sign; the built-in PDF fonts do not.
Font.register({
  family: "DejaVu",
  fonts: [
    { src: "/fonts/DejaVuSans.ttf" },
    { src: "/fonts/DejaVuSans-Bold.ttf", fontWeight: "bold" },
  ],
});

const s = StyleSheet.create({
  page: { fontFamily: "DejaVu", fontSize: 10, padding: 36, paddingBottom: 56, color: "#0f172a" },
  head: { borderBottomWidth: 3, borderColor: "#195682", paddingBottom: 8, marginBottom: 12 },
  logo: { width: 56, height: 56, objectFit: "contain", objectPositionX: 0, marginBottom: 6 },
  name: { fontSize: 18, fontWeight: "bold" },
  title: { fontSize: 14, fontWeight: "bold", color: "#195682", marginBottom: 4 },
  bold: { fontWeight: "bold" },
  gap: { marginTop: 10 },
  row: { flexDirection: "row", borderBottomWidth: 1, borderColor: "#e2e8f0", paddingVertical: 4 },
  th: { flexDirection: "row", backgroundColor: "#195682", color: "#ffffff", paddingVertical: 4 },
  item: { width: "43%", paddingHorizontal: 4 },
  qty: { width: "9%", textAlign: "center" },
  money: { width: "24%", textAlign: "right", paddingHorizontal: 4 },
  sum: { flexDirection: "row", justifyContent: "space-between", width: 230, marginLeft: "auto", paddingVertical: 2 },
  sign: { flexDirection: "row", justifyContent: "space-between", marginTop: 40 },
  line: { width: "42%", borderTopWidth: 1, paddingTop: 4 },
  pageNo: { position: "absolute", bottom: 24, left: 36, right: 36, textAlign: "center", fontSize: 8 },
});

export function DocumentPdf({ type, business: b, data: q }: { type: DocumentType; business: Business; data: DocData }) {
  const { subtotal, vat, total } = totals(q);
  const t = theme(b.color);
  const logo = b.logo.startsWith("/") ? window.location.origin + b.logo : b.logo;
  const def = documents[type];
  const rows: [string, number][] = [["Subtotal", subtotal], ["Labour", q.labour], ["Discount", -q.discount], ["VAT (7.5%)", vat]];

  return (
    <Document title={`${def.title} ${q.number}`} author={b.name}>
      <Page size="A4" style={[s.page, { backgroundColor: t.bg, color: t.ink }]}>
        <View style={[s.head, { borderColor: t.accent }]}>
          {logo ? <Image src={logo} style={s.logo} /> : null}
          <Text style={s.name}>{b.name}</Text>
          <Text>{b.address}</Text>
          <Text>{[b.phone, b.email].filter(Boolean).join(", ")}</Text>
          {b.tin ? <Text>TIN: {b.tin}</Text> : null}
        </View>
        <Text style={[s.title, { color: t.accent }]}>{def.title} {q.number}</Text>
        <Text>{def.meta(q)}</Text>
        <View style={s.gap}>
          <Text style={s.bold}>{q.clientName}</Text>
          <Text>{q.clientAddress}</Text>
          <Text>{q.clientPhone}</Text>
        </View>

        <View style={s.gap}>
          {/* fixed repeats the header on each new page */}
          <View style={[s.th, { backgroundColor: t.accent, color: t.onAccent }]} fixed>
            <Text style={s.item}>Item</Text>
            <Text style={s.qty}>Qty</Text>
            <Text style={s.money}>Price</Text>
            <Text style={s.money}>Total</Text>
          </View>
          {q.items.map((i) => (
            <View key={i.id} style={s.row} wrap={false}>
              <Text style={s.item}>{i.description}</Text>
              <Text style={s.qty}>{i.quantity}</Text>
              <Text style={s.money}>{naira(i.unitPrice)}</Text>
              <Text style={s.money}>{naira(i.quantity * i.unitPrice)}</Text>
            </View>
          ))}
        </View>

        <View style={s.gap} wrap={false}>
          {rows.filter(([, n]) => n !== 0).map(([label, n]) => (
            <View key={label} style={s.sum}>
              <Text>{label}</Text>
              <Text>{naira(n)}</Text>
            </View>
          ))}
          <View style={[s.sum, s.bold, { borderTopWidth: 1, fontSize: 12 }]}>
            <Text>Total</Text>
            <Text>{naira(total)}</Text>
          </View>
          {def.after(q, total).map(([label, n]) => (
            <View key={label} style={[s.sum, s.bold]}>
              <Text>{label}</Text>
              <Text>{naira(n)}</Text>
            </View>
          ))}
        </View>

        {q.notes ? <Text style={s.gap}>{q.notes}</Text> : null}
        {def.text(q, b).map((line) => <Text key={line} style={s.gap}>{line}</Text>)}
        <View style={s.sign} wrap={false}>
          <Text style={s.line}>{b.signatory || "Authorised signature"}</Text>
          <Text style={s.line}>{def.secondSignature}</Text>
        </View>
        <Text style={s.pageNo} fixed render={({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}`} />
      </Page>
    </Document>
  );
}
