import { siteContentMax, siteGutterX, sitePageShell } from "@/lib/siteLayout";

const PageMain = ({ children, className = "" }) => {
  return (
    <main className={`${sitePageShell} ${className}`}>
      <div className={`${siteContentMax} ${siteGutterX}`}>{children}</div>
    </main>
  );
};

export default PageMain;