import {
  fetchFreshAccount,
  getAccountById,
  type Account,
} from "@/axios/account/account-api";
import AccountModal from "@/components/Account/AccountModal";
import LogoutConfirmationModal from "@/components/CorfirmationModal/LogoutConfirmationModal";
import Sidebar from "@/components/Sidebar/Sidebar";
import { useAuth } from "@/context/AuthContext";
import { useEffect, useState } from "react";
import { Outlet } from "react-router";

export default function AdminLayout() {
  const { logoutAll } = useAuth();
  const [account, setAccount] = useState<Account[]>([]);
  const [clickedLogout, setClickedLogout] = useState<boolean>(false);
  const [clickedAccount, setClickedAccount] = useState<boolean>(false);
  const [selectedAccount, setSelectedAccount] = useState<Account>();
  const accountId = localStorage.getItem("accountId");
  const handleLogoutModal = () => {
    setClickedLogout((prev) => !prev);
  };

  const handleAccountModal = () => {
    setClickedAccount((prev) => !prev);
  };
  console.log(account);

  const fetchAccounts = async () => {
    try {
      const response = await fetchFreshAccount();

      setAccount(response.data);

      // Update selected account as well
      if (accountId) {
        const updatedSelectedAccount = response.data.find(
          (item) => item._id === accountId,
        );

        if (updatedSelectedAccount) {
          setSelectedAccount(updatedSelectedAccount);
        }
      }
    } catch (error) {
      console.error("Failed to load accounts:", error);
    }
  };

  // Fetched selected project
  useEffect(() => {
    if (!accountId) return;

    const fetchAccount = async () => {
      try {
        const response = await getAccountById(accountId);

        setSelectedAccount(response.data);
      } catch (error) {
        console.error("Failed to fetch selected event:", error);
      }
    };

    fetchAccount();
  }, [accountId]);
  return (
    <div className="flex w-screen">
      {clickedLogout && (
        <div className="inset-0 z-80 fixed bg-slate-950/40 flex items-center justify-center">
          <LogoutConfirmationModal
            close={handleLogoutModal}
            onLogout={logoutAll}
          />
        </div>
      )}

      {clickedAccount && (
        <div className="inset-0 z-80 fixed bg-slate-950/40 flex items-center justify-center">
          <AccountModal
            onUpdated={fetchAccounts}
            account={selectedAccount}
            closeModal={handleAccountModal}
          />
        </div>
      )}

      <Sidebar
        openAccountModal={handleAccountModal}
        openLogoutModal={handleLogoutModal}
      />
      <main className="w-full">
        <Outlet />
      </main>
    </div>
  );
}
