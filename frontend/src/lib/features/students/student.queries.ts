import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";

// 🟢 GET ALL STUDENTS
export const useStudents = () =>
  useQuery({
    queryKey: ["students"],
    queryFn: async () => {
      const { data } = await api.get("/");
      return data.map((s: any) => ({
        id: s._id,              // 🔥 REQUIRED
        name: s.name,
        email: s.email,
        grade: s.grade.startsWith("Grade") ? s.grade : `Grade ${s.grade}`,
        enrollmentDate: s.enrollmentDate,
      }));
    },
  });


// 🔍 GET ONE STUDENT
export const useStudent = (id: string) =>
  useQuery({
    queryKey: ["student", id],
    queryFn: async () => {
      const { data } = await api.get(`/${id}`);
      return data;
    },
    enabled: !!id,
  });

// ➕ CREATE STUDENT
export const useCreateStudent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newStudent: any) => {
      const { data } = await api.post("/create", newStudent);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["students"] });
    },
  });
};

// ✏️ UPDATE STUDENT
export const useUpdateStudent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: { id: string; data: any }) => {
      const { data } = await api.put("/update", payload);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["students"] });
    },
  });
};

// ❌ DELETE STUDENT
export const useDeleteStudent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete("/delete", { data: { id } });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["students"] });
    },
  });
};
