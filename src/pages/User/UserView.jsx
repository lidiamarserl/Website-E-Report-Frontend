import PageMeta from "../../components/common/PageMeta";

export default function UserView() {
  return (
    <>
      <PageMeta
        title="User View"
        description="This is User View"
      />
      <div className="grid grid-cols-12 gap-4 md:gap-6">
        <div className="col-span-12 space-y-6 xl:col-span-7">
          <h1>User View</h1>
        </div>
      </div>
    </>
  );
}
