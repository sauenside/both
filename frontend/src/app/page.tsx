import { MenuRoute } from "@/routes/menu";
import { createPageMetadata } from "@/shared/lib/metadata";

export const metadata = createPageMetadata("меню");

const MenuPage = () => <MenuRoute />;

export default MenuPage;
