import PageMeta from "../../components/common/PageMeta";
import TableReport from "../../components/data/tableReport";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
export default function Home() {
  return (
    <>
      <PageMeta
        title="Home Dashboard"
        description="This is React.js Dashboard"
      />
      <PageBreadcrumb pageTitle="Dashboard"/>
      <div className="grid grid-cols-1 gap-1 md:gap-6">
        <div className="col-span-12 space-y-6 xl:col-span-7">
          <TableReport/>
        </div>
      </div>
    </>
  );
}
