import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { DeleteAccount } from "./DeleteAccount";
import { MemoryRouter } from "react-router-dom";

const { mockRpc, mockSignOut } = vi.hoisted(() => ({
  mockRpc: vi.fn(),
  mockSignOut: vi.fn(),
}));

vi.mock("../../../shared/api/supabase", () => ({
  supabase: {
    rpc: mockRpc,
    auth: {
      signOut: mockSignOut,
    },
  },
}));

vi.mock("../../../shared/ui/Button/Button", () => ({
  // eslint-disable-next-line
  Button: ({ children, onClick, disabled, variant }: any) => (
    <button
      onClick={onClick}
      disabled={disabled}
      data-variant={variant}
      data-testid={variant === "danger" ? "danger-button" : "outline-button"}
    >
      {children}
    </button>
  ),
}));

const renderWithRouter = (ui: React.ReactElement) =>
  render(<MemoryRouter>{ui}</MemoryRouter>);

describe("DeleteAccount", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('рендерит кнопку "Удалить аккаунт"', () => {
    renderWithRouter(<DeleteAccount />);
    const button = screen.getByTestId("danger-button");
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent("Удалить аккаунт");
  });

  it("показывает подтверждение при клике на кнопку", () => {
    renderWithRouter(<DeleteAccount />);
    fireEvent.click(screen.getByTestId("danger-button"));
    expect(screen.getByText(/Вы уверены?/)).toBeInTheDocument();
    expect(screen.getByText("Отмена")).toBeInTheDocument();
    expect(screen.getByText("Да, удалить аккаунт")).toBeInTheDocument();
  });

  it('скрывает подтверждение при клике на "Отмена"', () => {
    renderWithRouter(<DeleteAccount />);
    fireEvent.click(screen.getByTestId("danger-button"));
    expect(screen.getByText(/Вы уверены?/)).toBeInTheDocument();
    fireEvent.click(screen.getByTestId("outline-button"));
    expect(screen.queryByText(/Вы уверены?/)).not.toBeInTheDocument();
  });

  it("показывает ошибку при неудачном удалении", async () => {
    const errorMessage = "Ошибка удаления";
    mockRpc.mockRejectedValueOnce(new Error(errorMessage));

    renderWithRouter(<DeleteAccount />);
    fireEvent.click(screen.getByTestId("danger-button"));
    fireEvent.click(screen.getByText("Да, удалить аккаунт"));

    await waitFor(() => {
      expect(screen.getByText(errorMessage)).toBeInTheDocument();
    });
  });

  it("успешно удаляет аккаунт и выходит из системы", async () => {
    mockRpc.mockResolvedValue({ error: null });
    mockSignOut.mockResolvedValue({ error: null });

    renderWithRouter(<DeleteAccount />);
    fireEvent.click(screen.getByTestId("danger-button"));
    fireEvent.click(screen.getByText("Да, удалить аккаунт"));

    await waitFor(() => {
      expect(mockRpc).toHaveBeenCalledWith("delete_my_account");
      expect(mockSignOut).toHaveBeenCalled();
    });
  });

  it("блокирует кнопки во время удаления", async () => {
    let resolvePromise: () => void = () => {};
    const promise = new Promise<void>((resolve) => {
      resolvePromise = resolve;
    });

    mockRpc.mockImplementationOnce(() => promise);

    renderWithRouter(<DeleteAccount />);
    fireEvent.click(screen.getByTestId("danger-button"));
    fireEvent.click(screen.getByText("Да, удалить аккаунт"));

    expect(screen.getByText("Отмена")).toBeDisabled();
    expect(screen.getByText("Удаление...")).toBeDisabled();

    resolvePromise();
  });
});
