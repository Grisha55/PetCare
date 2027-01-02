import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import styles from "./UsersPage.module.scss";
import { supabase } from "../../shared/api/supabase";
import { UserRole } from "../../shared/lib/authorization/types";
import { Navigate, useNavigate } from "react-router-dom";
import { useAppPermissions } from "../../shared/lib/authorization/AppCan";

const usersKey = ["admin", "users"] as const;

function useAllUsers() {
  return useQuery({
    queryKey: usersKey,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("id, name, email, role")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });
}

function useUpdateUserRole() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      userId,
      role,
    }: {
      userId: string;
      role: UserRole;
    }) => {
      const { error } = await supabase
        .from("profiles")
        .update({ role })
        .eq("id", userId);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: usersKey }),
  });
}

export function UsersPage() {
  const p = useAppPermissions();

  const { data: users = [], isLoading, error } = useAllUsers();
  const updateRole = useUpdateUserRole();
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate("/");
  };

  if (!p.admin.canManageUsers) return <Navigate to="/forbidden" replace />;

  if (isLoading) return <div className={styles.state}>Loading...</div>;
  if (error) {
    return <div className={styles.error}>Error: {String(error)}</div>;
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>User Management</h1>

      <table className={styles.table}>
        <thead className={styles.tableHead}>
          <tr>
            <th className={styles.cellHead}>Username</th>
            <th className={styles.cellHead}>Email</th>
            <th className={styles.cellHead}>Role</th>
          </tr>
        </thead>

        <tbody className={styles.tableBody}>
          {users.map((user) => (
            <tr key={user.id}>
              <td className={styles.cell}>{user.name}</td>
              <td className={styles.cell}>{user.email}</td>
              <td className={styles.cell}>
                <select
                  className={styles.roleSelect}
                  value={user.role}
                  onChange={(e) =>
                    updateRole.mutate({
                      userId: user.id,
                      role: e.target.value as UserRole,
                    })
                  }
                >
                  {Object.values(UserRole).map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button className={styles.goHomeBtn} onClick={handleGoHome}>
        На главную
      </button>
    </div>
  );
}
