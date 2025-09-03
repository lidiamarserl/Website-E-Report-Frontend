import PageMeta from "../../components/common/PageMeta";
import TableForm from "../../components/data/tableForm";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";

export default function FormView() {
  return (
    <>
      <PageMeta title="Form View" description="This is Form View" />
      <PageBreadcrumb pageTitle="Form View" />

      <div className="grid grid-cols-1 gap-1 md:gap-6">
        <div className="col-span-12 space-y-6 xl:col-span-7">
          {/* <h1>Form View</h1> */}
          <TableForm />
        </div>
      </div>
    </>
  );
}
