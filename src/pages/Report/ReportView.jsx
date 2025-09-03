import PageMeta from "../../components/common/PageMeta";
import TableReport from "../../components/data/tableReport";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
export default function ReportView() {
  return (
    <>
      <PageMeta
        title="Report View"
        description="This is React.js Dashboard"
      />
      <PageBreadcrumb pageTitle="Report View"/>
      <div className="grid grid-cols-1 gap-1 md:gap-6">
        <div className="col-span-12 space-y-6 xl:col-span-7">
          <TableReport/>
        </div>
      </div>
    </>
  );
}
