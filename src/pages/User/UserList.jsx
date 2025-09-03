import PageMeta from "../../components/common/PageMeta";

export default function UserList() {
  return (
    <>
      <PageMeta
        title="User List"
        description="This is User List"
      />
      <div className="grid grid-cols-12 gap-4 md:gap-6">
        <div className="col-span-12 space-y-6 xl:col-span-7">
          <h1>User List</h1>
        </div>
      </div>
    </>
  );
}
