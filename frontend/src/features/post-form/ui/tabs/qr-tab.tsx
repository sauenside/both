import { useRef } from "react";
import { Download } from "lucide-react";
import { useRouter } from "next/navigation";
import { QRCodeSVG } from "qrcode.react";
import { useDefaultBusiness } from "@/entities/business";
import type { Post } from "@/entities/post";
import { ICON_SIZE } from "@/shared/config/icon";
import { ROUTES } from "@/shared/config/routes";
import { formatDateTime } from "@/shared/lib/formatters";
import { Button } from "@/shared/ui/controls/button";
import { FormActions } from "@/shared/ui/form/form-actions";
import { toast } from "@/shared/ui/overlays/toast";
import { Hint } from "@/shared/ui/primitives/hint";
import { Spinner } from "@/shared/ui/primitives/spinner";
import { downloadPng } from "../../lib/download-png";
import { toPostUrl } from "../../lib/to-post-url";
import "./qr-tab.css";

const QR_SIZE = 220;

// Почему по коду сейчас ничего не откроется; те же условия проверяет сервер
const getClosedReason = ({ isEnabled, isListed, publishedAt }: Post) => {
  if (!isEnabled) return "публикация скрыта: по коду она не откроется, пока её не показать";
  if (isListed && new Date(publishedAt) > new Date()) return `по коду откроется ${formatDateTime(publishedAt)}`;
  return undefined;
};

// Код открывает эту публикацию на сайте филиала по умолчанию
export const QrTab = ({ post }: { post: Post }) => {
  const codeRef = useRef<SVGSVGElement>(null);
  const router = useRouter();
  const { business, isPending, isError } = useDefaultBusiness();
  const closedReason = getClosedReason(post);

  if (isPending) return <Spinner size={ICON_SIZE.large} />;

  if (isError) return <Hint>не удалось загрузить филиал, обновите страницу</Hint>;

  if (!business?.siteUrl) {
    return (
      <>
        <Hint>код ведёт на сайт, укажите его адрес у филиала по умолчанию во вкладке «Контакты»</Hint>
        <FormActions>
          <Button onClick={() => router.push(business ? ROUTES.business(business.id) : ROUTES.businessNew)}>
            {business ? "открыть филиал" : "создать филиал"}
          </Button>
        </FormActions>
      </>
    );
  }

  const url = toPostUrl(business.siteUrl, post.id);

  const download = () => {
    if (!codeRef.current) return;
    downloadPng(codeRef.current, post.slug).catch(() => toast.error("не удалось скачать код, попробуйте ещё раз"));
  };

  return (
    <>
      <div className="qr-card">
        <QRCodeSVG ref={codeRef} value={url} size={QR_SIZE} marginSize={2} />
      </div>
      <a className="qr-link" href={url} target="_blank" rel="noreferrer">
        {url}
      </a>
      {closedReason && <Hint>{closedReason}</Hint>}
      <Hint>код не изменится, даже если поменять заголовок, текст или адрес страницы</Hint>
      <FormActions>
        <Button onClick={download}>
          <Download size={ICON_SIZE.medium} />
          скачать для печати
        </Button>
      </FormActions>
    </>
  );
};
