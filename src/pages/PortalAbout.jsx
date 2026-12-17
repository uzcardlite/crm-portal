import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import PageShell from "../components/layout/PageShell";
import PageTitle from "../components/ui/PageTitle";
import schoolImage from "../assets/3d/markaz.webp";
import { usePortalAuth } from "../context/PortalAuthContext";

// What the centre has told the app about itself. Address, phone and hours are
// not on the API yet, so this only claims what is real — the name — and points
// to the one place a question can be asked.
export default function PortalAbout() {
  const { activeStudent } = usePortalAuth();

  return (
    <PageShell>
      <PageTitle title="Markaz" />

      <div className="flex flex-col gap-3 px-4 pb-[116px] pt-4">
        <section className="flex flex-col items-center rounded-[26px] bg-tint-sky px-5 pb-6 pt-5 text-center">
          <img src={schoolImage} alt="" className="h-28 w-28 object-contain" />
          <b className="mt-3 font-display text-[22px] font-semibold leading-tight text-ink">
            {activeStudent?.tenant_name || "O'quv markazi"}
          </b>
        </section>

        <Link
          to="/chat"
          className="flex h-14 items-center justify-center gap-2.5 rounded-2xl bg-brand text-[16px] font-semibold text-white shadow-brand"
        >
          <MessageCircle size={20} strokeWidth={2.2} />
          Ustozga yozish
        </Link>
      </div>
    </PageShell>
  );
}
