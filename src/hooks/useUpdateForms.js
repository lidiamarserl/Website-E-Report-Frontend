import { useMutation, useQueryClient } from "@tanstack/react-query";

const useUpdateForm = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ formId, payload }) => {
      if (!formId) throw new Error("Form ID is required");

      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/form/${formId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Gagal memperbarui form");
      }
      return response.json();
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["form", variables.formId] });
      alert("Form berhasil diperbarui!");
    },
    onError: (error) => {
      alert(`Terjadi kesalahan: ${error.message}`);
    },
  });
};

export default useUpdateForm;