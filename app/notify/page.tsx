import Link from "next/link";
import SiteControls from "../../components/SiteControls";
import { getDict } from "../../lib/i18n/server";
import EmailSignupForm from "../components/EmailSignupForm";

export default async function NotifyPage() {
  const t = await getDict();
  return (
    <div
      style={{
        minHeight: "100vh",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--page)",
        padding: "80px 20px 20px",
      }}
    >
      <div className="absolute end-4 top-4"><SiteControls /></div>
      <div
        style={{
          maxWidth: "560px",
          width: "100%",
          background: "var(--panel)",
          border: "1px solid var(--line)",
          borderRadius: "10px",
          padding: "40px 32px",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            color: "var(--strong)",
            fontSize: "26px",
            fontWeight: 800,
            marginBottom: "10px",
          }}
        >
          {t.notifyTitle}
        </h1>
        <p style={{ color: "var(--body)", marginBottom: "28px", fontSize: "17px" }}>
          {t.notifyText}
        </p>

        <EmailSignupForm source="PoloForgeInterest" buttonLabel={t.notifyMe} />

        <Link
          href="/"
          style={{
            display: "inline-block",
            marginTop: "24px",
            color: "var(--body)",
            fontSize: "15px",
            textDecoration: "underline",
          }}
        >
          {t.backHome}
        </Link>
      </div>
    </div>
  );
}